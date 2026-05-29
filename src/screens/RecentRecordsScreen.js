import { useEffect, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import AdMobPlaceholder from "../components/AdMobPlaceholder";
import PillButton from "../components/PillButton";
import ScreenHeader from "../components/ScreenHeader";
import { defaultBoardValues } from "../boardData";
import { deleteRecord, getRecords, setActiveBoard } from "../storage";
import { colors, font, radius, space } from "../theme";

export default function RecentRecordsScreen({ navigation }) {
  const [records, setRecords] = useState([]);

  const load = async () => {
    const list = await getRecords();
    list.sort((a, b) => (a.projectName ?? "").localeCompare(b.projectName ?? "", "ko"));
    setRecords(list);
  };

  useEffect(() => {
    const unsub = navigation.addListener("focus", load);
    return unsub;
  }, [navigation]);

  const onPick = async (rec) => {
    await setActiveBoard({ ...defaultBoardValues, ...rec });
    navigation.popToTop();
  };

  const onDelete = async (id) => {
    const next = await deleteRecord(id);
    next.sort((a, b) => (a.projectName ?? "").localeCompare(b.projectName ?? "", "ko"));
    setRecords(next);
  };

  return (
    <View style={styles.root}>
      <ScreenHeader title="최근기록" onBack={() => navigation.goBack()} />
      <AdMobPlaceholder />

      <View style={styles.body}>
        <View style={styles.autoBtnWrap}>
          <PillButton label="항목명자동입력" onPress={() => navigation.popToTop()} />
        </View>

        <FlatList
          data={records}
          keyExtractor={(r) => r.id}
          ItemSeparatorComponent={() => <View style={{ height: space.md }} />}
          ListEmptyComponent={
            <Text style={styles.empty}>저장된 기록이 없습니다</Text>
          }
          renderItem={({ item }) => (
            <View style={styles.row}>
              <Pressable onPress={() => onPick(item)} style={({ pressed }) => [styles.rowLabel, pressed && styles.pressed]}>
                <Text style={styles.rowText} numberOfLines={1}>
                  {item.projectName} · {item.location}
                </Text>
              </Pressable>
              <Pressable onPress={() => onDelete(item.id)} style={({ pressed }) => [styles.delBtn, pressed && styles.pressed]}>
                <Text style={styles.delText}>삭제</Text>
              </Pressable>
            </View>
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  body: { flex: 1, padding: space.lg },
  autoBtnWrap: { flexDirection: "row", marginBottom: space.lg },
  row: { flexDirection: "row", alignItems: "center", gap: space.sm },
  rowLabel: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    paddingVertical: space.md,
    paddingHorizontal: space.xl
  },
  rowText: { color: colors.text, fontSize: font.body, fontWeight: "600" },
  delBtn: {
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    paddingVertical: space.md,
    paddingHorizontal: space.xl
  },
  delText: { color: colors.text, fontWeight: "700" },
  pressed: { opacity: 0.7 },
  empty: { color: colors.textDim, textAlign: "center", marginTop: space.huge }
});
