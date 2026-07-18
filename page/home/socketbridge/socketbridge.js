var e = require("../../../@babel/runtime/helpers/classCallCheck"),
  n = require("../../../@babel/runtime/helpers/createClass"),
  t = require("../../../util/userInfo.js"),
  o = require("../webview/correspond"),
  r = function() {
    function r(n, t, o) {
      e(this, r), this.options = n || {}, this.page = t || {}, this.initSocket(n, o), this.mount()
    }
    return n(r, [{
      key: "initSocket",
      value: function(e, n) {
        var r = this;
        if (!r.Correspond && (e.isSocket || 1 == e.isRdUserId)) {
          var i = function(n) {
            var t = encodeURIComponent;
            r.Correspond = new o({
              unionId: "1" == e.isAes ? t(t(wx.getStorageSync("tongcheng.aesUnionId"))) : n,
              channelId: e.isSocket,
              mySelf: r.page,
              sectoken: getApp().globalData.TCsectoken || "",
              shareCb: function(e) {
                r.setData({
                  bridge_shareList: e.shareList || []
                })
              },
              appCb: function(e) {
                r.setData({
                  bridge_appList: e.appList || []
                })
              },
              contactCb: function(e) {
                r.setData({
                  bridge_contactList: e.contactList || []
                })
              },
              phoneCb: function(e) {
                r.setData({
                  bridge_phoneInfo: e.phoneInfo || {}
                })
              },
              bannerCb: function(e) {
                r.setData({
                  bridge_bannerInfo: e.bannerInfo || {}
                })
              },
              subscribeCb: function(e) {
                r.setData({
                  bridge_subscribeInfo: e.subscribeInfo || {}
                })
              }
            })
          };
          if (e.isSocket) t.getUnionid((function(e, n, t, o) {
            i(e)
          }), (function() {}), !1);
          else if (1 == e.isRdUserId) {
            for (var s = "ABCDEFGHJKMNPQRSTWXYZabcdefhijkmnprstwxyz2345678", a = s.length, d = "", c = 0; c < 16; c++) d += s.charAt(Math.floor(Math.random() * a));
            r.randomUserId = d + (new Date).getTime(), console.log("randomUserId:", e.randomUserId || r.randomUserId), i(e.randomUserId || r.randomUserId), n && n({
              randomUserId: e.randomUserId || r.randomUserId
            })
          }
        }
      }
    }, {
      key: "mount",
      value: function() {
        this.page.bridgeSendApp = this.bridgeSendApp(), this.page.bridgeGetPhoneNumber = this.bridgeGetPhoneNumber(), this.page.bridgeOpenSubscription = this.bridgeOpenSubscription(), this.page.bridgeAdLoad = this.bridgeAdLoad(), this.page.bridgeAdError = this.bridgeAdError(), this.page.bridgeNavigateSuccess = this.bridgeNavigateSuccess(), this.page.bridgeNavigateFail = this.bridgeNavigateFail(), this.catchShow = this.page.onShow, this.catchHide = this.page.onHide, this.catchUnload = this.page.onUnload, this.page.onShow = this.onShow(), this.page.onHide = this.onHide(), this.page.onUnload = this.onUnload()
      }
    }, {
      key: "setData",
      value: function(e) {
        this.page.setData(e)
      }
    }, {
      key: "onShow",
      value: function() {
        var e = this;
        return function(n) {
          try {
            (e.options.isSocket || 1 == e.options.isRdUserId) && e.Correspond && e.Correspond.open()
          } catch (n) {}
          e.catchShow()
        }
      }
    }, {
      key: "onHide",
      value: function() {
        var e = this;
        return function(n) {
          try {
            setTimeout((function() {
              (e.options.isSocket || 1 == e.options.isRdUserId) && e.Correspond && e.Correspond.close()
            }), 100)
          } catch (n) {}
          e.catchHide()
        }
      }
    }, {
      key: "onUnload",
      value: function() {
        var e = this;
        return function(n) {
          try {
            (e.options.isSocket || 1 == e.options.isRdUserId) && e.Correspond && e.Correspond.close()
          } catch (n) {}
          e.catchUnload()
        }
      }
    }, {
      key: "reset",
      value: function() {
        this.setData({
          bridge_shareList: [],
          bridge_appList: []
        })
      }
    }, {
      key: "bridgeSendApp",
      value: function() {
        var e = this;
        return function() {
          e.Correspond && e.Correspond.isConnect() ? e.Correspond.appCollocation() : wx.showToast({
            title: "网络异常，请稍后再试~",
            icon: "none"
          })
        }
      }
    }, {
      key: "bridgeGetPhoneNumber",
      value: function() {
        var e = this;
        return function(n) {
          e.Correspond && e.Correspond.isConnect() ? e.Correspond.phone(n.detail) : wx.showToast({
            title: "网络异常，请稍后再试~",
            icon: "none"
          })
        }
      }
    }, {
      key: "bridgeOpenSubscription",
      value: function() {
        var e = this;
        return function() {
          e.Correspond && e.Correspond.isConnect() ? e.Correspond.openSubscription(e.page.data.bridge_subscribeInfo) : wx.showToast({
            title: "网络异常，请稍后再试~",
            icon: "none"
          })
        }
      }
    }, {
      key: "bridgeAdLoad",
      value: function() {
        var e = this;
        return function() {
          e.Correspond && e.Correspond.banner({
            state: 1
          }), e.setData({
            bridge_isShowAd: !1
          })
        }
      }
    }, {
      key: "bridgeAdError",
      value: function() {
        var e = this;
        return function(n) {
          var t = 0;
          "close" == n.type && (t = 2), e.Correspond && e.Correspond.banner({
            state: t,
            err: n
          }), e.setData({
            bridge_isShowAd: !0
          })
        }
      }
    }, {
      key: "bridgeNavigateSuccess",
      value: function() {
        var e = this;
        return function(n) {
          e.Correspond.againSend({
            method: "appCollocation",
            data: {
              appIndex: n.currentTarget.dataset.index,
              type: n.type,
              state: 1
            }
          })
        }
      }
    }, {
      key: "bridgeNavigateFail",
      value: function() {
        var e = this;
        return function(n) {
          e.Correspond.againSend({
            method: "appCollocation",
            data: {
              appIndex: n.currentTarget.dataset.index,
              type: n.type,
              state: 0
            }
          })
        }
      }
    }, {
      key: "onShareAppMessage",
      value: function() {
        var e = this;
        return function() {
          e.Correspond && e.Correspond.onShareAppMessage()
        }
      }
    }]), r
  }();
module.exports = r;