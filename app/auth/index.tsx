import { useRouter } from "expo-router";
import { Button, Text, View } from "react-native";

export default function AuthIndex() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Auth Landing</Text>

      <Button title="Login" onPress={() => router.push("/auth/login")} />
      <Button title="Sign Up" onPress={() => router.push("/auth/sign-up")} />
    </View>
  );
}
