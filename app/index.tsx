import { Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>-1234.567</Text>
      <Text>12 + 13 = 25</Text>
      <Text>+$1255,000.00</Text>
    </View>
  );
}
