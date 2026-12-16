import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useViewport } from "../src/components/PhoneFrame";
import { Button } from "../src/components/ui";
import { images } from "../src/data";

export default function Welcome() {
  const router = useRouter();
  const { top, bottom } = useSafeAreaInsets();
  const viewport = useViewport();
  const w = Math.min(viewport.width, 500);
  const h = viewport.height;

  const padTop = Math.max(top, 16);
  const padBottom = Math.max(bottom, 16) + 16;
  const logoH = Math.min(180, Math.max(110, h * 0.2));
  const logoW = Math.min(272, w * 0.72);

  // Available vertical band between logo and bottom button, while preserving large hero feel
  const availableBand = Math.max(220, h - padTop - padBottom - logoH - 80);
  const hero = Math.min(w * 1.5, Math.max(w * 1.05, availableBand * 1.15));

  return (
    <LinearGradient
      colors={["#F2F2F2", "#B1B1B1"]}
      style={{
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: padTop,
        paddingBottom: padBottom,
        justifyContent: "space-between",
        overflow: "hidden",
      }}
    >
      <View style={{ alignItems: "center", zIndex: 2 }}>
        <Image
          source={images.logo}
          contentFit="contain"
          priority="high"
          style={{ width: logoW, height: logoH }}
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
          zIndex: 1,
        }}
      >
        <Image
          source={images.hero}
          contentFit="contain"
          priority="high"
          style={{
            width: hero,
            height: hero,
            transform: [{ translateX: hero * 0.21 }, { translateY: hero * 0.015 }],
          }}
        />
      </View>
      <View style={{ zIndex: 2 }}>
        <Button onPress={() => router.push("/home")}>Get Started</Button>
      </View>
    </LinearGradient>
  );
}
