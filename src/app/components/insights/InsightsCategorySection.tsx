import { useGroceryStore } from "@/store/grocery-store";
import { View, Text } from "react-native";
const categoryColors: Record<string, string> = {
  Produce: "#74c49a",
  Dairy: "#8ec5ff",
  Bakery: "#f3bc84",
  Pantry: "#b69cff",
  Snacks: "#f3a1bd",
};

const InsightsCategorySection = () => {
  const { items } = useGroceryStore();
  const total = items.length;
  const categories = items.reduce<Record<string, number>>((acc, item) => {
    acc[item.category] = (acc[item.category] ?? 0) + 1;
    return acc;
  }, {});
  return (
    <View>
      <Text>InsightsCategorySection</Text>
    </View>
  );
};

export default InsightsCategorySection;
