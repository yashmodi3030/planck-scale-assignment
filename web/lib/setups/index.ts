import type { Setup } from "../setup";
import { car } from "./car";
import { lab } from "./lab";

export const SETUPS: Record<string, Setup> = { lab, car };
