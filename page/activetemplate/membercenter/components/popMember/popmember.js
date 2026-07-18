require("../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../util/index"),
  t = e.ajax,
  n = e.vmV5,
  a = e.go;
Component({
  properties: {
    pageTag: {
      type: String,
      value: "",
      observer: function(e, t, n) {
        e || console.error("【组件错误_PopMember】：pageTag 属性为必传项！")
      }
    },
    pageName: {
      type: String,
      value: "",
      observer: function(e, t, n) {
        e || console.error("【组件错误_PopMember】：pageName 属性为必传项！")
      }
    },
    wxrefid: {
      type: String,
      value: ""
    },
    hasTabbar: {
      type: Boolean,
      value: !1
    },
    isStyleV2: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    renderer: "webview",
    show: !1,
    data: null,
    popupInfo: null,
    isTask: !1
  },
  observers: {
    show: function(e, t) {
      console.log("show状态变化了", e), 1 == e && this.triggerEvent("getPopInfo", {
        show: !0,
        info: this.data.popupInfo
      })
    }
  },
  lifetimes: {
    attached: function() {
      this.setData({
        renderer: this.renderer
      }), this.getpopadvertisement()
    }
  },
  pageLifetimes: {},
  methods: {
    bgLoad: function() {
      var e = this;
      console.log("图片加载完毕"), wx.nextTick((function() {
        e.setData({
          show: !0
        })
      }))
    },
    bgerror: function() {
      console.log("图片加载失败"), this.triggerEvent("getPopInfo", {
        show: !1,
        info: null
      })
    },
    a: function() {},
    getpopadvertisement: function() {
      var e = this;
      console.log("测试是不是最新代码-2");
      var a = this,
        i = !1,
        r = null;
      t({
        url: "component/usertrack/popadvertisement",
        method: "post",
        data: {
          pageTag: this.properties.pageTag
        }
      }).then((function(t) {
        var o, l = t.data || {};
        if (200 == l.code && 0 != (null === (o = l.data) || void 0 === o ? void 0 : o.reminderType)) {
          var s, c, u, p = l = l.data,
            d = !0,
            g = !1,
            h = l.reminderType;
          if (1 == h && l.expirationReminder ? l = l.expirationReminder : 3 == h && l.upgradeSuccReminder ? g = (l = l.upgradeSuccReminder).taskFactors : 2 == h && l.continueSuccReminder ? g = (l = l.continueSuccReminder).taskFactors : 4 == h && l.upgradeReminderBo ? l = l.upgradeReminderBo : 5 == h && l.downgradeReminderBo ? l = l.downgradeReminderBo : 8 == h && null !== (s = l.multipleActivityInfo) && void 0 !== s && null !== (c = s.multipleWelfareInfoList) && void 0 !== c && c.length ? (l.multipleActivityInfo.multipleWelfareInfoList = null === (u = l.multipleActivityInfo.multipleWelfareInfoList) || void 0 === u ? void 0 : u.slice(0, 4), l = l.multipleActivityInfo) : 16 == h && l.birthdayReminderOpenBo ? l = l.birthdayReminderOpenBo : d = !1, a.triggerEvent("refreshEvent", {
              updata: p
            }), d) {
            i = !0, r = p, a.setData({
              isTask: g,
              isInShowList: !0,
              show: 3 != h,
              data: l,
              popupInfo: p
            });
            var f;
            f = "会员当前星级：".concat(p.currStar || "无", "^"), n.wxrefid = e.properties.wxrefid, n.suffix = "^当前业务载体：".concat(p.carrierCode, "_").concat(p.carrierMainTitle, "^等级会员当前等级：").concat(p.gradeName, "^").concat(f || "", "等级分：").concat(p.gradeScore, "^页面名称：").concat(e.data.pageName), n.evPopup(e.evObj().label, "".concat(e.getSpecialValue()), "显示")
          }
        }
      })).catch((function(e) {})).finally((function() {
        0 == i && a.triggerEvent("getPopInfo", {
          show: i,
          info: r
        })
      }))
    },
    done: function() {
      var e = this.data.data;
      n.evPopup(this.evObj().label, "^操作按钮：".concat(this.evObj().btn).concat(this.getSpecialValue()), "点击"), this.setData({
        show: !1
      }), this.triggerEvent("done", {
        hide: !0
      });
      var t = getCurrentPages(),
        i = t[t.length - 1];
      e.wxlinkUrl && e.wxlinkUrl.indexOf(i.route) > -1 || a(e.wxlinkUrl || e.h5linkUrl)
    },
    close: function() {
      this.setData({
        show: !1
      }), this.triggerEvent("done", {
        hide: !0
      }), n.evPopup(this.evObj().label, "^操作按钮：关闭".concat(this.getSpecialValue()), "点击")
    },
    evObj: function() {
      switch (this.data.popupInfo.reminderType) {
        case 1:
          return {
            label: "到期提醒弹屏", btn: "知道了"
          };
        case 3:
          return {
            label: "升级成功提醒浮层", btn: "开始享受权益"
          };
        case 2:
          return {
            label: "保级成功提醒弹屏", btn: "了解更多"
          };
        case 4:
          return {
            label: "即将升级提醒浮层", btn: "去看看"
          };
        case 5:
          return {
            label: "即将降级提醒浮层", btn: "去看看"
          };
        case 8:
          return {
            label: "星级身份提醒弹窗", btn: "了解更多"
          };
        case 16:
          return {
            label: "生日礼包领取提醒弹屏", btn: "领取专属生日礼包"
          }
      }
    },
    getSpecialValue: function() {
      var e = "",
        t = this.data.popupInfo.reminderType;
      return [2, 3].includes(t) && (e = "^来源：" + (this.data.isTask ? "任务" : "其他")), e
    }
  }
});