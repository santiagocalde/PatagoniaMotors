/**
 * Spring presets cinematográficos. Cero ease lineal.
 * Uso: <motion.div transition={spring.cinematic} />
 */
export const spring = {
  cinematic: { type: "spring" as const, stiffness: 100, damping: 20, mass: 1 },
  snappy: { type: "spring" as const, stiffness: 380, damping: 28, mass: 0.8 },
  gentle: { type: "spring" as const, stiffness: 60, damping: 18, mass: 1 },
  bouncy: { type: "spring" as const, stiffness: 220, damping: 14, mass: 0.9 },
};
