Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getUserTaskDetail = exports.USER_TASK_STATUS = void 0;
var e = require("./utils");
exports.USER_TASK_STATUS = {
  NOT_STARTED: 0,
  TO_COMPLETE: 1,
  COMPLETED: 2,
  CLAIMED: 3
}, exports.getUserTaskDetail = (0, e.apiPost)(e.apiList.activityUserTaskDetail);