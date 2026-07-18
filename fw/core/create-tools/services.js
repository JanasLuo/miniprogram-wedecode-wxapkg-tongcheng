Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.abortRequest = function(r) {
  e.Service.abort(r)
}, exports.createService = function(r, t) {
  var i = new e.Service(r || {
    baseURL: ""
  });
  return t ? i.bindCtx(t) : i
};
var e = require("./service/index");