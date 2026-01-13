import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from "react-native";

type AppInputProps = TextInputProps & {
  label?: string;
  error?: string;
  isPassword?: boolean; // use instead of `type="password"`
};

export default function AppInput({
  label,
  error,
  isPassword = false,
  ...props
}: AppInputProps) {
  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}

      <TextInput
        {...props}
        style={[styles.input, error && { borderColor: "red" }]}
        secureTextEntry={isPassword} // for password input
      />

      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginBottom: 16,
  },
  label: {
    marginBottom: 6,
    fontSize: 12,
    color: "#6F6F6F",
  },
  input: {
    // borderWidth: 1,
    backgroundColor: "#FAFAFA",
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 6,
    fontSize: 12,
  },
  error: {
    color: "red",
    fontSize: 12,
    marginTop: 4,
  },
});
