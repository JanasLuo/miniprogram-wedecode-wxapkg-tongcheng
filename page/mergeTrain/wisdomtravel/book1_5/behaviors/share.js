require("../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function r(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, r) {
      return function n(i, a) {
        try {
          var o = t[i](a),
            s = o.value
        } catch (e) {
          return void r(e)
        }
        return o.done ? void e(s) : Promise.resolve(s).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}
var n = t(require("../../../../../util/common.js")),
  i = t(require("../../../../mergeTraincommon/script/tUtil.js"));
module.exports = Behavior({
  data: {
    aesUnionid: "",
    b15ShareScene: {
      hx_sgd_share_hy: "hx-sgd-share-hy",
      hx_sgd_share_pyq: "hx-sgd-share-pyq",
      hx_jieping_btnshare: "hx-jieping-btnshare",
      hx_jieping_erweimashare: "hx-jieping-erweimashare",
      hx_btn_share: "hx-btn-share"
    }
  },
  methods: {
    getShareKey: function(e, t) {
      return "裂变_" + (this.data.b15ShareScene[e] || "") + "_" + this.getAesUnionId() + "_" + Math.floor((new Date).getTime() / 1e3) + (t ? "_" + t : "")
    },
    getAesUnionId: function() {
      return this.data.aesUnionid || (this.data.aesUnionid = wx.getStorageSync("tongcheng.aesUnionId") || "", this.setData({
        aesUnionid: this.data.aesUnionid
      })), this.data.aesUnionid
    },
    checkTrafficInfosWithShare: function(e) {
      return !(!e || !e.length) || void wx.reLaunch({
        url: "/page/home/index/index"
      })
    },
    pageOnUserCaptureScreen: function() {
      var t, n = this;
      wx.tcUtil.offUserCaptureScreen(), wx.tcUtil.onUserCaptureScreen((t = r(e().mark((function t(r) {
        var a, o, s, h, c, f, d, u, m;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              console.log("用户截屏了"), a = n.data, o = a.transferType, s = a.trafficInfos, h = a.refId, c = a.planCode, f = a.options, ["FF", "FT", "TF", "IT", "TI"].indexOf(o) > -1 && s && s.length > 1 && (d = (getApp().globalData || {}).locationInfo || {}, u = d.nameShort || d.ShortName || d.Name || "", i.default.pushEvent("hxwx-new-zxxz-jieping-show", JSON.stringify({
                trafficType: o,
                fromCity: s[0].fromCity,
                toCity: s[1].toCity,
                fromDate: s[0].fromDateTime.split(" ")[0],
                refId: h,
                planCode: c,
                kktraceid: f.kktraceid,
                firstNo: s[0].trafficNo,
                secondNo: s[1].trafficNo,
                firstToStationCode: s[0].toStationCode,
                firstFromStationCode: s[0].fromStationCode,
                secondToStationCode: s[1].toStationCode,
                secondFromStationCode: s[1].fromStationCode,
                firstFromDateTime: s[0].fromDateTime,
                firstToDateTime: s[0].toDateTime,
                secondFromDateTime: s[1].fromDateTime,
                secondToDateTime: s[1].toDateTime,
                userCity: u,
                userPosition: d.latitude ? [d.latitude, d.longitude] : []
              }))), ["TT"].includes(n.data.transferType) && ((m = n.selectComponent("#shareMask")) && m.init(n.data.options, n.getShareKey, "B"), n.shareTrack("裂变_hxccxq_jieping_show", "裂变_慧行车次详情_截屏弹窗曝光", {
                from: n.options.from,
                shareKey: n.getShareKey("hx_jieping_btnshare", "20250919hxccxqyjieping_B"),
                refId: n.options.refId,
                isShow: !0
              }), n.shareTrack("裂变_hxccxq_jieping", "裂变_慧行车次详情_截屏监控", {
                from: n.options.from,
                shareKey: n.getShareKey("hx_jieping_btnshare", "20250919hxccxqyjieping_B"),
                refId: n.options.refId,
                isShow: !0
              }));
            case 4:
            case "end":
              return e.stop()
          }
        }), t, n)
      }))), function(e) {
        return t.apply(this, arguments)
      }))
    },
    getCodeOptions: function(t) {
      var i = this;
      return r(e().mark((function r() {
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.abrupt("return", new Promise((function(e) {
                n.default.bQRCode(t.scene, (function(t) {
                  var r = (t || {}).PathJson || {};
                  e(r)
                }), (function(t) {
                  e({})
                }))
              })));
            case 1:
            case "end":
              return e.stop()
          }
        }), r, i)
      })))()
    },
    onShareTrack: function(e) {
      this.shareTrack(e.detail.action, e.detail.label, e.detail.data)
    },
    shareTrack: function(e, t, r) {
      var n = {
        activityName: "慧行车次详情自然分享",
        from: "慧行车次详情",
        essentialClick: r.isShow ? "否" : "是",
        refid: r.refId || ""
      };
      if (r.shareKey) {
        var a = r.shareKey.split("_");
        n.scene = a[1] || "", n.fromid = a[2] + "_" + a[3], n.ab = a[4] || "", n.abv = a[5] || ""
      }
      "share" != r.from && (n.scheme = "listRec" === r.from ? "同车换座" : "中转"), i.default.pushEvent(e, JSON.stringify({
        experiment: n
      }), t)
    }
  }
});