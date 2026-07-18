var e = require("../../../../../@babel/runtime/helpers/objectSpread2"),
  t = require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  r = require("../../../../../@babel/runtime/helpers/asyncToGenerator"),
  i = require("../../util/api.js");
Component({
  properties: {
    skitParams: {
      type: String,
      value: ""
    },
    wxrefid: {
      type: String,
      value: ""
    },
    titleIcon: {
      type: String,
      value: "https://pic5.40017.cn/i/ori/1MkOza8CsMw.png"
    },
    titleText: {
      type: String,
      value: "热门短剧"
    },
    timeoutMs: {
      type: Number,
      value: 5e4
    },
    needMore: {
      type: Boolean,
      value: !0
    },
    OutStyle: {
      type: String,
      value: ""
    }
  },
  data: {
    showHotRealshot: !1
  },
  ready: function() {
    var e = this.properties.skitParams;
    e ? this.setData({
      skitParams: e
    }) : this.loadSkitParams(), i.default.traceEv("^热门短剧盒子^", "".concat(this.properties.wxrefid), "流量-短剧", "曝光")
  },
  detached: function() {
    this._hideTimer && (clearTimeout(this._hideTimer), this._hideTimer = null)
  },
  methods: {
    loadSkitParams: function() {
      var e = this;
      return r(t().mark((function r() {
        var a, o, s, n;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (!(a = e.properties.wxrefid)) {
                t.next = 14;
                break
              }
              return t.prev = 2, t.next = 5, i.default.getBaseData({
                data: {
                  refid: a
                }
              });
            case 5:
              (o = t.sent) && 0 === o.code && (s = o.data || {}, (n = s.extInfo) && e.setData({
                skitParams: "_wxExtInfo=".concat(n)
              })), t.next = 12;
              break;
            case 9:
              t.prev = 9, t.t0 = t.catch(2), console.error("hotrealshot: load skitParams failed", t.t0);
            case 12:
              t.next = 15;
              break;
            case 14:
              console.warn("hotrealshot: wxrefid is empty, cannot load skitParams");
            case 15:
            case "end":
              return t.stop()
          }
        }), r, null, [
          [2, 9]
        ])
      })))()
    },
    loadNextPage: function() {
      var e = this.selectComponent(".skit-recommend");
      e && "function" == typeof e.loadNextPage && e.loadNextPage()
    },
    onLoaded: function(e) {
      this._hideTimer && (clearTimeout(this._hideTimer), this._hideTimer = null), this.setData({
        showHotRealshot: !0
      }), this.triggerEvent("loaded", e.detail)
    },
    onError: function(e) {
      this._hideTimer && (clearTimeout(this._hideTimer), this._hideTimer = null), this.triggerEvent("error", e.detail)
    },
    onExposeSkit: function(t) {
      var r = e(e({}, t.detail), {}, {
        wxrefid: this.properties.wxrefid,
        source: "hotrealshot-component"
      });
      this.triggerEvent("exposeSkit", r)
    },
    onTapSkit: function(t) {
      var r = e(e({}, t.detail), {}, {
        wxrefid: this.properties.wxrefid,
        source: "hotrealshot-component"
      });
      this.triggerEvent("tapSkit", r)
    }
  }
});