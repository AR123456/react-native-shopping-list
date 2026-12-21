import {
  GroceryCategory,
  GroceryPriority,
  useGroceryStore,
} from "@/store/grocery-store";
import { FontAwesome6 } from "@expo/vector-icons";

import { Pressable, Text, TextInput, View } from "react-native";
import { useState } from "react";
// const categories and icons

const priorities: GroceryPriority[] = ["low", "medium", "high"];
const categoryIcons = {
  Produce: "leaf",
  Dairy: "cow",
  Bakery: "bread-slice",
  Pantry: "box-open",
  Snacks: "cookie-bite",
};
const categories: GroceryCategory[] = [
  "Produce",
  "Dairy",
  "Bakery",
  "Pantry",
  "Snacks",
];

const PlannerFormCard = () => {
  // component level consts
  // handle quantity change
  // create items
  return (
    <View className="rounded-3xl border border-border bg-card p-4">
      <Text>PlannerFormCard</Text>
    </View>
  );
};

export default PlannerFormCard;
