import { View, Text, Image } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";

const PlannerHeroImage = () => {
  return (
    <View className="overflow-hidden rounded-[30px] border border-border bg-card">
      <Image source={require("../../../assets/images.hero.png")} />
    </View>
  );
};

export default PlannerHeroImage;
