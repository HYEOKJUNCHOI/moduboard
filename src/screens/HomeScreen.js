import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef, useState } from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";
import BoardOverlay from "../components/BoardOverlay";
import { defaultBoardValues } from "../boardData";
import { getActiveBoard, setActiveBoard } from "../storage";

const FIELDS = [
  { key: "projectName", label: "공사명" },
  { key: "location", label: "위 치" },
  { key: "spec", label: "규 격" },
  { key: "qty", label: "회 수" },
  { key: "date", label: "일 자" },
  { key: "temp", label: "대기온도" },
  { key: "slump", label: "슬럼프" },
  { key: "airContent", label: "공기량" },
  { key: "chloride", label: "염화물" },
  { key: "unitWater", label: "단위수량" },
  { key: "concreteTemp", label: "콘크리트온도" },
  { key: "company", label: "회사명" }
];

export default function HomeScreen({ navigation }) {
  const [board, setBoard] = useState(defaultBoardValues);
  const [fieldIdx, setFieldIdx] = useState(0);
  const [draft, setDraft] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    const unsub = navigation.addListener("focus", async () => {
      const saved = await getActiveBoard();
      if (saved) setBoard({ ...defaultBoardValues, ...saved });
    });
    return unsub;
  }, [navigation]);

  const currentField = FIELDS[fieldIdx];

  useEffect(() => {
    setDraft(board[currentField.key] ?? "");
  }, [fieldIdx, board, currentField.key]);

  const commit = async () => {
    const next = { ...board, [currentField.key]: draft };
    setBoard(next);
    await setActiveBoard(next);
  };

  const shoot = () => {
    commit();
    navigation.navigate("Preview", { uri: null, board });
  };

  const nextField = () => setFieldIdx((i) => (i + 1) % FIELDS.length);

  return (
    <View style={styles.root}>
      <View style={styles.statusBar} />

      <View style={styles.titleWrap}>
        <Text style={styles.title}>모두의 품질보드판</Text>
      </View>

      <View style={styles.admob}>
        <Text style={styles.admobText}>AdMob Adaptive Banner</Text>
      </View>

      <BoardOverlay values={board} />

      <View style={styles.iconBar}>
        <Pressable onPress={() => navigation.navigate("Info")} style={[styles.iconBtn, { left: 21, top: 44 - 32 }]} hitSlop={8}>
          <Ionicons name="information-circle" size={40} color="#f6c842" />
        </Pressable>
        <Pressable onPress={() => navigation.navigate("RecentRecords")} style={[styles.iconBtn, { left: 83, top: 0 }]} hitSlop={8}>
          <Ionicons name="image-outline" size={40} color="#ffffff" />
        </Pressable>
        <Pressable onPress={shoot} style={[styles.shutter]} />
        <Pressable onPress={() => setMenuOpen(true)} style={[styles.iconBtn, { left: 238, top: 0 }]} hitSlop={8}>
          <Ionicons name="share-social-outline" size={36} color="#ffffff" />
        </Pressable>
        <Pressable onPress={() => navigation.navigate("Donation")} style={[styles.iconBtn, { left: 301, top: 0 }]} hitSlop={8}>
          <Ionicons name="heart-outline" size={40} color="#ffffff" />
        </Pressable>
      </View>

      <View style={styles.helpWrap}>
        <Text style={styles.help}>앨범버튼 길게 누르면 저장경로를 변경할 수 있습니다.</Text>
      </View>

      <View style={styles.inputArea}>
        <Pressable onPress={nextField} style={styles.labelPill}>
          <Text style={styles.labelPillText}>{currentField.label}</Text>
        </Pressable>

        <View style={styles.inputPill}>
          <TextInput
            ref={inputRef}
            value={draft}
            onChangeText={setDraft}
            onBlur={commit}
            onSubmitEditing={commit}
            placeholder="입력하세요."
            placeholderTextColor="#000"
            style={styles.input}
          />
          <View style={styles.inputDot} />
        </View>

        <Pressable onPress={nextField} style={styles.toggleDot} />
      </View>

      <Pressable onPress={() => setMenuOpen(true)} style={styles.menuBtn} hitSlop={12}>
        <Text style={styles.menuBtnText}>≡</Text>
      </Pressable>

      <Modal transparent visible={menuOpen} animationType="fade" onRequestClose={() => setMenuOpen(false)}>
        <Pressable style={styles.menuBackdrop} onPress={() => setMenuOpen(false)}>
          <View style={styles.menuPanel}>
            {[
              { label: "최근기록", to: "RecentRecords" },
              { label: "관리자 로그인", to: "AdminLogin" },
              { label: "안내 및 정책", to: "Info" },
              { label: "개발자 후원하기", to: "Donation" }
            ].map((m) => (
              <Pressable
                key={m.to}
                onPress={() => {
                  setMenuOpen(false);
                  navigation.navigate(m.to);
                }}
                style={({ pressed }) => [styles.menuItem, pressed && { opacity: 0.6 }]}
              >
                <Text style={styles.menuItemText}>{m.label}</Text>
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, width: 384, height: 800, backgroundColor: "#000", position: "relative" },

  statusBar: { position: "absolute", left: 0, top: 0, width: 384, height: 40, backgroundColor: "#000" },

  titleWrap: { position: "absolute", left: 0, top: 40, width: 384, height: 40, alignItems: "center", justifyContent: "center" },
  title: { color: "#ffffff", fontSize: 24, fontWeight: "500", textAlign: "center" },

  admob: { position: "absolute", left: 0, top: 80, width: 384, height: 56, backgroundColor: "#a1a1aa", borderWidth: 1, borderColor: "#000", alignItems: "center", justifyContent: "center" },
  admobText: { color: "#000", fontSize: 16, fontWeight: "400" },

  iconBar: { position: "absolute", left: 0, top: 416, width: 384, height: 80 },
  iconBtn: { position: "absolute", width: 40, height: 40, alignItems: "center", justifyContent: "center" },
  shutter: { position: "absolute", left: 145, top: 5, width: 70, height: 70, borderRadius: 35, backgroundColor: "#ffffff" },

  helpWrap: { position: "absolute", left: 0, top: 500, width: 384, height: 40, alignItems: "center", justifyContent: "center" },
  help: { color: "#ffffff", fontSize: 14, fontWeight: "500", textAlign: "center" },

  inputArea: { position: "absolute", left: 10, top: 650, width: 320, height: 80 },
  labelPill: {
    position: "absolute", left: 0, top: 0, width: 112, height: 28,
    backgroundColor: "#a1a1aa", borderRadius: 14,
    alignItems: "center", justifyContent: "center"
  },
  labelPillText: { color: "#000", fontSize: 16, fontWeight: "500" },
  inputPill: {
    position: "absolute", left: 0, top: 40, width: 288, height: 28,
    backgroundColor: "#a1a1aa", borderRadius: 14,
    flexDirection: "row", alignItems: "center"
  },
  input: { flex: 1, color: "#000", fontSize: 16, fontWeight: "500", paddingHorizontal: 16, textAlign: "center" },
  inputDot: { position: "absolute", right: 1, top: 0, width: 28, height: 28, borderRadius: 14, backgroundColor: "#000" },
  toggleDot: { position: "absolute", left: 301, top: 40, width: 28, height: 28, borderRadius: 14, backgroundColor: "#a1a1aa" },

  menuBtn: { position: "absolute", top: 8, right: 12, width: 36, height: 36, alignItems: "center", justifyContent: "center" },
  menuBtnText: { color: "#fff", fontSize: 22, lineHeight: 24 },
  menuBackdrop: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "flex-start", alignItems: "flex-end", paddingTop: 60, paddingRight: 16 },
  menuPanel: { backgroundColor: "#2a2a2a", borderRadius: 22, paddingVertical: 8, minWidth: 200 },
  menuItem: { paddingVertical: 12, paddingHorizontal: 20 },
  menuItemText: { color: "#fff", fontSize: 15, fontWeight: "600" }
});
