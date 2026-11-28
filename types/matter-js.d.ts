declare module 'matter-js' {
  export const Engine: any;
  export const Render: any;
  export const Runner: any;
  export const Bodies: any;
  export const Composite: any;
  export const Composites: any;
  export const Constraint: any;
  export const Mouse: any;
  export const MouseConstraint: any;
  export const Events: any;
  export const Body: any;
  export const Vector: any;
  export const Vertices: any;
  export const World: any;

  const Matter: {
    Engine: any;
    Render: any;
    Runner: any;
    Bodies: any;
    Composite: any;
    Composites: any;
    Constraint: any;
    Mouse: any;
    MouseConstraint: any;
    Events: any;
    Body: any;
    Vector: any;
    Vertices: any;
    World: any;
    [key: string]: any;
  };

  export default Matter;
}

