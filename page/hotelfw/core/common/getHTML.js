module.exports = function(t, n, e) {
  return wx.tn.AsyncModWrap.loadModule("/page/hotel/asyncmod/getHTML.js").then((function(o) {
    return o ? o.getHTML(t, n, e) : {}
  })).catch((function() {
    return {}
  }))
};