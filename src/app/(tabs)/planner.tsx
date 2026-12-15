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

  return (
    <View>
      <Text className="text-black">PlannerScreen</Text>
    </View>
  );
};

export default PlannerScreen;
