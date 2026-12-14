// TBD content
import { useGroceryStore } from "@/store/grocery-store";
import { Pressable, Text, ScrollView, View } from "react-native";
import { Link } from "expo-router";
import { Show, useClerk, useUser } from "@clerk/expo";
import { SafeAreaView } from "react-native-safe-area-context";
import TabsScreenBackground from "../components/TabsScreenBackground";
import ListHeroCard from "../components/list/ListHeroCard";
import PendingItemCard from "../components/list/PendingItemCard";
import CompletedItems from "../components/list/CompletedItems";
import { FlatList } from "react-native-reanimated/lib/typescript/Animated";
export default function ListScreen() {
  // const { user } = useUser();
  // const { signOut } = useClerk();
  // get stuff from store
  const { items } = useGroceryStore();
  // items not yet purchased
  const pendingItems = items.filter((item) => !item.purchased);
  return (
    <FlatList
      className="flex-1 bg-background"
      data={pendingItems}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <PendingItemCard item={item} />}
      contentContainerStyle={{ padding: 20, gap: 14 }}
      // contentContainerStyle={{ padding: 20, gap: 14, paddingBottom: 150 }}
      contentInsetAdjustmentBehavior={"automatic"}
      ListHeaderComponent={
        <View>
          <TabsScreenBackground />
          <ListHeroCard />
        </View>
      }
    >
      <Text> Hey !</Text>

      {/* show active items  */}
      <View className="flex-row items-center justify-between px-1">
        <Text className="text-sm font-semibold uppercase tracking-[1px] text-muted-foreground">
          Shopping items
        </Text>
        <Text className="text-sm text-muted-foreground">
          {pendingItems.length} active
        </Text>
      </View>
      {/* show a list of item cards  */}
      {pendingItems.map((item) => (
        <PendingItemCard key={item.id} item={item} />
      ))}

      <CompletedItems />
    </FlatList>
  );
}

// <ScrollView
//   className="flex-1 bg-background py-4"
//   showsVerticalScrollIndicator={true}
//   contentContainerStyle={{ padding: 20, gap: 14, paddingBottom: 150 }}
// >
//   <Text> Hey !</Text>
//   <TabsScreenBackground />
//   <ListHeroCard />
//   {/* show active items  */}
//   <View className="flex-row items-center justify-between px-1">
//     <Text className="text-sm font-semibold uppercase tracking-[1px] text-muted-foreground">
//       Shopping items
//     </Text>
//     <Text className="text-sm text-muted-foreground">
//       {pendingItems.length} active
//     </Text>
//   </View>
//   {/* show a list of item cards  */}
//   {pendingItems.map((item) => (
//     <PendingItemCard key={item.id} item={item} />
//   ))}

//      <CompletedItems />
// </ScrollView>
