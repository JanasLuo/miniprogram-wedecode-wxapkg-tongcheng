var t = function() {
    return wx.tn.tsCommon.__awaiter.apply("", arguments)
  },
  e = function() {
    return wx.tn.tsCommon.__generator.apply("", arguments)
  },
  n = function(n) {
    function i(t) {
      var e = n.call(this, t) || this;
      return e.options = {
        virtualHost: !0
      }, e.properties = {
        snapshotStyle: String,
        preloadEvent: String,
        cache: Boolean
      }, e.times = {
        findSnapshot: 0,
        takeSnapshot: 0,
        renderSnapshot: 0,
        captureSnapshot: 0
      }, e.intersectionRatio = 0, e.boundingClientRect = null, e
    }
    return function() {
      wx.tn.tsCommon.__extends.apply("", arguments)
    }(i, n), i.prototype.attached = function() {
      var t = this;
      if ("skyline" === this.renderer) {
        this._findSnapshot();
        var e = this.data,
          n = e.preloadEvent,
          i = e.cache;
        if (n && i) {
          var a = {};
          this.$$on(n, (function() {
            t._cache = null;
            var e = t.getCurrentPage(),
              i = !(!e || !e.__routeDone__);
            return !a[n] && i ? (t.captureDom().catch((function() {})), void(a[n] = 1)) : (clearTimeout(a[n]), void(a[n] = setTimeout((function() {
              t.captureDom().catch((function() {}))
            }), i ? 500 : 1e3)))
          }))
        }
      }
    }, i.prototype.getRealRect = function() {
      return this.getRect("#snapshot")
    }, i.prototype._findSnapshot = function() {
      var t = this;
      if (this._findPromise) return this._findPromise;
      var e = Date.now();
      return this._findPromise = new Promise((function(n) {
        t.createSelectorQuery().select("#snapshot").fields({
          node: !0,
          size: !0
        }).exec((function(a) {
          i && clearTimeout(i);
          var r = a ? a[0] : null;
          return r && r.node && r.width && r.height ? (t.times.findSnapshot = Date.now() - e, t._selectedResult = r, void n(r)) : (n(), void(t._findPromise = null))
        }));
        var i = setTimeout((function() {
          n(), t._findPromise = null
        }), 50)
      })), this._findPromise
    }, i.prototype.captureDom = function(n) {
      return void 0 === n && (n = "frameData"), t(this, void 0, void 0, (function() {
        var i, a, r, o, s, c, u = this;
        return e(this, (function(h) {
          switch (h.label) {
            case 0:
              return "frameData" !== n && "file" !== n ? (console.log("[BetterSnapshot] captureDom feedbackType must be frameData or file"), [2]) : ("file" === n && (this._cache = null), this._cache && this.data.cache ? [2, this._cache] : (i = Date.now(), (c = this._selectedResult) ? [3, 2] : [4, this._findSnapshot()]));
            case 1:
              c = h.sent(), h.label = 2;
            case 2:
              return r = (a = c || {}).node, o = a.width, s = a.height, r && o && s ? [2, new Promise((function(a) {
                var s, c = function(t) {
                    a(t), u.data.cache && (u._cache = t), u.times.renderSnapshot = Date.now() - s, u.times.captureSnapshot = Date.now() - i
                  },
                  h = function(t, e, n) {
                    return "png" === e ? u._renderPngToFrameData(t).catch((function() {
                      return null
                    })) : u._renderRgbaToFrameData(t, n)
                  },
                  l = u.systemInfo,
                  f = l.platform,
                  d = l.pixelRatio,
                  p = u.isIOS ? "png" : "rgba";
                r.takeSnapshot({
                  type: "arraybuffer",
                  format: p,
                  success: function(a) {
                    return t(u, void 0, void 0, (function() {
                      var t, r, u;
                      return e(this, (function(e) {
                        switch (e.label) {
                          case 0:
                            return this.times.takeSnapshot = Date.now() - i, a && a.data ? (s = Date.now(), t = "devtools" === f ? 2 : d || 1, r = Math.ceil(o * t), [4, h(a.data, p, r)]) : [3, 2];
                          case 1:
                            return u = e.sent(), "file" === n ? this._renderPngToFile(u).then(c) : c(u), [3, 3];
                          case 2:
                            c(), e.label = 3;
                          case 3:
                            return [2]
                        }
                      }))
                    }))
                  },
                  fail: function() {
                    return c()
                  }
                }), u._selectedResult = null, u._findPromise = null, u._findSnapshot()
              }))] : (this._findPromise = null, [2])
          }
        }))
      }))
    }, i.prototype._renderPngToFile = function(t) {
      var e = this;
      return new Promise((function(n) {
        try {
          var i = wx.createOffscreenCanvas({
            type: "2d",
            width: t.width,
            height: t.height
          });
          i.getContext("2d").drawImage(t.image, 0, 0, t.width, t.height);
          var a = e.$api.getCache("HOT_CONFIG_JPEG_QUALITY") || .8,
            r = i.toDataURL("image/jpeg", a),
            o = wx.getFileSystemManager(),
            s = wx.env.USER_DATA_PATH + "/snapshot_" + Date.now() + "_" + Math.random().toString().slice(2) + ".jpg";
          o.writeFile({
            filePath: s,
            data: r.split(",")[1],
            encoding: "base64",
            success: function() {
              n(s)
            },
            fail: function() {
              n()
            },
            complete: function() {
              setTimeout((function() {
                o.unlink({
                  filePath: s
                })
              }), 1e4)
            }
          })
        } catch (t) {
          n()
        }
      }))
    }, i.prototype._renderRgbaToFrameData = function(t, e) {
      var n = new Uint8ClampedArray(t),
        i = n.length / 4;
      if (0 >= i || n.length % 4 != 0) return null;
      var a = function(t, e) {
        if (t % e == 0) return {
          width: e,
          height: t / e
        };
        for (var n = 1; 2 >= n; n++) {
          var i = e + n;
          if (t % i == 0) return {
            width: i,
            height: t / i
          };
          if ((i = e - n) > 0 && t % i == 0) return {
            width: i,
            height: t / i
          }
        }
        return null
      }(i, e);
      if (!a) return null;
      var r = a.width,
        o = a.height,
        s = wx.createOffscreenCanvas({
          type: "2d",
          width: r,
          height: o
        }),
        c = s.getContext("2d"),
        u = c.createImageData(r, o);
      return u.data.set(n), c.putImageData(u, 0, 0), {
        image: s,
        width: r,
        height: o
      }
    }, i.prototype._renderPngToFrameData = function(n) {
      return t(this, void 0, void 0, (function() {
        var t, i, a;
        return e(this, (function(e) {
          switch (e.label) {
            case 0:
              t = wx.getFileSystemManager(), i = wx.env.USER_DATA_PATH + "/snapshot_" + Date.now() + "_" + Math.random().toString().slice(2) + ".png";
              try {
                t.writeFileSync(i, n, "binary")
              } catch (t) {
                return [2]
              }
              return [4, wx.compressImage({
                src: i
              }).catch((function() {
                return null
              }))];
            case 1:
              return (a = e.sent()) && a.tempFilePath ? [2, new Promise((function(e) {
                var n = wx.createOffscreenCanvas({
                  type: "2d"
                }).createImage();
                n.onload = function() {
                  e({
                    image: n,
                    width: n.width,
                    height: n.height
                  }), setTimeout((function() {
                    t.unlink({
                      filePath: i
                    }), t.unlink({
                      filePath: a.tempFilePath
                    })
                  }), 1e3)
                }, n.onerror = function() {
                  return e()
                }, n.src = a.tempFilePath
              }))] : [2]
          }
        }))
      }))
    }, i
  }(wx.tn.BaseComponent);
wx.tn.Component(new n);