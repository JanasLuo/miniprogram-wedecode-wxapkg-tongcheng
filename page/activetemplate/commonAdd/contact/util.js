Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.certs = exports.certidArr = exports.certTypeUpperList = exports.certNameHash = exports.certIdHash = void 0, exports.getCertById = function(e) {
  return n[e] || t
}, exports.getCertByName = function(e) {
  return p[e] || t
}, exports.getFilterCerts = function(e) {
  var r = [];
  return (e = e || []).forEach((function(e) {
    e.listNos = (e.listNos || []).filter((function(e) {
      return !!n[e.certType]
    })), e.listNos.length && r.push(e)
  })), r
}, exports.idTypes = void 0, exports.isCertTypeUpper = function(e) {
  return r.includes(e)
}, require("../../../../@babel/runtime/helpers/Arrayincludes");
var e = [{
    id: "1",
    name: "身份证"
  }, {
    id: "2",
    name: "护照"
  }, {
    id: "3",
    name: "驾照"
  }, {
    id: "4",
    name: "军人证"
  }, {
    id: "5",
    name: "回乡证"
  }, {
    id: "7",
    name: "台胞证"
  }, {
    id: "6",
    name: "港澳通行证"
  }, {
    id: "9",
    name: "台湾通行证"
  }, {
    id: "10",
    name: "国际海员证"
  }, {
    id: "17",
    name: "港澳居民居住证"
  }, {
    id: "18",
    name: "台湾居民居住证"
  }, {
    id: "13",
    name: "外国人永久居留身份证"
  }, {
    id: "8",
    name: "其他"
  }],
  r = ["2", "6", "5", "7", "9"],
  t = {
    id: "",
    name: ""
  },
  i = [],
  s = [],
  n = {},
  p = {};
exports.certNameHash = p, exports.certIdHash = n, exports.certidArr = s, exports.idTypes = i, exports.certTypeUpperList = r, exports.certs = e, e.forEach((function(e, r) {
  e.index = r, i.push(e.name), s.push(e.id), n[e.id] = p[e.name] = e
}));