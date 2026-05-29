export const defaultBoardValues = {
  projectName: "모두의 공장 신축공사",
  location: "공장동 기초",
  spec: "25-27-15",
  qty: "50 회",
  date: "26.05.26 화",
  temp: "17.5",
  slump: "170",
  airContent: "4.0",
  chloride: "0.035",
  unitWater: "170",
  concreteTemp: "170",
  company: "모두의 종합건설(주)"
};

export const boardRows = [
  { label: "현장명", key: "projectName", span: 5 },
  { label: "위 치", key: "location", span: 5 },
  { label: "규 격", key: "spec", multi: [
    { key: "spec", flex: 3 },
    { key: "qty", flex: 1 },
    { key: "date", flex: 2 }
  ]},
  { columns: ["대기온도(℃)", "공기량(%)", "염화물(kg/m³)", "단위수량(kg/m³)", "콘크리트온도(℃)"] },
  { values: ["temp", "slump", "airContent", "chloride", "concreteTemp"] },
  { label: "회사명", key: "company", span: 5 }
];
