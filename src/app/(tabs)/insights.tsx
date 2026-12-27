import { View, Text, ScrollView } from "react-native";
import React from "react";
import TabsScreenBackground from "../components/TabsScreenBackground";
import UserProfile from "../components/insights/UserProfile";
const InsightsScreen = () => {
  return (
    <ScrollView
      className="flex-1 bg-background py-4"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ padding: 20, gap: 14 }}
      contentInsetAdjustmentBehavior="automatic"
    >
      <TabsScreenBackground />
      <UserProfile />
    </ScrollView>
  );
};

export default InsightsScreen;
