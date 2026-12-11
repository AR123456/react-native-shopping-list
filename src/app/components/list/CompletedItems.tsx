import { useGroceryStore } from "@/store/grocery-store";
import { FontAwesome6 } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import React from 'react'

const CompletedItems = () => {
    const {removeItem,togglePurchased,items}=useGroceryStore();
    
  return (
    <View>
      <Text>CompletedItems</Text>
    </View>
  )
}

export default CompletedItems