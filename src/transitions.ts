import type { StackNavigationOptions } from "expo-router/js-stack";
import { Easing } from "react-native";
import { C } from "./theme";

/**
 * Matches the Figma prototype: every screen change is a short dissolve
 * (about 300 ms, ease-out), with no sliding. Going back plays the same fade in reverse.
 */
export const DISSOLVE_MS = 300;

const spec = {
  animation: "timing",
  config: { duration: DISSOLVE_MS, easing: Easing.out(Easing.cubic) },
} as const;

export const dissolve: StackNavigationOptions = {
  headerShown: false,
  animation: "fade",
  gestureEnabled: false,
  cardStyle: { backgroundColor: C.bg },
  transitionSpec: { open: spec, close: spec },
  cardStyleInterpolator: ({ current }) => ({
    cardStyle: { opacity: current.progress },
  }),
};
