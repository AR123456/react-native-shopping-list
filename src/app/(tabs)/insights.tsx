import { View, Text, ScrollView } from "react-native";
import React from "react";

const InsightsScreen = () => {
  return (
    <ScrollView
      className="flex-1 bg-background py-4"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ padding: 20, gap: 14 }}
      contentInsetAdjustmentBehavior="automatic"
    >
      <Text className="text-white">iInsights</Text>
    </ScrollView>
  );
};

export default InsightsScreen;
