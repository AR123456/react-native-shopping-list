import { useGroceryStore } from "@/store/grocery-store";
import { View, Text } from "react-native";
import React from "react";

const PlannerScreen = () => {
  const { items } = useGroceryStore();
  // pending high priority and units for
  const pendingCount = items.filter((item) => !item.purchased).length;
  const highPriorityCount = items.filter(
    (item) => !item.purchased && item.priority === "high",
  ).length;
  const totalQuantity = items
    .filter((item) => !item.purchased)
    .reduce((sum, item) => sum + item.quantity, 0);
  return (
    <View>
      <Text className="text-black">PlannerScreen </Text>
      <Text> {totalQuantity}</Text>
      <Text> {pendingCount}</Text>
      <Text> {highPriorityCount}</Text>
    </View>
  );
};

export default PlannerScreen;
