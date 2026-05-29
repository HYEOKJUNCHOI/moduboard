import { useState } from "react";
import { Alert, Image, StyleSheet, Text, View } from "react-native";
import AdMobPlaceholder from "../components/AdMobPlaceholder";
import BoardOverlay from "../components/BoardOverlay";
import PillButton from "../components/PillButton";
import ScreenHeader from "../components/ScreenHeader";
import { addRecord } from "../storage";
import { colors, space } from "../theme";

export default function PreviewScreen({ route, navigation }) {
  const { uri, board } = route.params;
  const [saving, setSaving] = useState(false);

  const save = async () => {
    if (saving) return;
    setSaving(true);
    try {
      await addRecord({ projectName: board.projectName, location: board.location, date: board.date });
      Alert.alert("웹 미리보기", "웹에서는 갤러리 저장이 지원되지 않습니다. 최근기록만 저장했어요.", [
        { text: "확인", onPress: () => navigation.popToTop() }
      ]);
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.root}>
      <ScreenHeader title="미리보기" onBack={() => navigation.goBack()} />
      <AdMobPlaceholder />

      <View style={styles.body}>
        <View style={styles.shotBox}>
          {uri ? <Image source={{ uri }} style={styles.photo} resizeMode="cover" /> : null}
          <View style={styles.overlayWrap}>
            <BoardOverlay values={board} scale={1.0} />
          </View>
          <View style={styles.photoLabelWrap} pointerEvents="none">
            <Text style={styles.photoLabel}>사진</Text>
          </View>
        </View>

        <View style={styles.actions}>
          <PillButton label="다시찍기" onPress={() => navigation.goBack()} />
          <PillButton label={saving ? "저장중..." : "저장하기"} onPress={save} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  body: { flex: 1, padding: space.lg, alignItems: "center" },
  shotBox: {
    width: "100%",
    maxWidth: 400,
    aspectRatio: 3 / 4,
    backgroundColor: "#0a0a0a",
    position: "relative",
    overflow: "hidden"
  },
  photo: { ...StyleSheet.absoluteFillObject },
  photoLabelWrap: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center"
  },
  photoLabel: { color: "rgba(255,255,255,0.45)", fontSize: 18, fontWeight: "700" },
  overlayWrap: {
    position: "absolute",
    bottom: space.md,
    left: space.md,
    right: space.md
  },
  actions: {
    flexDirection: "row",
    gap: space.lg,
    marginTop: space.xl
  }
});
