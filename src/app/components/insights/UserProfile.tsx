import { useClerk, useUser } from "@clerk/expo";
import { FontAwesome6 } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";
import { Image } from "expo-image";
import { Pressable, Text, View } from "react-native";

const UserProfile = () => {
  const { signOut } = useClerk();
  const { user } = useUser();
  const email = user?.primaryEmailAddress?.emailAddress;
  const displayName = user?.fullName || email?.split("@")[0];
  return (
    <View>
      <Text>UserProfile</Text>
    </View>
  );
};

export default UserProfile;
