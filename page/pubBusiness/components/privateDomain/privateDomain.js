var t = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var i = arguments[e];
      for (var a in i) Object.prototype.hasOwnProperty.call(i, a) && (t[a] = i[a])
    }
    return t
  },
  e = require("../../util/storage"),
  i = require("../../util/track"),
  a = require("../../util/wrapConfig"),
  d = require("./const"),
  r = (0, e.getStorageSync)("journey_trackids") || {},
  n = r.outid,
  o = r.prmid,
  s = r.qdid,
  c = r.modid,
  p = r.refid,
  l = JSON.stringify({
    refid: p,
    outid: n,
    prmid: o,
    qdid: s,
    modid: c
  });
Component((0, a.wrapComponentConfig)({
  options: {
    multipleSlots: !0
  },
  pageLifetimes: {
    show: function() {
      var t = this;
      this.data.visible && setTimeout((function() {
        t.setData({
          refresh: !0
        }, (function() {
          t.setData({
            refresh: !1
          })
        }))
      }), 3e3)
    }
  },
  properties: {
    position: {
      type: String,
      value: ""
    },
    privateStrategy: {
      type: Object,
      value: {}
    },
    trackExtendFields: {
      type: Object,
      value: {}
    },
    viewTrack: {
      type: Boolean,
      value: !0
    },
    clickTrack: {
      type: Boolean,
      value: !0
    },
    popupTextType: {
      type: String,
      value: "default"
    },
    popupStyleType: {
      type: String,
      value: "default"
    }
  },
  data: {
    extendStr: l,
    refresh: !1,
    joined: !1,
    avatar: "",
    nickname: "",
    CONFIG: d.CONFIG,
    extendFields: {},
    visible: !1,
    childId: "private-domain-cid-dujia",
    trackData: {}
  },
  observers: {
    privateStrategy: function(t) {
      var e = this;
      if (t && Object.keys(t).length) {
        var i = (d.CONFIG[this.data.position] || {}).strategyKey,
          a = t[void 0 === i ? "" : i] || {
            dest_alg: 0,
            wx_active_add: 0
          };
        this.setData({
          strategy: a
        }, (function() {
          e.setExtendFields()
        }))
      }
    }
  },
  methods: {
    setExtendFields: function() {
      var t = (0, e.getStorageSync)("journey_trackids") || {},
        i = t.outid,
        a = t.prmid,
        r = t.qdid,
        n = t.modid,
        o = t.refid,
        s = JSON.stringify({
          refid: o,
          outid: i,
          prmid: a,
          qdid: r,
          modid: n
        }),
        c = d.CONFIG[this.data.position],
        p = c.description,
        l = c.scene,
        u = this.data.strategy || {},
        v = u.dest_alg,
        g = void 0 === v ? 0 : v,
        f = u.wx_active_add,
        h = void 0 === f ? 0 : f,
        y = {
          sceneTypeId: 1 === g ? 67 : l ? Number(l) : void 0,
          componentExtendField: {
            active_add: h,
            dest_alg: g,
            isRelateSyAppMemberId: 0
          }
        };
      y.componentExtendField.djComponentCusJson = JSON.stringify({
        trackids: JSON.parse(s)
      }), p && (y.componentExtendField.desTagName = "wx_度假_" + p + "_0_算法分发"), this.setData({
        extendStr: s,
        extendFields: y,
        visible: !0
      })
    },
    getInfo: function(e) {
      var i = this,
        a = e.detail || {},
        d = (a.alias || "").split("-"),
        r = d[d.length - 1] || "vip顾问",
        n = a.qrCodeUrl ? "private-domain-cid-dujia" : "private-domain-cid",
        o = t({}, a, {
          joined: !(!a.isAdded || !a.userId),
          avatar: a.avatar || "",
          nickname: r,
          childId: n
        });
      this.setTrackData(a), this.setData(o, (function() {
        i.doTrack("view"), i.initChild()
      }));
      var s = this.data.trackData,
        c = void 0 === s ? {} : s;
      this.triggerEvent("getInfo", t({}, o, {
        trackData: c
      }))
    },
    sendInfo: function(t) {
      this.doTrack("click"), this.triggerEvent("sendInfo", t)
    },
    setTrackData: function(t) {
      var e = this.data,
        i = e.position,
        a = e.strategy,
        r = e.trackExtendFields,
        n = d.CONFIG[i] || {},
        o = n.trackFields,
        s = n.wx,
        c = o || {},
        p = c.label,
        l = c.category,
        u = void 0 === l ? "" : l,
        v = a.wx_active_add,
        g = a.dest_alg,
        f = !(!t.isAdded || !t.userId),
        h = Object.assign({
          actid: s,
          add: f ? 2 : 1,
          dest_alg: g,
          active_add: v,
          fcc: t.flexUnionCode
        }, r);
      this.setData({
        trackData: {
          category: u,
          label: p,
          value: h
        }
      })
    },
    doTrack: function(t) {
      if ((this.data.viewTrack || "view" !== t) && (this.data.clickTrack || "click" !== t)) {
        var e = this.data,
          a = e.trackData,
          d = e.position;
        if (a.category && a.label) {
          var r = ".private-" + d;
          "view" === t ? (0, i.track)(Object.assign({}, a, {
            action: "view",
            observer: {
              dom: r
            }
          }), this) : "click" === t && (0, i.track)(a)
        }
      }
    },
    getChildComponent: function() {
      var t = this.data.childId;
      if ("private-domain-cid" !== t) {
        var e = getCurrentPages() || [],
          i = e[e.length - 1];
        return i && i.selectComponent("#" + t)
      }
    },
    initChild: function() {
      var t = this.data,
        e = t.popupStyleType,
        i = t.popupTextType,
        a = t.trackData,
        r = t.position,
        n = this.getChildComponent();
      n && n.setData(function(t, e, i) {
        return e in t ? Object.defineProperty(t, e, {
          value: i,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : t[e] = i, t
      }({}, "positionMapping." + d.CONFIG[r].wx, {
        trackData: a,
        popupTextType: i,
        popupStyleType: e
      }))
    }
  }
}));