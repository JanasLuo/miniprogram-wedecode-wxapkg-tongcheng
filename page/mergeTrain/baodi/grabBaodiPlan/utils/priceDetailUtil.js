Object.defineProperty(exports, "__esModule", {
  value: !0
});
exports.getGuaranteeDetail = function(e) {
  var a = e.maxSeatPrice,
    r = e.passengerList,
    t = e.advanceList,
    c = e.voucherData,
    i = r.length,
    s = 0,
    n = 0,
    l = Object.assign({}, a);
  l.price || (l.price = 0), s = l.price * i;
  var o = {
      title: "",
      price: 0
    },
    u = !1,
    p = t.find((function(e) {
      return e.checked
    })) || {};
  return p && p.data && (o.title = p.cateName || p.productName, o.salePrice = p.salePrice, o.used = !0, n += o.salePrice * i, o.salePrice && (u = !0)), s += n, c && c.couponPrice && (s -= c.couponPrice), {
    passengerLen: i,
    totalPrice: s,
    extraPrice: n,
    maxSeatPrice: l,
    isIllegal: !!l.isIllegal,
    comboInfo: o,
    useAdvance: u,
    voucherData: c
  }
};