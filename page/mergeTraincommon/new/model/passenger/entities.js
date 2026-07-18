Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.PassengerInfo = void 0;
var t = require("./enums");
exports.PassengerInfo = function s(e, i) {
  if (function(t, s) {
      if (!(t instanceof s)) throw new TypeError("Cannot call a class as a function")
    }(this, s), i) this.name = e.passengerName, this.cardNo = e.cardNo, this.cardType = e.cardType, this.checkStatus = e.status, this.showStatus = t.CheckStatus[e.status], this.Lid = e.passengerId, this.sex = "M" === e.sex ? t.SexTypes.male : "F" === e.sex ? t.SexTypes.female : 0, this.pType = e.passengerType || 1, this.buyType = e.passengerType || 1, this.birthday = e.bornDate || t.Consts.defBornDate, this.is12306 = !0, this.IsAccountOwner = e.isOwner ? 1 : 0, this.IsEncrypted = (this.cardNo || "").indexOf(t.Consts.asteriskChar) > -1, this.enableEncryptedCom = !1, this.nationalityCode = e.nationality || t.Consts.chinaCode, this._nationality = e.nationality || "", this.contactPhone = e.mobile || "", this.contactEmail = e.email || "", this.mobileStatus = e.mobileStatus, -2 == this.mobileStatus && (this.mobileStatus = -1), this.certActiveTimeStr = e.certExpiryDate || "";
  else {
    if (this.name = e.passengerName, this.cardNo = e.certNo || "", this.cardType = e.certType || "", this.LinkerNoList = e.certList || [], this.LinkerNoList.length) {
      var a = this.LinkerNoList.find((function(t) {
        return 1 == t.isDefault
      })) || this.LinkerNoList[0];
      this.cardNo = a.certNo, this.cardType = a.certType, this.certActiveTimeStr = a.certActiveTime || ""
    }
    this.givenName = e.givenName || "", this.surname = e.surname || "", this.nationality = e.nationalityName || "", this.nationalityCode = e.nationality || "", this._nationality = e.nationality || "", this.checkStatus = 1, this.showStatus = 0, this.Lid = e.passengerId, this.sex = e.sex || 0, this.pType = e.passengerType || 1, this.buyType = e.passengerType || 1, this.birthday = e.bornDate || t.Consts.defBornDate, this.is12306 = !1, this.IsAccountOwner = e.isOwner ? 1 : 0, this.IsEncrypted = !1, this.contactPhone = e.mobile || "", this.contactEmail = e.email || "", this.isImport12306Passenger = e.isImport12306Passenger || 0, this.importFromAccountName = e.importFromAccountName || "", this.hasFullStuInfo = !0, this.mobileStatus = e.mobileStatus, this.contactPhone.indexOf(t.Consts.asteriskChar) > -1 && (this.contactPhone = ""), this.contactEmail.indexOf(t.Consts.asteriskChar) > -1 && (this.contactEmail = "")
  }
  this.age = e.age, this.enableContactCom = !1, this.enableInputEmail = !1, this.isChecked = !1
};