Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.cancelCollect = exports.addCollect = exports.getCollectList = void 0;
var e = require("./utils");
exports.getCollectList = (0, e.apiPost)(e.apiList.getUserCollectQuery), exports.addCollect = (0, e.apiPost)(e.apiList.getUserCollectAdd), exports.cancelCollect = (0, e.apiPost)(e.apiList.getUserCollectCancel);