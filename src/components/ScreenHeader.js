import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, font, space } from "../theme";

export default function ScreenHeader({ title, onBack }) {
  return (
    <View style={styles.row}>
      {onBack ? (
        <Pressable onPress={onBack} style={styles.back} hitSlop={12}>
          <Text style={styles.backText}>{"‹"}</Text>
        </Pressable>
      ) : (
        <View style={styles.back} />
      )}
      <Text style={styles.title}>{title}</Text>
      <View style={styles.back} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: space.lg,
    paddingTop: space.md,
    paddingBottom: space.md,
    backgroundColor: colors.bg
  },
  back: {
    width: 36,
    alignItems: "flex-start"
  },
  backText: {
    color: colors.text,
    fontSize: 28,
    lineHeight: 28
  },
  title: {
    flex: 1,
    textAlign: "center",
    color: colors.text,
    fontSize: font.title,
    fontWeight: "800"
  }
});
