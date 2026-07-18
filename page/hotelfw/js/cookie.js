console.warn("@@@ /page/hotelfw/js/cookie.js 已经弃用了，可直接使用 wx.elong_api.getAllCookie()"), module.exports = {
  getAll: function() {
    return wx.elong_api.getAllCookie()
  }
};