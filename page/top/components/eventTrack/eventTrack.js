require("../../../../@babel/runtime/helpers/Arrayincludes");
var t, e = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var a in r) Object.prototype.hasOwnProperty.call(r, a) && (t[a] = r[a])
    }
    return t
  },
  r = function(t, e) {
    if (Array.isArray(t)) return t;
    if (Symbol.iterator in Object(t)) return function(t, e) {
      var r = [],
        a = !0,
        i = !1,
        n = void 0;
      try {
        for (var o, s = t[Symbol.iterator](); !(a = (o = s.next()).done) && (r.push(o.value), !e || r.length !== e); a = !0);
      } catch (t) {
        i = !0, n = t
      } finally {
        try {
          !a && s.return && s.return()
        } finally {
          if (i) throw n
        }
      }
      return r
    }(t, e);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  a = require("../../utils/proxy"),
  i = require("../../utils/util"),
  n = (t = i) && t.__esModule ? t : {
    default: t
  },
  o = require("../../track/eventTrack"),
  s = 0,
  c = 2;
(0, a.$Component)({
  options: {
    pureDataPattern: /^_/
  },
  properties: {
    trackData: {
      type: Array,
      optionalTypes: [String, Number],
      value: ""
    },
    threshold: {
      type: Number,
      value: .5
    },
    stopPop: {
      type: Boolean,
      value: !0
    },
    selector: {
      type: String,
      value: ""
    }
  },
  data: {
    domId: "track_" + n.default.renderUuid(),
    trackSlideId: ""
  },
  _timer: null,
  ready: function() {
    var t = this;
    this._timer = setTimeout((function() {
      var e = "";
      if (Array.isArray(t.data.trackData)) {
        var a = r(t.data.trackData, 2),
          i = a[0],
          n = a[1];
        e = i, t._extData = n
      } else e = t.data.trackData;
      Array.isArray(e) ? e.forEach((function(e) {
        t.addEventTrack(e)
      })) : t.addEventTrack(String(e))
    }), 300)
  },
  detached: function() {
    this._observer && this._observer.disconnect(), this._timer && clearTimeout(this._timer)
  },
  methods: {
    addEventTrack: function(t) {
      var e = o.EventTrack.getConfig(t);
      e && (e.a === s ? this.initExposure(t) : e.a === c && this.setData({
        trackSlideId: t
      }))
    },
    onTouchStart: function(t) {
      this._startX = t.touches[0].clientX, this._startY = t.touches[0].clientY
    },
    onTouchMove: function(t) {
      this._endX = t.touches[0].clientX, this._endY = t.touches[0].clientY
    },
    onTouchEnd: function() {
      var t = this._startX,
        r = void 0 === t ? 0 : t,
        a = this._startY,
        i = void 0 === a ? 0 : a,
        n = this._endX,
        s = void 0 === n ? 0 : n,
        c = this._endY,
        u = void 0 === c ? 0 : c,
        d = this._extData,
        l = void 0 === d ? {} : d,
        h = Math.abs(s - r),
        v = Math.abs(u - i),
        _ = l.__track_touch_vertical ? "y" : "x";
      50 >= h && 50 >= v || "x" === _ && v > h || "y" === _ && h > v || (this._swipeCount = (this._swipeCount || 0) + 1, o.EventTrack.track(this.data.trackSlideId, e({}, l, function(t, e, r) {
        return e in t ? Object.defineProperty(t, e, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : t[e] = r, t
      }({}, o.TRACK_SWIPE_COUNT, this._swipeCount))))
    },
    initExposure: function(t) {
      var r = this,
        a = !1,
        i = this.data,
        n = i.selector,
        s = i.domId,
        c = i.threshold;
      n || (a = !0, n = "#" + s);
      var u = [],
        d = wx.createIntersectionObserver(a ? this : null, {
          observeAll: !a,
          thresholds: [c],
          nativeMode: !0
        });
      d.relativeToViewport().observe(n, (function(i) {
        if (!(i.intersectionRatio <= 0)) {
          var n = s,
            c = i.dataset.track;
          c && void 0 !== c._key && (n = c._key), u.includes(n) || (o.EventTrack.track(t, e({}, r._extData, c)), u.push(n), a && d.disconnect())
        }
      })), this._observer = d
    }
  }
});