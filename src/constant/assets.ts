const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix public/ asset paths with basePath for subpath deployments (e.g. GitHub Pages). */
export const withBasePath = (path: string): string => {
  if (!BASE_PATH || !path.startsWith("/") || path.startsWith(`${BASE_PATH}/`)) {
    return path;
  }
  return `${BASE_PATH}${path}`;
};

export const ASSETS = {
  home: {
    hero: {
      avatarSmile: require("@/assets/images/home/hero/Character.png"),
    },
    myLatestProject: {
      rocket: require("@/assets/images/home/myLatestProject/rocket.webp"),
      suitcase: require("@/assets/images/home/myLatestProject/suitcase.webp"),
    },
  },
  decoratives: {
    quadrilateral: require("@/assets/images/decoratives/quadrilateral.webp"),
    triangle: require("@/assets/images/decoratives/triangle.webp"),
    twistedTorus: require("@/assets/images/decoratives/twisted-torus.webp"),
    zigZag: require("@/assets/images/decoratives/zig-zag.webp"),
    bulb: require("@/assets/images/decoratives/bulb.webp"),
    heart: require("@/assets/images/decoratives/heart.webp"),
    paintKit: require("@/assets/images/decoratives/paint-kit.webp"),
    teaCup: require("@/assets/images/decoratives/tea-cup.webp"),
  },
} as const;
