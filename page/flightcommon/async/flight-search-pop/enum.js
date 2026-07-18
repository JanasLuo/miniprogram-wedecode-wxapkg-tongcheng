require("../../../../@babel/runtime/helpers/Arrayincludes"), Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.transformFlightParams = function(n, a) {
  var _ = function(c, n) {
    var a = {},
      _ = Object.keys(n);
    for (var t in c) a[t] = c[t], n[t] && (a[n[t]] = c[t]), _.includes(t) && delete a[t];
    return a
  }(n, c[a]);
  for (var t in _)("undefined" === _[t] || void 0 === _[t]) && (_[t] = "");
  return _
};
var c = {
  OW_IN: {
    tt: "_tt",
    fromcitycode: "_dc",
    dcn: "_dcn",
    tocitycode: "_ac",
    acn: "_acn",
    fromCode: "_dcp",
    fromCity: "_dcpn",
    toCode: "_acp",
    toCity: "_acpn",
    an: "_an",
    cn: "_cn",
    baby: "_baby",
    cabin: "_cabin",
    date: "_dt",
    backDate: "_rt",
    nametype: "_nametype",
    channel: "_channel"
  },
  OW_OUT: {
    tt: "_tt",
    dc: "_dc",
    dcn: "_dcn",
    ac: "_ac",
    acn: "_acn",
    dcp: "_dcp",
    dcpn: "_dcpn",
    acp: "_acp",
    acpn: "_acpn",
    an: "_an",
    cn: "_cn",
    baby: "_baby",
    cabin: "_cabin",
    dt: "_dt",
    at: "_rt",
    nametype: "_nametype",
    channel: "_channel"
  },
  RT_IN: {
    tt: "_tt",
    fromcitycode: "_dc",
    dcn: "_dcn",
    tocitycode: "_ac",
    acn: "_acn",
    fromCode: "_dcp",
    fromCity: "_dcpn",
    toCode: "_acp",
    toCity: "_acpn",
    an: "_an",
    cn: "_cn",
    baby: "_baby",
    cabin: "_cabin",
    date: "_dt",
    backDate: "_rt",
    nametype: "_nametype",
    channel: "_channel"
  },
  RT_OUT: {
    tt: "_tt",
    dc: "_dc",
    dcn: "_dcn",
    ac: "_ac",
    acn: "_acn",
    dcp: "_dcp",
    dcpn: "_dcpn",
    acp: "_acp",
    acpn: "_acpn",
    an: "_an",
    cn: "_cn",
    baby: "_baby",
    cabin: "_cabin",
    dt: "_dt",
    at: "_rt",
    nametype: "_nametype",
    channel: "_channel"
  }
};