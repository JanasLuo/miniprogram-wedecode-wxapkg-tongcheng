Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.initLoc = function() {
  var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
    e = t.showPrivacy,
    i = void 0 === e || e,
    s = t.cache,
    c = void 0 === s ? 3600 : s,
    n = t.isAuthor,
    r = void 0 === n || n,
    l = t.ctx,
    g = (0, a.getStorageSync)("selectCity") || {},
    y = new Date((new Date).toLocaleDateString()).getTime() + 864e5,
    S = y - parseInt((new Date).getTime()),
    h = wx.tcUtil.getPage();
  h.setData({
    locationType: 1
  }), l && l.setData && l.setData({
    locationType: 1
  });
  var D = {
    cname: "上海",
    cid: "321"
  };
  return new Promise((function(t, e) {
    o.default.location({
      cache: c,
      showPrivacy: i,
      isAuthor: r,
      callback: function(o) {
        var i = o.TcLocation,
          s = o.latitude,
          c = o.longitude;
        console.log("TcLocation", i);
        var n = i || {},
          r = n.id,
          y = n.nameShort,
          u = n.longg,
          d = n.latgg;
        if (y) {
          var P = {
            cid: r,
            cname: y,
            lon: u || "",
            lat: d || ""
          };
          (0, a.setStorageSync)("LbsCity", P, S), g && g.cid ? g.cid == r ? t({
            cityObj: P
          }) : (1 * !(0, a.getStorageSync)("hasDialogPoi") && ((0, a.setStorageSync)("hasDialogPoi", "1", S), h.setData({
            showPoiDialog: !0
          }), l && l.setData && l.setData({
            showPoiDialog: !0
          })), t({
            cityObj: g,
            curCity: P
          })) : ((0, a.setStorageSync)("selectCity", P, S), t({
            cityObj: P
          })), s && c && (0, a.setStorageSync)("poiLngLat", {
            lat: s,
            lon: c
          }, S)
        } else console.log("海外定位异常兜底"), g && g.cid ? (g.lbsFail = 1, (0, a.setStorageSync)("LbsCity", g, S), e(g)) : (D.lbsFail = 1, (0, a.setStorageSync)("LbsCity", D, S), (0, a.setStorageSync)("selectCity", D, S), e(D))
      },
      onGeoError: function(t) {
        console.log("onGeoError----error", t), 1 * !(0, a.getStorageSync)("hasNotePoi") ? ((0, a.setStorageSync)("hasNotePoi", "1", S), h.setData({
          showPoiNote: !0
        }), l && l.setData && l.setData({
          showPoiNote: !0
        })) : 1 * !(0, a.getStorageSync)("hasNotePoi2") && ((0, a.setStorageSync)("hasNotePoi2", "1", S), h.setData({
          showPoiNote: !0
        }), l && l.setData && l.setData({
          showPoiNote: !0
        })), g && g.cid ? (g.lbsFail = 1, (0, a.setStorageSync)("LbsCity", g, S), e(g)) : (D.lbsFail = 1, (0, a.setStorageSync)("LbsCity", D, S), (0, a.setStorageSync)("selectCity", D, S), e(D))
      }
    })
  }))
};
var t, e = require("../../../util/location"),
  o = (t = e) && t.__esModule ? t : {
    default: t
  },
  a = require("./storage");