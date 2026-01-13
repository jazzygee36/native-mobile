import BackArrow from "@/assets/images/backArrow.svg";
import Logo from "@/assets/images/logo.svg";
import AppButton from "@/components/AppButton";
import AppInput from "@/components/AppInput";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function SignUp() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        {/* Top Navigation */}
        <View style={styles.topNav}>
          <Pressable onPress={() => router.back()}>
            <BackArrow width={24} height={24} />
          </Pressable>

          <View style={styles.logoWrapper}>
            <Logo width={15} height={15} />
          </View>
        </View>

        {/* Heading */}
        <Text style={styles.heading}>Create your account</Text>

        {/* Inputs */}
        <AppInput label="Name" placeholder="Name" />
        <AppInput
          label="Email"
          placeholder="Enter your email"
          keyboardType="email-address"
        />
        <AppInput
          label="Password"
          placeholder="Enter your password"
          isPassword
        />
        <AppInput
          label="Confirm password"
          placeholder="Confirm password"
          isPassword
        />

        {/* Button */}
        <AppButton title="SIGN UP" onPress={() => {}} />
        <Pressable onPress={() => router.push("/auth/login")}>
          <Text style={{ textAlign: "center", marginVertical: "20px" }}>
            Have an account?{" "}
            <Text
              style={{
                color: "blue",
                fontWeight: "bold",
                textDecorationLine: "underline",
              }}
            >
              Login
            </Text>
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
    backgroundColor: "#fff",
  },
  inputContainer: {
    width: "90%",
  },
  topNav: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },
  logoWrapper: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#34A751",
    padding: 5,
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
});
