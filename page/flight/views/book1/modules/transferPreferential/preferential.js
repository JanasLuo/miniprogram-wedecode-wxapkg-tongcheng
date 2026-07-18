var t = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../../../../fcommon/scripts/utils");
exports.default = Behavior({
  data: {},
  methods: {
    tPreferentialTagClick: function(t) {
      var e = t.currentTarget.dataset,
        a = e.item,
        r = e.flight;
      (wx.tcUtil.get(r, "newLps.mpk") || "") && (this.getTransferPreferentialData(t), this.htTrackB1(234, {
        tag: a,
        flight: r,
        searchParams: this.data.searchParams,
        from: "transfer"
      }))
    },
    buildTransferPreferentialParams: function(t) {
      var e = (t = t || {}).ss || [],
        a = wx.tcUtil.get(e, "[0].dac", ""),
        r = wx.tcUtil.get(e, "[0].fn", "");
      return {
        dac: a,
        aac: wx.tcUtil.get(e, "[1].aac", ""),
        dcc: wx.tcUtil.get(this, "data.searchParams.fromcitycode", ""),
        acc: wx.tcUtil.get(this, "data.searchParams.tocitycode", ""),
        flightNo: r,
        departDate: wx.tcDate(t.dt).format("YYYY-MM-DD HH:mm:ss"),
        arriveDate: wx.tcDate(t.at).format("YYYY-MM-DD HH:mm:ss"),
        code: t.newLps.mpk || "",
        pa: t.newLps.pa || 0
      }
    },
    tShowPerferentialYhDetail: function(t) {
      var e = wx.tcUtil.get(t, "currentTarget.dataset", {}),
        a = e.prtn,
        r = e.prds,
        i = e.tpt,
        n = e.pt;
      if (a && r && r.length) {
        var s = "";
        15 == n && (s = i || ""), this.tOpenRichTextListPop(a, r, s)
      }
    },
    tOpenRichTextListPop: function(t, e, a) {
      this.setActionSheet(2, {
        name: t,
        show: !0,
        dragClose: !0,
        tName: "richTextListPop",
        showConfirm: !0,
        confirmButtonText: "知道了",
        tData: {
          richTextList: e,
          tpt: a
        }
      })
    },
    getTransferPreferentialData: function(a) {
      var r = this;
      return function(t) {
        return function() {
          var e = t.apply(this, arguments);
          return new Promise((function(t, a) {
            return function r(i, n) {
              try {
                var s = e[i](n),
                  c = s.value
              } catch (t) {
                return void a(t)
              }
              return s.done ? void t(c) : Promise.resolve(c).then((function(t) {
                r("next", t)
              }), (function(t) {
                r("throw", t)
              }))
            }("next")
          }))
        }
      }(t().mark((function i() {
        var n, s, c, o, f, p, d, h, l, u, x, g, m, w, T, v, b, P, k, D;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return n = a.currentTarget.dataset || {}, s = n.item, c = n.flight, o = n.index, f = n.trackid, p = n.findex, d = n.cindex, h = r.data.abModel, void 0 === h ? {} : h, wx.showLoading({
                title: "省钱机票加载中",
                mask: !0
              }), l = r.buildTransferPreferentialParams(c), t.prev = 4, t.next = 7, r.ds.requestPromise(r.URI.book1UrlApi.getTransferPreferential, l);
            case 7:
              u = t.sent, x = wx.tcUtil.get(u, "[1].data") || {}, g = x.preferential || {}, wx.tcValidate.isempty(g) ? (0, e.showToast)("获取数据失败，请重试！", !1, "none", 3e3) : (m = wx.tcUtil.get(u, "[1].data.adv") || {}, w = g.pis || [], T = g.atpaftp || 0, v = g.atpaftcb || 0, b = g.tpa || 0, P = g.cba || 0, k = g.atp || 0, g.pis && g.pis.length && g.pis.forEach((function(t) {
                (t.displayTexts || []).forEach((function(t) {
                  t.isShowExpandArrow = 1 == t.type && t.text && t.text.length > 28
                }))
              })), D = {
                tName: "PREFERENTIAL_DIALOG_T",
                transitionStyle: "background-color: #EFF1F4;background-image: url(https://file.40017.cn/flightnew/xcx/vb15/yhpopup/yh_p_bg_v2.png);background-size: contain;background-repeat: no-repeat;background-position: left 0 top 164rpx;",
                contentStyle: "padding:0 0 48rpx 0;",
                name: "slot",
                show: !0,
                title: "slot",
                zIndex: 200,
                confirmButtonText: "下一步",
                tData: {
                  preferentialTag: s,
                  atpaftp: T,
                  tpa: b,
                  cba: P,
                  atp: k,
                  atpaftcb: v,
                  flight: c,
                  adv: m,
                  preferential: g,
                  index: o,
                  trackid: f,
                  findex: p,
                  cindex: d
                }
              }, r.htTrackB1(231, {
                tag: s,
                pis: w,
                from: "transfer"
              }), r.setActionSheet(1, D), r.htTrackB1(233, {
                tag: s,
                pis: w,
                adv: m,
                searchParams: r.data.searchParams,
                from: "transfer"
              })), t.next = 16;
              break;
            case 13:
              t.prev = 13, t.t0 = t.catch(4), (0, e.showToast)("系统繁忙，请重试！", !1, "none", 3e3);
            case 16:
              return t.prev = 16, wx.hideLoading(), t.finish(16);
            case 19:
            case "end":
              return t.stop()
          }
        }), i, r, [
          [4, 13, 16, 19]
        ])
      })))()
    },
    tExpandYhLimitText: function(t) {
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
    tNextBtnClick: function(t) {
      t = t || {};
      var e = this.data.actionSheet.tData || {},
        a = e.flight,
        r = e.preferentialTag,
        i = e.preferential,
        n = e.index,
        s = e.trackid,
        c = e.findex,
        o = e.cindex;
      r = r || {}, i = i || {}, this.submitTmpTransfer({
        currentTarget: {
          dataset: {
            flight: a,
            index: n,
            trackid: s,
            findex: c,
            cindex: o
          }
        }
      }), this.htTrackB1(232, {
        tag: r,
        pis: i.pis || [],
        from: "transfer"
      })
    }
  }
});