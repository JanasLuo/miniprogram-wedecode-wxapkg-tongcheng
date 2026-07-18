var n = require("./theme-dispatcher.js");
module.exports = {
  getCurrentSkin: function() {
    return n.getCurrentSkin() || null
  },
  initSkin: function(e) {
    e && !e._skinHandler && (e.setData({
      skin: n.getCurrentSkin() || null
    }), e._skinHandler = function(n) {
      e.setData({
        skin: n || null
      })
    }, n.onSkinChange(e._skinHandler))
  },
  disposeSkin: function(e) {
    e && e._skinHandler && (n.offSkinChange(e._skinHandler), e._skinHandler = null)
  },
  handleSkinImageError: n.handleSkinImageError
};