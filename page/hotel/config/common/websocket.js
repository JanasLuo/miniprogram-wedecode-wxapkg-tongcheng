module.exports = {
  getSocketVersion: function() {
    return wx.elong_api.setCache("socketVersion", 1), 1
  },
  noop: function() {}
};