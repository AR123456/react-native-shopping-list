import { useGroceryStore } from "@/store/grocery-store";
import { View, Text, ScrollView } from "react-native";
import React from "react";
// import { KeyboardAwareScrollView } from "react-native-keyboard-controller";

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
    <ScrollView
      className="flex-1 bg-background py-4"
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={true}
      contentContainerStyle={{ padding: 20, gap: 14 }}
    >
      <Text className="text-black">PlannerScreen </Text>
      <Text> {totalQuantity}</Text>
      <Text> {pendingCount}</Text>
      <Text> {highPriorityCount}</Text>
    </ScrollView>
  );
};

export default PlannerScreen;
