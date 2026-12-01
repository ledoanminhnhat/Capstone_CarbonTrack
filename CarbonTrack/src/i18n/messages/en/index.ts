/**
 * Bản tiếng Anh = bản gốc. Mỗi file là bản dịch của một trang.
 * Thêm key mới ở đây trước, rồi thêm vào file cùng tên trong vi/ (TypeScript báo nếu thiếu).
 * Biến trong câu viết dạng {name}, truyền vào qua t("key", { name: "..." }).
 */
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

const en = {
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

export default en;
