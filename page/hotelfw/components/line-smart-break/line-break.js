require("../../../../@babel/runtime/helpers/Arrayincludes");
var t = function() {
  return wx.tn.tsCommon.__assign.apply("", arguments)
};
exports.__esModule = !0;
var i = ["roomName", "rpName"],
  e = function() {
    function e(t) {
      this.data = t
    }
    return e.prototype.handleCutInfo = function() {
      var i = wx.tn.getShadowInstance(),
        e = this.data,
        n = e.originName,
        o = e.fontSize,
        r = void 0 === o ? 30 : o,
        a = e.cutInfo,
        d = void 0 === a ? {} : a,
        h = e.maxLens,
        s = void 0 === h ? 1 : h,
        x = e.tailInfoStyle,
        f = e.containerWidth,
        u = e.isSkyline,
        c = e.isIOS,
        p = e.lineHeight,
        l = void 0 === p ? 1 : p,
        v = e.lineHeightRpx,
        w = s * r * l;
      v && (w = s * v);
      var g = {
          tailInfoStyle: x,
          dynamicStyle: "" + e.dynamicStyle + ((!u && c ? "max-height: " + w + "rpx;" : "") + (f ? "max-width: " + (f + 10) + "rpx;" : "")) + (v ? "line-height: " + v + "rpx;" : "line-height: " + l + ";")
        },
        W = d || {},
        S = W.tailTxt,
        y = W.originTxt || n;
      try {
        var m = this.createOffscreenCanvas(i);
        if (!this.checkCanBreak(d, f) || !m) return t({
          originTxt: y,
          tailTxt: S,
          cutFontSize: r,
          maxLens: s
        }, g);
        var T = this.getLineBreakResult(m);
        return t({}, T, g)
      } catch (e) {
        return i.xlog && i.xlog("handleCutInfoError", {
          msg: e
        }), t({
          originTxt: y,
          tailTxt: S,
          cutFontSize: r,
          maxLens: s
        }, g)
      }
    }, e.prototype.checkCanBreak = function(t, i) {
      var e = t || {},
        n = e.words,
        o = void 0 === n ? [] : n,
        r = e.tailWords,
        a = void 0 === r ? [] : r;
      return o.concat(a).length > 1 && i
    }, e.prototype.createOffscreenCanvas = function(t) {
      var i = t.$api.getCache("offscreenCanvas");
      if (i) return i;
      var e = this.data.windowInfo || t.$api.getWindowInfo() || {},
        n = e.windowWidth,
        o = e.windowHeight,
        r = wx.createOffscreenCanvas({
          type: "2d",
          width: n,
          height: o
        });
      if (r) {
        var a = r.getContext("2d");
        return t.$api.setCache("offscreenCanvas", a), a
      }
      return null
    }, e.prototype.getTextWidth = function(t, e, n, o, r) {
      var a = this.fontSize2Px(n);
      t.font = a + "px", o && (t.font = (r ? "bold " : "") + " " + a + "px " + o);
      var d = this.data,
        h = d.isIOS,
        s = d.scene,
        x = h ? new Set(["-", "·"]) : new Set([]),
        f = this.splitChars(e, x) || {},
        u = f.normalTxt,
        c = void 0 === u ? e : u,
        p = f.specTxt,
        l = void 0 === p ? "" : p,
        v = i.includes(s) ? [c ? t.measureText(c + (l || "")).width : 0, 0] : [c ? t.measureText(c).width : 0, l ? 1.4 * t.measureText(l).width : 0],
        w = v[0] + v[1];
      return {
        txtWidth: this.px2FontWidth(w),
        oriWidth: this.data.needScale ? (w / 100).toFixed(2) : w
      }
    }, e.prototype.splitChars = function(t, i) {
      var e = [],
        n = [];
      return Array.from(t).forEach((function(t) {
        i.has(t) ? n.push(t) : e.push(t)
      })), {
        normalTxt: e.join(""),
        specTxt: n.join("")
      }
    }, e.prototype.fontSize2Px = function(t) {
      var i = this.rpxToPx(t),
        e = this.data || {},
        n = e.needScale,
        o = e.isSkyline;
      return n ? 100 * i : o ? i : Math.floor(i)
    }, e.prototype.px2FontWidth = function(t) {
      var i = t;
      return (this.data || {}).needScale && (i = (t / 100).toFixed(2)), this.pxToRpx(i)
    }, e.prototype.rpxToPx = function(t) {
      var i = this.data.windowInfo;
      i && i.windowWidth || (i = wx.tn.getShadowInstance().$api.getWindowInfo());
      return +t / 750 * (i || {}).windowWidth
    }, e.prototype.pxToRpx = function(t) {
      var i = this.data.windowInfo;
      i && i.windowWidth || (i = wx.tn.getShadowInstance().$api.getWindowInfo());
      return 750 / (i || {}).windowWidth * Number(t)
    }, e.prototype.getLineBreakResult = function(i) {
      var e = this.data,
        n = e.containerWidth,
        o = e.frontWidthUsed,
        r = void 0 === o ? [] : o,
        a = e.cutInfo,
        d = void 0 === a ? {} : a,
        h = e.fontSize,
        s = e.maxLens,
        x = e.minFontSize,
        f = e.fontFamily,
        u = e.fontWeight,
        c = e.isIOS,
        p = e.isSkyline,
        l = d.originTxt,
        v = d.tailWords,
        w = l + (void 0 === v ? [] : v).join("");
      this.data.needScale = !c && p;
      for (var g = this.getTextWidth(i, w, h, f, u).txtWidth, W = h, S = 0, y = n - this.getFrontWidthHandled(r); W > x && g > y && !S;) {
        W -= 2, y >= (g = this.getTextWidth(i, w, W, f, u).txtWidth) && (S = W)
      }
      var m = g > y ? h : W,
        T = this.wrapWordsSingle(i, m, f, u, y, s);
      return t({}, T, {
        cutFontSize: m
      })
    }, e.prototype.getFrontWidthHandled = function(t) {
      var i = this;
      if (void 0 === t && (t = []), this.data.isSkyline) return t.reduce((function(t, i) {
        return t + i
      }), 0);
      var e = 0;
      return t.forEach((function(t) {
        var n = Math.floor(i.rpxToPx(t));
        e += i.pxToRpx(n)
      })), e
    }, e.prototype.wrapWordsSingle = function(t, e, n, o, r, a) {
      function d(d, h) {
        for (var s = 0, x = d; s < x.length; s++) {
          var f = x[s],
            u = T(t, f, e, n, o),
            c = u.txtWidth,
            p = u.oriWidth,
            m = c;
          if (W && i.includes(l)) {
            var I = T(t, W + f, e, n, o).txtWidth - c - S[S.length - 1].width;
            v += I
          }
          S.push({
            word: f,
            width: m,
            oriWidth: p
          }), v + m >= r && a - 1 > w && y.text && (h.text += "\n", g = (v + m - r).toFixed(6), w++, v = 0), h.text += f, v += m, W = f
        }
      }
      var h = (wx.tn.getShadowInstance(), this.data.cutInfo),
        s = h.words,
        x = void 0 === s ? [] : s,
        f = h.tailWords,
        u = void 0 === f ? [] : f,
        c = (h.originTxt, this.data),
        p = c.fontSize,
        l = c.scene,
        v = 0,
        w = 0,
        g = 0,
        W = "",
        S = [],
        y = {
          text: ""
        },
        m = {
          text: ""
        },
        T = this.getTextWidth.bind(this);
      return d(x, y), d(u, m), Number(e !== p), {
        oriRes: y,
        tailRes: m,
        diffWidth: g
      }
    }, e
  }();
exports.default = e;