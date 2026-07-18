var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");
var t, r = require("../../utils/index"),
  i = require("../../../../mergeTraincommon/new/script/api.js"),
  n = require("../../../../mergeTraincommon/new/script/reqService.js"),
  a = (t = n) && t.__esModule ? t : {
    default: t
  };
require("../../../../../util/regenerator-runtime.js");
(0, r.createComponent)({
  data: {
    isAgree: !1,
    crossAgree: []
  },
  attached: function() {
    var e = r.tUtil.getStorage("train_grab_agreement_status");
    this.setData({
      isAgree: !!e
    })
  },
  methods: {
    loadConfiguration: function(t, r) {
      var n = this;
      return function(e) {
        return function() {
          var t = e.apply(this, arguments);
          return new Promise((function(e, r) {
            return function i(n, a) {
              try {
                var o = t[n](a),
                  s = o.value
              } catch (e) {
                return void r(e)
              }
              return o.done ? void e(s) : Promise.resolve(s).then((function(e) {
                i("next", e)
              }), (function(e) {
                i("throw", e)
              }))
            }("next")
          }))
        }
      }(e().mark((function o() {
        var s, u, c, l, g, f;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return n._isHK = !!r, n.setData({
                crossAgree: []
              }), e.prev = 2, e.next = 5, a.default.apiPost(i.apiList.getConfiguration, {
                keys: ["CrossBorderPdfConfigV1"]
              });
            case 5:
              if (e.t0 = e.sent, e.t0) {
                e.next = 8;
                break
              }
              e.t0 = {};
            case 8:
              for (s = e.t0, u = s.iTrainConfig || {}, c = u.CrossBorderPdfConfigV1 || [], l = [], g = 0; g < c.length; g++)(f = c[g]).fileList && f.station && f.station.length && (f.station.includes(t.depStationName) || f.station.includes(t.arrStationName)) && (l = l.concat(f.fileList));
              n.setData({
                crossAgree: l
              }), e.next = 19;
              break;
            case 16:
              e.prev = 16, e.t1 = e.catch(2), console.error(e.t1);
            case 19:
            case "end":
              return e.stop()
          }
        }), o, n, [
          [2, 16]
        ])
      })))()
    },
    setIsAgree: function() {
      this.setData({
        isAgree: !0
      }), r.tUtil.setStorage("train_grab_agreement_status", !0)
    },
    checkAgree: function(e) {
      var t = this;
      return this.data.isAgree ? Promise.resolve(!0) : new Promise((function(i) {
        return e ? (e.show({
          type: "A",
          showCross: !0,
          title: "用户服务协议",
          content: "根据监管政策要求，使用火车票服务需同意《火车票服务协议》和《用户违规行为与法律责任须知》",
          bgCloseFn: function() {
            i(!1)
          },
          button: [{
            text: "同意",
            style: "color: #07C160; font-weight: bold;",
            fn: function() {
              t.setIsAgree(), i(!0)
            }
          }]
        }), void r.tUtil.pushEvent("B15ydtk-submit-fuwuxieyi-show")) : void i(!1)
      }))
    },
    changeEv: function() {
      this.setData({
        isAgree: !this.data.isAgree
      }), r.tUtil.setStorage("train_grab_agreement_status", this.data.isAgree)
    },
    bottomLinkEv: function(e) {
      var t = e.currentTarget.id,
        r = encodeURIComponent;
      if ("pdf" != t && "userRule" != t)
        if ("know" != t) {
          var i = {
              server: "https://livechat.ly.com/out/chat?ProductId=9&SourceType=16&PageId=9011&FPage=" + r("https://wx.17u.cn/train/trainbook.html"),
              rule: "https://train.17u.cn/universal-wx/wx/#/protocol?noClose=1"
            },
            n = "/page/home/webview/webview?needwrap=1&isSocket=TravelTrainH5&src=" + r(i[t]);
          wx.navigateTo({
            url: n
          })
        } else {
          var a = "https://wx.17u.cn/hcpzt/vitamin/instructions/tc?type=" + (this._isHK ? "kj" : "qpk");
          wx.navigateTo({
            url: "/page/home/webview/webview?src=" + r(a)
          })
        }
      else {
        var o = e.currentTarget.dataset.index,
          s = "pdf" == t ? this.data.crossAgree[o].pdf : "https://file.40017.cn/trainwechat/miniapp/user-rules.pdf";
        this.openPDF(s)
      }
    },
    openPDF: function(e) {
      r.tUtil.showLoading("预览中"), wx.downloadFile({
        url: e,
        complete: function(e) {
          r.tUtil.hideLoading(), e && e.tempFilePath ? wx.openDocument({
            filePath: e.tempFilePath,
            fileType: "pdf",
            fail: function() {
              r.tUtil.showToast("文件预览失败！")
            }
          }) : r.tUtil.showToast("文件预览失败！")
        }
      })
    }
  }
});