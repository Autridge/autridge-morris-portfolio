export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const SPRING_GENTLE = {
  type: 'spring' as const,
  stiffness: 170,
  damping: 26,
  mass: 0.9,
};

export const SPRING_DOT = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 22,
};

export const SPRING_TIMELINE_SPINE = {
  stiffness: 115,
  damping: 26,
  restDelta: 0.001,
};

export const VIEWPORT_EDITORIAL = {
  once: true,
  amount: 0.14 as const,
};
