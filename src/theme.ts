export const C = {
  bg: "#F2F2F2",
  ink: "#202020",
  mute: "#787878",
  soft: "#B1B1B1",
  white: "#fff",
  red: "#E5484D",
};
export const F = {
  r: "Inter_400Regular",
  m: "Inter_500Medium",
  s: "Inter_600SemiBold",
  b: "Inter_700Bold",
};
export const shadow = {
  shadowColor: "#000",
  shadowOpacity: 0.12,
  shadowRadius: 16,
  shadowOffset: { width: 0, height: 8 },
  elevation: 6,
} as const;
export const money = (n: number) => `$${n.toFixed(2)}`;
