import { Image } from "expo-image";
import { Link, useRouter } from "expo-router";
import type { ReactNode } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";
import { C, F, money, shadow } from "../theme";
import type { Product } from "../data";
import { useStore } from "../store";

/** Scrolling page with safe-area top padding. `bottom` leaves room for the floating tab bar. */
export const Screen = ({
  children,
  bottom = 24,
  style,
}: {
  children: ReactNode;
  bottom?: number;
  style?: StyleProp<ViewStyle>;
}) => {
  const { top } = useSafeAreaInsets();
  return (
    <ScrollView
      style={{ flex: 1, minHeight: 0, backgroundColor: C.bg }}
      contentContainerStyle={[
        {
          paddingTop: Math.max(top, 16) + 16,
          paddingHorizontal: 20,
          paddingBottom: bottom,
          flexGrow: 1,
        },
        style,
      ]}
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  );
};

export const Icon = ({
  d,
  size = 24,
  color = C.ink,
  fill,
  stroke = 0,
}: {
  d: string;
  size?: number;
  color?: string;
  fill?: string;
  stroke?: number;
}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d={d}
      fill={fill ?? (stroke ? "none" : color)}
      stroke={stroke ? color : undefined}
      strokeWidth={stroke || undefined}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
export const P = {
  back: "M15.09 3.33c.19 0 .38.07.53.22.29.29.29.77 0 1.06l-6.52 6.52a1.4 1.4 0 0 0 0 1.74l6.52 6.52c.29.29.29.77 0 1.06-.29.29-.77.29-1.06 0l-6.52-6.52a3.1 3.1 0 0 1 0-4.28l6.52-6.52c.15-.14.34-.22.53-.22Z",
  heart:
    "M12.62 20.81c-.34.12-.9.12-1.24 0C8.48 19.82 2 15.69 2 8.69 2 5.6 4.49 3.1 7.56 3.1c1.82 0 3.43.88 4.44 2.24 1.01-1.36 2.63-2.24 4.44-2.24C19.51 3.1 22 5.6 22 8.69c0 7-6.48 11.13-9.38 12.12Z",
  dots: "M13.75 5a1.75 1.75 0 1 1-3.5 0 1.75 1.75 0 0 1 3.5 0Zm0 14a1.75 1.75 0 1 1-3.5 0 1.75 1.75 0 0 1 3.5 0ZM12 13.75a1.75 1.75 0 1 0 0-3.5 1.75 1.75 0 0 0 0 3.5Z",
  search:
    "M11.5 21.75C5.85 21.75 1.25 17.15 1.25 11.5S5.85 1.25 11.5 1.25 21.75 5.85 21.75 11.5s-4.6 10.25-10.25 10.25Zm0-19c-4.83 0-8.75 3.93-8.75 8.75s3.92 8.75 8.75 8.75 8.75-3.93 8.75-8.75-3.92-8.75-8.75-8.75ZM22 22.75c-.19 0-.38-.07-.53-.22l-2-2a.75.75 0 0 1 1.06-1.06l2 2a.75.75 0 0 1-.53 1.28Z",
  plus: "M5 12h14M12 5v14",
  minus: "M5 12h14",
  close: "m6 6 12 12M18 6 6 18",
  check: "m5 12.5 4.5 4.5L19 7.5",
};

export const IconButton = ({
  label,
  onPress,
  children,
  size = 48,
}: {
  label: string;
  onPress?: () => void;
  children: ReactNode;
  size?: number;
}) => (
  <Pressable
    accessibilityRole="button"
    accessibilityLabel={label}
    onPress={onPress}
    style={({ pressed }) => [
      s.circle,
      {
        width: size,
        height: size,
        borderRadius: size / 2,
        transform: [{ scale: pressed ? 0.94 : 1 }],
        ...shadow,
      },
    ]}
  >
    {children}
  </Pressable>
);

export const Header = ({
  title,
  right,
  back = true,
}: {
  title: string;
  right?: ReactNode;
  back?: boolean;
}) => {
  const router = useRouter();
  return (
    <View style={s.header}>
      <View style={s.slot}>
        {back && (
          <IconButton
            label="Go back"
            onPress={() => (router.canGoBack() ? router.back() : router.replace("/home"))}
          >
            <Icon d={P.back} />
          </IconButton>
        )}
      </View>
      <Text accessibilityRole="header" style={s.title}>
        {title}
      </Text>

      <View style={[s.slot, { alignItems: "flex-end" }]}>{right}</View>
    </View>
  );
};

export const HeartButton = ({ id, size = 48 }: { id: string; size?: number }) => {
  const { favourites, toggleFavourite } = useStore();
  const on = favourites.includes(id);
  return (
    <IconButton
      size={size}
      label={on ? "Remove from favourites" : "Save to favourites"}
      onPress={() => toggleFavourite(id)}
    >
      <Icon
        d={P.heart}
        size={size / 2}
        color={on ? C.red : C.ink}
        fill={on ? C.red : "none"}
        stroke={1.5}
      />
    </IconButton>
  );
};

export const Button = ({
  children,
  onPress,
  disabled,
  style,
}: {
  children: string;
  onPress?: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}) => (
  <Pressable
    accessibilityRole="button"
    disabled={disabled}
    onPress={onPress}
    style={({ pressed }) => [
      s.btn,
      disabled && { opacity: 0.5 },
      { transform: [{ scale: pressed ? 0.98 : 1 }] },
      style,
    ]}
  >
    <Text style={s.btnText}>{children}</Text>
  </Pressable>
);

export const Stepper = ({
  value,
  onChange,
}: {
  value: number;
  onChange: (n: number) => void;
}) => (
  <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
    <Pressable
      accessibilityLabel="Decrease quantity"
      disabled={value <= 1}
      onPress={() => onChange(value - 1)}
      style={[s.step, { backgroundColor: value <= 1 ? C.soft : C.ink }]}
    >
      <Icon d={P.minus} size={14} color="#fff" stroke={2.5} />
    </Pressable>
    <Text
      style={{
        fontFamily: F.m,
        fontSize: 16,
        minWidth: 16,
        textAlign: "center",
        color: C.ink,
      }}
    >
      {value}
    </Text>
    <Pressable
      accessibilityLabel="Increase quantity"
      onPress={() => onChange(value + 1)}
      style={[s.step, { backgroundColor: C.ink }]}
    >
      <Icon d={P.plus} size={14} color="#fff" stroke={2.5} />
    </Pressable>
  </View>
);

export const Empty = ({
  title,
  text,
  cta = "Browse furniture",
  href = "/shop",
}: {
  title: string;
  text: string;
  cta?: string;
  href?: string;
}) => (
  <View
    style={{
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      padding: 32,
      minHeight: 360,
    }}
  >
    <Text
      style={{
        fontFamily: F.b,
        fontSize: 20,
        color: C.ink,
        textAlign: "center",
      }}
    >
      {title}
    </Text>

    <Text
      style={{
        fontFamily: F.r,
        fontSize: 14,
        color: C.mute,
        textAlign: "center",
      }}
    >
      {text}
    </Text>

    <Link href={href as never} asChild>
      <Pressable
        style={StyleSheet.flatten([
          s.btn,
          {
            paddingHorizontal: 32,
            paddingVertical: 14,
            marginTop: 16,
            width: "auto",
          },
        ])}
      >
        <Text style={[s.btnText, { fontSize: 16 }]}>{cta}</Text>
      </Pressable>
    </Link>
  </View>
);

export const ProductCard = ({ p }: { p: Product }) => (
  <View style={s.card}>
    <Link href={`/product/${p.id}`} asChild>
      <Pressable accessibilityRole="link" accessibilityLabel={p.name}>
        <View style={s.thumb}>
          <Image
            source={p.img.md}
            contentFit="contain"
            style={{ width: "100%", height: "100%" }}
          />
        </View>
        <Text
          numberOfLines={1}
          style={{ fontFamily: F.s, fontSize: 16, color: C.ink, marginTop: 12 }}
        >
          {p.name}
        </Text>
        <Text style={{ fontFamily: F.r, fontSize: 12, color: C.mute }}>{p.subtitle}</Text>
        <Text style={{ fontFamily: F.s, fontSize: 14, color: C.ink, marginTop: 2 }}>
          {money(p.price)}
        </Text>
      </Pressable>
    </Link>
    <View style={{ position: "absolute", top: 18, right: 18 }}>
      <HeartButton id={p.id} size={32} />
    </View>
  </View>
);

const s = StyleSheet.create({
  circle: {
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    ...shadow,
  },
  header: { flexDirection: "row", alignItems: "center" },
  slot: { width: 48 },
  title: {
    flex: 1,
    textAlign: "center",
    fontFamily: F.b,
    fontSize: 20,
    color: C.ink,
  },
  btn: {
    backgroundColor: C.ink,
    borderRadius: 999,
    paddingVertical: 20,
    alignItems: "center",
    width: "100%",
    ...shadow,
  },
  btnText: { color: "#fff", fontFamily: F.s, fontSize: 20 },
  step: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  card: { flex: 1, backgroundColor: "#fff", borderRadius: 22, padding: 12 },
  thumb: { aspectRatio: 1, borderRadius: 16, backgroundColor: "#EDEDED" },
});
