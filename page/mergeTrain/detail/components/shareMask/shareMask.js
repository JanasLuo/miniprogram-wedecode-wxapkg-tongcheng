var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, a) {
      return function r(i, n) {
        try {
          var o = t[i](n),
            s = o.value
        } catch (e) {
          return void a(e)
        }
        return o.done ? void e(s) : Promise.resolve(s).then((function(e) {
          r("next", e)
        }), (function(e) {
          r("throw", e)
        }))
      }("next")
    }))
  }
}
var a = require("../../../../mergeTraincommon/new/script/base"),
  r = "../../../../../util/",
  i = require(r + "util.js"),
  n = (require(r + "regenerator-runtime.js"), require("../../../../mergeTraincommon/script/tUtil.js"));
new a.BaseTpl;
Component({
  properties: {
    isPreRob: {
      type: Boolean,
      value: !1
    },
    preRobText: {
      type: String,
      value: ""
    },
    tdInfo: {
      type: Object,
      value: {}
    }
  },
  data: {
    showShareMask: !1,
    checked: !1,
    shareImg: {
      bgImg: "https://file.40017.cn/trainwechat/miniapp/detail/share/card_bg2.png",
      qrcode: "",
      traintype: "https://file.40017.cn/trainwechat/miniapp/detail/share/icon-traintype.png",
      arrow: "https://file.40017.cn/trainwechat/miniapp/detail/share/icon-arrow.png"
    },
    showActiveMask: !1,
    trainData: {
      trainCode: "",
      fromName: "",
      toName: "",
      fromDateTime: "",
      fromTime: "",
      toTime: ""
    }
  },
  methods: {
    handleTimeout: function(e) {
      var t = this;
      this.timer && clearTimeout(this.timer), this.timer = setTimeout((function() {
        t.setData({
          showShareMask: !1
        })
      }), e)
    },
    showActivePop: function() {
      var e = this.data.tdInfo,
        t = {
          trainCode: e.trainCode,
          fromName: e.depStationName + "站",
          toName: e.arrStationName + "站",
          fromDateTime: i.format(e.depDate, "YYYY年MM月dd日") + " " + i.format(e.depDate, "ww") + "出发",
          fromTime: e.depTime,
          toTime: e.arrTime,
          arrivalDays: e.arrivalDays
        };
      n.pushEvent("裂变_ccxq_sharepopup_show", {
        "活动名称": "火车票行程分享",
        "实验号": "20251208_invite_hy_zyq",
        "实验分组": "A",
        "来源名称": "车次详情页",
        fromid: (n.getStorage("tongcheng.unionid") || "") + "_" + n.getServerDate().getTime(),
        "是否关键性点击": "是"
      }, "裂变_车次详情页坐一起分享弹窗曝光"), this.setData({
        showActiveMask: !0,
        trainData: t
      })
    },
    init: function(a) {
      var r = this;
      return t(e().mark((function t() {
        var o, s, c, u, h, d, m, f, l, p, g, w, v, T, y, x, S, C, _, I, D, b;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return r.detailActive = a.detailActive, r.setData({
                showShareMask: !0
              }), r.handleTimeout(5e3), e.next = 5, r.getTripCanvas();
            case 5:
              if (r.cvs) {
                e.next = 7;
                break
              }
              return e.abrupt("return");
            case 7:
              if (!r.renderingCanvas) {
                e.next = 9;
                break
              }
              return e.abrupt("return");
            case 9:
              if (r.renderingCanvas = !0, r.data.shareImg.qrcode) {
                e.next = 13;
                break
              }
              return e.next = 13, r.getMiniCode(a);
            case 13:
              return e.prev = 13, o = function(e) {
                return e * c
              }, s = r._getSystemInfo(), c = (s.windowWidth ? s.windowWidth : 375) / 375, u = r.cvs, h = u.getContext("2d"), d = s.pixelRatio || 1, m = r._width, f = r._height, u.width = m * d, u.height = f * d, h.scale(d, d), l = r.data.tdInfo || {}, p = l.depStationName, g = l.arrStationName, w = l.depDate, v = l.depTime, T = l.arrTime, y = l._usedTime, x = l._trainNo, S = l._isFuXin, C = l.arrivalDays, _ = n.getDateTime(decodeURIComponent(w)), I = i.format(_, "YYYY年MM月dd日") + " " + n.getDateAssistStr(new Date, _), h.clearRect(0, 0, m, f), e.next = 32, r.drawImage(u, h, m, f, 0, 0, r.data.shareImg.bgImg);
            case 32:
              return h.font = o(14) + "px PingFangSC", h.fillStyle = "#333", h.fillText(I + "出发", o(25), o(36)), h.font = "10px PingFangSC", h.fillStyle = "#7F948E", D = 0, r.data.isPreRob && (D = 6, h.fillText(r.data.preRobText, o(25), o(53 + D))), C > 0 && (h.font = o(11) + "px PingFangSC", h.fillStyle = "#333", h.fillText("+" + C, m - h.measureText("+" + C).width - o(14), o(62 + D))), h.font = "bold " + o(28) + "px PingFangSC", h.fillStyle = "#333", h.fillText(v, o(25), o(84 + D)), h.fillText(T, m - h.measureText(T).width - o(25), o(84 + D)), h.font = "500 " + o(14) + "px PingFangSC", h.fillText(p + "站", o(25), o(107 + D)), h.fillText(g + "站", m - h.measureText(g + "站").width - o(25), o(107 + D)), h.font = o(12) + "px PingFangSC", h.fillStyle = "#666", h.fillText(y, (m - h.measureText(y).width) / 2, o(77 + D)), h.fillText(x, (m - h.measureText(x).width) / 2, o(102 + D)), e.next = 53, r.drawImage(u, h, o(60), o(5), o(130), o(80 + D), r.data.shareImg.arrow);
            case 53:
              if (!S) {
                e.next = 59;
                break
              }
              return e.next = 56, r.drawImage(u, h, o(55), o(16), m - o(80), o(23), r.data.shareImg.traintype);
            case 56:
              h.font = o(10) + "px PingFangSC", h.fillStyle = "#333", h.fillText("复兴号", o(254), o(35));
            case 59:
              r.data.shareImg.qrcode && ((b = u.createImage()).src = r.data.shareImg.qrcode, b.onload = function() {
                r.drawCircular(h, o(53), o(53), o(242), o(129), b)
              }, n.pushEvent("xqjpexcode-show")), r.renderingCanvas = !1, r.triggerEvent("cardShow"), e.next = 67;
              break;
            case 64:
              e.prev = 64, e.t0 = e.catch(13), wx.showModal({
                title: "网络异常",
                content: "网络异常，请稍候再试~",
                confirmText: "确定",
                showCancel: !1,
                success: function() {}
              });
            case 67:
            case "end":
              return e.stop()
          }
        }), t, r, [
          [13, 64]
        ])
      })))()
    },
    getTripCanvas: function() {
      var a = this;
      return new Promise((function(r) {
        a.createSelectorQuery().select("#shareCanvas").fields({
          node: !0,
          size: !0
        }).exec(function() {
          var i = t(e().mark((function t(i) {
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  i && i[0] && i[0].node && (a.cvs = i[0].node, a._width = i[0].width, a._height = i[0].height), r();
                case 2:
                case "end":
                  return e.stop()
              }
            }), t, a)
          })));
          return function(e) {
            return i.apply(this, arguments)
          }
        }())
      }))
    },
    drawImage: function(e, t, a, r, i, n, o) {
      return new Promise((function(s) {
        var c = e.createImage();
        c.src = o, c.onload = function() {
          t.drawImage(c, i, n, a, r), s()
        }, c.onerror = function() {
          s()
        }
      }))
    },
    drawCircular: function(e, t, a, r, i, n) {
      var o = t,
        s = a,
        c = r,
        u = i;
      e.save(), e.arc(o / 2 + c, s / 2 + u, o / 2, 0, 2 * Math.PI, !1), e.clip(), e.drawImage(n, c, u, o, s), e.restore()
    },
    getMiniCode: function(e) {
      var t = this,
        a = e || {},
        r = {
          trainId: a.trainId,
          ArrBizType: a.ArrBizType,
          ArrId: a.ArrId,
          ArrType: a.ArrType,
          BeginBizType: a.BeginBizType,
          BeginId: a.BeginId,
          BeginType: a.BeginType,
          fromCity: a.fromCity,
          fromCityName: a.fromCityName,
          fromDateTime: a.fromDateTime,
          fromSource: a.fromSource,
          h: a.h,
          isWorkTime: a.isWorkTime,
          outRefid: a.outRefid,
          queryDate: a.queryDate,
          refid: a.refid,
          schemeType: a.schemeType,
          serverTime: a.serverTime,
          stu: a.stu,
          toCity: a.toCity,
          toCityName: a.toCityName,
          trainNo: a.trainNo,
          fromShare: "shareImage"
        };
      return new Promise((function(e) {
        i.requestData({
          url: "https://wx.17u.cn/apppub/AppQrCode/GetAppQrCodeImgUrl",
          method: "POST",
          data: {
            appIdMap: 2,
            width: 200,
            path: "page/mergeTrain/detail/detail",
            scene: JSON.stringify(r),
            isEntryDataBase: "1"
          },
          success: function(a) {
            t.setData(function(e, t, a) {
              return t in e ? Object.defineProperty(e, t, {
                value: a,
                enumerable: !0,
                configurable: !0,
                writable: !0
              }) : e[t] = a, e
            }({}, "shareImg.qrcode", a.data.Path || "")), e()
          },
          fail: function(t) {
            e()
          }
        })
      }))
    },
    _getSystemInfo: function() {
      var e = {};
      try {
        e = wx.getSystemInfoSync() || {}
      } catch (e) {}
      return e
    },
    handleCloseShareMask: function() {
      this.setData({
        showShareMask: !1,
        showActiveMask: !1
      })
    },
    handleCheck: function() {
      var e = this,
        t = this.data.checked;
      this.setData({
        checked: !t
      }), n.setStorage("traindetail_shareMask_time", new Date(i.format(new Date, "yyyy-MM-dd") + " 23:59:59").getTime()), setTimeout((function() {
        e.setData({
          showShareMask: !1
        })
      }), 1e3)
    },
    handleCanvasToFilePath: function() {
      var e = this;
      return new Promise((function(t) {
        wx.canvasToTempFilePath({
          canvas: e.cvs,
          success: function(e) {
            t(e.tempFilePath || "")
          },
          fail: function() {
            t("")
          }
        })
      }))
    },
    handleShare: function() {
      n.pushEvent("裂变_ccxq_jieping_sharefriend", {
        "实验号": "20251208_invite_hy_zyq",
        "实验分组": this.detailActive
      }, "裂变_车次详情_老截屏弹窗_分享好友点击")
    },
    handleSaveImg: function() {
      var a = this;
      return t(e().mark((function t() {
        var r;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return n.pushEvent("裂变_ccxq_jieping_baocun", {
                "实验号": "20251208_invite_hy_zyq",
                "实验分组": a.detailActive
              }, "裂变_车次详情_老截屏弹窗_保存图片点击"), n.showLoading("正在保存..."), e.next = 4, a.handleCanvasToFilePath();
            case 4:
              (r = e.sent) ? wx.saveImageToPhotosAlbum({
                filePath: r,
                success: function() {
                  n.hideLoading(), n.showToast("保存成功")
                },
                fail: function() {
                  n.hideLoading(), n.showToast("保存失败")
                }
              }): (n.hideLoading(), n.showToast("保存失败"));
            case 6:
            case "end":
              return e.stop()
          }
        }), t, a)
      })))()
    }
  },
  detached: function() {
    this.timer && clearTimeout(this.timer)
  }
});