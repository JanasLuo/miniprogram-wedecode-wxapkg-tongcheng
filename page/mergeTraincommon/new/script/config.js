var a = require("./enum"),
  e = getApp(),
  t = {
    title: "机票火车票智慧出行",
    height: e.globalData.hideNavBar ? 0 : 1 * e.globalData.totalNavHeightNew,
    isIPhone: e.globalData.isIPhone,
    background: "linear-gradient(270deg, #3DBAA2 0%, #19C580 100%)",
    coverZIndex: 25e3
  };
module.exports = {
  cacheTime: 6e5,
  pid: 852,
  native: 1,
  appId: "wx336dcaf6a1ecf632",
  navbar: t,
  seatClassEnum: a.seatClassEnum,
  seatCodeEnum: {
    0: "无座",
    1: "座位",
    2: "上铺",
    3: "中铺",
    4: "下铺",
    5: "卧铺"
  }
};