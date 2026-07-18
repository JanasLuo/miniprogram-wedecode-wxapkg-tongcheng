Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var e, t, n = require("../../../../@babel/runtime/helpers/classCallCheck"),
  a = require("../../../../@babel/runtime/helpers/createClass"),
  i = wx.nextTick || setTimeout,
  r = function() {
    return e = e || require("../store/index").commonVm
  },
  o = function() {
    return t = t || require("../store/index")
  },
  d = function() {
    function e(t) {
      n(this, e), this.queue = [], this.max = 6, this.url = t || "https://wx.17u.cn/xcxhomeapi/aggregator/index"
    }
    return a(e, [{
      key: "start",
      value: function(e) {
        var t = this;
        if (e.data && e.data.method && !e.data.data) {
          var n = e.data,
            a = n.method;
          delete n.method;
          var r = (a || "").split("-").filter((function(e) {
            return e
          }));
          if (r.length > 1) {
            var o = [];
            r.forEach((function(e) {
              o.push({
                method: e,
                data: n
              })
            })), e.apis = o
          } else {
            if (1 != r.length) return;
            e.apis = [{
              method: a,
              data: n
            }]
          }
          delete e.data
        }
        if (e.alone || e.url) return delete e.alone, void this.execute([e]);
        this.queue.push(e), i((function() {
          for (var e = [], n = 0, a = function() {
              e.length && (t.execute(e), e = [], n = 0)
            }; t.queue.length;) {
            var i = t.queue[0],
              r = i.apis && i.apis.length ? i.apis.length : 1;
            n + r <= t.max ? (e.push(t.queue.shift()), n += r) : a()
          }
          a()
        }))
      }
    }, {
      key: "execute",
      value: function() {
        var e = this,
          t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        wx.tcUtil.getUser().unionId ? this.send(t) : r().getUnionid((function() {
          e.send(t)
        }))
      }
    }, {
      key: "send",
      value: function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        if (e.length) {
          var t = wx.tcUtil.getUser(),
            n = t.openId,
            a = t.unionId,
            i = t.encryOpenId,
            d = t.memberId,
            u = t.elCardNo,
            c = getApp().globalData,
            s = c.wallet,
            p = void 0 === s ? "" : s,
            l = c.scene,
            h = void 0 === l ? "" : l,
            f = c.wxrefid,
            m = void 0 === f ? "" : f,
            v = wx.tcUtil.getLocInfo() || {},
            g = v.cityId,
            x = v.eCityId,
            I = v.city,
            y = v.provinceID,
            b = v.province,
            q = v.lat,
            w = v.lng,
            C = o().hotelVm.locInfo || {},
            N = [v.country || "", v.province || "", v.city || "", v.region || ""].join(",");
          N = ",,," == N ? "" : N;
          var j = 1019 == h && 1 == p ? 1 : 1019 == h && 2 == p ? 2 : 3,
            D = {
              method: "POST",
              url: this.url,
              data: {
                apis: [],
                data: {
                  openId: n,
                  unionId: a,
                  encryOpenId: i,
                  memberId: d,
                  refId: m,
                  wallet: p,
                  scene: h,
                  entrance: j,
                  cityId: g,
                  cityName: I,
                  provinceId: y,
                  provinceName: b,
                  permanentCityId: g,
                  permanentCityName: I,
                  permanentProvinceId: y,
                  permanentProvinceName: b,
                  permanentLon: w,
                  permanentLat: q,
                  permanentPath: N,
                  xcxVersion: getApp().appVersion,
                  currentCardNo: u,
                  permanentECityId: C.id || x || ""
                }
              },
              timeout: 6e3,
              canDowngrade: !0,
              canDomainDemotion: !0,
              enableQuicTest: !0,
              pagePath: "page/home/index/index"
            };
          e.forEach((function(e) {
            var t = function() {
              var t = e[n],
                a = D[n];
              "data" == n ? D.data.apis.push(t) : "apis" == n ? D.data.apis = D.data.apis.concat(t) : D[n] = "function" == typeof t && "function" == typeof a ? function(e) {
                t(e), a(e)
              } : "header" == n ? Object.assign({}, a, t) : t
            };
            for (var n in e) t()
          })), D.data.apis.forEach((function(e) {
            "{}" == JSON.stringify(e.data) && delete e.data, "opeicon" == e.method && e.data && "string" == typeof e.data.projectId && (e.data.projectId = Number(e.data.projectId) || e.data.projectId)
          })), r().requestData(D)
        }
      }
    }]), e
  }();
exports.default = d;