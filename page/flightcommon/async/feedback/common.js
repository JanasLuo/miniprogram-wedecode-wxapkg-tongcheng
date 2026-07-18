Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.findLastIndex = function(e, r) {
  for (var t = e.length - 1; t >= 0; t--)
    if (r(e[t], t, e)) return t;
  return -1
};
exports.QUEST_TYPE = {
  Single: 1,
  Multiple: 2,
  Comment: 6,
  Star: 7,
  Score: 8,
  Emoji: 27
}, exports.API_URL = {
  getForOrder: "https://wx.17u.cn/mihawkapi/questionnaire/getForOrder",
  reply: "https://wx.17u.cn/mihawkapi/questionnaire/reply"
};