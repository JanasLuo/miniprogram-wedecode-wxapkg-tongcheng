Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.REQUEST_SOURCE = exports.RANK_TYPE_REPUTATION = exports.IS_IOS = exports.IS_DEVTOOLS = exports.IS_ANDROID = void 0;
require("../@babel/runtime/helpers/Arrayincludes");
var _index = require("./index");
var platform = _index.SystemInfo.platform;
var REQUEST_SOURCE = {
  INDEX: 1,
  // 入口
  PLUGIN: 100 // 对外插件
};
exports.REQUEST_SOURCE = REQUEST_SOURCE;
var RANK_TYPE_REPUTATION = 6; // 口碑榜
exports.RANK_TYPE_REPUTATION = RANK_TYPE_REPUTATION;
var IS_IOS = platform === 'ios';
exports.IS_IOS = IS_IOS;
var IS_ANDROID = platform.includes('android');
exports.IS_ANDROID = IS_ANDROID;
var IS_DEVTOOLS = platform.includes('devtools');
exports.IS_DEVTOOLS = IS_DEVTOOLS;