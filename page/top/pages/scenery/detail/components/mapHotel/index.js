require("../../../../../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, n) {
      return function i(a, r) {
        try {
          var o = e[a](r),
            l = o.value
        } catch (t) {
          return void n(t)
        }
        return o.done ? void t(l) : Promise.resolve(l).then((function(t) {
          i("next", t)
        }), (function(t) {
          i("throw", t)
        }))
      }("next")
    }))
  }
}
var n, i = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var n = arguments[e];
      for (var i in n) Object.prototype.hasOwnProperty.call(n, i) && (t[i] = n[i])
    }
    return t
  },
  a = require("../../../../../utils/proxy"),
  r = require("../../../../../utils/navigation"),
  o = (n = r) && n.__esModule ? n : {
    default: n
  },
  l = require("../../../../../track/eventTrack");
(0, a.$Component)({
  properties: {
    mapHeight: {
      type: Number,
      value: 240
    },
    mapScale: {
      type: Number,
      value: 15
    },
    scenicLat: {
      type: Number,
      value: 31.323305
    },
    scenicLng: {
      type: Number,
      value: 120.630457
    },
    mapHotelList: {
      type: Array,
      value: [],
      observer: function(t, e) {
        this.initPage && (this.hotelCanvas ? this.initMapData(t) : this.initCanvas(t))
      }
    },
    newHotelMemberInfo: {
      type: Object,
      value: {}
    }
  },
  data: {
    styleConfig: {
      fontSize: 20,
      strokeSize: 10,
      fillColor: "#000000",
      strokeColor: "#ffffff",
      extraStyle: "margin-top: 6rpx;font-weight: 600;line-height: 22rpx;max-width: 180rpx;text-align: center;white-space: normal;display: -webkit-box;-webkit-box-orient: vertical;-webkit-line-clamp: 2;overflow: hidden;text-overflow: ellipsis;"
    },
    showNightTip: !1,
    mapMarkers: []
  },
  lifetimes: {
    created: function() {
      this.initTimer = null, this.hotelCanvas = null, this.hotelCanvasContenx = null, this.dpr = 1, this.rpx2px = .5, this.initPage = !1, this.poiJumpUrl = ""
    },
    attached: function() {
      this.checkNightTime(), this.initSystem()
    },
    ready: function() {
      this.initCanvas(), l.EventTrack.track(101108, {
        hotelList: this.data.mapHotelList.filter((function(t) {
          return "hotel" === t.type
        })),
        newHotelMemberInfo: this.data.newHotelMemberInfo
      })
    }
  },
  pageLifetimes: {
    show: function() {
      console.log("show"), this.initCanvas()
    }
  },
  methods: {
    initSystem: function() {
      var t = wx.getSystemInfoSync();
      this.dpr = t.pixelRatio || 1, this.rpx2px = t.windowWidth / 750 || .5
    },
    checkNightTime: function() {
      var t = (new Date).getHours();
      (t >= 22 || 5 > t) && this.setData({
        showNightTip: !0
      })
    },
    initCanvas: function(t) {
      var e = this;
      this.createSelectorQuery().select("#map-hotel-canvas").fields({
        node: !0,
        size: !0
      }).exec((function(n) {
        if (n && n.length && n[0]) {
          var i = n[0].node,
            a = n[0].width,
            r = n[0].height;
          i.width = Math.ceil(a * e.dpr), i.height = Math.ceil(r * e.dpr), e.hotelCanvas = i, e.hotelCanvasContext = i.getContext("2d"), e.hotelCanvasContext.scale(e.dpr, e.dpr)
        }
        e.initMapData(t)
      }))
    },
    initMapData: function(n) {
      var a = this;
      return e(t().mark((function e() {
        var r, o, l, s, h, c, u, p, f, d, m, v, g;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              r = a.data, o = r.mapHotelList, l = r.scenicLat, s = r.scenicLng, h = [], u = (c = n || o).filter((function(t) {
                return "hotel" === t.type
              })), p = c.find((function(t) {
                return "poi" === t.type
              })), !a.initPage && p && (a.poiJumpUrl = p.jumpMapUrl || "", a.initPage = !0), h.push({
                id: 0,
                latitude: l,
                longitude: s,
                iconPath: "https://file.40017.cn/img140017cnproduct/mpwl/detail/icon-map-hotel-transparent.png",
                width: 10,
                height: 10,
                customCallout: {
                  display: "ALWAYS",
                  anchorY: 16,
                  anchorX: 0
                }
              }), a.data.showNightTip && h.push({
                id: 100,
                latitude: l,
                longitude: s,
                iconPath: "https://file.40017.cn/img140017cnproduct/mpwl/detail/icon-map-hotel-transparent.png",
                width: 10,
                height: 10,
                customCallout: {
                  display: "ALWAYS",
                  anchorY: -30,
                  anchorX: 0
                }
              }), f = 0;
            case 9:
              if (!(f < u.length)) {
                t.next = 19;
                break
              }
              return d = u[f], t.next = 13, a.renderHotelNamesByCanvas(d.name);
            case 13:
              m = t.sent, a.clearCanvas(), h.push({
                id: f + 1,
                latitude: d.lat,
                longitude: d.lon,
                iconPath: "https://file.40017.cn/img140017cnproduct/mpwl/detail/icon-map-hotel-transparent.png",
                width: 10,
                height: 10,
                hotelData: i({}, d, {
                  useCanvas: !!m,
                  canvas: m
                }),
                customCallout: {
                  display: "ALWAYS",
                  anchorY: m ? m.height + 10 + 3 : 42,
                  anchorX: 0
                }
              });
            case 16:
              f++, t.next = 9;
              break;
            case 19:
              v = a, a.data.mapMarkers.length ? (g = a.data.mapMarkers.map((function(t) {
                return t.id || 0
              })), a.setData({
                mapMarkers: []
              }), wx.createMapContext("detail-top-hotel-map", a).removeMarkers({
                markerIds: g,
                complete: function() {
                  a.setData({
                    mapMarkers: h.reverse()
                  }, (function() {
                    wx.nextTick((function() {
                      v.fitPosition()
                    }))
                  }))
                }
              })) : a.setData({
                mapMarkers: h.reverse()
              }, (function() {
                wx.nextTick((function() {
                  v.fitPosition()
                }))
              }));
            case 21:
            case "end":
              return t.stop()
          }
        }), e, a)
      })))()
    },
    onMapUpdated: function() {},
    onMapError: function(t) {
      console.error("地图加载失败，启用兜底图", t), this.triggerEvent("mapLoadError")
    },
    onMapClick: function(t) {},
    onCalloutClick: function(t) {
      var e = t.markerId || t.detail.markerId;
      if (0 === e || 100 === e)
        if (0 === e) {
          var n = this.data.mapHotelList.find((function(t) {
            return "poi" === t.type
          }));
          n && o.default.go({
            url: n.jumpMapUrl
          })
        } else this.triggerEvent("scrollToHotel");
      else {
        var i = this.data.mapMarkers.find((function(t) {
          return t.id === e
        }));
        if (i && i.hotelData) {
          var a = i.hotelData;
          o.default.go({
            url: a.jumpMapUrl
          })
        }
      }
      l.EventTrack.track(101109, {
        hotelList: this.data.mapHotelList.filter((function(t) {
          return "hotel" === t.type
        })),
        newHotelMemberInfo: this.data.newHotelMemberInfo,
        type: 0 === e ? "景区地标" : 100 === e ? "夜间tip" : "酒店资源"
      })
    },
    onMarkerClick: function(t) {
      this.onCalloutClick(t)
    },
    onRegionChange: function(t) {},
    renderHotelNamesByCanvas: function(n) {
      var i = this;
      return e(t().mark((function e() {
        var a, r, o, l;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (i.hotelCanvas && n) {
                t.next = 2;
                break
              }
              return t.abrupt("return", null);
            case 2:
              return a = i.hotelCanvas, r = i.hotelCanvasContext, o = [], n.length > 8 ? (n.length > 16 && (n = n.slice(0, 15)), l = Math.ceil(n.length / 2), o = [n.slice(0, l), n.slice(l) + "..."]) : o = [n], t.abrupt("return", new Promise((function(t) {
                var e = 19 * i.rpx2px;
                r.font = "bold " + e + "px PingFangSC-Semibold", r.lineWidth = 2, o.forEach((function(t, n) {
                  var i = t || "";
                  r.fillStyle = "#111111", r.strokeStyle = "#ffffff", r.strokeText(i, 0, 0 === n ? e : 2 * e + 1), r.fillText(i, 0, 0 === n ? e : 2 * e + 1), r.restore()
                }));
                var n = r.measureText(o[0]).width;
                o.length > 1 && (n = Math.max(r.measureText(o[0]).width, r.measureText(o[1]).width));
                var l = Math.ceil(n * i.dpr > i.hotelCanvas.width ? i.hotelCanvas.width : n * i.dpr),
                  s = Math.ceil((1 === o.length ? e : 2 * e + 1) * i.dpr),
                  h = Math.ceil(n),
                  c = Math.ceil(1 === o.length ? e : 2 * e + 5);
                wx.canvasToTempFilePath({
                  canvas: a,
                  x: 0,
                  y: 0,
                  width: h,
                  height: c,
                  destWidth: l,
                  destHeight: s,
                  fileType: "png",
                  quality: 1,
                  success: function(e) {
                    t({
                      src: e.tempFilePath,
                      width: h,
                      height: c
                    })
                  },
                  fail: function(e) {
                    console.error("生成图片失败", e), t(null)
                  },
                  finally: function() {
                    i.hotelCanvasContext.clearRect(0, 0, a.width, a.height)
                  }
                }), setTimeout((function() {
                  t(null)
                }), 500)
              })));
            case 7:
            case "end":
              return t.stop()
          }
        }), e, i)
      })))()
    },
    clearCanvas: function() {
      this.hotelCanvasContext && this.hotelCanvasContext.clearRect(0, 0, this.hotelCanvas.width, this.hotelCanvas.height)
    },
    fitPosition: function() {
      var t = this.data,
        e = (t.scenicLat, t.scenicLng, t.mapMarkers),
        n = wx.createMapContext("detail-top-hotel-map", this),
        i = e.filter((function(t) {
          return [0, 100, 1, 2, 3, 4].includes(t.id)
        })).map((function(t) {
          return {
            latitude: t.latitude,
            longitude: t.longitude
          }
        }));
      n.includePoints({
        points: i,
        padding: [160, 20, 80, 20]
      })
    }
  }
});