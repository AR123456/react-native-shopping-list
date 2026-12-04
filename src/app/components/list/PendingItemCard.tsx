// to display each item with ability to mark it with needed stuff
import { GroceryItem } from "@/store/grocery-store";
import { View, Text } from "react-native";
import React from "react";

const PendingItemCard = ({ item }: { item: GroceryItem }) => {
  return (
    <View>
      <Text>PendingItemsCard</Text>
    </View>
  );
};

export default PendingItemCard;
