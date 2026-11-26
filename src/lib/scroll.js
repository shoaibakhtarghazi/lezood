// Shared handle to the Lenis instance (created in SmoothScroll, used by anchors and page code).
let lenis = null;

export const getLenis = () => lenis;
export const setLenis = (instance) => {
  lenis = instance;
};
