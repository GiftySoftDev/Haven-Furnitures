import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { Header, ProductCard, Screen } from "../../src/components/ui";
import { categories, products } from "../../src/data";
import { C, F, shadow } from "../../src/theme";

export default function Shop() {
  const params = useLocalSearchParams<{ category?: string }>();
  const [category, setCategory] = useState(params.category ?? "");
  const [q, setQ] = useState("");
  const shown = products.filter(
    (p) =>
      (!category || p.category === category) &&
      p.name.toLowerCase().includes(q.trim().toLowerCase()),
  );
  return (
    <Screen bottom={120}>
      <Header title="Shop" />
      <TextInput
        value={q}
        onChangeText={setQ}
        placeholder="Search furniture"
        placeholderTextColor={C.soft}
        accessibilityLabel="Search furniture"
        style={{
          marginTop: 24,
          backgroundColor: "#fff",
          borderRadius: 999,
          paddingHorizontal: 20,
          paddingVertical: 14,
          fontFamily: F.r,
          fontSize: 16,
          color: C.ink,
        }}
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginHorizontal: -20, flexGrow: 0 }}
        contentContainerStyle={{ paddingHorizontal: 20, paddingVertical: 16, gap: 10 }}
      >
        {[{ id: "", name: "All" }, ...categories].map((c) => (
          <Pressable
            key={c.id}
            accessibilityRole="button"
            accessibilityState={{ selected: category === c.id }}
            onPress={() => setCategory(c.id)}
            style={{
              borderRadius: 999,
              paddingHorizontal: 20,
              paddingVertical: 10,
              backgroundColor: category === c.id ? C.ink : "#fff",
              ...shadow,
              shadowOpacity: 0.06,
            }}
          >
            <Text
              style={{
                fontFamily: F.m,
                fontSize: 14,
                color: category === c.id ? "#fff" : C.ink,
              }}
            >
              {c.name}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
      {shown.length === 0 ? (
        <Text
          style={{
            textAlign: "center",
            marginTop: 48,
            color: C.mute,
            fontFamily: F.r,
            fontSize: 14,
          }}
        >
          No pieces match. Try a different category or search.
        </Text>
      ) : (
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 16 }}>
          {shown.map((p) => (
            <View key={p.id} style={{ width: "47.5%" }}>
              <ProductCard p={p} />
            </View>
          ))}
        </View>
      )}
    </Screen>
  );
}
