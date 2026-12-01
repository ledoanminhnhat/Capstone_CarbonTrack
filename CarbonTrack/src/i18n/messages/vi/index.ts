import type { Messages } from "../../types";
import common from "./common";
import nav from "./nav";
import auth from "./auth";
import settings from "./settings";
import home from "./home";
import history from "./history";
import challenges from "./challenges";
import community from "./community";
import recommendations from "./recommendations";
import admin from "./admin";

/** Bản tiếng Việt, cấu trúc giống hệt en/. */
const vi: Messages = {
  ...common,
  ...nav,
  ...auth,
  ...settings,
  ...home,
  ...history,
  ...challenges,
  ...community,
  ...recommendations,
  ...admin,
};

export default vi;
