import { StyleSheet, Text, View } from "react-native";

const INK = "#000000";
const PAPER = "#ffffff";
const LABEL_BG = "#d6d3d1";
const ALT_BG = "#a1a1aa";

export default function BoardOverlay({ values }) {
  return (
    <View style={styles.outline}>
      <Cell x={10} y={11} w={45} h={36} bg={LABEL_BG} text="현장명" labelStyle />
      <Cell x={55} y={11} w={319} h={36} bg={PAPER} text={values.projectName} />

      <Cell x={10} y={46} w={45} h={36} bg={LABEL_BG} text="위 치" labelStyle />
      <Cell x={55} y={46} w={319} h={36} bg={PAPER} text={values.location} />

      <Cell x={10} y={81} w={45} h={36} bg={LABEL_BG} text="규 격" labelStyle />
      <Cell x={55} y={81} w={120} h={36} bg={PAPER} text={values.spec} />
      <Cell x={175} y={81} w={55} h={36} bg={PAPER} text={values.qty} />
      <Cell x={230} y={81} w={144} h={36} bg={PAPER} text={values.date} />

      <Cell x={10} y={116} w={55} h={36} bg={LABEL_BG} text={"대기온도\n(℃)"} small />
      <Cell x={65} y={116} w={55} h={36} bg={LABEL_BG} text={"슬럼프\n(mm)"} small />
      <Cell x={120} y={116} w={55} h={36} bg={ALT_BG} text={"공기량\n(%)"} small />
      <Cell x={175} y={116} w={55} h={36} bg={LABEL_BG} text={"염화물\n(kg/m3)"} small />
      <Cell x={230} y={116} w={55} h={36} bg={LABEL_BG} text={"단위수량\n(kg/m3)"} small />
      <Cell x={285} y={116} w={89} h={36} bg={LABEL_BG} text={"콘크리트\n온도(℃)"} small />

      <Cell x={10} y={151} w={55} h={36} bg={PAPER} text={values.temp} small />
      <Cell x={65} y={151} w={55} h={36} bg={PAPER} text={values.slump} small />
      <Cell x={120} y={151} w={55} h={36} bg={PAPER} text={values.airContent} small />
      <Cell x={175} y={151} w={55} h={36} bg={PAPER} text={values.chloride} small />
      <Cell x={230} y={151} w={55} h={36} bg={PAPER} text={values.unitWater} small />
      <Cell x={285} y={151} w={89} h={36} bg={PAPER} text={values.concreteTemp} small />

      <Cell x={10} y={186} w={45} h={36} bg={LABEL_BG} text="회사명" labelStyle />
      <Cell x={55} y={186} w={319} h={36} bg={PAPER} text={values.company} />
    </View>
  );
}

function Cell({ x, y, w, h, bg, text, labelStyle, small }) {
  return (
    <View style={[styles.cell, { left: x, top: y, width: w, height: h, backgroundColor: bg }]}>
      <Text
        style={[
          styles.cellText,
          small ? styles.small : labelStyle ? styles.label : null
        ]}
        numberOfLines={2}
      >
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  outline: {
    position: "absolute",
    left: 0,
    top: 170,
    width: 384,
    height: 240,
    borderRadius: 10,
    borderWidth: 5,
    borderColor: "#57534e",
    backgroundColor: "transparent"
  },
  cell: {
    position: "absolute",
    borderWidth: 1,
    borderColor: INK,
    alignItems: "center",
    justifyContent: "center"
  },
  cellText: {
    color: INK,
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center"
  },
  label: {
    fontSize: 14,
    fontWeight: "500"
  },
  small: {
    fontSize: 11,
    fontWeight: "500",
    lineHeight: 13
  }
});
