import { StyleSheet, Text, View } from "react-native";
import { colors, font } from "../theme";

export default function AdMobPlaceholder() {
  return (
    <View style={styles.box}>
      <Text style={styles.text}>AdMob Adaptive Banner</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    width: "100%",
    height: 60,
    backgroundColor: colors.admob,
    alignItems: "center",
    justifyContent: "center"
  },
  text: {
    color: "#1a1a1a",
    fontSize: font.body,
    fontWeight: "700"
  }
});
