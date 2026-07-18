require("../../../../../../@babel/runtime/helpers/Arrayincludes"), exports.__esModule = !0, exports.encryptHotel = function(e) {
  if (o(e.url) && !e.isEncrypt) {
    var r = e.ctx;
    try {
      var t = require("../common/sdk.min.js");
      t.init();
      var i = t.signMiniSync({
        url: e.url,
        data: e.data,
        method: (e.method || "get").toUpperCase(),
        contentType: e.header["Content-Type"] || "application/json"
      });
      i.status ? (e.header[i.key] = i.value, e.header["Content-Aes"] = "cbc-v-ext", e.isEncrypt = !0) : r.xlog("lib", {
        key: "sign_encrypt_error",
        value: "sign fail",
        text_stack: i
      })
    } catch (e) {
      r.xlog("lib", {
        key: "sign_encrypt_error",
        value: "sign error",
        text_stack: e.stack || e.message
      })
    }
  }
};
var e = "/api/core",
  r = e + "/createorder",
  t = "/api/main/flow",
  i = "/api/new/booking/createorder",
  a = [e + "/getnewlistfilter", e + "/getlistdatav2", e + "/newxcxdetail/gethoteldata", e + "/newxcxdetail/getroomrplist", t + "/list/data/v2", t + "/list/data/v3", t + "/filter/data/v1", t + "/list/refresh/price", t + "/detail/data", t + "/detail/roomrp/list", t + "/detail/data/v3", t + "/static/room", t + "/map/region/mapSearchHotelList", t + "/detail/roomrp/list/v3", t + "/detailsub/discount/v2", t + "/hotel/sugkeyword", "/api/sub/flow/images/list", "/api/sub/flow/comment/score", "/api/sub/flow/comment/list", r + "/createorder", r + "/verifyproductbeforeorder", r + "/getpriceinfo", r + "/postorder", i + "/createorder", i + "/verifyproduct", i + "/getpriceinfo", i + "/postorder", "/api/new/order/orderinfo/orderdetail", "/api/new/order/cancel/cancelorder"],
  o = function(e) {
    return a.some((function(r) {
      return e.includes(r)
    }))
  };