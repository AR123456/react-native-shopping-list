import { useGroceryStore } from "@/store/grocery-store";
import { FontAwesome6 } from "@expo/vector-icons";
import { Text, View } from "react-native";

const InsightsStatsSection = () => {
  const { items } = useGroceryStore();

  const totalItems = items.length;
  const completedItems = items.filter((item) => item.purchased).length;
  const pendingItems = totalItems - completedItems;

  const completionRate = totalItems
    ? Math.round((completedItems / totalItems) * 100)
    : 0;
  return (
    <View>
      <Text>
        {totalItems}
        {completedItems}
        {pendingItems}
        {completionRate}
      </Text>
    </View>
  );
};

export default InsightsStatsSection;
