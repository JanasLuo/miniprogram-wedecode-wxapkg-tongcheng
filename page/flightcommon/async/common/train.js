Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getEventData = function(e) {
  var t = e.category,
    r = e.train,
    i = e.flight,
    m = "",
    n = "",
    u = "",
    p = "",
    c = "",
    s = "",
    a = "",
    f = "",
    o = "TRAIN" === t ? 0 : "TRANSFER" == t ? 1 : 2;
  return r && (m = r.runTime, n = r.minPrice, u = r.num), i && (p = i.runTime, c = i.minPrice, s = i.num), "FREE_RIDE" === t && (a = e.runTime, f = e.price), {
    mtt: m,
    mtp: n,
    tp: u,
    mft: p,
    mfp: c,
    fp: s,
    type: o,
    smt: a,
    sm: f
  }
};