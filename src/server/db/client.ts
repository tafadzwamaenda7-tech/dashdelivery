import { drizzle } from "drizzle-orm/d1";

import { requireDatabase, type RuntimeEnv } from "../env";
import * as schema from "./schema";

export function getDb(env: RuntimeEnv) {
  return drizzle(requireDatabase(env), { schema });
}
