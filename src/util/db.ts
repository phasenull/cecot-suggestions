import {Database} from "bun:sqlite"
import { drizzle } from "drizzle-orm/bun-sqlite"
const database = new Database("CECOT.db")
export const db = drizzle(database)