var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  t = require("../../../../../@babel/runtime/helpers/asyncToGenerator"),
  n = require("../../../../../util/common"),
  a = require("../instance/instance"),
  o = require("../bury/index"),
  r = require("../util/helper"),
  i = !1;
module.exports = Behavior({
  behaviors: [],
  data: {},
  methods: {
    btnClickMethod: function(e) {
      if (e) {
        var t = {
            url: this.openUrl,
            telephone: this.telephone,
            navigation: this.navigation,
            windowCarCode: this.showTicketCode,
            alert: this.alertTip,
            modal: this.showModal,
            actionsheet: this.showActionSheet,
            share: this.shareStroke,
            info: this.showInfo
          },
          n = "[object Object]" === Object.prototype.toString.call(e) ? e : JSON.parse(e);
        Object.assign(n, n.extData ? n.extData : {});
        var a = n.buttonType ? n.buttonType : n.type;
        if (null != a) {
          var o = /navigation/.test(a.toLowerCase()) ? t.navigation : t[a];
          o && o.call(this, n, this.data, this)
        }
      }
    },
    showTicketCode: function(e) {
      "qiche" == this.data.order.projectTag && this.openUrl({
        jumpUrl: this.data.order.orderUrl
      })
    },
    telephone: function(e) {
      this._interceptReload();
      var t = e.telephone;
      t && wx.makePhoneCall({
        phoneNumber: t
      })
    },
    showActionSheet: function(e) {
      var t = e.sheetList || e.child;
      if (Array.isArray(t)) {
        var n = function(e) {
          t[e.tapIndex].isSpecialType && "1" == t[e.tapIndex].isSpecialType ? this.showModal(t[e.tapIndex]) : this.openUrl(t[e.tapIndex])
        }.bind(this);
        wx.showActionSheet({
          itemList: t.map((function(e) {
            return e.butText || e.text
          })),
          itemColor: "#666666",
          success: n,
          fail: function() {}
        })
      }
    },
    alertTip: function(e) {
      var t = (e || {}).alertDesc;
      wx.showToast({
        title: t,
        icon: "none",
        duration: 3e3
      })
    },
    showModal: function(e) {
      var t = this;
      wx.showModal({
        title: "",
        content: e.alertDesc,
        success: function(n) {
          n.confirm ? "36" == e.buttonId ? t.unfollowFlight() : t.openUrl.call(t, e, "", t) : n.cancel
        }
      })
    },
    _hasHomeTabPage: function(e) {
      var t = ["/page/home/index/index", "/page/home/order/order", "/page/home/mall/mall", "/page/home/myinfonew/myinfonew"].join("|");
      return new RegExp("^".concat(t)).test(e)
    },
    openUrl: function(e) {
      console.log("---jump url---\x3e", e);
      var t = e || {},
        n = t.jumpUrl,
        a = t.isNewPageCanShare,
        o = t.appId,
        i = t.url,
        s = t.switchTab,
        l = /^https%3A%2F%2F/.test(n = n || i) ? n : encodeURIComponent(n || "https://wx.17u.cn/pub/mytrip/mytrip_new?ifhttps=true");
      if (this._interceptReload(), n || o) {
        var c = /^\//.test(n) ? n : "/".concat(n),
          d = this._hasHomeTabPage(c);
        if (Number(s) || d) {
          var h = c.split("?")[1] || "",
            u = (0, r.getQueryString)("tab", h);
          return null !== u && (getApp().globalData.hometab = u), void wx.switchTab({
            url: c
          })
        }
        if (o) wx.navigateToMiniProgram({
          appId: o,
          path: n || "",
          success: function() {},
          fail: function() {}
        });
        else if (/^(https?|ftp|file)(:|%3A)(\/\/|%2F%2F)[-A-Za-z0-9+&@#/%?=~_|!:,.;]+[-A-Za-z0-9+&@#/%=~_|]/.test(n)) {
          var p = "/page/home/webview/webview?";
          p += 1 == a ? "src=".concat(l) : "hideShare=1&src=".concat(l), wx.navigateTo({
            url: p
          })
        } else(0, r.handleWxJump)(c)
      }
    },
    navigation: function(e) {
      var t = e.gdLat,
        n = e.gdLon,
        a = e.navigationText,
        o = e.address,
        r = void 0 === o ? "" : o;
      this._interceptReload(), wx.openLocation({
        latitude: +t,
        longitude: +n,
        name: a,
        address: r,
        scale: 13,
        fail: function(e) {}
      })
    },
    _interceptReload: function() {
      var e = a.getRootIns && (0, a.getRootIns)() || null;
      e && e.cancelBackReLoad && e.cancelBackReLoad(!0)
    },
    _subEventHandle: function(e, t) {
      var a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "行程助手",
        o = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "行程助手首页焕新",
        r = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "page/home/order/order",
        s = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : "2053";
      (0, n.ev)(r, s, e, t, a, o), e && e.indexOf("点击") > -1 && !i && o && "行程空态页面" == o && (i = !0, this.evtTrack("空态页点击", "^空态页点击^", "行程空态页面"))
    },
    evtTrack: function(e, t) {
      var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "行程助手首页焕新",
        a = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "行程助手";
      this._subEventHandle(e, t, a, n)
    },
    _subPageEventHandle: function(e, t, a, o, r, i, s) {
      (0, n.page)(e, t, a, o, r, i, s)
    },
    shareStroke: function(e) {
      console.log("share>>>", e)
    },
    showInfo: function(e) {
      "guoneijipiao" == this.data.order.projectTag && this.cardTransitClick(e)
    },
    addCalendar: function(n) {
      var a = this;
      return t(e().mark((function t() {
        var o, i, s, l, c, d, h, u, p, f, g, w;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return o = (n || {}).currentTarget, i = (void 0 === o ? {} : o).dataset, l = (s = void 0 === i ? {} : i).od, c = s.pj, d = "hotel" === c, e.next = 3, (0, r.getDeviceOsInfo)();
            case 3:
              if (e.t0 = e.sent, h = "ios" === e.t0, u = (0, r.compareVersion)("3.7.6") >= 0, p = wx.getStorageSync("wx_hotel_calender_Itinerary") || "", console.log("---hotel-cache-1->", p), d && h && u && p) {
                f = [];
                try {
                  f = JSON.parse(p) || []
                } catch (e) {
                  f = []
                }
                g = f.filter((function(e) {
                  return Date.now() - e.expiretime < 2592e5
                }));
                try {
                  wx.setStorageSync("wx_hotel_calender_Itinerary", JSON.stringify(g))
                } catch (e) {}(w = g.find((function(e) {
                  return e.orderId == l.orderId
                }))) && 1 == w.status ? wx.showModal({
                  title: "提示",
                  content: "您已添加过该日历，确定要继续添加吗?",
                  confirmText: "确认",
                  confirmColor: "#18b861",
                  cancelText: "再想想",
                  cancelColor: "#333333",
                  complete: function(e) {
                    e.confirm && (a.doAddCalendar(l, c, h), a.evtTrack("添加日历弹框", "^日历弹框^iOS重复添加日历^"))
                  }
                }) : a.doAddCalendar(l, c, h)
              } else a.doAddCalendar(l, c, h);
            case 8:
            case "end":
              return e.stop()
          }
        }), t)
      })))()
    },
    doAddCalendar: function(e, t, n) {
      var a = wx.tcUtil.get(e, "extendData.systemCalendarParams", null);
      a && wx.addPhoneCalendar({
        title: a.eventTitle || "",
        startTime: a.startTime || 0,
        allDay: a.allDay || !1,
        description: "同程旅行祝您旅途愉快！",
        location: a.eventLocation || "",
        endTime: a.endTime || 0,
        alarm: !1,
        alarmOffset: 0,
        success: function(a) {
          if (console.log("---addPhoneCalendar--success->", a), a && a.errMsg && a.errMsg.indexOf("addPhoneCalendar:ok") > -1) {
            var i = "hotel" === t,
              s = (0, r.compareVersion)("3.7.6") >= 0;
            if (i && n && s) {
              var l = wx.getStorageSync("wx_hotel_calender_Itinerary") || "";
              if (console.log("---hotel-cache-2->", l), l) {
                var c = [];
                try {
                  c = JSON.parse(l) || []
                } catch (e) {
                  c = []
                }
                var d = c.filter((function(t) {
                  return t.orderId !== e.orderId
                }));
                d.push({
                  orderId: e.orderId,
                  status: 1,
                  expiretime: Date.now()
                });
                try {
                  wx.setStorageSync("wx_hotel_calender_Itinerary", JSON.stringify(d))
                } catch (e) {}
              } else try {
                wx.setStorageSync("wx_hotel_calender_Itinerary", JSON.stringify([{
                  orderId: e.orderId,
                  status: 1,
                  expiretime: Date.now()
                }]))
              } catch (e) {}
              wx.showToast({
                title: "您已成功将该行程添加至日历~",
                icon: "none",
                duration: 2500
              })
            }
          }(0, o.addCalendarClick)(e, !0, a)
        },
        fail: function(t) {
          console.log("---addPhoneCalendar--fail->", t), t && t.errMsg && t.errMsg.indexOf("fail authorization refuesed") > -1 ? wx.showToast({
            title: "添加失败，请在手机系统中设置允许微信添加到日历",
            icon: "none",
            duration: 3e3
          }) : t && t.errMsg && t.errMsg.indexOf("fail auth deny") > -1 ? wx.showToast({
            title: "添加失败，请点击右上角 '·•·'设置允许添加到日历",
            icon: "none",
            duration: 2500
          }) : t && t.errMsg && t.errMsg.indexOf("fail cancel") > -1 ? wx.showToast({
            title: "取消添加",
            icon: "none",
            duration: 2500
          }) : wx.showToast({
            title: "亲，添加到日历失败，请稍后再试",
            icon: "none",
            duration: 2500
          }), (0, o.addCalendarClick)(e, !1, t)
        }
      })
    }
  }
});