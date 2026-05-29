import { useEffect, useState } from "react";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";
import AdMobPlaceholder from "../components/AdMobPlaceholder";
import ScreenHeader from "../components/ScreenHeader";
import { getLink } from "../storage";
import { colors, font, space } from "../theme";

export default function InfoScreen({ navigation }) {
  const [link, setLinkValue] = useState("");
  useEffect(() => { (async () => setLinkValue(await getLink()))(); }, []);

  return (
    <View style={styles.root}>
      <ScreenHeader title="안내 및 정책" onBack={() => navigation.goBack()} />
      <AdMobPlaceholder />

      <View style={styles.body}>
        <Text style={styles.title}>안내및정책사항 안내글.</Text>
        <Pressable onPress={() => link && Linking.openURL(link)}>
          <Text style={styles.link}>Google Docs 링크</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  body: { padding: space.lg, alignItems: "center", marginTop: space.lg },
  title: { color: colors.text, fontSize: font.body, fontWeight: "700" },
  link: { color: colors.text, fontSize: font.body, fontWeight: "700", marginTop: space.xs, textDecorationLine: "underline" }
});
