Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.becomeRecommender = function() {
  (0, i._fetchData)({
    activityId: p,
    playId: u
  }, "/platformflowpool/share/doShare")
}, exports.dealTripOrder = function(e) {
  if (!e) return null;
  var t = e.extendData || {},
    n = {},
    i = {
      ptag: e.projectTag || "",
      ptype: "去程",
      date: wx.tcDate(t.depDateTime || "").format("M月D日 ddd") || "",
      sCity: e.startCity && e.startCity.cityName || "",
      eCity: e.destinationCity && e.destinationCity.cityName || "",
      sTime: t.depTime || "--:--",
      eTime: t.arrTime || "--:--",
      spanDays: t.spanDays || 0
    };
  return "huoche" == e.projectTag && (n = {
    trainNo: t.trainNo || "",
    sStation: t.depStation || "",
    eStation: t.arrStation || ""
  }), "guoneijipiao" == e.projectTag && (n = {
    fltNo: e.projectName || "",
    realfltNo: t.realCompanyName || "",
    sStation: t.depCityAirPort || "",
    eStation: t.arrCityAirPort || ""
  }), "jiudian" == e.projectTag && (n = {
    htlName: t.hotelName || "",
    htlAddress: t.address || "",
    htlInDate: t.lastCheckinDayDesc || "",
    htlInTime: t.lastCheckinTimeDesc || "",
    htlOutDate: t.lastCheckoutDayDesc || "",
    htlNight: t.nightCount || 0
  }), Object.assign({}, n, i)
}, exports.delOrderCanvas = function(e) {
  a[e] && (a[e] = null)
}, exports.drawShareImg = function(e, i, o) {
  var r = l,
    p = s;
  return console.log("---绘制前-分享赚钱活动--状态->", f), console.log("---drawShareImg---\x3e", e, i, o, r, p), new Promise(function() {
    var l = n(t().mark((function n(l) {
      var s, u, h, m, T, S, v, b, w, C, D, I, N, k, P;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (t.prev = 0, o && Object.keys(o).length) {
              t.next = 3;
              break
            }
            return t.abrupt("return", void l(""));
          case 3:
            return t.next = 5, g(e, i);
          case 5:
            if (s = a[i] && a[i].cvs || null, u = a[i] && a[i].ctx || null, console.log("---获取画布实例完成--cvs->", s), console.log("---获取画布实例完成--ctx->", u), s && u) {
              t.next = 8;
              break
            }
            return t.abrupt("return", void l(""));
          case 8:
            if (console.log("---进入绘制流程---\x3e"), console.log("---订单--od->", o), o.sCity && (o.sCity = o.sCity.replace(/市$/, ""), o.sCity = o.sCity.length > 8 ? o.sCity.substr(0, 7) + "…" : o.sCity), o.eCity && (o.eCity = o.eCity.replace(/市$/, ""), o.eCity = o.eCity.length > 8 ? o.eCity.substr(0, 7) + "…" : o.eCity), o.sStation && (o.sStation = o.sStation.length > 8 ? o.sStation.substr(0, 7) + "…" : o.sStation), o.eStation && (o.eStation = o.eStation.length > 8 ? o.eStation.substr(0, 7) + "…" : o.eStation), u.clearRect(0, 0, r, p), t.t0 = "huoche" == o.ptag, !t.t0) {
              t.next = 19;
              break
            }
            return t.next = 19, d(s, u, f ? "https://pic5.40017.cn/i/ori/1DZ857IQJfG.png" : "https://pic5.40017.cn/i/ori/1DZ84zlXHGg.png", 0, 0, r, p);
          case 19:
            if (t.t1 = "guoneijipiao" == o.ptag, !t.t1) {
              t.next = 23;
              break
            }
            return t.next = 23, d(s, u, f ? "https://pic5.40017.cn/i/ori/1DZ85mfNh3q.png" : "https://pic5.40017.cn/i/ori/1DZ84SHwPu0.png", 0, 0, r, p);
          case 23:
            if (t.t2 = "jiudian" == o.ptag, !t.t2) {
              t.next = 27;
              break
            }
            return t.next = 27, d(s, u, f ? "https://pic5.40017.cn/i/ori/1FtFh4FxRCM.png" : "https://pic5.40017.cn/i/ori/1FtFgJKkEOA.png", 0, 0, r, p);
          case 27:
            if ("huoche" != o.ptag && "guoneijipiao" != o.ptag) {
              t.next = 43;
              break
            }
            if (u.font = 12 * c + "px sans-serif", u.fillStyle = "#000", h = u.measureText(o.date).width, u.fillText(o.date, r - .053 * r - h, .366 * p), u.font = "bold ".concat(12 * c, "px sans-serif"), "huoche" == o.ptag && u.fillText("火车票 " + o.trainNo, .053 * r, .366 * p), "guoneijipiao" != o.ptag) {
              t.next = 35;
              break
            }
            return t.next = 33, d(s, u, "https://pic5.40017.cn/i/ori/1pjyaoasHcI.png", .047 * r, .3125 * p, .053 * r, .053 * r);
          case 33:
            m = r - .053 * r - h - .11 * r - .02 * r, o.realfltNo ? (u.font = 9 * c + "px sans-serif", u.fillText(o.fltNo, .11 * r, .3375 * p, m), u.fillText("实际承运: " + o.realfltNo, .11 * r, .3875 * p, m)) : u.fillText(o.fltNo, .11 * r, .366 * p, m);
          case 35:
            u.font = 12 * c + "px sans-serif", u.fillStyle = "#999", u.fillText(o.sCity, .053 * r, .5416 * p, .373 * r), T = u.measureText(o.eCity).width, u.fillText(o.eCity, r - .053 * r - T, .5416 * p, .373 * r), u.font = "bold ".concat(23 * c, "px sans-serif"), u.fillStyle = "#000", u.fillText(o.sTime, .053 * r, .65416 * p), S = u.measureText(o.eTime).width, 1 * o.spanDays > 0 ? (u.font = 9 * c + "px sans-serif", v = "+" + o.spanDays, b = u.measureText(v).width, u.fillText(v, r - .053 * r - b, .65416 * p), u.font = "bold ".concat(23 * c, "px sans-serif"), u.fillText(o.eTime, r - .053 * r - b - .0067 * r - S, .65416 * p)) : u.fillText(o.eTime, r - .053 * r - S, .65416 * p), u.font = 12 * c + "px sans-serif", u.fillStyle = "#000", u.fillText(o.sStation, .053 * r, .7333 * p, .373 * r), w = u.measureText(o.eStation).width, u.fillText(o.eStation, r - .053 * r - w, .7333 * p, .373 * r), u.font = 10 * c + "px sans-serif", u.fillStyle = "#666", u.fillText(o.ptype, .463 * r, .6229 * p);
          case 43:
            return "jiudian" == o.ptag && (C = 0, D = r - .067 * r * 2, o.htlName && (u.font = "bold ".concat(14 * c, "px sans-serif"), u.fillStyle = "#000", C = x(u, o.htlName, .067 * r, .386 * p, D, 2)), o.htlAddress && (u.font = 12 * c + "px sans-serif", u.fillStyle = "#999", x(u, o.htlAddress, .067 * r, C > 1 ? .566 * p : .482 * p, D, 1)), u.font = 12 * c + "px sans-serif", u.fillStyle = "#000", o.htlInDate && (o.htlInTime ? u.fillText(o.htlInDate + o.htlInTime + "前 入住", .067 * r, .706 * p) : u.fillText(o.htlInDate + " 入住", .067 * r, .706 * p)), o.htlOutDate && (I = o.htlOutDate + " 离店", N = u.measureText(I).width, k = r - .067 * r - N, u.fillText(I, k, .706 * p)), 1 * o.htlNight > 0 && (u.font = 10 * c + "px sans-serif", u.fillStyle = "#666", u.fillText(o.htlNight + "晚", 1 * o.htlNight > 9 ? .521 * r : .53 * r, .703 * p))), t.next = 46, y(s);
          case 46:
            P = t.sent, console.log("---".concat(i, "-画布生成分享图--imgUrl->"), P), setTimeout((function() {
              u.clearRect(0, 0, r, p)
            }), 1e3), l(P), t.next = 53;
            break;
          case 50:
            t.prev = 50, t.t3 = t.catch(0), l("");
          case 53:
          case "end":
            return t.stop()
        }
      }), n, null, [
        [0, 50]
      ])
    })));
    return function(e) {
      return l.apply(this, arguments)
    }
  }())
}, exports.getPrivacyState = function() {
  return new Promise((function(e) {
    (0, i._fetchData)({}, "/footprintapi/footprintmap/getFootprintPrivacySettings").then((function(t) {
      console.log("---获取隐私设置--ok->", t), e(!!t && 1 == t.personalInfoState)
    })).catch((function(t) {
      console.log("---获取隐私设置--err->", t), e(!1)
    }))
  }))
}, exports.getShMoneyState = function() {
  return f
}, exports.getShareKey = function() {
  return h
}, exports.getTripCanvas = g, exports.saveTripData = function(e) {
  return new Promise((function(t) {
    if (e) {
      var n = {
        headImage: "",
        nickname: "",
        travelCardList: [{
          cardId: e.orderUniqueKey || "",
          projectTag: e.projectTag || "",
          orderId: e.orderId || "",
          orderSerialId: e.orderSerialId || ""
        }]
      };
      (0, i._fetchData)(n, "/footprintapi/footprintmap/saveFootprintTravelShareData").then((function(e) {
        console.log("---保存行程数据--ok->", e), e && e.shareId ? new Promise((function(e) {
          (0, i._fetchData)("", "/platformflowpool/share/getTripExtDetail").then((function(t) {
            f = t && 1 == t.isDisplay || !1, p = t && t.activityId || "", u = t && t.playId || "", h = t && t.shareKey || "", e("")
          })).catch((function(t) {
            f = !1, e("")
          }))
        })).then((function() {
          t(e.shareId)
        })).catch((function() {
          t(e.shareId)
        })) : t("")
      })).catch((function(e) {
        console.log("---保存行程数据--err->", e), t("")
      }))
    } else t("")
  }))
}, exports.setPrivacyState = function(e) {
  return new Promise((function(t) {
    (0, i._fetchData)({
      privacyType: 1,
      state: e ? 0 : 1
    }, "/footprintapi/travel/switchstate").then((function(e) {
      console.log("---设置隐私设置--ok->", e), t(!0)
    })).catch((function(e) {
      console.log("---设置隐私设置--err->", e), t(!1)
    }))
  }))
};
var e = require("../../../../../@babel/runtime/helpers/createForOfIteratorHelper"),
  t = require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  n = require("../../../../../@babel/runtime/helpers/asyncToGenerator"),
  i = require("./helper"),
  a = {},
  o = wx.tcUtil.getSystemInfoSync(),
  r = o.windowWidth * o.pixelRatio || 750,
  l = r,
  s = .8 * r,
  c = r / 300,
  f = !1,
  p = "",
  u = "",
  h = "";

function g(e, t) {
  return e.setData({
    cvsWidth: l,
    cvsHeight: s
  }), new Promise((function(n) {
    a[t] && a[t].ctx ? n() : wx.createSelectorQuery().in(e).select(t).fields({
      node: !0,
      size: !0
    }).exec((function(e) {
      if (console.log("---获取画布实例---\x3e", e), e && e[0] && e[0].node) {
        var i = e[0].node,
          o = i.getContext("2d");
        a[t] = {
          cvs: i,
          ctx: o
        }, i.width = l, i.height = s
      }
      n()
    }))
  }))
}

function d(e, t, n, i, a, o, r) {
  return console.log("---drawImg---\x3e", n, i, a, o, r), new Promise((function(l) {
    var s = e.createImage();
    s.src = n, s.onload = function() {
      t.drawImage(s, i, a, o, r), l()
    }, s.onerror = function() {
      l()
    }
  }))
}

function x(t, n, i, a, o) {
  var r = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 2;
  if (!t || !n || i < 0 || a < 0 || o <= 0 || r <= 0) return 0;
  var l, s = 1.8 * t.measureText("A").width,
    c = [],
    f = "",
    p = n.split(""),
    u = e(p);
  try {
    for (u.s(); !(l = u.n()).done;) {
      var h = l.value,
        g = f ? "".concat(f).concat(h) : h;
      if (t.measureText(g).width <= o) f = g;
      else if (c.push(f), f = h, c.length > r) {
        f = "";
        break
      }
    }
  } catch (e) {
    u.e(e)
  } finally {
    u.f()
  }
  f && c.push(f);
  for (var d = 0; d < c.length && !(d > r - 1); d++) {
    if (d == r - 1 && c.length > r) {
      for (var x = c[d]; t.measureText(x + "...").width > o && x.length > 0;) x = x.substring(0, x.length - 1);
      t.fillText(x + "...", i, a)
    } else t.fillText(c[d], i, a);
    a += s
  }
  return c.length > r ? r : c.length
}

function y(e) {
  return console.log("cvs: ", e), new Promise((function(t) {
    wx.canvasToTempFilePath({
      quality: 1,
      canvas: e,
      destWidth: 600,
      destHeight: 480,
      fileType: "jpg",
      success: function(e) {
        console.log("---wx.canvasToTempFilePath---\x3e", e), e.tempFilePath ? wx.getFileSystemManager().readFile({
          filePath: e.tempFilePath,
          encoding: "base64",
          success: function(e) {
            var n = e.data;
            console.log("---readFile---\x3e", n.length), (0, i._fetchData)({
              base64: n
            }, "/zhawakaleido/img/uploadimgbybase64").then((function(e) {
              console.log("---uploadimgbybase64--ok->", e), t(e && e.url ? e.url : "")
            })).catch((function(e) {
              console.log("---uploadimgbybase64--err->", e), t("")
            }))
          },
          fail: function(e) {
            console.log("---readFile--err->", e), t("")
          }
        }) : (console.log("---readFile->"), t(""))
      },
      fail: function(e) {
        console.log("<-fail->", e), t("")
      }
    })
  }))
}