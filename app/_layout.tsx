import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  useFonts,
} from "@expo-google-fonts/inter";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StoreProvider } from "../src/store";
import { C } from "../src/theme";

export default function RootLayout() {
  const [loaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });
  if (!loaded) return null;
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
            <Stack
              screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: C.bg },
              }}
            />
          </View>
        </View>
      </StoreProvider>
    </SafeAreaProvider>
  );
}
