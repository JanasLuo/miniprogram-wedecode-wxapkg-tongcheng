module.exports = {
  data: {
    dataloaded: !1,
    lockScrol: !1,
    loadSubmit: !1,
    paySuccess: !0,
    mId: "",
    title: "",
    date: "",
    dateStr: "",
    total: 0,
    List: null,
    serialId: ""
  },
  mId: "",
  comid: "",
  sid: "",
  tid: "",
  pid: "",
  refid: "",
  priceIds: [],
  unionId: "",
  openId: "",
  isSingle: !0,
  submitData: [],
  submit: null,
  contactList: null,
  setConfig: function() {
    this.tipMask = this.selectComponent("#tipMask"), this.tipMask.setConfig({
      top: "",
      title: "购买须知",
      headStyle: "font-size: 36rpx;color: #333;",
      isDealIphoneX: !1
    })
  },
  getTipMask: function() {
    this.tipMask.showPopMasker()
  }
};