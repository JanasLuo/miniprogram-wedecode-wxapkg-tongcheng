var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function r(e) {
  var r = [];
  return (e || []).forEach((function(e) {
    var t = e.shelfCode,
      n = (e.productCategories || [])[0],
      s = n && (n.products || [])[0];
    if (s) {
      var a = u.shortObj(s, "extendInfo.orderForm", n.orderForm);
      r.push(o({}, s, {
        shelfCode: t,
        categoryType: s.categoryType || n.categoryType,
        orderForm: a,
        segmentKeys: s.segmentKeys,
        _autoBind: !0
      }))
    }
  })), r
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.requestAutoBindShelf = exports.AUTO_BIND_SHELF_CODE = exports.HXBXJMJG_SCENE = void 0;
var t, o = Object.assign || function(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = arguments[r];
    for (var o in t) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o])
  }
  return e
};
exports.requestAutoBindShelf = (t = function(e) {
  return function() {
    var r = e.apply(this, arguments);
    return new Promise((function(e, t) {
      return function o(n, s) {
        try {
          var u = r[n](s),
            a = u.value
        } catch (e) {
          return void t(e)
        }
        return u.done ? void e(a) : Promise.resolve(a).then((function(e) {
          o("next", e)
        }), (function(e) {
          o("throw", e)
        }))
      }("next")
    }))
  }
}(e().mark((function t(o) {
  var i, c, p, l, f, d, h, v, g;
  return e().wrap((function(e) {
    for (;;) switch (e.prev = e.next) {
      case 0:
        if (c = (i = o || {}).shelfCode, p = i.reqSource, l = i.passengers, f = i.tripSegments, d = i.login12306, h = void 0 === d ? 0 : d, c && (l || []).length && (f || []).length) {
          e.next = 3;
          break
        }
        return e.abrupt("return", []);
      case 3:
        return v = {
          businessScope: 70,
          reqSource: p,
          shelfType: "1",
          saleState: "0",
          sceneCodes: [a],
          shelfCodes: [c],
          passengers: l,
          tripSegments: f,
          checkedProducts: [],
          paramExt: {
            locCityName: "",
            locLat: 0,
            locLon: 0,
            routeType: 4,
            login12306: h
          },
          diyIsClosed: u.getStorage("diyIsClosed")
        }, e.prev = 4, e.next = 7, (0, n.getShelfInfo)(v);
      case 7:
        if (g = e.sent, (0, s.checkIsSuccess)(g)) {
          e.next = 10;
          break
        }
        return e.abrupt("return", []);
      case 10:
        return e.abrupt("return", r(g.data.shelfDetails));
      case 13:
        return e.prev = 13, e.t0 = e.catch(4), e.abrupt("return", []);
      case 16:
      case "end":
        return e.stop()
    }
  }), t, this, [
    [4, 13]
  ])
}))), function(e) {
  return t.apply(this, arguments)
});
exports.isGrabOrPrebookScene = function(e) {
  var r = e || {},
    t = r.bookType,
    o = r.planInfo,
    n = void 0 === o ? {} : o,
    s = r.routes,
    u = void 0 === s ? [] : s;
  return !("prebook" !== t && !n.isT_TG && !n.isHxYuYue) || (u || []).some((function(e) {
    return e && ("2" == e.saleFlag || "3" == e.saleFlag)
  }))
};
var n = require("./api/common"),
  s = require("./util"),
  u = require("../../../../mergeTraincommon/script/tUtil"),
  a = exports.HXBXJMJG_SCENE = "HXBXJMJG";
exports.AUTO_BIND_SHELF_CODE = {
  BOOK2: "HX-WECHAT-CX-HX-DDTX-P24",
  BOOK2_5: "HX-WECHAT-CX-HX-DDTX2-P14"
};