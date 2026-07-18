var e = "../../../../util/",
  a = require(e + "common.js"),
  t = require(e + "api.js"),
  d = require(e + "userInfo.js"),
  s = getApp(),
  i = require(e + "location.js"),
  n = require(e + "util.js");
Page({
  data: {
    addressObj: {},
    addressName: "",
    addressTel: "",
    addressProvince: "",
    addressCityName: "",
    addressRegion: "",
    addressProvinceReq: "",
    addressCityNameReq: "",
    addressRegionReq: "",
    addressDetail: "",
    isCanSubmit: !1,
    isNew: !0,
    addressProvinceId: "",
    addressCityId: "",
    addressRegionId: "",
    PostAddressId: "",
    loadingShow: !1,
    region: ["选择省、市、区县等", "", ""],
    multiArray: [],
    multiIndex: [0, 0, 0],
    pList: [],
    cityList: [],
    regionList: [],
    isDefault: !1,
    locationRegion: ["", "", ""]
  },
  onLoad: function(e) {
    var a = this,
      t = {};
    a.setData({
      userInfo: s.globalData.userInfo
    }), d.getUnionid((function(e) {
      a.setData({
        openId: wx.getStorageSync("tongcheng.openid"),
        unionId: wx.getStorageSync("tongcheng.unionid"),
        encryopenId: wx.getStorageSync("tongcheng.encryopenid")
      })
    })), e.addressInfo && (t = JSON.parse(e.addressInfo), a.setData({
      addressObj: t,
      addressName: t.Name,
      addressTel: t.Mobile,
      addressProvince: t.Province,
      addressCityName: t.City,
      addressRegion: t.Region,
      addressProvinceReq: t.Province,
      addressCityNameReq: t.City,
      addressRegionReq: t.Region,
      addressDetail: t.StreetAddress,
      addressProvinceId: t.ProvinceId,
      addressCityId: t.CityId,
      addressRegionId: t.RegionId,
      PostAddressId: t.PostAddressId,
      isDefault: t.IsDefault
    }), a.setBtnStatus(t.Name, t.Mobile, t.Province, t.City, t.Region, t.StreetAddress), (t.Name || t.Mobile || t.Province || t.City || t.Region || t.StreetAddress) && a.setData({
      isNew: !1
    })), t && t.Province ? (console.log("编辑：" + JSON.stringify(t)), a.initRegion(t.Province, t.City, t.Region)) : a.getLocation()
  },
  getLocation: function() {
    var e = this;
    i.location({
      cache: !1,
      callback: function(a) {
        if (a && a.detail && a.detail.ad_info) {
          var t = a.detail.ad_info || {};
          console.log("新增:" + JSON.stringify(t)), e.initRegion(t.province, t.city, t.district)
        } else e.getProvinceList(e.data.locationRegion)
      }
    }, (function(a) {
      e.getProvinceList(e.data.locationRegion)
    }))
  },
  initRegion: function(e, a, t) {
    var d = [e, a, t];
    this.setData({
      locationRegion: d
    }), this.getProvinceList(d)
  },
  getProvinceList: function(e) {
    var a = this;
    n.requestData({
      url: t.commonInfoUrl + "area/getprovince",
      data: {},
      method: "POST",
      header: {
        "content-type": "application/json"
      },
      success: function(t) {
        if ("0" == t.data.RspCode) {
          var d = t.data.Data || [];
          a.setData({
            pList: d
          });
          for (var s = [], i = 0, n = 0; n < d.length; n++) s[n] = d[n].name, e && d[n].name == e[0] && (i = n);
          console.log("省份索引:" + i), a.getCityList(d, s, i, e)
        }
      },
      complete: function() {
        var e = setTimeout((function() {
          clearTimeout(e), wx.hideToast()
        }), 200)
      }
    })
  },
  getCityList: function(e, a, d, s) {
    var i = this,
      o = e[d].id;
    e[d].name, n.requestData({
      url: t.commonInfoUrl + "area/getcity?pid=" + o,
      data: {},
      method: "POST",
      header: {
        "content-type": "application/json"
      },
      success: function(e) {
        if ("0" == e.data.RspCode) {
          var t = e.data.Data;
          i.setData({
            cityList: t
          });
          for (var n = [], o = 0, r = 0; r < t.length; r++) n[r] = t[r].name, s && t[r].name == s[1] && (o = r);
          console.log("城市索引:" + o), i.getRegionList(o, t, n, d, a, s)
        }
      },
      complete: function() {
        var e = setTimeout((function() {
          clearTimeout(e), wx.hideToast()
        }), 200)
      }
    })
  },
  getRegionList: function(e, a, d, s, i, o) {
    var r = this,
      c = a[e].id;
    a[e].name, n.requestData({
      url: t.commonInfoUrl + "area/getcounty?cid=" + c,
      data: {},
      method: "POST",
      header: {
        "content-type": "application/json"
      },
      success: function(a) {
        if ("0" == a.data.RspCode) {
          var t = a.data.Data;
          r.setData({
            regionList: t
          });
          for (var n = [], c = 0, l = 0; l < t.length; l++) n[l] = t[l].name, o && t[l].name == o[2] && (c = l);
          console.log("地区索引:" + c);
          var u = [];
          u[0] = i, u[1] = d, u[2] = n;
          var g = [s, e, c];
          r.setData({
            multiArray: u,
            multiIndex: g
          }), console.log("地区匹配完成:   " + o)
        }
      },
      complete: function() {
        var e = setTimeout((function() {
          clearTimeout(e), wx.hideToast()
        }), 200)
      }
    })
  },
  bindMultiPickerChange: function(e) {
    var a = this;
    console.log("picker发送选择改变，携带值为", e.detail.value);
    var t = e.detail.value[0],
      d = e.detail.value[1],
      s = e.detail.value[2],
      i = a.data.pList,
      n = a.data.cityList,
      o = a.data.regionList;
    a.setData({
      multiIndex: e.detail.value,
      addressProvince: i[t].name,
      addressProvinceReq: i[t].name,
      addressProvinceId: i[t].id,
      addressCityName: n[d].name,
      addressCityNameReq: n[d].name,
      addressCityId: n[d].id,
      addressRegion: o[s].name,
      addressRegionReq: o[s].name,
      addressRegionId: o[s].id,
      region: [i[t].name, n[d].name, o[s].name]
    }), a.setBtnStatus(a.data.addressName, a.data.addressTel, a.data.addressProvince, a.data.addressCityName, a.data.addressRegion, a.data.addressDetail)
  },
  bindMultiPickerColumnChange: function(e) {
    var a = this,
      t = a.data.multiArray,
      d = a.data.multiIndex,
      s = e.detail.column,
      i = e.detail.value;
    console.log("修改的列为", s, "，值为", i), 0 == s ? (a.getCityList(a.data.pList, t[0], i, ["", "", ""]), console.log("选择省份：", t[0][i])) : 1 == s ? (a.getRegionList(i, a.data.cityList, t[1], d[0], t[0]), console.log("选择城市：", t[1][i])) : 2 == s && (d[2] = i, console.log("地区：", t[2][i]))
  },
  bindNameInput: function(e) {
    var a = this;
    this.setData({
      addressName: e.detail.value
    }), e.detail.value.length >= 20 && a.showtoast("最多只能输入20个字", "none"), a.setBtnStatus(a.data.addressName, a.data.addressTel, a.data.addressProvince, a.data.addressCityName, a.data.addressRegion, a.data.addressDetail)
  },
  bindPhoneInput: function(e) {
    var a = this;
    this.setData({
      addressTel: e.detail.value
    }), a.setBtnStatus(a.data.addressName, a.data.addressTel, a.data.addressProvince, a.data.addressCityName, a.data.addressRegion, a.data.addressDetail)
  },
  bindDetailInput: function(e) {
    var a = this;
    this.setData({
      addressDetail: e.detail.value
    }), console.log(e.detail.value.length), e.detail.value.length >= 50 && a.showtoast("最多只能输入50个字", "none"), a.setBtnStatus(a.data.addressName, a.data.addressTel, a.data.addressProvince, a.data.addressCityName, a.data.addressRegion, a.data.addressDetail)
  },
  setBtnStatus: function(e, a, t, d, s, i) {
    var n = e.replace(/\s/g, ""),
      o = a.replace(/\s/g, ""),
      r = t.replace(/\s/g, ""),
      c = d.replace(/\s/g, ""),
      l = s.replace(/\s/g, ""),
      u = i.replace(/\s/g, "");
    n && o && r && c && l && u ? this.setData({
      isCanSubmit: !0
    }) : this.setData({
      isCanSubmit: !1
    })
  },
  submit: function() {
    var e = this;
    if (e.data.addressName)
      if (e.data.addressTel)
        if (e.data.addressProvince)
          if (e.data.addressDetail)
            if (e.data.addressTel.length < 11) e.showtoast("请输入正确的手机号", "none");
            else {
              var a = "",
                d = {};
              e.data.isNew ? (a = t.commonInfoUrl + "PostAddress/AddPostAddress", d = {
                From: "0",
                OpenId: e.data.openId,
                encryopenId: e.data.encryopenId,
                unionId: e.data.unionId,
                Mobile: e.data.addressTel,
                Name: e.data.addressName,
                Province: e.data.addressProvinceReq,
                ProvinceId: e.data.addressProvinceId,
                City: e.data.addressCityNameReq,
                CityId: e.data.addressCityId,
                Region: e.data.addressRegionReq,
                RegionId: e.data.addressRegionId,
                StreetAddress: e.data.addressDetail,
                IsDefault: e.data.isDefault
              }) : (a = t.commonInfoUrl + "PostAddress/EditPostAddress", d = {
                From: "0",
                OpenId: e.data.openId,
                encryopenId: e.data.encryopenId,
                unionId: e.data.unionId,
                MemberId: e.data.addressObj.MemberId,
                PostAddressId: e.data.PostAddressId,
                Mobile: e.data.addressTel,
                Name: e.data.addressName,
                Province: e.data.addressProvinceReq,
                ProvinceId: e.data.addressProvinceId,
                City: e.data.addressCityNameReq,
                CityId: e.data.addressCityId,
                Region: e.data.addressRegionReq,
                RegionId: e.data.addressRegionId,
                StreetAddress: e.data.addressDetail,
                IsDefault: e.data.isDefault
              }), console.log(JSON.stringify(d)), e.setData({
                loadingShow: !0
              }), n.requestData({
                url: a,
                data: d,
                method: "POST",
                header: {
                  "content-type": "application/json"
                },
                success: function(a) {
                  var t = a.data;
                  "0" == t.RspCode ? e.goback() : (e.setData({
                    loadingShow: !1
                  }), e.showtoast(t.Message, "none"))
                },
                complete: function() {
                  setTimeout((function() {
                    e.setData({
                      loadingShow: !1
                    })
                  }), 1e3)
                }
              })
            }
    else e.showtoast("详细地址不能为空", "none");
    else e.showtoast("所在地区不能为空", "none");
    else e.showtoast("手机号码不能为空", "none");
    else e.showtoast("姓名不能为空", "none")
  },
  deleteAdd: function(e) {
    var t = this;
    a.ev("page/activetemplate/commonAdd/address/add", 2e3, "邮寄地址", "^点击^删除邮寄地址^内页^", "微信同程入口-我的-小程序", "常用信息"), a.alert("确认要删除该地址么", "", !0, "取消", "", (function(e) {
      e.confirm && (t.showtoast("删除中...", "none"), t.deleteAddress())
    }))
  },
  deleteAddress: function() {
    var e = this;
    n.requestData({
      url: t.commonInfoUrl + "PostAddress/DeletePostAddress",
      data: {
        encryMemberId: e.data.addressObj.MemberId,
        encryopenId: e.data.encryopenId,
        openId: e.data.openId,
        PostAddressId: e.data.addressObj.PostAddressId
      },
      method: "POST",
      header: {
        "content-type": "application/json"
      },
      success: function(a) {
        var t = a.data;
        "0" == t.RspCode ? e.goback() : e.showtoast(t.Message, "none")
      },
      complete: function() {
        setTimeout((function() {
          wx.hideLoading()
        }), 1e3)
      }
    })
  },
  goback: function() {
    setTimeout((function() {
      var e = getCurrentPages();
      e[e.length - 1], e[e.length - 2].setData({
        showBottom: "showAni",
        showBottomText: "更新成功",
        isNeedRefresh: !0
      }), wx.navigateBack()
    }), 300)
  },
  switchChange: function(e) {
    var a = this;
    console.log("switch发生 change 事件，携带值为", e.detail.value), a.data.isDefault, a.setData({
      isDefault: !a.data.isDefault
    })
  },
  showtoast: function(e, a) {
    wx.showToast({
      title: e,
      icon: a,
      duration: 1500
    })
  }
});