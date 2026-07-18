require("../../../../@babel/runtime/helpers/Arrayincludes");
var e = new Map,
  t = "";
module.exports = {
  clearPvidCache: function(t) {
    var l = "";
    ["hotel-list", "hotel-sky-list"].includes(t.$route.name) ? l = "detail/data" : ["hotel-detail", "hotel-sky-detail"].includes(t.$route.name) && (l = "new/booking"), l && e.forEach((function(t, i) {
      i && i.includes(l) && e.delete(i)
    }))
  },
  getPvidByPreload: function(l) {
    var i = l.__TaskId__,
      a = l.preloadType,
      n = e.get(i) || wx.elong_utils.guid();
    return 1 !== a || t ? 2 === a && e.set(i, n) : (t = n, e.delete(i)), n
  },
  getPvidByPageCreated: function() {
    try {
      return t || wx.elong_utils.guid()
    } catch (e) {} finally {
      t = ""
    }
  }
};