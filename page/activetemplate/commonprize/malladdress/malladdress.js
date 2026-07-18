var e = "../../../../util/",
  s = require(e + "common.js"),
  d = require(e + "userInfo.js"),
  a = require("../../util/commonUtils.js");
Component({
  properties: {
    addressCode: {
      type: String,
      value: "",
      observer: function(e, s, d) {
        this.setData({
          addressCode: e
        })
      }
    },
    isClosePoup: {
      type: Boolean,
      value: !1,
      observer: function(e, s, d) {
        this.setData({
          isClosePoup: e
        })
      }
    },
    showAddress: {
      type: Boolean,
      value: !1,
      observer: function(e, d, a) {
        this.setData({
          isShowAddress: e
        }), this.data.isShowAddress && s.ev(this.data.pageMaic, "2000", "lcshop_adress", "^邮寄地址^", this.data.eventCategory), 0 == e && this.data.addressCode && !this.data.isClosePoup && (console.log("更改默认收货地址》》》》》》》》》》》》》》》》》》"), this.changeDefaultAddress(this.data.addressCode))
      }
    },
    isMask: {
      type: Boolean,
      value: !1,
      observer: function(e, s, d) {
        this.setData({
          isMask: e
        }), this.data.isMask && this.data.jumpEdit && this.getUserAddress(!1, !1)
      }
    },
    isNeedupdate: {
      type: Boolean,
      value: !1,
      observer: function(e, s, d) {
        if (this.setData({
            isNeedupdate: e
          }), this.data.jumpEdit) {
          var a = wx.getStorageSync("_mall_jd_address");
          if (a) return this.triggerEvent("defualtAddress", {
            address: a
          }), !1
        }
        this.getUserAddress(!1, !1)
      }
    },
    jumpEdit: {
      type: Boolean,
      value: !1
    },
    jumplist: {
      type: Boolean,
      value: !1,
      observer: function(e, s, d) {
        if (e) return this.addProudct(), !1
      }
    },
    pageMaic: String,
    eventCategory: String
  },
  data: {
    isShowAddress: "",
    UserAddress: "",
    defualtAddress: "",
    jumpUrl: "https://wx.17u.cn/memberlc/mileageshop/DeliverList?v=15&from=1",
    mallAddressUrl: "https://wx.17u.cn/memberlc/mileageshop/EditDeliver?v=1591954248686&add=1&FromShopDetail=1",
    unionid: "",
    ishasAddress: !1
  },
  ready: function() {
    this.getUserAddress(!1, !0)
  },
  methods: {
    getUserAddress: function(e, t) {
      var r = this;
      d.getUnionid((function(d, t, o, i) {
        a.intGetUnifi({
          servicename: "jdAddress/getAddresses",
          sectoken: i,
          param: {
            unionId: d,
            openId: t,
            osType: 1,
            pageIndex: 1,
            pageSize: 20,
            access_token: i
          },
          success: function(d) {
            1 == d.success || "true" == d.success ? (s.ev(r.data.pageMaic, "2000", "lcshop_adress", "^lcshop_adress^", r.data.eventCategory), d.data.addressList ? (r.setData({
              UserAddress: d.data.addressList,
              defualtAddress: d.data.addressList && d.data.addressList[0],
              jumpUrl: d.data.mailAddressH5Url || r.data.jumpUrl,
              mallAddressUrl: d.data.mailAddressAddH5Url || r.data.mallAddressUrl
            }), wx.removeStorage({
              key: "defaultAddressInfo"
            }), r.setData({
              defaultAddressCode: d.data.addressList[0].addressCode || ""
            }), d.data.addressList && d.data.addressList[0] && (wx.setStorage({
              key: "defaultAddressInfo",
              data: d.data.addressList[0]
            }), console.log("默认addressCode：*********************" + r.data.defaultAddressCode)), wx.setStorage({
              key: "_mall_jd_address",
              data: r.data.defualtAddress
            }), r.triggerEvent("defualtAddress", {
              address: r.data.defualtAddress
            })) : (r.setData({
              ishasAddress: !0,
              jumpUrl: d.data && d.data.mailAddressH5Url || r.data.jumpUrl,
              mallAddressUrl: d.data && d.data.mailAddressAddH5Url || r.data.mallAddressUrl
            }), r.triggerEvent("defualtAddress", {
              address: null
            })), e && (console.log(r.data.pageMaic, "2000", "lcshop_adress", "^邮寄地址^编辑^", r.data.eventCategory), s.ev(r.data.pageMaic, "2000", "lcshop_adress", "^邮寄地址^编辑^", r.data.eventCategory))) : (r.setData({
              ishasAddress: !0
            }), r.triggerEvent("defualtAddress", {
              address: null
            }))
          },
          fail: function() {
            r.setData({
              ishasAddress: !0
            }), r.triggerEvent("defualtAddress", {
              address: null
            })
          },
          complete: function(e) {}
        })
      }))
    },
    chooseAddress: function(e) {
      var s = this,
        d = e.currentTarget.dataset.position,
        a = e.currentTarget.dataset.addresscode;
      s.setData({
        addressCode: a
      }), wx.setStorage({
        key: "selectAddressInfo",
        data: s.data.UserAddress[d]
      }), s.triggerEvent("toSelectAddress"), console.log("选择地址selectAddressInfo：" + JSON.stringify(s.data.UserAddress[d]))
    },
    changeDefaultAddress: function(e) {
      var t = this;
      d.getUnionid((function(d, r, o, i) {
        a.intGetUnifi({
          servicename: "/jdAddress/setDefaultAddress",
          sectoken: i,
          param: {
            unionId: d,
            openId: r,
            addressCode: e
          },
          success: function(e) {
            1 == e.success || "true" == e.success ? t.getUserAddress(!0, !1) : s.showToast("添加失败！", "none", 2e3)
          },
          complete: function(e) {}
        })
      }))
    },
    handletouchmove: function(e) {},
    closePopup: function() {
      console.log("关闭邮寄地址弹窗**********************"), this.triggerEvent("closeAddress"), s.ev(this.data.pageMaic, "2000", "lcshop_adress", "^邮寄地址^", this.data.eventCategory, 0)
    },
    addProudct: function() {
      var e = this.data.jumpUrl,
        d = this.data.mallAddressUrl;
      s.ev(this.data.pageMaic, "2000", "lcshop_adress", "^邮寄地址^添加邮寄地址^", this.data.eventCategory);
      var t = wx.getStorageSync("_mall_jd_address");
      if (this.data.jumpEdit) return t && wx.removeStorage({
        key: "_mall_jd_address"
      }), void a.navigateTo(0, d, 1);
      a.navigateTo(0, e, 1)
    }
  }
});