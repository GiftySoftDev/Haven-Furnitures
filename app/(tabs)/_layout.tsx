import { Slot, usePathname, useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Icon } from "../../src/components/ui";
import { useStore } from "../../src/store";
import { C, F, shadow } from "../../src/theme";

const ITEMS = [
  {
    to: "/home",
    label: "Home",
    d: "M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z",
  },
  {
    to: "/cart",
    label: "Cart",
    d: "M3 4h2l2.4 10.2a1 1 0 0 0 1 .8h8.8a1 1 0 0 0 .97-.76L20 7H6M10.2 20a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0Zm8 0a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0Z",
  },
  {
    to: "/favourites",
    label: "Favourite",
    d: "M12 20.5s-7.5-4.8-9.2-9.2C1.4 7.7 4 4.5 7.5 4.5c2 0 3.6 1 4.5 2.5.9-1.5 2.5-2.5 4.5-2.5 3.5 0 6.1 3.2 4.7 6.8-1.7 4.4-9.2 9.2-9.2 9.2Z",
  },
  {
    to: "/profile",
    label: "Profile",
    d: "M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4.5 20c1.4-3.6 4.4-5.5 7.5-5.5s6.1 1.9 7.5 5.5",
  },
];

const NavBar = () => {
  const path = usePathname();
  const router = useRouter();
  const { count } = useStore();
  const { bottom } = useSafeAreaInsets();
  return (
    <View
      style={{
        position: "absolute",
        left: 20,
        right: 20,
        bottom: Math.max(bottom, 16),
        flexDirection: "row",
        justifyContent: "space-around",
        backgroundColor: "#fff",
        borderRadius: 999,
        paddingVertical: 14,
        paddingHorizontal: 16,
        ...shadow,
      }}
    >
      {ITEMS.map((it) => {
        const on = path === it.to;
        const color = on ? C.ink : "#B5B5B5";
        return (
          <Pressable
            key={it.to}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            onPress={() => router.navigate(it.to as never)}
            style={{ alignItems: "center", gap: 4, minWidth: 56 }}
          >
            <Icon d={it.d} size={20} color={color} stroke={1.8} />
            {it.to === "/cart" && count > 0 && (
              <View
                style={{
                  position: "absolute",
                  top: -6,
                  left: 28,
                  minWidth: 16,
                  height: 16,
                  borderRadius: 8,
                  backgroundColor: C.ink,
                  alignItems: "center",
                  justifyContent: "center",
                  paddingHorizontal: 4,
                }}
              >
                <Text style={{ color: "#fff", fontSize: 10, fontFamily: F.s }}>
                  {count}
                </Text>
              </View>
            )}
            <Text style={{ fontSize: 11, color, fontFamily: on ? F.s : F.r }}>
              {it.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

export default function TabsLayout() {
  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <Slot />
      <NavBar />
    </View>
  );
}
