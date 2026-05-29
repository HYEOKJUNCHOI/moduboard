import * as MediaLibrary from "expo-media-library";
import { useRef, useState } from "react";
import { Alert, Image, StyleSheet, Text, View } from "react-native";
import ViewShot from "react-native-view-shot";
import AdMobPlaceholder from "../components/AdMobPlaceholder";
import BoardOverlay from "../components/BoardOverlay";
import PillButton from "../components/PillButton";
import ScreenHeader from "../components/ScreenHeader";
import { addRecord } from "../storage";
import { colors, space } from "../theme";

export default function PreviewScreen({ route, navigation }) {
  const { uri, board } = route.params;
  const shotRef = useRef(null);
  const [saving, setSaving] = useState(false);

  const save = async () => {
    if (saving) return;
    setSaving(true);
    try {
      const perm = await MediaLibrary.requestPermissionsAsync();
      if (!perm.granted) {
        Alert.alert("권한 필요", "사진 저장 권한이 필요합니다.");
        return;
      }
      const out = await shotRef.current.capture();
      await MediaLibrary.saveToLibraryAsync(out);
      await addRecord({ projectName: board.projectName, location: board.location, date: board.date });
      Alert.alert("저장 완료", "갤러리에 저장되었습니다.", [
        { text: "확인", onPress: () => navigation.popToTop() }
      ]);
    } catch (e) {
      Alert.alert("저장 실패", String(e?.message ?? e));
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={styles.root}>
      <ScreenHeader title="미리보기" onBack={() => navigation.goBack()} />
      <AdMobPlaceholder />

      <View style={styles.body}>
        <ViewShot ref={shotRef} options={{ format: "jpg", quality: 0.92 }} style={styles.shotBox}>
          <Image source={{ uri }} style={styles.photo} resizeMode="cover" />
          <View style={styles.overlayWrap}>
            <BoardOverlay values={board} scale={1.0} />
          </View>
          <View style={styles.photoLabelWrap} pointerEvents="none">
            <Text style={styles.photoLabel}>사진</Text>
          </View>
        </ViewShot>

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
    marginTop: space.xxl
  }
});
