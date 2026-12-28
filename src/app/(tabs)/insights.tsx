import { View, Text, ScrollView } from "react-native";
import React from "react";
import TabsScreenBackground from "../components/TabsScreenBackground";
import UserProfile from "../components/insights/UserProfile";
import InsightsStatsSection from "../components/insights/InsightsStatsSection";
import InsightsCategorySection from "../components/insights/InsightsCategorySection";
import InsightsPrioritySection from "../components/insights/InsightsPrioritySection";
import ClearCompletedButton from "../components/insights/ClearCompletedButton";
import SentryFeedbackButton from "../components/insights/SentryFeedbackButton";
const InsightsScreen = () => {
  return (
    <>
      <ScrollView
        className="flex-1 bg-background py-4"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 20, gap: 14 }}
        contentInsetAdjustmentBehavior="automatic"
      >
        <TabsScreenBackground />
        <UserProfile />
        <InsightsStatsSection />
        <InsightsCategorySection />
        <InsightsPrioritySection />
        <ClearCompletedButton />
      </ScrollView>
      <SentryFeedbackButton />
    </>
  );
};

export default InsightsScreen;
