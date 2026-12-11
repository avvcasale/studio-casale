import { config } from "dotenv";

config({ path: ".dev.vars" });
config({ path: ".env.local" });
config();
