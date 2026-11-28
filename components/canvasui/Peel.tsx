"use client";

import React, {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
  useCallback,
} from "react";

const canvasDimensionLimits = new WeakMap<WebGLRenderingContext | WebGL2RenderingContext, number>();

/** Keep the existing DPR budget, then account for browser pinch zoom. */
function getCanvasPixelRatio(
  element: HTMLElement,
  context?: WebGLRenderingContext | WebGL2RenderingContext,
): number {
  const scale = (typeof window !== "undefined" ? window.visualViewport?.scale : 1) || 1;
  const requested = Math.min((typeof window !== "undefined" ? window.devicePixelRatio : 1) || 1, 2) * scale;
  const width = Math.max(element.clientWidth, 1);
  const height = Math.max(element.clientHeight, 1);
  let maxDimension = 8192;
  if (context) {
    let limit = canvasDimensionLimits.get(context);
    if (limit === undefined) {
      limit = Math.min(
        maxDimension,
        context.getParameter(context.MAX_TEXTURE_SIZE),
        context.getParameter(context.MAX_RENDERBUFFER_SIZE),
      );
      canvasDimensionLimits.set(context, limit);
    }
    maxDimension = limit;
  }
  return Math.min(
    requested,
    maxDimension / Math.max(width, height),
    Math.sqrt(16_777_216 / (width * height)),
  );
}

function createCanvasResizeObserver(onResize: () => void) {
  if (typeof window === "undefined") {
    return {
      observe() {},
      unobserve() {},
      disconnect() {},
    };
  }
  const viewport = window.visualViewport;
  let frame = 0;
  let disconnected = false;
  const schedule = () => {
    if (frame || disconnected) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      onResize();
    });
  };
  const observer = new ResizeObserver(schedule);
  window.addEventListener("resize", schedule, { passive: true });
  viewport?.addEventListener("resize", schedule, { passive: true });
  return {
    observe(element: Element, options?: ResizeObserverOptions) {
      observer.observe(element, options);
    },
    unobserve(element: Element) {
      observer.unobserve(element);
    },
    disconnect() {
      disconnected = true;
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", schedule);
      viewport?.removeEventListener("resize", schedule);
    },
  };
}

type HtmlInCanvasContext = CanvasRenderingContext2D & {
  drawElementImage: (element: Element, x: number, y: number) => DOMMatrix | void;
};

type HtmlInCanvasElement = HTMLCanvasElement & {
  updateElementGeometry?: (
    element: Element,
    options: { canvasTransform: DOMMatrix },
  ) => void;
};

function prepareHtmlInCanvas(source: HTMLCanvasElement, content: HTMLElement) {
  if ("content" in source) {
    source.setAttribute("content", "drawable");
    content.setAttribute("drawable", "");
  } else {
    source.setAttribute("layoutsubtree", "");
  }
}

function drawHtmlInCanvas(
  source: HTMLCanvasElement,
  context: CanvasRenderingContext2D,
  content: HTMLElement,
) {
  const transform = (context as HtmlInCanvasContext).drawElementImage(content, 0, 0);
  const canvas = source as HtmlInCanvasElement;
  if (transform && typeof canvas.updateElementGeometry === "function") {
    canvas.updateElementGeometry(content, { canvasTransform: transform });
  }
}

import {
  draw,
  effect,
  frame as gpuFrame,
  geometry,
  init,
  sampler,
  surface,
  target,
  type Draw,
  type Effect,
  type Geometry,
  type Gpu,
  type ShaderSource,
  type Surface,
  type Target,
  type Texture,
} from "vgpu";

export type PeelSide = "left" | "right" | "top" | "bottom";
export type PeelMode = "cursor" | "hover" | "manual";

export interface PeelOptions {
  side?: PeelSide;
  mode?: PeelMode;
  reveal?: number;
  zone?: number;
  curl?: number;
  bow?: number;
  shade?: number;
  shine?: number;
  shineDistance?: number;
  shineColor?: [number, number, number] | "auto";
  bulge?: number;
  perspective?: number;
  smoothing?: number;
  disableHover?: boolean;
}

export interface PeelElements {
  source: HTMLCanvasElement;
  content: HTMLElement;
  output: HTMLCanvasElement;
  under?: HTMLElement;
}

export interface PeelInstance {
  setOptions: (options: PeelOptions) => void;
  resize: () => void;
  destroy: () => void;
  setPeelProgress?: (progress: number) => void;
}

const DEFAULTS: Required<PeelOptions> = {
  side: "right",
  mode: "cursor",
  reveal: 280,
  zone: 200,
  curl: 300,
  bow: 75,
  shade: 0.25,
  shine: 1,
  shineDistance: 1200,
  shineColor: "auto",
  bulge: 50,
  perspective: 2600,
  smoothing: 0.3,
  disableHover: true,
};

const SIDE_INDEX: Record<PeelSide, number> = {
  left: 0,
  right: 1,
  top: 2,
  bottom: 3,
};

const SEG = 96;

interface RectCache {
  readonly current: DOMRect;
  destroy: () => void;
}

function createRectCache(element: Element): RectCache {
  let current = element.getBoundingClientRect();
  const refresh = () => {
    current = element.getBoundingClientRect();
  };
  const observer = new ResizeObserver(refresh);
  observer.observe(element);
  window.addEventListener("resize", refresh, { passive: true });
  window.addEventListener("scroll", refresh, { capture: true, passive: true });
  return {
    get current() {
      return current;
    },
    destroy() {
      observer.disconnect();
      window.removeEventListener("resize", refresh);
      window.removeEventListener("scroll", refresh, true);
    },
  };
}

type PaintableCanvas = HTMLCanvasElement & {
  onpaint?: (() => void) | null;
  requestPaint?: () => void;
};

type ElementImageContext = CanvasRenderingContext2D & {
  drawElementImage?: (element: Element, x: number, y: number) => void;
};

const SHEET_SHADER = /* wgsl */ `
struct Params {
  resolution: vec2f,
  pointer: vec2f,
  shineColor: vec3f,
  side: f32,
  peel: f32,
  reveal: f32,
  curl: f32,
  bow: f32,
  focal: f32,
  zone: f32,
  bulge: f32,
  shade: f32,
  shine: f32,
  cross: f32,
  span: f32,
  maxX: f32,
}

struct VSOut {
  @builtin(position) position: vec4f,
  @location(0) uv: vec2f,
  @location(1) shade: f32,
  @location(2) sidePos: vec2f,
}

@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var uContent: texture_2d<f32>;
@group(0) @binding(2) var uSampler: sampler;

const PI = 3.1415926;

@vertex fn vs_main(@location(0) aGrid: vec2f) -> VSOut {
  var out: VSOut;
  out.uv = aGrid;
  let p = aGrid * params.resolution;
  let crossLen = select(params.resolution.x, params.resolution.y, params.side < 1.5);
  var u: f32;
  var v: f32;
  if (params.side < 0.5) {
    u = p.x;
    v = p.y;
  } else if (params.side < 1.5) {
    u = params.resolution.x - p.x;
    v = p.y;
  } else if (params.side < 2.5) {
    u = p.y;
    v = p.x;
  } else {
    u = params.resolution.y - p.y;
    v = p.x;
  }

  let A = clamp(params.peel, 0.0, 1.0);
  let f = A * params.reveal;
  let R = max(params.curl * A, 0.001);
  let c0 = f + R;

  let dvB = (params.pointer.y - v) / max(crossLen * 0.28, 1.0);
  let prox = clamp(1.0 - params.pointer.x / max(c0 + params.zone, 1.0), 0.0, 1.0);
  let c = c0 + params.bulge * A * prox * prox * exp(-dvB * dvB);

  var x = u;
  var z = 0.0;
  var sh = 0.0;
  if (A > 0.001 && u < c) {
    let theta = (c - u) / R;
    if (theta <= PI) {
      x = c - R * sin(theta);
      z = R * (1.0 - cos(theta));
    } else {
      x = c + (theta - PI) * R;
      z = 2.0 * R;
    }
    sh = sin(clamp(theta, 0.0, PI));
  }
  z += params.bow * A * sin(PI * v / max(crossLen, 1.0)) * clamp(z / max(R, 1.0), 0.0, 1.5);
  z = clamp(z, -params.focal * 0.2, params.focal * 0.45);
  out.shade = sh * smoothstep(0.0, 0.08, A);
  out.sidePos = vec2f(u, v);

  var q: vec2f;
  if (params.side < 0.5) {
    q = vec2f(x, v);
  } else if (params.side < 1.5) {
    q = vec2f(params.resolution.x - x, v);
  } else if (params.side < 2.5) {
    q = vec2f(v, x);
  } else {
    q = vec2f(v, params.resolution.y - x);
  }

  var ndc = (q / params.resolution) * 2.0 - 1.0;
  ndc.y = -ndc.y;
  let w = (params.focal - z) / params.focal;
  let depth = clamp(0.5 - z / (2.0 * max(params.focal - z, 1e-3)), 0.0, 1.0);
  out.position = vec4f(ndc, depth * w, w);
  return out;
}

@fragment fn fs_main(in: VSOut) -> @location(0) vec4f {
  let uv = clamp(in.uv, vec2f(0.001), vec2f(params.maxX - 0.001, 0.999));
  let tex = textureSampleLevel(uContent, uSampler, uv, 0.0);
  let sh = 1.0 - clamp(params.shade, 0.0, 1.0) * 0.7 * pow(max(in.shade, 0.0), 1.3);
  let du = max(in.sidePos.x, 0.0);
  let line = exp(-du / 2.5) + exp(-du / 18.0) * 0.25;
  let dv = (in.sidePos.y - params.pointer.y) / max(params.cross * 0.45, 1.0);
  let prox = clamp(1.0 - params.pointer.x / max(params.span, 1.0), 0.0, 1.0);
  let shine = params.shine * line * exp(-dv * dv) * prox * prox;
  let rgb = mix(tex.rgb * sh, params.shineColor, clamp(shine, 0.0, 1.0));
  return vec4f(rgb * tex.a, tex.a);
}`;

const COMPOSITE_SHADER = /* wgsl */ `
@group(0) @binding(0) var uScene: texture_2d<f32>;
@group(0) @binding(1) var uSampler: sampler;

@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  return textureSampleLevel(uScene, uSampler, uv, 0.0);
}`;

export function supportsHtmlInCanvas(): boolean {
  if (typeof document === "undefined") return false;
  const probe = document.createElement("canvas") as PaintableCanvas;
  const ctx = probe.getContext("2d") as ElementImageContext | null;
  return Boolean(
    ctx &&
      typeof ctx.drawElementImage === "function" &&
      typeof probe.requestPaint === "function",
  );
}

export function supportsWebGPU(): boolean {
  return (
    typeof navigator !== "undefined" &&
    Boolean((navigator as Navigator & { gpu?: unknown }).gpu)
  );
}

let sharedGpu: Promise<Gpu> | null = null;

function acquireGpu(): Promise<Gpu> {
  if (!sharedGpu) {
    sharedGpu = init().catch((error) => {
      sharedGpu = null;
      throw error;
    });
  }
  return sharedGpu;
}

export function createPeel(
  elements: PeelElements,
  options: PeelOptions = {},
): PeelInstance | null {
  if (!supportsWebGPU()) return null;
  const config = { ...DEFAULTS, ...options };
  const { source, content, output, under } = elements;

  const sourceCtx = source.getContext("2d") as ElementImageContext | null;
  const paintable = source as PaintableCanvas;
  const htmlInCanvas = Boolean(
    sourceCtx &&
      typeof sourceCtx.drawElementImage === "function" &&
      typeof paintable.requestPaint === "function",
  );

  if (htmlInCanvas) prepareHtmlInCanvas(source, content);

  let gpu: Gpu | null = null;
  let screen: Surface | null = null;
  let scene: Target | null = null;
  let sheetDraw: Draw | null = null;
  let sheetGeometry: Geometry | null = null;
  let compositeFx: Effect | null = null;
  let contentTexture: Texture | null = null;
  let fallback2d: CanvasRenderingContext2D | null = null;
  let contentDirty = false;
  let contentMaxX = 1;
  let hasTexture = false;
  let wake = () => {};
  let capture = () => {};

  if (under && htmlInCanvas) under.style.visibility = "hidden";

  if (htmlInCanvas) {
    paintable.onpaint = () => capture();
  }

  function syncCanvasSize() {
    const dpr = getCanvasPixelRatio(output);
    const width = Math.max(1, Math.round(output.clientWidth * dpr));
    const height = Math.max(1, Math.round(output.clientHeight * dpr));
    if (screen) {
      const [w, h] = screen.size;
      if (w !== width || h !== height) screen.resize([width, height]);
    } else if (output.width !== width || output.height !== height) {
      output.width = width;
      output.height = height;
    }
    if (scene) {
      const [w, h] = scene.size;
      if (w !== width || h !== height) scene.resize([width, height]);
    }
    contentMaxX = Math.min(
      1,
      Math.max(0.05, content.clientWidth / Math.max(output.clientWidth, 1)),
    );
    if (htmlInCanvas) {
      const sourceWidth = Math.max(1, Math.round(source.clientWidth * dpr));
      const sourceHeight = Math.max(1, Math.round(source.clientHeight * dpr));
      if (source.width !== sourceWidth || source.height !== sourceHeight) {
        source.width = sourceWidth;
        source.height = sourceHeight;
      }
      paintable.requestPaint!();
    }
  }

  function ensureContentTexture(): Texture {
    const w = Math.max(1, source.width);
    const h = Math.max(1, source.height);
    if (
      !contentTexture ||
      contentTexture.size[0] !== w ||
      contentTexture.size[1] !== h
    ) {
      contentTexture?.destroy();
      contentTexture = gpu!.device.createTexture({
        kind: "2d",
        size: [w, h],
        format: "rgba8unorm",
        usage: ["texture_binding", "copy_dst", "render_attachment"],
        label: "peel.content",
      });
    }
    return contentTexture;
  }

  function uploadContent() {
    if (!htmlInCanvas || !contentDirty || !gpu) return;
    contentDirty = false;
    const texture = ensureContentTexture();
    gpu.gpu.queue.copyExternalImageToTexture(
      { source },
      { texture: texture.gpu },
      [source.width, source.height],
    );
    sourceCtx!.reset();
    sheetDraw?.set({ uContent: texture });
    hasTexture = true;
  }

  function renderFallback() {
    if (!fallback2d || !htmlInCanvas || !contentDirty) return;
    contentDirty = false;
    fallback2d.clearRect(0, 0, output.width, output.height);
    fallback2d.drawImage(source, 0, 0, output.width, output.height);
    if (under) under.style.visibility = "";
  }

  capture = () => {
    if (!htmlInCanvas) return;
    try {
      sourceCtx!.reset();
      drawHtmlInCanvas(source, sourceCtx!, content);
      contentDirty = true;
      wake();
    } catch {}
  };

  const peel = { a: 0, target: 0 };
  const FAR = 1e4;
  const pointer = { u: FAR, v: 0, su: FAR, sv: 0 };

  let shineRgb: [number, number, number] = [1, 1, 1];
  const probe = document.createElement("canvas");
  probe.width = probe.height = 1;
  const probeCtx = probe.getContext("2d", { willReadFrequently: true });

  function syncShineColor() {
    if (config.shineColor !== "auto") {
      shineRgb = config.shineColor;
      return;
    }
    let luminance = 1;
    if (probeCtx) {
      let el: Element | null = content;
      while (el) {
        const bg = getComputedStyle(el).backgroundColor;
        if (bg && bg !== "transparent") {
          probeCtx.clearRect(0, 0, 1, 1);
          probeCtx.fillStyle = bg;
          probeCtx.fillRect(0, 0, 1, 1);
          const [r, g, b, a] = probeCtx.getImageData(0, 0, 1, 1).data;
          if (a > 0) {
            luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
            break;
          }
        }
        el = el.parentElement;
      }
    }
    shineRgb = luminance > 0.5 ? [0, 0, 0] : [1, 1, 1];
  }

  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let reducedMotion = motionQuery.matches;

  syncCanvasSize();
  syncShineColor();

  function render() {
    if (!gpu || !scene || !sheetDraw || !compositeFx || !screen) return;
    uploadContent();
    if (under && hasTexture && under.style.visibility === "hidden") {
      under.style.visibility = "";
    }
    const w = Math.max(output.clientWidth, 1);
    const h = Math.max(output.clientHeight, 1);
    const side = SIDE_INDEX[config.side] ?? 0;
    sheetDraw.set({
      params: {
        resolution: [w, h],
        side,
        peel: peel.a,
        reveal: Math.max(config.reveal, 0),
        curl: Math.max(config.curl, 1),
        bow: config.bow,
        focal: Math.max(config.perspective, 200),
        shade: config.shade,
        zone: Math.max(config.zone, 1),
        bulge: Math.max(config.bulge, 0),
        shine: Math.max(config.shine, 0),
        shineColor: shineRgb,
        cross: side < 1.5 ? h : w,
        span: config.shineDistance > 0 ? config.shineDistance : side < 1.5 ? w : h,
        pointer: [pointer.su, pointer.sv],
        maxX: contentMaxX,
      },
    });
    gpuFrame(gpu, (f) => {
      f.pass(
        { target: scene!, clear: [0, 0, 0, 0], clearDepth: 1 },
        sheetDraw!,
      );
      f.pass({ target: screen!, clear: [0, 0, 0, 0] }, compositeFx!);
    });
  }

  function syncContentEvents() {
    const A = peel.a;
    const R = Math.max(config.curl * A, 0.001);
    const c = A * config.reveal + R + Math.max(config.bulge, 0) * A;
    const tailEnd = Math.max(c, 2 * c - Math.PI * R);
    const blocked = A > 0.02 && pointer.u < tailEnd;
    const next = blocked ? "none" : "auto";
    if (content.style.pointerEvents !== next) {
      content.style.pointerEvents = next;
    }
  }

  let raf = 0;
  let lastTime = performance.now();
  let destroyed = false;
  let running = false;
  let visible = true;

  function updateTarget() {
    if (config.disableHover) return;
    if (config.mode === "hover") {
      const open = peel.target > 0.5;
      const limit = open ? peel.a * config.reveal + config.zone : config.zone;
      peel.target = pointer.u < limit ? 1 : 0;
      return;
    }
    const span = Math.max(config.zone + peel.a * config.reveal, 1);
    peel.target = Math.min(1, Math.max(0, 1 - pointer.u / span));
  }

  function frame(now: number) {
    if (destroyed) return;
    if (!visible) {
      running = false;
      return;
    }
    if (fallback2d) {
      renderFallback();
      running = false;
      return;
    }
    if (!gpu) {
      running = false;
      return;
    }
    const delta = Math.min((now - lastTime) / 1000, 1 / 30);
    lastTime = now;
    const tau = Math.max(config.smoothing, 1e-4);
    const k = reducedMotion ? 1 : 1 - Math.exp(-delta / tau);
    const kp = reducedMotion ? 1 : 1 - Math.exp(-delta / (tau * 0.45));
    pointer.su += (pointer.u - pointer.su) * kp;
    pointer.sv += (pointer.v - pointer.sv) * kp;
    updateTarget();
    peel.a += (peel.target - peel.a) * k;
    syncContentEvents();
    render();
    const settle = 0.5 / Math.max(config.reveal + config.curl, 1);
    if (
      !contentDirty &&
      Math.abs(peel.target - peel.a) < settle &&
      Math.abs(pointer.u - pointer.su) < 0.5 &&
      Math.abs(pointer.v - pointer.sv) < 0.5
    ) {
      peel.a = peel.target;
      pointer.su = pointer.u;
      pointer.sv = pointer.v;
      running = false;
      return;
    }
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (destroyed || running || !visible) return;
    running = true;
    lastTime = performance.now();
    raf = requestAnimationFrame(frame);
  }

  wake = start;

  acquireGpu()
    .then((device) => {
      if (destroyed) return;
      gpu = device;
      screen = surface(gpu, output, {
        autoResize: false,
        alphaMode: "premultiplied",
        label: "peel",
      });
      scene = target(gpu, {
        size: [Math.max(1, output.width), Math.max(1, output.height)],
        format: "rgba8unorm",
        depth: "depth24plus",
        clearColor: [0, 0, 0, 0],
        label: "peel.scene",
      });
      const gridVerts = new Float32Array((SEG + 1) * (SEG + 1) * 2);
      for (let y = 0; y <= SEG; y++) {
        for (let x = 0; x <= SEG; x++) {
          const i = (y * (SEG + 1) + x) * 2;
          gridVerts[i] = x / SEG;
          gridVerts[i + 1] = y / SEG;
        }
      }
      const gridIndices = new Uint32Array(SEG * SEG * 6);
      let offset = 0;
      for (let y = 0; y < SEG; y++) {
        for (let x = 0; x < SEG; x++) {
          const a = y * (SEG + 1) + x;
          const b = a + 1;
          const c = a + SEG + 1;
          const d = c + 1;
          gridIndices[offset++] = a;
          gridIndices[offset++] = c;
          gridIndices[offset++] = b;
          gridIndices[offset++] = b;
          gridIndices[offset++] = c;
          gridIndices[offset++] = d;
        }
      }
      sheetGeometry = geometry(gpu, {
        buffers: [{ data: gridVerts, attributes: { aGrid: "float32x2" } }],
        indices: gridIndices,
        topology: "triangle-list",
        label: "peel.grid",
      });
      const linear = sampler(gpu, {
        minFilter: "linear",
        magFilter: "linear",
        addressModeU: "clamp-to-edge",
        addressModeV: "clamp-to-edge",
      });
      sheetDraw = draw(gpu, {
        shader: SHEET_SHADER as unknown as ShaderSource,
        geometry: sheetGeometry,
        blend: "premultiplied",
        depth: { compare: "less-equal", write: true },
        set: { uSampler: linear, uContent: ensureContentTexture() },
        label: "peel.sheet",
      });
      compositeFx = effect(gpu, COMPOSITE_SHADER as unknown as ShaderSource, {
        blend: "premultiplied",
        set: { uSampler: linear, uScene: scene },
        label: "peel.composite",
      });
      syncCanvasSize();
      start();
    })
    .catch((error) => {
      if (destroyed) return;
      console.warn("Peel: WebGPU fallback mode active.", error);
      fallback2d = output.getContext("2d");
      contentDirty = true;
      start();
    });

  function onMotionChange() {
    reducedMotion = motionQuery.matches;
    start();
  }
  motionQuery.addEventListener("change", onMotionChange);

  let themeTimer = 0;
  function onThemeShift() {
    syncShineColor();
    start();
    window.clearTimeout(themeTimer);
    themeTimer = window.setTimeout(() => {
      syncShineColor();
      start();
    }, 300);
  }

  const themeObserver = new MutationObserver(onThemeShift);
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class", "style", "data-theme"],
  });
  const schemeQuery = window.matchMedia("(prefers-color-scheme: dark)");
  schemeQuery.addEventListener("change", onThemeShift);

  const observer = createCanvasResizeObserver(() => {
    syncCanvasSize();
    start();
  });
  observer.observe(output);
  observer.observe(content);

  const intersection = new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1]?.isIntersecting ?? true;
    if (visible) start();
  });
  intersection.observe(output);

  const listenTarget = output.parentElement ?? output;

  function sideDistance(x: number, y: number, rect: DOMRect): number {
    if (config.side === "right") return rect.width - x;
    if (config.side === "top") return y;
    if (config.side === "bottom") return rect.height - y;
    return x;
  }

  const rectCache = createRectCache(output);

  function onPointerMove(event: PointerEvent) {
    if (!htmlInCanvas || config.disableHover) return;
    const rect = rectCache.current;
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    pointer.u = sideDistance(x, y, rect);
    pointer.v = config.side === "top" || config.side === "bottom" ? x : y;
    updateTarget();
    start();
  }

  function onPointerLeave() {
    if (config.disableHover) return;
    pointer.u = FAR;
    peel.target = 0;
    start();
  }

  listenTarget.addEventListener("pointermove", onPointerMove, { passive: true });
  listenTarget.addEventListener("pointerleave", onPointerLeave, { passive: true });

  return {
    setOptions(next) {
      if (
        !Object.entries(next).some(
          ([key, value]) => config[key as keyof PeelOptions] !== value,
        )
      )
        return;
      Object.assign(config, next);
      syncShineColor();
      start();
    },
    setPeelProgress(prog: number) {
      peel.target = Math.max(0, Math.min(1, prog));
      peel.a = peel.target;
      start();
    },
    resize() {
      syncCanvasSize();
      start();
    },
    destroy() {
      destroyed = true;
      rectCache.destroy();
      cancelAnimationFrame(raf);
      observer.disconnect();
      intersection.disconnect();
      themeObserver.disconnect();
      schemeQuery.removeEventListener("change", onThemeShift);
      window.clearTimeout(themeTimer);
      motionQuery.removeEventListener("change", onMotionChange);
      listenTarget.removeEventListener("pointermove", onPointerMove);
      listenTarget.removeEventListener("pointerleave", onPointerLeave);
      content.style.pointerEvents = "";
      if (under) under.style.visibility = "";
      contentTexture?.destroy();
      sheetGeometry?.destroy();
      (scene as unknown as { destroy?: () => void } | null)?.destroy?.();
      screen?.dispose();
      if (htmlInCanvas) paintable.onpaint = null;
    },
  };
}

export interface PeelProps extends PeelOptions {
  children: ReactNode;
  under?: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  /** Programmatic page flip control triggered via buttons */
  isFlipping?: boolean;
  flipDirection?: "next" | "prev";
  flipDuration?: number;
  onFlipComplete?: () => void;
}

const emptySubscribe = () => () => {};

export function Peel({
  children,
  under,
  className,
  style,
  isFlipping = false,
  flipDirection = "next",
  flipDuration = 950,
  onFlipComplete,
  ...options
}: PeelProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sourceRef = useRef<HTMLCanvasElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const outputRef = useRef<HTMLCanvasElement>(null);
  const underRef = useRef<HTMLDivElement>(null);
  const instanceRef = useRef<PeelInstance | null>(null);
  const [initialOptions] = useState(options);
  const [failed, setFailed] = useState(false);

  // Smooth flip progress (0 to 1) with cubic easing
  const [peelProgress, setPeelProgress] = useState<number>(0);
  const animFrameRef = useRef<number | null>(null);

  // Configuration values based on API reference
  const disableHover = options.disableHover !== undefined ? options.disableHover : true;
  const perspective = options.perspective || 2600;
  const curl = options.curl || 300;
  const bow = options.bow ?? 75;
  const shade = options.shade ?? 0.28;
  const shine = options.shine ?? 1;

  const supported = useSyncExternalStore(
    emptySubscribe,
    supportsHtmlInCanvas,
    () => false,
  );
  const native = supported && !failed;

  // Native WebGPU initialization (if browser supports HTML-in-Canvas)
  useEffect(() => {
    if (!native) return;
    const source = sourceRef.current;
    const content = contentRef.current;
    const output = outputRef.current;
    if (!source || !content || !output) return;
    instanceRef.current = createPeel(
      { source, content, output, under: underRef.current ?? undefined },
      { ...initialOptions, disableHover },
    );
    if (!instanceRef.current) setFailed(true);
    return () => {
      instanceRef.current?.destroy();
      instanceRef.current = null;
    };
  }, [initialOptions, native, disableHover]);

  useEffect(() => {
    if (instanceRef.current) {
      instanceRef.current.setOptions({ ...options, disableHover });
    }
  });

  // SMOOTH PHYSICAL PAGE TURN ANIMATION (Progress 0 -> 1)
  useEffect(() => {
    if (!isFlipping) {
      setPeelProgress(0);
      instanceRef.current?.setPeelProgress?.(0);
      return;
    }

    let startTime: number | null = null;
    const duration = flipDuration;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const rawT = Math.min(1, elapsed / duration);

      // Organic smooth quintic easing curve: accelerates naturally like a turned sheet of paper
      const eased = rawT < 0.5
        ? 16 * Math.pow(rawT, 5)
        : 1 - Math.pow(-2 * rawT + 2, 5) / 2;

      setPeelProgress(eased);
      instanceRef.current?.setPeelProgress?.(eased);

      if (rawT < 1) {
        animFrameRef.current = requestAnimationFrame(step);
      } else {
        setPeelProgress(1);
        instanceRef.current?.setPeelProgress?.(1);
        if (onFlipComplete) {
          onFlipComplete();
        }
      }
    };

    animFrameRef.current = requestAnimationFrame(step);

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = null;
      }
    };
  }, [isFlipping, flipDuration, onFlipComplete]);

  // Visual parameters derived from peel progress
  const isTurning = isFlipping && peelProgress > 0.001;
  const p = peelProgress;

  // Turn angle (0deg to -180deg for next, 0deg to 180deg for prev)
  const turnAngle = flipDirection === "next" ? -(p * 180) : p * 180;
  const isPastHalfway = p >= 0.5;

  // The fold line position across width (0% to 100%)
  const foldPosPercent = flipDirection === "next" ? (1 - p) * 100 : p * 100;
  const cylinderWidth = Math.min(140, Math.max(45, (curl * 0.35) * (1 - Math.abs(p - 0.5) * 1.4)));

  return (
    <div
      ref={containerRef}
      className={`relative w-full ${className || ""}`}
      style={{
        perspective: `${perspective}px`,
        transformStyle: "preserve-3d",
        ...style,
      }}
    >
      {/* 1. UNDER LAYER (Destination Page - Rock-Solid & Stable Underneath) */}
      <div
        ref={underRef}
        className="w-full absolute inset-0 z-0 overflow-hidden"
        style={{
          visibility: isTurning || native ? "visible" : "hidden",
          pointerEvents: isTurning ? "none" : "auto",
        }}
      >
        {under}

        {/* Ambient Page Drop Shadow (fades away smoothly as turning leaf lifts off) */}
        {isTurning && (
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-75"
            style={{
              backgroundColor: "rgba(0,0,0,1)",
              opacity: (1 - p) * 0.28 * shade,
            }}
          />
        )}
      </div>

      {/* 2. WEBGPU SOURCE CANVAS (If experimental html-in-canvas supported) */}
      {native && (
        <canvas
          ref={sourceRef}
          // @ts-expect-error experimental html-in-canvas attribute
          layoutsubtree="true"
          suppressHydrationWarning
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
          }}
        >
          <div
            ref={contentRef}
            style={{
              position: "relative",
              width: "100%",
              height: "100%",
              overflow: "hidden",
              pointerEvents: "auto",
            }}
          >
            {children}
          </div>
        </canvas>
      )}

      {/* 3. PHYSICAL 3D TURNING LEAF (Smooth 3D Book Page Curl) */}
      <div
        ref={contentRef}
        className="relative w-full z-10"
        style={{
          transformOrigin: flipDirection === "next" ? "left center" : "right center",
          transformStyle: "preserve-3d",
          transform: isTurning
            ? `rotateY(${turnAngle.toFixed(2)}deg) skewY(${flipDirection === "next" ? (Math.sin(p * Math.PI) * (bow / 25)).toFixed(2) : -(Math.sin(p * Math.PI) * (bow / 25)).toFixed(2)}deg)`
            : "none",
          opacity: isTurning && p > 0.98 ? (1 - (p - 0.98) / 0.02) : 1,
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
          transition: "none",
          boxShadow: isTurning
            ? flipDirection === "next"
              ? `-24px 0px 50px rgba(0,0,0,${((1 - p) * 0.45 * shade).toFixed(2)})`
              : `24px 0px 50px rgba(0,0,0,${((1 - p) * 0.45 * shade).toFixed(2)})`
            : "none",
        }}
      >
        {children}

        {/* Dynamic Curvature Shading on the Front Leaf */}
        {isTurning && !isPastHalfway && (
          <div
            className="absolute inset-0 pointer-events-none rounded-2xl"
            style={{
              background:
                flipDirection === "next"
                  ? `linear-gradient(to right, rgba(0,0,0,0.02) 0%, rgba(0,0,0,${(p * 0.35 * shade).toFixed(2)}) 70%, rgba(0,0,0,${(p * 0.55 * shade).toFixed(2)}) 100%)`
                  : `linear-gradient(to left, rgba(0,0,0,0.02) 0%, rgba(0,0,0,${(p * 0.35 * shade).toFixed(2)}) 70%, rgba(0,0,0,${(p * 0.55 * shade).toFixed(2)}) 100%)`,
            }}
          />
        )}
      </div>

      {/* 4. REALISTIC PHYSICAL PAPER BACK (Appears as page turns past 90 degrees) */}
      {isTurning && isPastHalfway && !native && (
        <div
          className="w-full absolute inset-0 z-10 pointer-events-none rounded-2xl overflow-hidden border-2 border-black/80"
          style={{
            transformOrigin: flipDirection === "next" ? "left center" : "right center",
            transform: `rotateY(${(turnAngle + 180).toFixed(2)}deg)`,
            background:
              flipDirection === "next"
                ? "linear-gradient(to left, #f7f4ed 0%, #f1ece1 70%, #e5dece 100%)"
                : "linear-gradient(to right, #f7f4ed 0%, #f1ece1 70%, #e5dece 100%)",
            boxShadow: "0 10px 30px rgba(0,0,0,0.18)",
            opacity: p > 0.98 ? (1 - (p - 0.98) / 0.02) : 1,
          }}
        >
          {/* Subtle paper watermark texture & spine gutter line */}
          <div className="w-full h-full opacity-35 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]" />
          <div
            className={`absolute top-0 bottom-0 w-8 pointer-events-none opacity-40 bg-gradient-to-r from-black/25 to-transparent ${
              flipDirection === "next" ? "left-0" : "right-0 rotate-180"
            }`}
          />
        </div>
      )}

      {/* 5. 3D CYLINDRICAL CURL FLAP & SPECULAR SPINE HIGHLIGHT */}
      {isTurning && !native && (
        <div
          className="absolute top-0 bottom-0 pointer-events-none z-20"
          style={{
            right: flipDirection === "next" ? `calc(${100 - foldPosPercent}% - ${cylinderWidth / 2}px)` : "auto",
            left: flipDirection === "prev" ? `calc(${foldPosPercent}% - ${cylinderWidth / 2}px)` : "auto",
            width: `${cylinderWidth}px`,
            background:
              flipDirection === "next"
                ? "linear-gradient(to right, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.06) 20%, #faf8f5 55%, #ece7dc 85%, rgba(0,0,0,0.28) 100%)"
                : "linear-gradient(to left, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.06) 20%, #faf8f5 55%, #ece7dc 85%, rgba(0,0,0,0.28) 100%)",
            boxShadow:
              flipDirection === "next"
                ? "-16px 0 35px rgba(0,0,0,0.40), 8px 0 20px rgba(0,0,0,0.15)"
                : "16px 0 35px rgba(0,0,0,0.40), -8px 0 20px rgba(0,0,0,0.15)",
            transform: `perspective(${perspective}px) rotateY(${flipDirection === "next" ? -24 : 24}deg)`,
            transformOrigin: flipDirection === "next" ? "left center" : "right center",
            opacity: p > 0.96 ? (1 - (p - 0.96) / 0.04) : 1,
          }}
        >
          {/* Specular sheen riding along the curl crest */}
          {shine > 0 && (
            <div
              className="w-full h-full absolute opacity-80 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.95) 50%, rgba(255,255,255,0.4) 100%)",
              }}
            />
          )}

          {/* Paper spine crease */}
          <div className="w-[1.5px] h-full mx-auto bg-black/35 opacity-70" />
        </div>
      )}

      {/* 6. WEBGPU OUTPUT CANVAS (Active if native experimental API is present) */}
      {native && (
        <canvas
          ref={outputRef}
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
          }}
        />
      )}
    </div>
  );
}

export default Peel;
