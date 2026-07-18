var t = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../../../../fcommon/scripts/utils");
exports.default = Behavior({
  data: {},
  methods: {
    showPreferential: function(t, e) {
      return t && (1 == t.tt || 11 == t.tt || 12 == t.tt)
    },
    _isAvg: function(t) {
      return (t = t || {}).newLps = t.newLps || {}, !!((t.dps || t.newLps.dps || {}).iap || t.app || t.newLps.app)
    },
    getPreferentialData: function(a, r, n, i) {
      var s = this;
      return function(t) {
        return function() {
          var e = t.apply(this, arguments);
          return new Promise((function(t, a) {
            return function r(n, i) {
              try {
                var s = e[n](i),
                  o = s.value
              } catch (t) {
                return void a(t)
              }
              return s.done ? void t(o) : Promise.resolve(o).then((function(t) {
                r("next", t)
              }), (function(t) {
                r("throw", t)
              }))
            }("next")
          }))
        }
      }(t().mark((function o() {
        var c, p, d, h, l, f, u, g, m, x, w, v, P, T;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return wx.showLoading({
                title: "省钱机票加载中",
                mask: !0
              }), c = s.data.abModel, void 0 === c ? {} : c, p = s.buildPreferentialParams(a, r), t.prev = 3, t.next = 6, s.ds.requestPromise(s.URI.book1UrlApi.getPreferential, p);
            case 6:
              d = t.sent, wx.hideLoading(), h = wx.tcUtil.get(d, "[1].data") || {}, l = s._isAvg(a), f = (l ? h.preferentialAPT : h.preferential) || {}, wx.tcValidate.isempty(f) ? (0, e.showToast)("获取数据失败，请重试！", !1, "none", 3e3) : (f.isAvg = !!h.preferentialAPT && l, u = wx.tcUtil.get(d, "[1].data.adv") || {}, g = f.pis || [], m = f.atpaftp || 0, x = f.atpaftcb || 0, w = f.tpa || 0, v = f.cba || 0, P = f.atp || 0, f.pis && f.pis.length && f.pis.forEach((function(t) {
                (t.displayTexts || []).forEach((function(t) {
                  t.isShowExpandArrow = 1 == t.type && t.text && t.text.length > 28
                }))
              })), (T = {
                tName: "PREFERENTIAL_DIALOG",
                transitionStyle: "background-color: #EFF1F4;background-image: url(https://file.40017.cn/flightnew/xcx/vb15/yhpopup/yh_p_bg_v2.png);background-size: contain;background-repeat: no-repeat;background-position: left 0 top 164rpx;",
                contentStyle: "padding:0 0 48rpx 0;",
                name: "slot",
                show: !0,
                title: "slot",
                tData: {
                  preferentialTag: r,
                  atpaftp: m,
                  tpa: w,
                  cba: v,
                  atp: P,
                  atpaftcb: x,
                  flight: a,
                  fIndex: n,
                  cIndex: i,
                  adv: u,
                  preferential: f
                }
              }).confirmButtonText = "下一步", s.htTrackB1(231, {
                tag: r,
                pis: g
              }), s.setActionSheet(1, T), s.htTrackB1(233, {
                tag: r,
                pis: g,
                adv: u,
                searchParams: s.data.searchParams
              })), t.next = 18;
              break;
            case 14:
              t.prev = 14, t.t0 = t.catch(3), wx.hideLoading(), (0, e.showToast)("系统繁忙，请重试！", !1, "none", 3e3);
            case 18:
            case "end":
              return t.stop()
          }
        }), o, s, [
          [3, 14]
        ])
      })))()
    },
    preferentialTagClick: function(t) {
      var e = (t.detail.currentTarget || t.currentTarget).dataset,
        a = e.item,
        r = e.flight,
        n = e.findex,
        i = e.cindex,
        s = e.pck;
      this.showPreferential(a, r) && (a.$fromPck = !!s, this.getPreferentialData(r, a, n, i), this.htTrackB1(234, {
        tag: a,
        flight: r,
        searchParams: this.data.searchParams
      }))
    },
    buildPreferentialParams: function(t, e) {
      var a = this.data.searchParams || {},
        r = {
          dcc: a.fromcitycode || "",
          acc: a.tocitycode || "",
          dac: t.dac || "",
          aac: t.aac || "",
          flightNo: t.fn || "",
          departDate: wx.tcDate(t.dt).format("YYYY-MM-DD HH:mm:ss"),
          arriveDate: wx.tcDate(t.at).format("YYYY-MM-DD HH:mm:ss"),
          abTests: [{
            expNo: "20250523_RecyclingCommission",
            result: wx.tcUtil.get(this.data, "abModel.recyclingCommission", "Z")
          }]
        };
      return e.$fromPck ? (r.tags = t.tag, r.segmentType = 1) : r.code = t.newLps.mpk || "", r
    },
    showPerferentialYhDetail: function(t) {
      var e = wx.tcUtil.get(t, "currentTarget.dataset", {}),
        a = e.prtn,
        r = e.prds;
      a && r && r.length && this.openRichTextListPop(a, r)
    },
    openRichTextListPop: function(t, e) {
      this.setActionSheet(2, {
        name: t,
        show: !0,
        dragClose: !0,
        tName: "richTextListPop",
        showConfirm: !0,
        confirmButtonText: "知道了",
        tData: {
          richTextList: e
        }
      })
    },
    expandYhLimitText: function(t) {
      var e = wx.tcUtil.get(t, "currentTarget.dataset", {}),
        a = e.index,
        r = e.dtIndex;
      this.setData(function(t, e, a) {
        return e in t ? Object.defineProperty(t, e, {
          value: a,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : t[e] = a, t
      }({}, "actionSheet.tData.preferential.pis[" + a + "].displayTexts[" + r + "].isShowExpandArrow", !1))
    },
    nextBtnClick: function() {
      var t = this.data.actionSheet.tData || {},
        e = t.flight,
        a = t.fIndex,
        r = t.cIndex,
        n = t.preferentialTag,
        i = t.preferential;
      if (i = i || {}, !!(n = n || {}).$fromPck) {
        var s = this.selectComponent(".pckFlight");
        s && s.layerYxPcksBookFun()
      } else this.goBook15({
        currentTarget: {
          dataset: {
            item: e,
            findex: a,
            cindex: r
          }
        }
      });
      this.htTrackB1(232, {
        tag: this.data.actionSheet.tData.preferentialTag,
        pis: i.pis || [],
        searchParams: this.data.searchParams
      })
    }
  }
});