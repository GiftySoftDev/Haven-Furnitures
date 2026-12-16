import { View } from "react-native";
import { Empty, Header, ProductCard, Screen } from "../../src/components/ui";
import { products } from "../../src/data";
import { useStore } from "../../src/store";

export default function favourites() {
  const { favourites } = useStore();
  const saved = products.filter((p) => favourites.includes(p.id));
  return (
    <Screen bottom={120}>
      <Header title="favourites" back={false} />
      {saved.length === 0 ? (
        <Empty
          title="Nothing saved yet"
          text="Tap the heart on any piece to keep it here."
        />
      ) : (
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 16, marginTop: 24 }}>
          {saved.map((p) => (
            <View key={p.id} style={{ width: "47.5%" }}>
              <ProductCard p={p} />
            </View>
          ))}
        </View>
      )}
    </Screen>
  );
}
