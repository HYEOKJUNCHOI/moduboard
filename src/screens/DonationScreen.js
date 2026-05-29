import { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import AdMobPlaceholder from "../components/AdMobPlaceholder";
import ScreenHeader from "../components/ScreenHeader";
import { colors, font, radius, space } from "../theme";

const OPTIONS = [
  { label: "1,100 원", amount: 1100 },
  { label: "3,300 원", amount: 3300 },
  { label: "5,500 원", amount: 5500 },
  { label: "직접입력", amount: null }
];
const REMOVE_AD = { label: "광고 삭제  11,000 원", amount: 11000, key: "removeAd" };

export default function DonationScreen({ navigation }) {
  const [selected, setSelected] = useState(null);
  const [custom, setCustom] = useState("");

  const onPick = (opt) => {
    setSelected(opt.label);
    if (opt.amount !== null) setCustom(String(opt.amount));
  };

  const displayAmount = (() => {
    const num = parseInt(custom.replace(/[^0-9]/g, ""), 10);
    return isNaN(num) ? "자동입력" : num.toLocaleString();
  })();

  const onPay = () => {
    if (!selected) return Alert.alert("후원금 선택", "후원금을 선택해주세요.");
    Alert.alert("준비중", "결제 연동은 출시 후 추가됩니다.");
  };

  return (
    <View style={styles.root}>
      <ScreenHeader title="개발자 후원하기" onBack={() => navigation.goBack()} />
      <AdMobPlaceholder />

      <View style={styles.body}>
        <View style={styles.tagWrap}>
          <View style={styles.tag}><Text style={styles.tagText}>후원금선택</Text></View>
        </View>

        <View style={styles.panel}>
          <View style={styles.grid}>
            {OPTIONS.map((o) => {
              const active = selected === o.label;
              return (
                <Pressable
                  key={o.label}
                  onPress={() => onPick(o)}
                  style={({ pressed }) => [styles.cell, pressed && styles.pressed]}
                >
                  <Text style={[styles.cellText, active && styles.cellTextActive]}>{o.label}</Text>
                </Pressable>
              );
            })}
          </View>
          <Pressable
            onPress={() => onPick(REMOVE_AD)}
            style={({ pressed }) => [styles.cellFull, pressed && styles.pressed]}
          >
            <Text style={[styles.cellText, selected === REMOVE_AD.label && styles.cellTextActive]}>{REMOVE_AD.label}</Text>
          </Pressable>
          <View style={styles.customRow}>
            <TextInput
              value={custom}
              onChangeText={(v) => { setCustom(v); setSelected("직접입력"); }}
              keyboardType="number-pad"
              placeholder="금액을 입력하세요"
              placeholderTextColor={colors.accent}
              style={styles.customInput}
            />
          </View>
        </View>

        <Text style={styles.thanks}>후원해주셔서 감사합니다.</Text>

        <Pressable onPress={onPay} style={({ pressed }) => [styles.payBtn, pressed && styles.pressed]}>
          <Text style={styles.payText}>{displayAmount} 원 후원하기</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  body: { padding: space.lg },
  tagWrap: { flexDirection: "row" },
  tag: {
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    paddingHorizontal: space.xl,
    paddingVertical: space.sm
  },
  tagText: { color: colors.text, fontWeight: "700" },
  panel: {
    marginTop: space.md,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: space.md,
    gap: space.sm
  },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: space.sm },
  cell: {
    flexBasis: "48%",
    backgroundColor: colors.pill,
    borderRadius: radius.pill,
    paddingVertical: space.md,
    alignItems: "center"
  },
  cellFull: {
    backgroundColor: colors.pill,
    borderRadius: radius.pill,
    paddingVertical: space.md,
    alignItems: "center"
  },
  cellText: { color: colors.text, fontWeight: "700", fontSize: font.body },
  cellTextActive: { color: colors.accent },
  customRow: {
    backgroundColor: colors.pill,
    borderRadius: radius.pill,
    paddingVertical: space.sm,
    paddingHorizontal: space.xl,
    alignItems: "center"
  },
  customInput: { color: colors.accent, fontSize: font.body, fontWeight: "700", textAlign: "center", minWidth: 200 },
  thanks: { color: colors.text, textAlign: "center", marginTop: space.xxl, fontSize: font.body },
  payBtn: {
    marginTop: space.lg,
    backgroundColor: colors.accent,
    borderRadius: radius.pill,
    paddingVertical: space.lg,
    alignItems: "center"
  },
  payText: { color: "#1a1a1a", fontSize: font.heading, fontWeight: "800" },
  pressed: { opacity: 0.7 }
});
