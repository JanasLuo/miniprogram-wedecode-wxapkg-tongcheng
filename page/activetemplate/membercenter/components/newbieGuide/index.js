var e = require("../../../../../@babel/runtime/helpers/objectSpread2"),
  t = require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  n = require("../../../../../@babel/runtime/helpers/asyncToGenerator"),
  a = require("../../../../../@babel/runtime/helpers/createForOfIteratorHelper"),
  i = require("../../util/index"),
  r = i.ajax,
  d = (i.vm, i.go, "https://file.40017.cn/img140017cnproduct/touch/pushcode/memberpromax/elitecircle/home/");
Component({
  properties: {
    list: {
      type: Object,
      value: null,
      observer: function(e, t) {
        if (this.data._isFirst) {
          var n, i = 0,
            r = !1,
            d = a(e);
          try {
            for (d.s(); !(n = d.n()).done;) {
              var s = n.value; - 1 !== s.status && (!r && s.status && (r = !0), ++i == e.length && (this.setData({
                _needGuideIdList: e
              }), r && this.startGuide()))
            }
          } catch (e) {
            d.e(e)
          } finally {
            d.f()
          }
        }
      }
    },
    domQueryFun: {
      type: Function,
      value: null
    }
  },
  options: {
    pureDataPattern: /^_/,
    addGlobalClass: !0
  },
  data: {
    showNewbieGuide: !1,
    showInfo: null,
    _isInit: !1,
    _isFirst: !0,
    _needGuideList: [],
    _currentStep: 0,
    _guidanceInfoBos: null
  },
  lifetimes: {
    attached: function() {
      this.getNewMemberPopInfo()
    }
  },
  methods: {
    a: function() {},
    getNewMemberPopInfo: function() {
      var e = this;
      r({
        url: "usertrack/getnewmemberpopinfo",
        method: "post"
      }).then((function(t) {
        var n = t.data || {};
        200 == n.code && n.data && n.data.isShowMessage && n.data.guidanceInfoBos && n.data.guidanceInfoBos.length && e.setData({
          _isInit: !0,
          _guidanceInfoBos: n.data.guidanceInfoBos
        })
      })).catch((function(e) {}))
    },
    startGuide: function() {
      var e = this;
      return n(t().mark((function n() {
        var a, i;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (e.data._isInit) {
                t.next = 2;
                break
              }
              return t.abrupt("return");
            case 2:
              return e.data._guidanceInfoBos.forEach((function(t, n) {
                e.data._needGuideIdList[n] && t.message && (e.data._needGuideIdList[n].subTitle = t.message)
              })), a = e.data._needGuideIdList.filter((function(e) {
                return 1 == e.status
              })), e.setData({
                _needGuideIdList: a,
                _isFirst: !1
              }), t.next = 7, e.updateRect();
            case 7:
              if (e.data._needGuideList && e.data._needGuideList.length) {
                t.next = 9;
                break
              }
              return t.abrupt("return");
            case 9:
              (i = e.data._needGuideList[e.data._currentStep]).offset > 0 && wx.pageScrollTo({
                scrollTop: i.offset
              }), e.setData({
                showNewbieGuide: !0,
                showInfo: i
              });
            case 11:
            case "end":
              return t.stop()
          }
        }), n)
      })))()
    },
    updateRect: function() {
      var t = this;
      return new Promise((function(n, i) {
        if (t.data.domQueryFun) {
          var r, s = [],
            o = t.data.domQueryFun(),
            u = a(t.data._needGuideIdList);
          try {
            for (u.s(); !(r = u.n()).done;) {
              var c = r.value;
              o.select(c.id).boundingClientRect()
            }
          } catch (e) {
            u.e(e)
          } finally {
            u.f()
          }
          o.selectViewport().scrollOffset(), o.exec((function(a) {
            if (a && a.length == t.data._needGuideIdList.length + 1) {
              for (var r = wx.tcUtil.get(a, "[".concat(a.length - 1, "].scrollTop"), 0), o = 0; o < a.length - 1; o++) {
                var u = wx.tcUtil.get(a, "[".concat(o, "]"), null);
                if (u) {
                  var c = 0,
                    l = 0,
                    f = 0,
                    p = 0,
                    h = t.data._needGuideIdList[o];
                  if (1 == h.padding.length) {
                    var g = h.padding[0];
                    c = g, l = g, f = g, p = g
                  } else if (2 == h.padding.length) {
                    var _ = h.padding[0],
                      m = h.padding[1];
                    c = _, l = m, f = _, p = m
                  } else 3 == h.padding.length ? (c = h.padding[0], l = h.padding[1], f = h.padding[2], p = h.padding[1]) : (c = h.padding[0] || 0, l = h.padding[1] || 0, f = h.padding[2] || 0, p = h.padding[3] || 0);
                  var b = c + f,
                    v = l + p,
                    I = t.scrollToElementOffset(u, r) || 0,
                    w = u.top - c - I + (I > 0 ? r : 0),
                    G = u.height + 2 * b,
                    x = "top:".concat(w, "px; left:").concat(u.left - p, "px; width:").concat(u.width + 2 * v, "px; height:").concat(G, "px;"),
                    L = "margin-top:".concat(w + G + 15, "px"),
                    y = e(e({}, t.data._needGuideIdList[o]), {}, {
                      ultraStyle: x,
                      ultraTitleStyle: L,
                      btn: "".concat(d, "guid_cs_2.png"),
                      offset: I
                    });
                  s.push(y)
                }
              }
              if (s.length) return s[s.length - 1].btn = "".concat(d, "guid_f_2.png"), t.setData({
                _needGuideList: s
              }), void n(!0)
            }
            i()
          }))
        }
      }))
    },
    scrollToElementOffset: function(e, t) {
      if (!e) return 0;
      if (e.top > 0) {
        var n = wx.getSystemInfoSync().screenHeight,
          a = t + (e.top + t + e.height / 2 - (t + n / 2));
        return a < 0 ? 0 : a
      }
      return t + e.top - 50
    },
    nextStep: function() {
      if (this.data._currentStep >= this.data._needGuideList.length - 1) this.setData({
        showNewbieGuide: !1
      });
      else {
        var e = this.data._currentStep + 1,
          t = this.data._needGuideList[e];
        t && t.offset > 0 && wx.pageScrollTo({
          scrollTop: t.offset
        }), this.setData({
          _currentStep: e,
          showInfo: t
        })
      }
    }
  }
});