Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.abGroup = n, exports.default = void 0, exports.setAbCache = o, require("../../../@babel/runtime/helpers/Arrayincludes");
var e, r = Behavior({
  methods: {
    abGroup: n,
    setAbCache: o
  }
});

function n(r, n) {
  if (!e) {
    var t = require("../../../util/abtesting").AB;
    e = new t
  }

  function o(e, r) {
    for (var n in r)
      if (r.hasOwnProperty(n) && n.includes(e)) {
        var t = r[n];
        if ("function" == typeof t) try {
          return t(e)
        } catch (e) {
          console.error(e);
          break
        }
        return t
      }
  }

  function a() {
    return n ? Promise.resolve(n) : u(r, 1).then((function(e) {
      return e || "Z"
    }))
  }

  function i() {
    return n || u(r) || "Z"
  }
  return "release" === __wxConfig.envVersion && (n = null), {
    branchSync: function(e) {
      return o(i(), e)
    },
    branchAsync: function(e) {
      return a().then((function(r) {
        return o(r, e)
      }))
    },
    getValSync: i,
    getValAsync: a
  }
}
exports.default = r;
var t = {};

function u(r, n) {
  var a = r + (n ? ".async" : ""),
    i = a + "_";
  if (t[i] || t[a]) return (t[i] || t[a]).value;
  try {
    if (n) o(a, e.shunt_exp([r]).then((function(e) {
      return o(r, e[r]), e[r]
    })));
    else {
      var c = e.abCache[r];
      if (!c || "Z" === c) return u(r, 1), "Z";
      o(r, e.shunt_exp_fromCacheSync([r])[r])
    }
    return t[a].value
  } catch (r) {
    return "Z"
  }
}

function o(e, r) {
  var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3e4,
    u = {
      time: Date.now(),
      value: r
    };
  n ? (t[e] = u, t[e + "_"] = u, setTimeout((function() {
    delete t[e], delete t[e + "_"]
  }), n)) : (t[e + "_"] = u, t[e + ".async_"] = {
    value: Promise.resolve(r)
  })
}