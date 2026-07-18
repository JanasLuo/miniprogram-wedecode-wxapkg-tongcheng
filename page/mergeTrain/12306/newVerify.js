var e = require("../../../@babel/runtime/helpers/regeneratorRuntime");

function r(e, r) {
  if (!(e instanceof r)) throw new TypeError("Cannot call a class as a function")
}
require("../../../@babel/runtime/helpers/Arrayincludes"), Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.newVerify = exports.VerifyArgs = exports.HandleDataArgs = exports.HandleSceneFlags = exports.FaceVerifyMethods = exports.VerifyCodes = exports.VerifyScenes = exports.Projects = void 0;
require("./../../mergeTraincommon/new/script/shuntSet");
var t, n = require("./../../mergeTraincommon/new/script/api.js"),
  o = require("./../../mergeTraincommon/script/tUtil.js"),
  s = ((t = o) && t.__esModule, require("./../../mergeTraincommon/new/store/store")),
  i = require("./../../mergeTraincommon/script/codeVerify"),
  a = (require("./../../../util/regenerator-runtime.js"), exports.Projects = {
    WxAppTrain: 1,
    Hx: 4
  }),
  c = (exports.VerifyScenes = {
    Login: "login",
    PassagewayLogin: "passagewayLogin",
    ForgotPassword: "forgotPassword"
  }, exports.VerifyCodes = {
    _1432: "LY0513000900",
    _1429: "LY0513000908",
    _1218: "LY0513000907",
    _1210: "LY0513000901",
    _1217: "LY0513000005",
    _1460: "LY0513000913"
  });
exports.FaceVerifyMethods = {
  LoginIn: "loginIn",
  PasswordApply: "passwordApply"
}, exports.HandleSceneFlags = {
  Login: "3074e24e736c"
}, exports.HandleDataArgs = function e() {
  r(this, e), this.handleSceneFlag = "", this.handleData = null
}, exports.VerifyArgs = function e() {
  r(this, e), this.project = a.WxAppTrain, this.verifyScene = "", this.verifyCode = "", this.faceVerifyMethod = "", this.username = "", this.password = "", this.evtArgs = null, this.soleKey = "", this.handleDataArgs = null, this.closedFace = ""
}, exports.newVerify = {
  get goodsShelfKey() {
    return "lake:goods-shelves-forverify"
  },
  isGoNew: function(e) {
    return [c._1432, c._1429, c._1218].includes(e)
  },
  removeEmptyProps: function(e) {
    if (!e) return e;
    var r = {};
    for (var t in e)(e[t] || 0 === e[t]) && (r[t] = e[t]);
    return r
  },
  goVerify: function(r) {
    var t = this;
    return function(e) {
      return function() {
        var r = e.apply(this, arguments);
        return new Promise((function(e, t) {
          return function n(o, s) {
            try {
              var i = r[o](s),
                a = i.value
            } catch (e) {
              return void t(e)
            }
            return i.done ? void e(a) : Promise.resolve(a).then((function(e) {
              n("next", e)
            }), (function(e) {
              n("throw", e)
            }))
          }("next")
        }))
      }
    }(e().mark((function o() {
      var a, c, u;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (r.soleKey || !r.handleDataArgs) {
              e.next = 5;
              break
            }
            return e.next = 3, i.handleTempData(r.handleDataArgs);
          case 3:
            r.soleKey = e.sent, delete r.handleDataArgs;
          case 5:
            r.traceId = s.trainStore.getStore("tTraceId") || "", a = t.removeEmptyProps(r), c = n.webList.newMsPrefix + "verify:" + JSON.stringify(a), u = '/page/mergeTrain/webapp/h5webview/h5webview?needwrap=1&hideShare=1&navBg={"frontColor":"#ffffff", "backgroundColor":"#06C584"}&src=' + encodeURIComponent(c), wx.navigateTo({
              url: u
            });
          case 10:
          case "end":
            return e.stop()
        }
      }), o, t)
    })))()
  }
};