var o = require("../../hotel/config/common/async-mod-manager").initAsyncModules,
  e = require("../core/tools/index"),
  r = e.registerRoutes,
  i = e.registerPreload,
  t = require("../core/common/cookies").setNormalCookies,
  n = require("../core/common/hot-config").loadHotConfig,
  s = require("../core/common/listenHotelPageOrTab").listenHotelPageOrTab,
  c = require("./config.js").initAppConfig;
module.exports = {
  bootstrap: function() {
    r(), i(), o(), t(), c(), s(n)
  }
};