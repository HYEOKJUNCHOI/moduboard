import { useEffect, useState } from "react";
import { Alert, StyleSheet, Text, TextInput, View } from "react-native";
import PillButton from "../components/PillButton";
import ScreenHeader from "../components/ScreenHeader";
import { getLink, getPin, setLink, setPin } from "../storage";
import { colors, font, radius, space } from "../theme";

export default function AdminPageScreen({ navigation }) {
  const [linkValue, setLinkValue] = useState("");
  const [curPin, setCurPin] = useState("");
  const [newPin, setNewPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");

  useEffect(() => {
    (async () => {
      setLinkValue(await getLink());
    })();
  }, []);

  const saveLink = async () => {
    await setLink(linkValue.trim());
    Alert.alert("저장 완료", "링크주소가 수정되었습니다.");
  };

  const savePin = async () => {
    const real = await getPin();
    if (curPin !== real) return Alert.alert("PIN 오류", "기존 PIN이 일치하지 않습니다.");
    if (!newPin || newPin.length < 4) return Alert.alert("PIN 오류", "새 PIN은 4자 이상이어야 합니다.");
    if (newPin !== confirmPin) return Alert.alert("PIN 오류", "새 PIN과 확인이 일치하지 않습니다.");
    await setPin(newPin);
    setCurPin(""); setNewPin(""); setConfirmPin("");
    Alert.alert("변경 완료", "PIN 번호가 변경되었습니다.");
  };

  return (
    <View style={styles.root}>
      <ScreenHeader title="관리자 로그인" />

      <View style={styles.body}>
        <View style={styles.linkBox}>
          <TextInput
            value={linkValue}
            onChangeText={setLinkValue}
            placeholder="링크주소"
            placeholderTextColor={colors.textDim}
            style={styles.linkInput}
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>
        <View style={styles.rightRow}>
          <PillButton label="수정완료" onPress={saveLink} />
        </View>

        <View style={{ height: space.xl }} />

        <PinRow label="기존 PIN 번호" value={curPin} onChange={setCurPin} />
        <PinRow label="새 PIN 번호" value={newPin} onChange={setNewPin} />
        <PinRow label="새 PIN 번호 확인" value={confirmPin} onChange={setConfirmPin} />

        <View style={styles.rightRow}>
          <PillButton label="변경완료" onPress={savePin} />
        </View>

        <View style={{ height: space.xxl }} />

        <View style={styles.leftRow}>
          <PillButton label="홈으로" onPress={() => navigation.popToTop()} />
        </View>
      </View>
    </View>
  );
}

function PinRow({ label, value, onChange }) {
  return (
    <View style={styles.pinRow}>
      <Text style={styles.pinLabel}>{label}</Text>
      <View style={styles.pinInputBox}>
        <TextInput
          value={value}
          onChangeText={onChange}
          keyboardType="number-pad"
          maxLength={8}
          secureTextEntry={false}
          style={styles.pinInput}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  body: { padding: space.lg },
  linkBox: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingHorizontal: space.xl,
    paddingVertical: space.xxl,
    minHeight: 90,
    justifyContent: "center"
  },
  linkInput: {
    color: colors.text,
    fontSize: font.body,
    textAlign: "center"
  },
  rightRow: { flexDirection: "row", justifyContent: "flex-end", marginTop: space.md },
  leftRow: { flexDirection: "row", justifyContent: "flex-start" },
  pinRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    paddingHorizontal: space.xl,
    paddingVertical: space.sm,
    marginTop: space.sm,
    gap: space.md
  },
  pinLabel: { color: colors.text, fontSize: font.body, fontWeight: "700" },
  pinInputBox: {
    backgroundColor: colors.pill,
    borderRadius: radius.pill,
    paddingHorizontal: space.lg,
    paddingVertical: 4,
    minWidth: 70
  },
  pinInput: { color: colors.text, fontSize: font.body, fontWeight: "700", textAlign: "center" }
});
