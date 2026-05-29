import AsyncStorage from "@react-native-async-storage/async-storage";
import { defaultBoardValues } from "./boardData";

const KEYS = {
  PIN: "@soo/pin",
  LINK: "@soo/link",
  RECORDS: "@soo/records",
  ACTIVE_BOARD: "@soo/activeBoard"
};

const DEFAULT_PIN = "5555";
const DEFAULT_LINK = "https://docs.google.com/document/d/your-id";

export async function getPin() {
  const v = await AsyncStorage.getItem(KEYS.PIN);
  return v ?? DEFAULT_PIN;
}

export async function setPin(pin) {
  await AsyncStorage.setItem(KEYS.PIN, pin);
}

export async function getLink() {
  const v = await AsyncStorage.getItem(KEYS.LINK);
  return v ?? DEFAULT_LINK;
}

export async function setLink(link) {
  await AsyncStorage.setItem(KEYS.LINK, link);
}

export async function getRecords() {
  const v = await AsyncStorage.getItem(KEYS.RECORDS);
  if (!v) return [];
  try {
    return JSON.parse(v);
  } catch {
    return [];
  }
}

export async function addRecord(record) {
  const list = await getRecords();
  const next = [{ ...record, id: String(Date.now()), createdAt: Date.now() }, ...list];
  await AsyncStorage.setItem(KEYS.RECORDS, JSON.stringify(next));
  return next;
}

export async function deleteRecord(id) {
  const list = await getRecords();
  const next = list.filter((r) => r.id !== id);
  await AsyncStorage.setItem(KEYS.RECORDS, JSON.stringify(next));
  return next;
}

export async function getActiveBoard() {
  const v = await AsyncStorage.getItem(KEYS.ACTIVE_BOARD);
  if (!v) return { ...defaultBoardValues };
  try {
    const saved = JSON.parse(v);
    const merged = { ...defaultBoardValues };
    for (const k of Object.keys(defaultBoardValues)) {
      const sv = saved[k];
      if (sv != null && sv !== "") merged[k] = sv;
    }
    return merged;
  } catch {
    return { ...defaultBoardValues };
  }
}

export async function setActiveBoard(values) {
  const clean = {};
  for (const k of Object.keys(defaultBoardValues)) {
    const v = values[k];
    if (v != null && v !== "") clean[k] = v;
  }
  await AsyncStorage.setItem(KEYS.ACTIVE_BOARD, JSON.stringify(clean));
}
