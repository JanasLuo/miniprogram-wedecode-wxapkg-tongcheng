var e, t, a = require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  o = require("../../../../../@babel/runtime/helpers/asyncToGenerator"),
  n = require("../../util/index"),
  r = n.ajax,
  i = (n.go, n.vm),
  c = n.showToast;
Component({
  options: {
    virtualHost: !0,
    pureDataPattern: /^_/
  },
  properties: {
    popContent: {
      type: Object,
      value: {}
    },
    pageName: {
      type: String,
      value: ""
    },
    isEliteIndex: {
      type: Boolean,
      value: !1
    },
    wxrefid: {
      type: String,
      value: ""
    },
    cat: {
      type: String,
      value: "等级会员中心"
    }
  },
  data: {
    popPic: null,
    showPopImg: !0,
    startPopImgAni: !0,
    closePopImg: !1,
    starLandPageIcon: "",
    isActivating: ""
  },
  lifetimes: {
    attached: function() {
      var e = this.properties.popContent;
      this.properties.isEliteIndex && (i.wxrefid = this.properties.wxrefid, i.evVal = "^当前业务载体：MSBC241113dfe0e479c70d41699a1389fef903b736_黑卡会员^等级会员当前等级：黑卡^等级分：".concat(this.properties.popContent.gradeScore, "^")), this.setData({
        popPic: e.popPic,
        starLandPageIcon: e.starLandPageIcon,
        starLandPageUrl: e.starLandPageUrl
      }), e.popPic && i.evD("".concat(this.properties.pageName, "^会员等级^邀请函弹窗"), "", "".concat(this.properties.cat), "显示"), e.starLandPageIcon && i.evD("".concat(this.properties.pageName, "^会员等级^邀请函入口"), "", "".concat(this.properties.cat), "显示")
    }
  },
  jsData: {},
  methods: {
    goStarvipInvite: function() {
      this.setData({
        startPopImgAni: !0,
        showPopImg: !0,
        closePopImg: !1
      }), i.evD("".concat(this.properties.pageName, "^会员等级^邀请函入口"), "", "".concat(this.properties.cat), "点击")
    },
    closePopPic: function() {
      var e = this;
      this.setData({
        startPopImgAni: !1
      }), setTimeout((function() {
        e.setData({
          showPopImg: !1,
          closePopImg: !0
        })
      }), 550), i.evD("".concat(this.properties.pageName, "^会员等级^邀请函弹窗"), "按钮状态：关闭", "".concat(this.properties.cat), "点击")
    },
    getMemberInfo: function() {
      return new Promise((function(e) {
        var t = 0;
        r({
          url: "member/info",
          method: "get"
        }).then((function(e) {
          var a = e.data || {};
          200 == a.code && (a = a.data || {}, t = a.grade)
        })).catch((function(e) {})).finally((function() {
          e(t)
        }))
      }))
    },
    checkMemberInfo: function() {
      var e = this;
      return new Promise((function(t) {
        var n = Date.now(),
          r = [500, 500, 2500];
        ! function i(c) {
          if (c >= r.length || Date.now() - n > 6e3) return console.log("checkMemberInfo false", c, Date.now() - n), void t(!1);
          setTimeout(o(a().mark((function o() {
            var r;
            return a().wrap((function(a) {
              for (;;) switch (a.prev = a.next) {
                case 0:
                  return r = 0, a.prev = 1, a.next = 4, e.getMemberInfo();
                case 4:
                  r = a.sent, a.next = 9;
                  break;
                case 7:
                  a.prev = 7, a.t0 = a.catch(1);
                case 9:
                  "5" == r ? (console.log("checkMemberInfo true", Date.now() - n), t(!0)) : i(c + 1);
                case 10:
                case "end":
                  return a.stop()
              }
            }), o, null, [
              [1, 7]
            ])
          }))), r[c])
        }(0)
      }))
    },
    activateBlack: function() {
      var a = this;
      e || t || (e = !0, r({
        url: "starvip/activation",
        method: "post",
        data: {
          refid: i.wxrefid || ""
        }
      }).then((function(o) {
        e = !1;
        var n = o.data || {};
        200 == n.code && n.data ? (t = !0, a.checkMemberInfo().then((function(e) {
          c(e ? "激活成功" : "会员状态更新中"), a.setData({
            showPopImg: !1,
            closePopImg: !0
          }), a.triggerEvent("refreshEvent", {
            activated: !0
          })
        })), i.evD("".concat(a.properties.pageName, "^会员等级^邀请函弹窗"), "按钮状态：激活成功", "".concat(a.properties.cat), "点击")) : (c(n.msg || "激活失败，稍后再试"), i.evD("".concat(a.properties.pageName, "^会员等级^邀请函弹窗"), "按钮状态：激活失败_".concat(n.msg), "".concat(a.properties.cat), "点击"))
      })).catch((function(t) {
        c("激活失败，稍后再试"), e = !1
      })))
    }
  }
});