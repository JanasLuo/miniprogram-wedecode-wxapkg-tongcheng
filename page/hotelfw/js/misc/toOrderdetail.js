require("../../../../@babel/runtime/helpers/Arrayincludes"), exports.__esModule = !0;
var e = "hotel-sky-orderdetail";
exports.getOrderdetail = function(r) {
  var s = wx.tn.getShadowInstance(),
    t = s.$utils,
    a = s.$router;
  try {
    if (r && r.orderno) a[r.isRedirect ? "replace" : "push"]({
      name: e,
      params: r || {}
    });
    else {
      var o = t.QueryToJson(r.split("?")[1]);
      if (r.includes("orderdetail/index")) {
        var i = r.split("orderno=")[1].split("&")[0];
        Object.assign(o, {
          orderno: i
        })
      }
      a.push({
        name: e,
        params: o
      })
    }
  } catch (i) {
    o = t.QueryToJson(r.split("?")[1]);
    a.push({
      name: e,
      params: o
    }), s.xlog("key_jump_neworderdetail_error", {
      stack: i
    })
  }
};