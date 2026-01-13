import Logo from "@/assets/images/logo.svg";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Home() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.imgBg}>
        {/* <Image source={Logo} alt="logo" /> */}
        <Logo />
      </View>
      <Text style={styles.hope}>
        Hope for
        <Text style={{ fontWeight: "bold" }}> Humanity</Text>
      </Text>

      <Pressable
        onPress={() => router.push("/auth/sign-up")}
        style={styles.btnSignup}
      >
        <Text style={styles.btnText}>Sign up</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#34A751",
    height: "100%",
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  imgBg: {
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 25,
    paddingVertical: 15,
    alignSelf: "center",
  },
  hope: {
    color: "#fff",
    fontSize: 40,
    textTransform: "uppercase",
    textAlign: "center",
    marginTop: 4,
  },
  btnSignup: {
    marginTop: 10,
  },
  btnText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 20,
    marginTop: 10,
    textDecorationLine: "underline",
  },
});
