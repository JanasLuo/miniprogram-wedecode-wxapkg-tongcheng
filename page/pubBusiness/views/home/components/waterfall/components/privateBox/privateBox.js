var e = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var i in a) Object.prototype.hasOwnProperty.call(a, i) && (e[i] = a[i])
    }
    return e
  },
  t = require("../../../../../../util/wrapConfig"),
  a = require("../../../util");
Component((0, t.wrapComponentConfig)({
  properties: {
    info: {
      type: Object,
      value: {}
    },
    privateStrategy: {
      type: Object,
      value: {}
    }
  },
  data: {
    joined: !1,
    joinedWeal: !1
  },
  methods: {
    getInfo: function(e) {
      var t = e.detail;
      this._handleTrackJoin({
        detail: t,
        stateKey: "joined"
      })
    },
    getInfoWeal: function(e) {
      var t = e.detail;
      this._handleTrackJoin({
        detail: t,
        stateKey: "joinedWeal"
      })
    },
    _handleTrackJoin: function(t) {
      var i = t.detail,
        n = t.stateKey,
        r = i || {},
        o = r.joined,
        l = r.trackData;
      this.setData(function(e, t, a) {
        return t in e ? Object.defineProperty(e, t, {
          value: a,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : e[t] = a, e
      }({}, n, o)), o || (0, a.track)(e({}, l, {
        action: "view",
        observer: {
          dom: ".private-img"
        }
      }), this)
    }
  }
}));