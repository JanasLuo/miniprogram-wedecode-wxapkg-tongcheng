var e = require("../../utils/System").default;
module.exports = Behavior({
  definitionFilter: function(t) {
    var i = e.getInfo(),
      a = i.safeArea,
      r = i.screenHeight - a.height - i.statusBarHeight,
      s = i.windowWidth / 750;
    0 >= r && (r = 20 * s), t.data.safeAreaInsetBottom = r
  }
});