import { Pressable, StyleSheet, Text } from "react-native";
import { colors, radius, space, font } from "../theme";

export default function PillButton({ label, onPress, tone = "default", style, textStyle }) {
  const toneStyle = tone === "accent" ? styles.accent : tone === "danger" ? styles.danger : styles.default;
  const toneText = tone === "accent" ? styles.accentText : styles.text;
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.base, toneStyle, pressed && styles.pressed, style]}
    >
      <Text style={[styles.text, toneText, textStyle]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 44,
    paddingHorizontal: space.xl,
    paddingVertical: space.sm,
    borderRadius: radius.pill,
    alignItems: "center",
    justifyContent: "center"
  },
  default: { backgroundColor: colors.pill },
  accent: { backgroundColor: "transparent" },
  danger: { backgroundColor: colors.pill },
  text: {
    color: colors.text,
    fontSize: font.pill,
    fontWeight: "700",
    letterSpacing: 0.5
  },
  accentText: { color: colors.accent },
  pressed: { opacity: 0.7 }
});
