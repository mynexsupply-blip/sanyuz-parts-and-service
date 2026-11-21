import type { Dict } from "../core";
import { DICT_COMMON } from "./common";
import { DICT_DATA } from "./data";
import { DICT_HOME } from "./home";
import { DICT_LEGAL } from "./legal";
import { DICT_PAGES } from "./pages";

export const DICT: Dict = { ...DICT_DATA, ...DICT_COMMON, ...DICT_HOME, ...DICT_PAGES, ...DICT_LEGAL };
