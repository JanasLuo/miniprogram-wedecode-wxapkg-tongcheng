Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = "../../../../../util/",
  t = (require(e + "/regenerator-runtime.js"), require("./config.js")),
  r = require(e + "md5.js"),
  i = require("./util.js"),
  n = require("./api/common.js").getCommonConfig,
  a = require("../../../../mergeTraincommon/script/tUtil"),
  o = {
    config: t,
    localStore: {
      set: function(e, t) {
        var r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          i = 0;
        if ("number" == typeof r) {
          var n = 864e5;
          i = -1 === r ? -1 : (new Date).getTime() + n * r
        } else i = new Date(r.replace(/-/g, "/")).getTime();
        var o = {
          item: t,
          expoiration: i
        };
        a.setStorage(e, o)
      },
      get: function(e) {
        var t = a.getStorage(e);
        if (i.isObject(t) && "expoiration" in t) {
          var r = t.expoiration,
            n = (new Date).getTime();
          if (r && (-1 === r || r >= n)) return t.item;
          a.removeStorage(e)
        }
      }
    },
    getSign: function(e) {
      var t = r.md5("1e9943902ccb4fd7bf4cc9c761e45356");
      return r.md5("HX-2searchTransferPlan" + e + t)
    },
    getLAOSTrainStations: function(e) {
      n({
        key: "stationConf"
      }).then((function(t) {
        var r = t && t.data || {},
          i = (r && r.stationConf ? r.stationConf : []).find((function(e) {
            return 1 === e.type
          })),
          n = i ? i.station : null;
        n && n.length && a.setStorage("HX_LAOS_TRAIN_STATIONS_CONF", n), e && e(n)
      }))
    },
    isSameTrain: function(e, t, r, i) {
      if (!(e && t && r && i)) return !1;
      if (e !== t) return !1;
      var n = new Date(r).getTime(),
        a = new Date(i).getTime();
      if (Number.isNaN(n) || Number.isNaN(a)) return !1;
      var o = a - n;
      return o >= 0 && 18e5 >= o
    },
    isSimpleChinese: function(e, t) {
      t = t || "";
      for (var r = (e = e || "").split(""), i = !1, n = 0; n < r.length && !(i = t.indexOf(r[n]) > -1); n++);
      return /^[\u4e00-\u9fa5]+$/.test(e) && !i
    }
  };
exports.default = o;