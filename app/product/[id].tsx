import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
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
    <Screen>
      <Header title="Details" right={<HeartButton id={p.id} />} />
      <LinearGradient
        colors={["#E8E8E8", "#B1B1B1"]}
        style={{
          width: "52%",
          height: 384,
          alignSelf: "center",
          marginTop: 16,
          borderRadius: 24,
        }}
      >
        <Image
          source={p.img.lg}
          contentFit="contain"
          priority="high"
          accessibilityLabel={p.name}
          style={{
            position: "absolute",
            left: "-45%",
            right: "-45%",
            top: "-8%",
            bottom: "-8%",
          }}
        />
      </LinearGradient>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          marginTop: 24,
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
        {colors.map((c) => (
          <Pressable
            key={c.name}
            accessibilityRole="radio"
            accessibilityLabel={c.name}
            accessibilityState={{ checked: color === c.name }}
            onPress={() => setColor(c.name)}
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: c.hex,
              borderWidth: color === c.name ? 2 : 0,
              borderColor: C.ink,
              ...shadow,
            }}
          />
        ))}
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
