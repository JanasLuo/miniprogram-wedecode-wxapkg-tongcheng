var e = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var i in r) Object.prototype.hasOwnProperty.call(r, i) && (e[i] = r[i])
    }
    return e
  },
  t = require("../../../../../mergeTraincommon/script/tUtil.js"),
  r = require("../../../../../../util/util.js");
require("../../../../../../util/regenerator-runtime.js");
Component({
  properties: {},
  data: {
    leftTime: ""
  },
  detached: function() {
    this.timer && clearInterval(this.timer)
  },
  methods: {
    hide: function() {
      this.timer && clearInterval(this.timer), this.hkNear && this.hkNear.hide()
    },
    setConfig: function(t) {
      var r = this;
      t && t.trainInfo && this.setData(e({}, t.trainInfo), (function() {
        r.cancelFn = t.trainInfo.cancelFn, r.calculateTime(), r.hkNear = r.selectComponent("#hk-near-pop"), r.hkNear && r.hkNear.setConfig(t).show()
      }))
    },
    preventDefault: function() {},
    calculateTime: function() {
      var e = this;
      this.timer && clearInterval(this.timer);
      var i = this.data.train,
        a = (i = i || {}).StartDateTime,
        n = t.getServerDate().getTime(),
        o = getApp().globalData.train.HKDepartureTime;
      if (a && n && o) {
        var s = i.fmcity,
          c = (a = r.parseDate(a).getTime()) - n - (o = ["香港", "香港西九龙"].indexOf(s) > -1 ? 60 * o.HKFromTime * 1e3 : 60 * o.HKToTime * 1e3);
        this.timer = setInterval((function() {
          if (1e3 >= c) return e.hkNear && e.hkNear.hide(), e.timer && clearInterval(e.timer), e.cancelFn && e.cancelFn(), void e.triggerEvent("onListRefresh");
          c -= 1e3;
          var t = Math.floor(c / 36e5),
            r = Math.floor(c % 36e5 / 6e4),
            i = Math.floor(c % 36e5 % 6e4 / 1e3);
          e.setData({
            leftTime: (t ? t + "时" : "") + r + "分" + i + "秒"
          })
        }), 1e3)
      }
    }
  }
});