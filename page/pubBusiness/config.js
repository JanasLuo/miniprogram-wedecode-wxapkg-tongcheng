var e = (__wxConfig || {}).envVersion,
  t = (void 0 === e ? "" : e) || "release",
  c = "";
switch (t) {
  case "develop":
  case "trial":
    c = "https://wx.17u.cn";
    break;
  default:
    c = "https://wx.17u.cn"
}
module.exports = {
  storageKeyPrefix: "vacation_journey",
  ENV: t,
  baseURL: c,
  cusServiveUrl: "https://wx.17u.cn/cvgzt/20220225conduction/index?key=03bf440f42cb7cf8e07ec8b0240171d6&refid=2000031742"
};