import { Image } from "expo-image";
import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { Header, Screen } from "../../src/components/ui";
import { images } from "../../src/data";
import { useStore } from "../../src/store";
import { C, F, shadow } from "../../src/theme";

export default function Profile() {
  const { count, favourites, reset } = useStore();
  const rows = [
    {
      to: "/cart",
      label: "My cart",
      value: `${count} ${count === 1 ? "item" : "items"}`,
    },
    { to: "/favourites", label: "favourites", value: `${favourites.length} saved` },
    { to: "/shop", label: "Browse furniture", value: "" },
  ];
  return (
    <Screen bottom={120}>
      <Header title="Profile" back={false} />
      <View style={{ alignItems: "center", gap: 12, marginTop: 32 }}>
        <Image
          source={images.avatar}
          style={{ width: 96, height: 96, borderRadius: 48 }}
        />
        <Text style={{ fontFamily: F.b, fontSize: 20, color: C.ink }}>User</Text>
      </View>
      <View
        style={{
          marginTop: 32,
          backgroundColor: "#fff",
          borderRadius: 24,
          overflow: "hidden",
        }}
      >
        {rows.map((r, i) => (
          <Link key={r.to} href={r.to as never} asChild>
            <Pressable
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                padding: 18,
                borderTopWidth: i ? 1 : 0,
                borderColor: C.bg,
              }}
            >
              <Text style={{ fontFamily: F.m, fontSize: 16, color: C.ink }}>
                {r.label}
              </Text>
              <Text style={{ fontFamily: F.r, fontSize: 14, color: C.mute }}>
                {r.value}
              </Text>
            </Pressable>
          </Link>
        ))}
      </View>
      <Pressable
        accessibilityRole="button"
        onPress={reset}
        style={{
          marginTop: 24,
          backgroundColor: "#fff",
          borderRadius: 999,
          paddingVertical: 16,
          alignItems: "center",
          ...shadow,
          shadowOpacity: 0.06,
        }}
      >
        <Text style={{ fontFamily: F.s, fontSize: 16, color: C.ink }}>
          Clear cart and favourites
        </Text>
      </Pressable>
    </Screen>
  );
}
