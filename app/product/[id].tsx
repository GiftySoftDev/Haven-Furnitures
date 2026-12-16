import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useViewport } from "../../src/components/PhoneFrame";
import {
  Button,
  Empty,
  Header,
  HeartButton,
  Screen,
  Stepper,
} from "../../src/components/ui";
import { colors, getProduct } from "../../src/data";
import { useStore } from "../../src/store";
import { C, F, money, shadow } from "../../src/theme";

// Mobile breakpoints (excludes tablets/desktops by capping at 480px)
const MOBILE_MAX_WIDTH = 480;

type MobileSize = "xs" | "sm" | "md" | "lg";

type DetailsLayoutConfig = {
  cardWidthPct: `${number}%`;
  heroStageRatio: number;
  cardRatio: number;
  titleSize: number;
  descSize: number;
  descLineHeight: number;
  descLines: number;
  swatchSize: number;
  sectionGap: number;
  footerTopPad: number;
};

const DETAILS_LAYOUT_BY_SIZE: Record<MobileSize, DetailsLayoutConfig> = {
  xs: {
    cardWidthPct: "58%",
    heroStageRatio: 0.52,
    cardRatio: 0.51,
    titleSize: 19,
    descSize: 13,
    descLineHeight: 18,
    descLines: 2,
    swatchSize: 32,
    sectionGap: 10,
    footerTopPad: 12,
  },
  sm: {
    cardWidthPct: "56%",
    heroStageRatio: 0.54,
    cardRatio: 0.53,
    titleSize: 20,
    descSize: 13,
    descLineHeight: 18,
    descLines: 3,
    swatchSize: 34,
    sectionGap: 12,
    footerTopPad: 14,
  },
  md: {
    cardWidthPct: "54%",
    heroStageRatio: 0.56,
    cardRatio: 0.55,
    titleSize: 21,
    descSize: 14,
    descLineHeight: 19,
    descLines: 3,
    swatchSize: 36,
    sectionGap: 14,
    footerTopPad: 16,
  },
  lg: {
    cardWidthPct: "52%",
    heroStageRatio: 0.56,
    cardRatio: 0.55,
    titleSize: 22,
    descSize: 14,
    descLineHeight: 20,
    descLines: 3,
    swatchSize: 38,
    sectionGap: 16,
    footerTopPad: 20,
  },
};

function getMobileSize(width: number): MobileSize {
  if (width < 360) return "xs";
  if (width <= 375) return "sm";
  if (width < 414) return "md";
  return "lg";
}

export default function Details() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const p = getProduct(id);
  const router = useRouter();
  const { add } = useStore();
  const [qty, setQty] = useState(1);
  const [color, setColor] = useState(colors[0].name);
  const { top, bottom } = useSafeAreaInsets();

  const viewport = useViewport();
  const mobileW = Math.min(viewport.width, MOBILE_MAX_WIDTH);
  const height = viewport.height;

  const effectiveSize: MobileSize =
    height < 700 && getMobileSize(mobileW) !== "xs" ? "sm" : getMobileSize(mobileW);
  const layout = DETAILS_LAYOUT_BY_SIZE[effectiveSize];

  const topBleed = Math.max(top, 16) + 24;
  const headerTop = Math.max(top, 1) + 0;

  if (!p)
    return (
      <Empty
        title="We couldn’t find that piece"
        text="It may have been removed."
        cta="Back to home"
        href="/home"
      />
    );

  return (
    <Screen bottom={Math.max(16, bottom + 12)}>
      <View
        style={{
          height: height * layout.heroStageRatio,
          position: "relative",
          overflow: "visible",
        }}
      >
        {/* Background card extending all the way to the top edge */}
        <LinearGradient
          colors={["#E8E8E8", "#B1B1B1"]}
          style={{
            position: "absolute",
            top: -topBleed,
            alignSelf: "center",
            width: layout.cardWidthPct,
            height: height * layout.cardRatio + topBleed,
            borderBottomLeftRadius: 24,
            borderBottomRightRadius: 24,
            overflow: "visible",
          }}
        />

        {/* Product image (unchanged sizing and placement) */}
        <Image
          source={p.img.lg}
          contentFit="contain"
          priority="high"
          accessibilityLabel={p.name}
          style={{
            position: "absolute",
            width: "90%",
            height: height * 0.5,
            alignSelf: "center",
            top: height * 0.07,
            zIndex: 2,
          }}
        />

        {/* Header on top of the image background */}
        <View
          style={{
            position: "absolute",
            top: headerTop,
            left: 0,
            right: 0,
            zIndex: 3,
          }}
        >
          <Header title="Details" right={<HeartButton id={p.id} />} />
        </View>
      </View>

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          marginTop: 6,
        }}
      >
        <Text
          numberOfLines={1}
          accessibilityRole="header"
          style={{
            flex: 1,
            fontFamily: F.s,
            fontSize: layout.titleSize,
            color: C.ink,
          }}
        >
          {p.name}
        </Text>
        <Stepper value={qty} onChange={setQty} />
      </View>

      <Text
        numberOfLines={layout.descLines}
        style={{
          marginTop: 6,
          fontFamily: F.r,
          fontSize: layout.descSize,
          lineHeight: layout.descLineHeight,
          color: C.mute,
        }}
      >
        {p.description}
      </Text>

      <Text
        accessibilityRole="header"
        style={{
          marginTop: layout.sectionGap,
          fontFamily: F.s,
          fontSize: 18,
          color: C.ink,
        }}
      >
        Colors
      </Text>

      <View
        accessibilityRole="radiogroup"
        style={{ flexDirection: "row", gap: 12, marginTop: 8 }}
      >
        {colors.map((c) => {
          const selected = color === c.name;

          return (
            <Pressable
              key={c.name}
              accessibilityRole="radio"
              accessibilityLabel={c.name}
              accessibilityState={{ checked: selected }}
              onPress={() => setColor(c.name)}
              style={{
                width: layout.swatchSize,
                height: layout.swatchSize,
                borderRadius: layout.swatchSize / 2,
                backgroundColor: "#fff",
                borderWidth: selected ? 2 : 0,
                borderColor: C.ink,
                alignItems: "center",
                justifyContent: "center",
                padding: selected ? 1.5 : 0,
                ...shadow,
              }}
            >
              <View
                style={{
                  flex: 1,
                  width: "100%",
                  borderRadius: layout.swatchSize / 2,
                  backgroundColor: c.hex,
                }}
              />
            </Pressable>
          );
        })}
      </View>

      <View
        style={{
          marginTop: "auto",
          paddingTop: layout.footerTopPad,
          flexDirection: "row",
          alignItems: "center",
          gap: 20,
        }}
      >
        <View>
          <Text style={{ fontFamily: F.r, fontSize: 14, color: C.mute }}>Price</Text>
          <Text style={{ fontFamily: F.b, fontSize: 22, color: C.ink }}>
            {money(p.price * qty)}
          </Text>
        </View>
        <Button
          style={{ flex: 1, width: "auto" }}
          onPress={() => {
            add(p.id, color, qty);
            router.push("/cart");
          }}
        >
          Buy Now
        </Button>
      </View>
    </Screen>
  );
}
