import { StyleSheet, Text, View } from "react-native";

export default function Cart() {
  return (
    <View styles={styles.cartScreen}>
      <Text>Cart Screen </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  cartScreen: {
    justifyContent: "center",
    alignItems: "center",
  },
});
