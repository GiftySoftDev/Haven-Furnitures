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

export default function Details() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const p = getProduct(id);
  const router = useRouter();
  const { add } = useStore();
  const [qty, setQty] = useState(1);
  const [color, setColor] = useState(colors[0].name);
  const { bottom } = useSafeAreaInsets();

  const { height } = useViewport();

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
    <Screen bottom={Math.max(30, bottom + 24)}>
      <View
        style={{
          height: height * 0.56,
          position: "relative",
          marginTop: -24,
          overflow: "visible",
        }}
      >
        {/* Background card */}
        <LinearGradient
          colors={["#E8E8E8", "#B1B1B1"]}
          style={{
            position: "absolute",
            top: -10,
            alignSelf: "center",
            width: "52%",
            height: height * 0.55,
            borderBottomLeftRadius: 24,
            borderBottomRightRadius: 24,
            overflow: "visible",
          }}
        />

        {/* image */}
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
            top: 30,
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
          marginTop: 10,
        }}
      >
        <Text
          accessibilityRole="header"
          style={{ flex: 1, fontFamily: F.s, fontSize: 22, color: C.ink }}
        >
          {p.name}
        </Text>
        <Stepper value={qty} onChange={setQty} />
      </View>
      <Text
        style={{
          marginTop: 12,
          fontFamily: F.r,
          fontSize: 14,
          lineHeight: 22,
          color: C.mute,
        }}
      >
        {p.description}
      </Text>
      <Text
        accessibilityRole="header"
        style={{ marginTop: 20, fontFamily: F.s, fontSize: 20, color: C.ink }}
      >
        Colors
      </Text>
      <View
        accessibilityRole="radiogroup"
        style={{ flexDirection: "row", gap: 14, marginTop: 12 }}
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
                width: 40,
                height: 40,
                borderRadius: 20,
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
                  borderRadius: 20,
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
          paddingTop: 32,
          flexDirection: "row",
          alignItems: "center",
          gap: 24,
        }}
      >
        <View>
          <Text style={{ fontFamily: F.r, fontSize: 16, color: C.mute }}>Price</Text>
          <Text style={{ fontFamily: F.b, fontSize: 24, color: C.ink }}>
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
