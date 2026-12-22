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
  const { error, addItem } = useGroceryStore();

  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [category, setCategory] = useState<GroceryCategory>("Produce");
  const [priority, setPriority] = useState<GroceryPriority>("medium");
  // something to create ?
  const canCreate = name.trim().length > 0;
  // value can only be a number
  const handleQuantityChange = (value: string) => {
    // this regex is used to remove all non-numeric characters from the input
    setQuantity(value.replace(/[^0-9]/g, ""));
  };

  // call addItem from grocery store
  const createItem = async () => {
    await addItem({
      name: name.trim(),
      category,
      priority,
      quantity: Number(quantity),
    });
    // reset form
    setName("");
    setQuantity("1");
    setCategory("Produce");
    setPriority("medium");
  };
  return (
    <View className="rounded-3xl border border-border bg-card p-4">
      {/* NAME */}
      <Text className="text-sm font-semibold text-foreground">Item name</Text>
    </View>
  );
};

export default PlannerFormCard;
