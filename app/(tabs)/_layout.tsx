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
    d: "M9.02 2.83998L3.63 7.03998C2.73 7.73998 2 9.22998 2 10.36V17.77C2 20.09 3.89 21.99 6.21 21.99H17.79C20.11 21.99 22 20.09 22 17.78V10.5C22 9.28998 21.19 7.73998 20.2 7.04998L14.02 2.71998C12.62 1.73998 10.37 1.78998 9.02 2.83998Z M12 17.99V14.99",
  },
  {
    to: "/cart",
    label: "Cart",
    d: "M6.28 4.62H18.73C19.32 4.62 19.86 4.84 20.25 5.26C20.64 5.67 20.83 6.23 20.79 6.82L20.25 14.32C20.17 15.36 19.23 16.24 18.19 16.24H7.54C6.96 16.24 6.42 16.01 6.03 15.58C5.64 15.15 5.45 14.6 5.5 14.02L6.28 4.62ZM2 2H3.74C4.47 2 5.16 2.39 5.65 2.93L6.28 4.62M9 8H21M8.25 20.75A1.25 1.25 0 1 0 8.25 23.25A1.25 1.25 0 1 0 8.25 20.75ZM16.25 20.75A1.25 1.25 0 1 0 16.25 23.25A1.25 1.25 0 1 0 16.25 20.75Z",
  },
  {
    to: "/favourites",
    label: "Favourite",
    d: "M12.62 20.81C12.28 20.93 11.72 20.93 11.38 20.81C8.48 19.82 2 15.69 2 8.69C2 5.6 4.49 3.1 7.56 3.1C9.38 3.1 10.99 3.98 12 5.34C13.01 3.98 14.63 3.1 16.44 3.1C19.51 3.1 22 5.6 22 8.69C22 15.69 15.52 19.82 12.62 20.81Z",
  },
  {
    to: "/profile",
    label: "Profile",
    d: "M17 7C17 9.76142 14.7614 12 12 12C9.23858 12 7 9.76142 7 7C7 4.23858 9.23858 2 12 2C14.7614 2 17 4.23858 17 7ZM20.59 22C20.59 18.13 16.74 15 12 15C7.26003 15 3.41003 18.13 3.41003 22",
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
        alignSelf: "stretch",
        marginHorizontal: 20,
        marginBottom: Math.max(bottom, 16),
        flexDirection: "row",
        justifyContent: "space-around",
        gap: 16,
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
            <Icon d={it.d} size={24} color={color} stroke={1.8} />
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
                <Text style={{ color: "#fff", fontSize: 12, fontFamily: F.m }}>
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
    <View style={{ flex: 1, minHeight: 0, backgroundColor: C.bg }}>
      <View style={{ flex: 1, minHeight: 0 }}>
        <Slot />
      </View>
      <NavBar />
    </View>
  );
}
