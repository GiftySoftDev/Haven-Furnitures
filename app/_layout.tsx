import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from "@expo-google-fonts/inter";
import { Stack } from "expo-router/js-stack";
import { useEffect, useState } from "react";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StoreProvider } from "../src/store";
import { preloadAssets } from "../src/preload";
import { C } from "../src/theme";
import { dissolve } from "../src/transitions";

export default function RootLayout() {
  const [loaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });
  const [imagesReady, setImagesReady] = useState(false);
  useEffect(() => {
    // Never block the app on a failed download; the images just load normally
    preloadAssets()
      .catch(() => {})
      .finally(() => setImagesReady(true));
  }, []);
  if (!loaded || !imagesReady) return null;
  return (
    <SafeAreaProvider>
      <StoreProvider>
        <StatusBar style="dark" />
        {/* On wide web screens the app stays a centred phone-width column */}
        <View style={{ flex: 1, backgroundColor: "#E5E5E5" }}>
          <View
            style={{
              flex: 1,
              width: "100%",
              maxWidth: 500,
              alignSelf: "center",
              backgroundColor: C.bg,
            }}
          >
            <Stack screenOptions={dissolve} />
          </View>
        </View>
      </StoreProvider>
    </SafeAreaProvider>
  );
}
