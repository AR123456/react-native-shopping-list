// to display each item with ability to mark it with needed stuff
import { GroceryItem, useGroceryStore } from "@/store/grocery-store";
import { View, Text } from "react-native";
import React from "react";

const PendingItemCard = ({ item }: { item: GroceryItem }) => {
  const { removeItem, updateQuantity, togglePurchased } = useGroceryStore();
  return (
    <View>
      <Text>PendingItemsCard</Text>
    </View>
  );
};

export default PendingItemCard;
