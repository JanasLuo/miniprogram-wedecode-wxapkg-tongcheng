require("../../../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../util/index"),
  a = t.ajax,
  e = t.go,
  i = t.vm,
  n = (t.ev, t.formatTime),
  s = t.showToast;
Component({
  properties: {},
  data: {
    countDown: null,
    _timer: null,
    _isDoing: !1
  },
  lifetimes: {
    attached: function() {
      this.getCardInfo()
    }
  },
  methods: {
    getCardInfo: function() {
      var t = this;
      a({
        url: "couponcode/limitedtimecard/getCardInfo",
        method: "get",
        data: {}
      }).then((function(a) {
        var e = a.data || {};
        if (200 === e.code && e.data && e.data.experience) {
          var n = e.data,
            s = n.extPrizeInfo,
            r = n.taskInfo,
            o = null,
            d = null,
            c = "去完成";
          if (s && 1 != s.prizeStatus && (o = s, 99 == s.prizeStatus)) {
            var u = s.deadlineLong - e.sysTime;
            u > 0 && t.changeCountDown(u, (function() {
              t.getCardInfo()
            }))
          }
          if (r && [2, 3, 5, 6, 7].includes(r.taskStatus)) {
            d = r;
            var f = r.taskStatus;
            3 == f ? c = "去领奖" : 5 == f ? c = "无库存" : 6 != f && 7 != f || (c = "已过期")
          }
          o && i.ev("限时卡领权益入口", "等级：否", "显示"), d && i.ev("限时升正式任务", "等级：否", "显示"), t.setData({
            extPrizeInfo: o,
            taskInfo: d,
            taskBtnText: c
          })
        } else 200 === e.code && e.data && !e.data.experience && (i.ev("限时卡领权益入口", "等级：否", "显示"), i.ev("限时升正式任务", "等级：否", "显示"), t.setData({
          extPrizeInfo: null,
          taskInfo: null
        }))
      }))
    },
    extPrizeInfoBtn: function() {
      i.ev("限时卡领权益入口", "等级：限时^按钮文案：" + (99 == this.data.extPrizeInfo.prizeStatus ? "去领取" : "去使用"), "点击"), 99 == this.data.extPrizeInfo.prizeStatus ? this.receiveBatchExtPrize() : e(this.data.extPrizeInfo.linkUrl)
    },
    taskInfoBtn: function() {
      i.ev("限时升正式任务", "等级：限时^按钮文案：".concat(this.data.taskBtnText), "点击");
      var t = this.data.taskInfo.taskStatus;
      3 != t ? [5, 6, 7].includes(t) || e(this.data.taskInfo.taskDetailPageUrl) : this.receiveTaskPrize()
    },
    receiveBatchExtPrize: function() {
      var t = this;
      if (!this.data._isDoing) {
        this.setData({
          _isDoing: !0
        });
        var e = "";
        a({
          url: "couponcode/limitedtimecard/receiveBatchExtPrize",
          method: "post",
          data: {}
        }).then((function(a) {
          var i = a.data || {};
          200 === i.code && i.data && 8 == i.data.status ? t.getCardInfo() : e = i.data && i.data.msg || i.msg || "领取失败，请稍后再试"
        })).catch((function() {
          e = "领取失败，请稍后再试"
        })).finally((function() {
          t.setData({
            _isDoing: !1
          }), e && s(e)
        }))
      }
    },
    receiveTaskPrize: function() {
      var t = this;
      if (!this.data._isDoing) {
        this.setData({
          _isDoing: !0
        });
        var e = "",
          i = this;
        a({
          url: "couponcode/limitedtimecard/receiveTaskPrize",
          method: "post",
          data: {
            taskCode: this.data.taskInfo.taskCode || ""
          }
        }).then((function(t) {
          var a = t.data || {};
          if (200 === a.code && a.data && 1 == a.data.prizeStatus) return s(a.data.msg || "正式等级升级成功"), i.triggerEvent("refreshTaskEvent"), void i.getCardInfo();
          e = a.data && a.data.msg || a.msg || "领取失败，请稍后再试"
        })).catch((function() {
          e = "领取失败，请稍后再试"
        })).finally((function() {
          t.setData({
            _isDoing: !1
          }), e && s(e)
        }))
      }
    },
    changeCountDown: function(t, a) {
      var e = this;
      if (this.data._timer && (clearInterval(this.data._timer), this.setData({
          _timer: null
        })), t > 0) {
        var i = setInterval((function() {
          if (t <= 0) return clearInterval(e.data._timer), e.setData({
            _timer: null
          }), void(a && a());
          e.setData({
            countDown: n(t)
          }), t -= 1e3
        }), 1e3);
        this.setData({
          _timer: i
        })
      }
    }
  }
});