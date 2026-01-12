import { useRouter } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Home() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Home Screen</Text>

      <Button title="Go to Auth" onPress={() => router.push("/auth")} />
      <Button title="Go to Profile" onPress={() => router.push("/profile")} />
      {/* <Button title="Go to Profile" onPress={() => router.push("/profile")} /> */}
    </View>
  );
}
