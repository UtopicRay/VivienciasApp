import { drizzle } from "drizzle-orm/expo-sqlite";
import { openDatabaseSync } from "expo-sqlite";

const expoDb = openDatabaseSync("vivencias.db", {
  enableChangeListener: true,
});

export const db = drizzle(expoDb);
