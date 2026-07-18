exports.__esModule = !0;
var e = require("./base/index.js"),
  s = require("./base/shadowInstance.js");
require("./plugins/index.js"), module.exports = {
  BasePage: e.BasePage,
  BaseComponent: e.BaseComponent,
  getShadowInstance: s.getShadowInstance
};