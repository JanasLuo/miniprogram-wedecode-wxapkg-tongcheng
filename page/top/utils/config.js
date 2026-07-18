Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = "https://wx.17u.cn";
__wxConfig && "develop" === __wxConfig.envVersion && (e = "https://wx.t.17u.cn");
var t = "https://www.ly.com/",
  s = e,
  o = e + "/xcxpubapi/area",
  n = e + "/scenery",
  r = e + "/wlfrontend/miniprogram",
  c = e + "/wlfrontend/utils",
  i = e + "/wlfrontend/carmini",
  p = e + "/wlfrontend/module",
  a = "https://tracklog.17usoft.com/scenery/SceneryTrackService.ashx",
  x = "299698A2-E492-43CD-855D-CB09BFF624C6",
  l = "https://arsenalgw.elong.com/marketing",
  f = {
    0: {
      account: "e03f275bcd2cfb670874ba441ac3e7ee",
      key: "215ee8a1eaff33caa06519a4def6aea0"
    },
    1: {
      account: "ca56a6a2ab71476c8202a5e93bd21b69",
      key: "4aeb16f802ba452d8ff0ee187d0b4e23"
    },
    2: {},
    3: {},
    4: {}
  };
exports.apiPrefix = "https://topapi.ly.com", exports.mobile = "https://m.ly.com/", exports.pcHost = t, exports.socketHost = "wss://scenery.17u.cn", exports.socketPrefix = "https://scenery.17u.cn", exports.wchat17u = s, exports.xcxpubapi = o, exports.sceneryHost = n, exports.newSceneryHost = r, exports.sceneryUtils = c, exports.carminiHost = i, exports.transmitHost = p, exports.wlinnerapi = "http://wlinnerapi.17usoft.com", exports.sceneryTrack = a, exports.defaultRefid = "319527329", exports.channelKey = x, exports.clientType = 1, exports.platId = 852, exports.marketHost = l, exports.encryptionConfig = f, exports.ticketTensionTipStorage = "ticket_tension_tip", exports.ticketTensionTipSelectNoRemind = "ticket_tension_tip_select_no_remind", exports.default = {
  apiPrefix: "https://topapi.ly.com",
  mobile: "https://m.ly.com/",
  pcHost: t,
  socketHost: "wss://scenery.17u.cn",
  socketPrefix: "https://scenery.17u.cn",
  wchat17u: s,
  xcxpubapi: o,
  sceneryHost: n,
  newSceneryHost: r,
  sceneryUtils: c,
  carminiHost: i,
  transmitHost: p,
  wlinnerapi: "http://wlinnerapi.17usoft.com",
  sceneryTrack: a,
  defaultRefid: "319527329",
  channelKey: x,
  clientType: 1,
  platId: 852,
  marketHost: l,
  encryptionConfig: f,
  ticketTensionTipStorage: "ticket_tension_tip",
  ticketTensionTipSelectNoRemind: "ticket_tension_tip_select_no_remind"
};