import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useViewport } from "../src/components/PhoneFrame";
import { Button } from "../src/components/ui";
import { images } from "../src/data";

// Mobile breakpoints (excludes tablets/desktops by capping at 480px)
const MOBILE_MAX_WIDTH = 480;

type MobileSize = "xs" | "sm" | "md" | "lg";

type HeroMobileConfig = {
  multiplier: number;
  bandMultiplier: number;
  translateXRatio: number;
  translateYRatio: number;
};

const HERO_CONFIG_BY_SIZE: Record<MobileSize, HeroMobileConfig> = {
  xs: {
    multiplier: 1.12,
    bandMultiplier: 1.25,
    translateXRatio: 0.4,
    translateYRatio: 0.02,
  },
  sm: {
    multiplier: 1.24,
    bandMultiplier: 1.28,
    translateXRatio: 0.27,
    translateYRatio: 0.02,
  },
  md: {
    multiplier: 1.4,
    bandMultiplier: 1.21,
    translateXRatio: 0.25,
    translateYRatio: 0.015,
  },
  lg: {
    multiplier: 1.5,
    bandMultiplier: 1.21,
    translateXRatio: 0.24,
    translateYRatio: 0.015,
  },
};

function getMobileSize(width: number): MobileSize {
  if (width < 360) return "xs"; // extra-small phones (e.g., 320px–359px)
  if (width <= 375) return "sm"; // compact phones (360px–375px)
  if (width < 414) return "md"; // standard phones (376px–413px)
  return "lg"; // large phones / Pro Max (414px–480px)
}

export default function Welcome() {
  const router = useRouter();
  const { top, bottom } = useSafeAreaInsets();
  const viewport = useViewport();

  // Cap to mobile range so tablets/desktops stay bounded
  const mobileW = Math.min(viewport.width, MOBILE_MAX_WIDTH);
  const h = viewport.height;
  const size = getMobileSize(mobileW);
  const heroConfig = HERO_CONFIG_BY_SIZE[size];

  const padTop = Math.max(top, 16);
  const padBottom = Math.max(bottom, 16) + 16;
  const logoH = Math.min(180, Math.max(110, h * 0.2));
  const logoW = Math.min(272, mobileW * 0.72);

  const availableBand = Math.max(200, h - padTop - padBottom - logoH - 80);
  const hero = Math.min(
    mobileW * heroConfig.multiplier,
    availableBand * heroConfig.bandMultiplier,
  );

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
            transform: [
              { translateX: hero * heroConfig.translateXRatio },
              { translateY: hero * heroConfig.translateYRatio },
            ],
          }}
        />
      </View>

      <View style={{ zIndex: 2 }}>
        <Button onPress={() => router.push("/home")}>Get Started</Button>
      </View>
    </LinearGradient>
  );
}
