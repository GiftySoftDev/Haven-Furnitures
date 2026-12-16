import { Image } from "expo-image";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  Button,
  Empty,
  Header,
  Icon,
  IconButton,
  P,
  Stepper,
} from "../src/components/ui";
import { colors, getProduct } from "../src/data";
import { DELIVERY, DISCOUNT, useStore } from "../src/store";
import { C, F, money, shadow } from "../src/theme";

const Row = ({ label, value }: { label: string; value: string }) => (
  <View
    style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 4 }}
  >
    <Text style={{ fontFamily: F.r, fontSize: 16, color: C.mute }}>{label}</Text>
    <Text style={{ fontFamily: F.s, fontSize: 14, color: C.ink }}>{value}</Text>
  </View>
);

export default function Cart() {
  const router = useRouter();
  const { top, bottom } = useSafeAreaInsets();
  const { lines, subtotal, total, setQty, remove, clearCart } = useStore();
  const [menu, setMenu] = useState(false);
  const [ordered, setOrdered] = useState(false);

  if (ordered) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
          padding: 32,
        }}
      >
        <View
          style={{
            width: 64,
            height: 64,
            borderRadius: 32,
            backgroundColor: C.ink,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon d={P.check} size={32} color="#fff" stroke={2.2} />
        </View>
        <Text
          accessibilityRole="header"
          style={{ fontFamily: F.b, fontSize: 24, color: C.ink }}
        >
          Order placed
        </Text>
        <Text
          style={{ fontFamily: F.r, fontSize: 14, color: C.mute, textAlign: "center" }}
        >
          We’ll send delivery updates as soon as your furniture ships.
        </Text>
        <Button style={{ marginTop: 16 }} onPress={() => router.replace("/home")}>
          Back to home
        </Button>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <View
        style={{
          paddingTop: Math.max(top, 16) + 16,
          paddingHorizontal: 20,
          zIndex: 5,
          ...shadow,
        }}
      >
        <Header
          title="My Cart"
          right={
            <View>
              <IconButton label="Cart options" onPress={() => setMenu((m) => !m)}>
                <Icon d={P.dots} />
              </IconButton>
              {menu && (
                <Pressable
                  onPress={() => {
                    clearCart();
                    setMenu(false);
                  }}
                  style={{
                    position: "absolute",
                    top: 56,
                    right: 0,
                    backgroundColor: "#fff",
                    borderRadius: 16,
                    paddingHorizontal: 16,
                    paddingVertical: 12,
                    ...shadow,
                  }}
                >
                  <Text
                    style={{ fontFamily: F.m, fontSize: 14, color: C.ink, width: 80 }}
                  >
                    Clear cart
                  </Text>
                </Pressable>
              )}
            </View>
          }
        />
      </View>

      {lines.length === 0 ? (
        <Empty
          title="Your cart is empty"
          text="Pick a piece you like and it will show up here."
        />
      ) : (
        <>
          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={{ padding: 20, paddingTop: 30, gap: 20 }}
          >
            {lines.map((l) => {
              const p = getProduct(l.id)!;
              return (
                <View
                  key={`${l.id}:${l.color}`}
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 16,
                    backgroundColor: "#fff",
                    borderRadius: 16,
                    paddingHorizontal: 12,
                    paddingVertical: 6,
                    ...shadow,
                    shadowOpacity: 0.06,
                  }}
                >
                  <Link href={`/product/${p.id}`} asChild>
                    <Pressable accessibilityLabel={p.name}>
                      <Image
                        source={p.img.sm}
                        contentFit="contain"
                        style={{ width: 100, height: 100 }}
                      />
                    </Pressable>
                  </Link>
                  <View style={{ flex: 1 }}>
                    <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                      <Text
                        numberOfLines={1}
                        style={{
                          flexShrink: 1,
                          fontFamily: F.s,
                          fontSize: 16,
                          color: C.ink,
                        }}
                      >
                        {p.name}
                      </Text>
                      <View
                        accessibilityLabel={l.color}
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: 5,
                          backgroundColor: colors.find((c) => c.name === l.color)?.hex,
                        }}
                      />
                    </View>
                    <Text
                      style={{
                        marginTop: 2,
                        fontFamily: F.r,
                        fontSize: 16,
                        color: C.mute,
                      }}
                    >
                      {money(p.price)}
                    </Text>
                    <View style={{ marginTop: 12, alignSelf: "flex-start" }}>
                      <Stepper value={l.qty} onChange={(q) => setQty(l.id, l.color, q)} />
                    </View>
                  </View>
                  <Pressable
                    accessibilityLabel={`Remove ${p.name}`}
                    hitSlop={8}
                    onPress={() => remove(l.id, l.color)}
                    style={{ alignSelf: "flex-start", padding: 8 }}
                  >
                    <Icon d={P.close} size={14} stroke={3.5} />
                  </Pressable>
                </View>
              );
            })}
          </ScrollView>
          <View
            style={{
              backgroundColor: "#fff",
              borderTopLeftRadius: 40,
              borderTopRightRadius: 40,
              padding: 24,
              paddingBottom: Math.max(bottom, 16) + 8,
            }}
          >
            <View
              style={{
                flexDirection: "column",
                gap: 4,
                borderBottomWidth: 1,
                paddingBottom: 10,
              }}
            >
              <Row label="Sub total" value={money(subtotal)} />
              <Row label="Delivery" value={money(DELIVERY)} />
              <Row label="Discount" value={`- ${money(DISCOUNT)}`} />
            </View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginTop: 16,
                marginBottom: 24,
              }}
            >
              <Text style={{ fontFamily: F.b, fontSize: 20, color: C.ink }}>Total</Text>
              <Text style={{ fontFamily: F.b, fontSize: 20, color: C.ink }}>
                {money(total)}
              </Text>
            </View>
            <Button
              onPress={() => {
                clearCart();
                setOrdered(true);
              }}
            >
              Checkout
            </Button>
          </View>
        </>
      )}
    </View>
  );
}
