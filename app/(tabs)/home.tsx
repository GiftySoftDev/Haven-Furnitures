import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useViewport } from "../../src/components/PhoneFrame";
import { Icon, IconButton, P, Screen } from "../../src/components/ui";
import { categories, images, popular } from "../../src/data";
import { useStore } from "../../src/store";
import { C, F, money, shadow } from "../../src/theme";

// Mobile breakpoints (excludes tablets/desktops by capping at 480px)
const MOBILE_MAX_WIDTH = 480;

type MobileSize = "xs" | "sm" | "md" | "lg";

type BannerMobileConfig = {
  width: number;
  height: number;
  right: number;
  bottom: number;
  scaleX: number;
  scaleY: number;
  paddingTop: number;
  paddingHorizontal: number;
};

const BANNER_CONFIG_BY_SIZE: Record<MobileSize, BannerMobileConfig> = {
  xs: {
    width: 196,
    height: 178,
    right: -18,
    bottom: -4,
    scaleX: -1.04,
    scaleY: 1.05,
    paddingTop: 12,
    paddingHorizontal: 16,
  },
  sm: {
    width: 218,
    height: 198,
    right: -20,
    bottom: -4,
    scaleX: -1.05,
    scaleY: 1.06,
    paddingTop: 16,
    paddingHorizontal: 18,
  },
  md: {
    width: 236,
    height: 214,
    right: -28,
    bottom: -5,
    scaleX: -1.054,
    scaleY: 1.065,
    paddingTop: 30,
    paddingHorizontal: 22,
  },
  lg: {
    width: 248,
    height: 224,
    right: -24,
    bottom: -5,
    scaleX: -1.054,
    scaleY: 1.065,
    paddingTop: 40,
    paddingHorizontal: 24,
  },
};

function getMobileSize(width: number): MobileSize {
  if (width < 360) return "xs";
  if (width <= 375) return "sm";
  if (width < 414) return "md";
  return "lg";
}

export default function Home() {
  const router = useRouter();
  const { add } = useStore();
  const [active, setActive] = useState(categories[0].id);

  const viewport = useViewport();
  const mobileW = Math.min(viewport.width, MOBILE_MAX_WIDTH);
  const banner = BANNER_CONFIG_BY_SIZE[getMobileSize(mobileW)];

  return (
    <Screen bottom={24}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center", gap: 14 }}>
          <Image
            source={images.avatar}
            style={{ width: 48, height: 48, borderRadius: 24 }}
            accessibilityLabel="Your profile photo"
          />
          <Text
            style={{
              fontFamily: F.s,
              fontSize: 14,
              lineHeight: 19,
              color: C.ink,
            }}
          >
            {"Discover Your\nFavourite Furniture"}
          </Text>
        </View>
        <IconButton
          size={32}
          label="Search furniture"
          onPress={() => router.push("/shop")}
        >
          <Icon d={P.search} size={18} />
        </IconButton>
      </View>

      <View style={{ marginTop: 24, paddingTop: banner.paddingTop }}>
        <LinearGradient
          colors={["#B1B1B1", "#E3E3E3"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{
            minHeight: 152,
            borderRadius: 24,
            paddingVertical: 24,
            paddingHorizontal: banner.paddingHorizontal,
            justifyContent: "center",
            ...shadow,
          }}
        >
          <View style={{ width: "55%", alignItems: "flex-start" }}>
            <Text style={{ fontFamily: F.s, fontSize: 14, color: C.ink }}>
              New Collection
            </Text>
            <Text
              style={{
                fontFamily: F.s,
                fontSize: 20,
                color: C.ink,
                marginTop: 2,
              }}
            >
              Minimal Sofa
            </Text>
            <Text
              style={{
                fontFamily: F.s,
                fontSize: 14,
                color: C.ink,
                marginTop: 4,
              }}
            >
              Get 20% Off
            </Text>
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push("/shop")}
              style={{
                marginTop: 8,
                backgroundColor: C.ink,
                borderRadius: 999,
                paddingHorizontal: 24,
                paddingVertical: 10,
                ...shadow,
              }}
            >
              <Text style={{ color: "#fff", fontFamily: F.m, fontSize: 12 }}>
                Shop Now
              </Text>
            </Pressable>
          </View>
        </LinearGradient>
        <Image
          source={images.banner}
          contentFit="contain"
          pointerEvents="none"
          style={{
            position: "absolute",
            right: banner.right,
            bottom: banner.bottom,
            width: banner.width,
            height: banner.height,
            transform: [{ scaleX: banner.scaleX }, { scaleY: banner.scaleY }],
          }}
        />
      </View>

      <View
        style={{
          marginTop: 28,
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text
          accessibilityRole="header"
          style={{ fontFamily: F.b, fontSize: 20, color: C.ink }}
        >
          Categories
        </Text>
        <Pressable onPress={() => router.push("/shop")}>
          <Text style={{ fontFamily: F.m, fontSize: 12, color: "#8C8C8C" }}>
            See more
          </Text>
        </Pressable>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginHorizontal: -20 }}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingVertical: 16,
          gap: 14,
          alignItems: "center",
        }}
      >
        {categories.map((c) => {
          const on = c.id === active;
          return (
            <Pressable
              key={c.id}
              accessibilityRole="button"
              accessibilityLabel={c.name}
              onPress={() => setActive(c.id)}
              style={{
                height: on ? 48 : 52,
                width: on ? undefined : 52,
                paddingHorizontal: on ? 10 : 0,
                flexDirection: "row",
                gap: 4,
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 999,
                backgroundColor: on ? C.ink : "#fff",
                ...shadow,
              }}
            >
              <Image
                source={on ? c.icon.light : c.icon.dark}
                contentFit="contain"
                style={{
                  width: on ? 56 : 54,
                  height: on ? 56 : 54,
                }}
              />
              {on && (
                <Text style={{ color: "#fff", fontFamily: F.m, fontSize: 16 }}>
                  {c.name}
                </Text>
              )}
            </Pressable>
          );
        })}
      </ScrollView>

      <Text
        accessibilityRole="header"
        style={{ fontFamily: F.b, fontSize: 20, color: C.ink, marginTop: 8 }}
      >
        Most Popular
      </Text>

      <View
        style={{ flexDirection: "row", gap: 16, alignItems: "flex-end", marginTop: -40 }}
      >
        {popular.map((p) => (
          <Link key={p.id} href={`/product/${p.id}`} asChild>
            <Pressable
              accessibilityRole="link"
              accessibilityLabel={p.name}
              style={{ flex: 1 }}
            >
              <View
                style={{
                  height: 230,
                  width: "100%",
                  zIndex: 2,
                  justifyContent: "flex-end",
                  alignItems: "center",
                }}
              >
                <Image
                  source={p.img.md}
                  contentFit="contain"
                  style={{
                    width: "122%",
                    height: 215,
                    transform: [
                      { translateY: p.imgOffsetY ?? 0 },
                      { scale: p.imgScale ?? 1 },
                    ],
                  }}
                />
              </View>

              <View
                style={{
                  marginTop: -120,
                  backgroundColor: "#fff",
                  borderRadius: 8,
                  padding: 16,
                  paddingTop: 150,
                  ...shadow,
                }}
              >
                <Text
                  numberOfLines={1}
                  style={{ fontFamily: F.s, fontSize: 16, color: C.ink }}
                >
                  {p.name}
                </Text>
                <Text
                  style={{ marginTop: 2, fontFamily: F.r, fontSize: 12, color: C.mute }}
                >
                  {p.subtitle}
                </Text>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: 3,
                  }}
                >
                  <Text style={{ fontFamily: F.b, fontSize: 14, color: C.ink }}>
                    {money(p.price)}
                  </Text>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Add ${p.name} to cart`}
                    onPress={(e) => {
                      e.stopPropagation();
                      e.preventDefault?.();
                      add(p.id, "Grey");
                    }}
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 18,
                      backgroundColor: C.ink,
                      alignItems: "center",
                      justifyContent: "center",
                      ...shadow,
                    }}
                  >
                    <Icon
                      d="M6.28 4.62H18.73C19.32 4.62 19.86 4.84 20.25 5.26C20.64 5.67 20.83 6.23 20.79 6.82L20.25 14.32C20.17 15.36 19.23 16.24 18.19 16.24H7.54C6.96 16.24 6.42 16.01 6.03 15.58C5.64 15.15 5.45 14.6 5.5 14.02L6.28 4.62ZM2 2H3.74C4.47 2 5.16 2.39 5.65 2.93L6.28 4.62M9 8H21M8.25 20.75A1.25 1.25 0 1 0 8.25 23.25A1.25 1.25 0 1 0 8.25 20.75ZM16.25 20.75A1.25 1.25 0 1 0 16.25 23.25A1.25 1.25 0 1 0 16.25 20.75Z"
                      size={16}
                      color="#fff"
                      stroke={1.8}
                    />
                  </Pressable>
                </View>
              </View>
            </Pressable>
          </Link>
        ))}
      </View>
    </Screen>
  );
}
