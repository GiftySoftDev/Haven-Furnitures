import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useWindowDimensions, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "../src/components/ui";
import { images } from "../src/data";

export default function Welcome() {
  const router = useRouter();
  const { top, bottom } = useSafeAreaInsets();
  const w = Math.min(useWindowDimensions().width, 500);
  const hero = w * 1.5;
  return (
    <LinearGradient
      colors={["#F2F2F2", "#B1B1B1"]}
      style={{
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: Math.max(top, 16) + 10,
        paddingBottom: Math.max(bottom, 16) + 16,
        justifyContent: "space-between",
        overflow: "hidden",
      }}
    >
      <View style={{ alignItems: "center", zIndex: 2 }}>
        <Image
          source={images.logo}
          contentFit="contain"
          priority="high"
          style={{ width: 272, height: 181 }}
          accessibilityLabel="Haven Furniture"
        />
      </View>
      <View
        pointerEvents="none"
        style={{
          position: "absolute",
          inset: 0,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Image
          source={images.hero}
          contentFit="contain"
          priority="high"
          style={{
            width: hero,
            height: hero,
            transform: [{ translateX: hero * 0.21 }, { translateY: hero * 0.035 }],
          }}
        />
      </View>
      <Button onPress={() => router.push("/home")}>Get Started</Button>
    </LinearGradient>
  );
}
