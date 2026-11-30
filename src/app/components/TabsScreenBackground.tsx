//  reusable for several places
import { View, Text } from "react-native";
import React from "react";

const TabsScreenBackground = () => {
  return (
    <>
      <View
        pointerEvents="none"
        className="absolute -left-24 -top-10 h-64 w-64 rounded-full bg-accent"
      />
    </>
  );
};

export default TabsScreenBackground;
