import { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, View } from "react-native";
import PillButton from "../components/PillButton";
import { getPin } from "../storage";
import { colors, font, radius, space } from "../theme";

export default function AdminLoginScreen({ navigation }) {
  const [pin, setPin] = useState("");

  const submit = async () => {
    const real = await getPin();
    if (pin === real) {
      navigation.replace("AdminPage");
    } else {
      Alert.alert("PIN 오류", "PIN 번호가 일치하지 않습니다.");
      setPin("");
    }
  };

  return (
    <View style={styles.root}>
      <View style={styles.modal}>
        <View style={styles.field}>
          <Text style={styles.label}>PIN 번호</Text>
          <TextInput
            value={pin}
            onChangeText={setPin}
            keyboardType="number-pad"
            secureTextEntry
            maxLength={8}
            style={styles.input}
            placeholder="••••"
            placeholderTextColor={colors.textDim}
          />
        </View>
        <PillButton label="확  인" onPress={submit} style={styles.confirmBtn} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
    padding: space.lg,
    alignItems: "center",
    justifyContent: "center"
  },
  modal: {
    width: "100%",
    maxWidth: 360,
    backgroundColor: colors.surface,
    borderRadius: radius.xl,
    paddingVertical: space.xxl,
    paddingHorizontal: space.xxl,
    alignItems: "center",
    gap: space.xl
  },
  field: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.pill,
    borderRadius: radius.pill,
    paddingVertical: space.sm,
    paddingHorizontal: space.xl,
    gap: space.md
  },
  label: { color: colors.text, fontSize: font.body, fontWeight: "700" },
  input: {
    color: colors.text,
    minWidth: 100,
    fontSize: font.body,
    fontWeight: "700",
    textAlign: "center"
  },
  confirmBtn: { paddingHorizontal: space.huge }
});
