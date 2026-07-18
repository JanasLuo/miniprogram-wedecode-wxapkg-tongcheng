function e() {
  var e = [];
  for (var s in this) /^\d+$/.test(s) && e.push({
    id: s,
    text: this[s]
  });
  return e
}
Object.defineProperty(exports, "__esModule", {
  value: !0
});
exports.Consts = {
  tCKey: "TC",
  defBornDate: "1850-01-01",
  asteriskChar: "*",
  chinaCode: "CN",
  chinaCode12306: "CHN",
  lastCheckedTypeKey: "train.selectPassengerListNew.last"
}, exports.CertTypes = {
  1: "身份证",
  5: "中国护照",
  6: "外国人永久居留身份证",
  3: "港澳居民来往内地通行证 (含非中国籍)",
  4: "台湾居民往来大陆通行证",
  7: "外国护照",
  8: "港澳居民居住证",
  9: "台湾居民居住证",
  0: "港澳台居民居住证",
  idCard: "1",
  passport: "5",
  gangAoPass: "3",
  taiwanPass: "4",
  foreignerReside: "6",
  foreignPassport: "7",
  gangAoLiveCert: "8",
  taiwanLiveCert: "9",
  gangAoTaiReside: "0",
  isPassport: function(e) {
    return [this.passport, this.foreignPassport].indexOf(String(e)) > -1
  },
  isGangAoTaiLiveCert: function(e) {
    return [this.gangAoLiveCert, this.taiwanLiveCert, this.gangAoTaiReside].indexOf(String(e)) > -1
  },
  toArray: function() {
    var e = this,
      s = function(s) {
        return {
          id: s,
          text: e[s]
        }
      };
    return [s(this.idCard), s(this.passport), s(this.foreignPassport), s(this.gangAoLiveCert), s(this.taiwanLiveCert), s(this.foreignerReside), s(this.taiwanPass), s(this.gangAoPass)]
  }
}, exports.CrossCtryTypes = {
  none: 0,
  laos: 1
}, exports.PassVerifyStatusTypes = {
  foreignPassport: 1
}, exports.CheckStatus = {
  "-1": "未通过",
  0: "待核验",
  1: "已通过",
  2: "预通过",
  3: "请报验",
  failPass: "-1",
  toBeVerified: "0",
  passCheck: "1",
  prePass: "2",
  pleaseCheck: "3"
}, exports.PassTypes = {
  1: "成人",
  2: "儿童",
  3: "学生",
  4: "残军",
  adult: "1",
  children: "2",
  student: "3",
  cj: "4",
  toArray: e
}, exports.SexTypes = {
  1: "男",
  2: "女",
  male: "1",
  female: "2",
  toArray: e,
  to12306Sex: function(e) {
    return e == this.male ? "M" : "F"
  }
}, exports.PassengerVerifyStatus = {
  verifyFail: "-1",
  verifySuccess: "1",
  verifyWait: "0"
};