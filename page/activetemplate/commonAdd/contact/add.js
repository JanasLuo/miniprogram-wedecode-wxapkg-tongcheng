var e = require("../../../../@babel/runtime/helpers/defineProperty"),
  t = require("../../modmobile/delegate.js"),
  a = require("./util.js"),
  i = "../../../../util/",
  n = require(i + "common.js"),
  s = require(i + "userInfo.js"),
  r = (require(i + "api.js"), require(i + "util.js")),
  d = /^[A-Za-z0-9]+$/,
  o = /^\d+$/,
  l = "https://wx.17u.cn/wechatmymemberapi",
  c = "page/activetemplate/commonAdd/contact/add";

function h(e, t) {
  for (var a = e.length; a--;)
    if (e[a].certid === t) return !0;
  return !1
}

function u(e) {
  if (e.length < 7) return e;
  var t = e.slice(0, 3),
    a = e.slice(-4);
  return t + e.slice(3, e.length - 4).replace(/./g, "*") + a
}
Page({
  data: {
    idTypes: a.idTypes,
    certidArr: a.certidArr,
    relationArr: [{
      id: 0,
      name: "无"
    }, {
      id: 2,
      name: "伴侣"
    }, {
      id: 3,
      name: "子女"
    }, {
      id: 4,
      name: "父母"
    }, {
      id: 5,
      name: "兄弟"
    }, {
      id: 6,
      name: "姐妹"
    }, {
      id: 10,
      name: "其他"
    }],
    familyArr: ["", "", "伴侣", "子女", "父母", "兄弟", "姐妹", "", "", "", "其他"],
    familyValue: [0, 0, 1, 2, 3, 4, 5, 0, 0, 0, 6],
    relationValue: "",
    male: !1,
    famale: !1,
    idArr: ["身份证"],
    height: 0,
    screenHeight: 0,
    date: "",
    modeDate: "1985-01-01",
    countryName: "",
    pickValue: "0",
    allFieldsStatus: {
      name: "",
      mobile: "",
      eFmailyName: "",
      eName: "",
      nationality: "hide",
      gender: "hide",
      birth: "hide"
    },
    selectedIdCards: [{
      name: "身份证",
      value: "",
      certid: "1",
      idTypeIndex: "0",
      certActiveTime: ""
    }],
    tipsHidden: "hide",
    saveUserData: {
      countryAreaCode: "",
      unionId: "",
      openId: "",
      encryptOpenId: "",
      memberId: "",
      personal: 0
    },
    has13: !1,
    listNos: [],
    ischange: !1,
    memid: "",
    id: "",
    beforeCertArr: [],
    linkmanId: "",
    loadingShow: !1,
    namePlaceholder: "与证件保持一致",
    agreeStatus: !1,
    shakeStatus: !1,
    shareId: "",
    inviteOk: !1,
    inviteObj: {}
  },
  toggleTips: function() {
    this.setData({
      tipsHidden: "" == this.data.tipsHidden ? "hide" : ""
    })
  },
  showTip: function() {
    this.setData({
      closeTips: "hide"
    })
  },
  showtoast: function(e, t) {
    wx.showToast({
      title: e,
      icon: t,
      duration: 1500
    })
  },
  save: function() {
    var e = this;
    console.log("save");
    for (var t = this.data.saveUserData, i = [], s = 0; s < this.data.selectedIdCards.length; s++) {
      var r = this.data.selectedIdCards[s].certid;
      i.push(r)
    }
    var l = i.indexOf("13") > -1;
    if ((i.indexOf("1") > -1 || i.indexOf("3") > -1 || i.indexOf("4") > -1 || i.indexOf("8") > -1 || i.indexOf("11") > -1) && !t.linkerName) return n.showToast("请填写姓名", "none", 2e3);
    if (t.mobile && t.mobile.indexOf("*") < 0 && (!o.test(t.mobile) || t.mobile.length < 11)) return n.showToast("请正确输入手机号", "none", 2e3);
    if (i.indexOf("2") > -1 || i.indexOf("5") > -1 || i.indexOf("6") > -1 || i.indexOf("7") > -1 || i.indexOf("9") > -1 || i.indexOf("10") > -1 || i.indexOf("17") > -1 || i.indexOf("18") > -1 || l) {
      if (this.data.countryName && (t.nationality = this.data.countryName, t.nationalCode = this.data.countryCode), !t.englishXin) return n.showToast("请正确填写英文姓", "none", 2e3);
      if (!t.englishMing) return n.showToast("请正确填写英文名", "none", 2e3);
      if (!t.nationality) return n.showToast("请正确填写国家", "none", 2e3);
      if (t.englishXin.length + t.englishMing.length > 60) return n.showToast("英文姓、英文名总长度不要超过60个字符", "none", 2e3)
    }
    if (i.indexOf("1") < 0 || l) {
      if (void 0 === t.sex || "" === t.sex) return n.showToast("请选择性别", "none", 2e3);
      if (!t.birthday || "" == t.birthday) return n.showToast("请正确填写出生日期", "none", 2e3)
    }
    var c = this.handleCertificate();
    if (c && 0 !== c.length) {
      if (i.indexOf("1") > -1 || i.indexOf("17") > -1 || i.indexOf("18") > -1)
        for (s = 0; s < c.length; s++)
          if (c[s].certNo.indexOf("*") < 0) {
            if ("1" == c[s].certType && !this.getBirthdayAndSex(c[s].certNo)) return n.showToast("输入正确的" + (0, a.getCertById)(c[s].certType).name + "号", "none", 1500);
            if (!("17" != c[s].certType && "18" != c[s].certType || d.test(c[s].certNo) && 18 == c[s].certNo.length)) return n.showToast("输入正确的" + (0, a.getCertById)(c[s].certType).name + "号", "none", 1500);
            if ("13" == c[s].certType && !d.test(c[s].certNo)) return n.showToast("输入正确的" + (0, a.getCertById)(c[s].certType).name + "号", "none", 1500)
          } if (!this.data.agreeStatus) return this.setData({
        shakeStatus: !0
      }), void setTimeout((function() {
        e.setData({
          shakeStatus: !1
        })
      }), 1e3);
      var h = this.data.allFieldsStatus;
      h.gender && delete t.sex, h.birth && delete t.birthday, this.data.ischange ? this.changeUers(t) : (t.listNos = c, this.addUser(t))
    }
  },
  checkchange: function(e) {
    var t = "agree" == e.detail.value[0];
    this.setData({
      agreeStatus: t
    })
  },
  addUser: function(e) {
    var t = this.data.shareId;
    t && (e.inviteGuid = t);
    var i = this;
    i.setData({
      loadingShow: !0
    }), s.getUnionid((function(s, d, o, c) {
      r.requestData({
        url: l + "/user/linkman/addLinkman",
        data: e,
        header: {
          "Content-Type": "application/json",
          sectoken: c
        },
        method: "POST",
        success: function(n) {
          0 != n.data.retCode ? (i.setData({
            loadingShow: !1
          }), i.showtoast(n.data.retMsg || "保存失败", "none")) : setTimeout((function() {
            if (t) {
              var n = {
                name: e.linkerName || "",
                eName: [e.englishXin, e.englishMing].filter((function(e) {
                  return e
                })).join("/"),
                listNos: (e.listNos || []).map((function(e) {
                  return {
                    cerName: (0, a.getCertById)(e.certType).name,
                    certNo: u(e.certNo)
                  }
                }))
              };
              return i.setData({
                inviteOk: !0,
                inviteObj: n
              }), void wx.pageScrollTo({
                scrollTop: 0,
                duration: 0
              })
            }
            var s = getCurrentPages(),
              r = (s[s.length - 1], s[s.length - 2]);
            r.getTralverList(0), r.setData({
              showBottom: "showAni",
              showBottomText: "保存成功"
            }), wx.navigateBack()
          }), 300)
        },
        fail: function() {
          i.setData({
            loadingShow: !1
          }), n.showToast("服务器错误", "none", 1e3)
        },
        complete: function() {
          setTimeout((function() {
            i.setData({
              loadingShow: !1
            })
          }), 1e3)
        }
      })
    }))
  },
  changeUers: function(e) {
    var t = this;
    t.setData({
      loadingShow: !0
    });
    var a = t.judgedeletCert(t.data.beforeCertArr, t.data.selectedIdCards),
      i = e;
    i.listNos = a, i.memberId = t.data.memid, i.id = t.data.id, s.getUnionid((function(e, a, n, s) {
      r.requestData({
        url: l + "/user/linkman/updateLinkman",
        data: i,
        method: "POST",
        header: {
          "Content-Type": "application/json",
          sectoken: s
        },
        success: function(e) {
          setTimeout((function() {
            0 != e.data.retCode ? (t.showtoast(e.data.retMsg || "保存失败", "none"), getApp().globalData.contactRefreshTag = !0) : (getApp().globalData.contactRefreshTag = !1, t.showtoast("保存成功~", "none"), t.goback())
          }), 100)
        },
        fail: function() {
          setTimeout((function() {
            t.showtoast("哎呀，网络开小差了，请稍后再试~~", "none")
          }), 100)
        },
        complete: function() {
          setTimeout((function() {
            t.setData({
              loadingShow: !1
            })
          }), 10)
        }
      })
    }))
  },
  removeContacts: function(e) {
    var t = this;
    n.ev("page/activetemplate/commonAdd/contact/add", 2e3, "常用旅客", "^点击^删除常旅^内页^", "微信同程入口-我的-小程序", "常用信息"), n.alert("确认要删除该联系人", "", !0, "取消", "", (function(e) {
      e.confirm && (n.showToast("删除中...", "none", 2e3), t.deleteContect())
    }))
  },
  deleteContect: function() {
    var e = this,
      t = this.data.saveUserData;
    s.getUnionid((function(a, i, n, s) {
      r.requestData({
        url: l + "/user/linkman/deleteLinkman",
        data: {
          openId: t.openId,
          unionId: t.unionId,
          encryptOpenId: t.encryptOpenId,
          id: e.data.id,
          memberId: e.data.memid
        },
        header: {
          "Content-Type": "application/json",
          sectoken: s
        },
        method: "POST",
        success: function(t) {
          0 == t.data.retCode && e.goback()
        }
      })
    }))
  },
  goback: function() {
    setTimeout((function() {
      var e = getCurrentPages(),
        t = (e[e.length - 1], e[e.length - 2]);
      t.getTralverList(0), t.setData({
        showBottom: "showAni",
        showBottomText: "更新成功"
      }), wx.navigateBack()
    }), 300)
  },
  deleteItem: function(e) {
    var t = e.target.dataset.index,
      a = this.data,
      i = a.idArr,
      n = a.selectedIdCards;
    i.splice(t, 1), n.splice(t, 1);
    var s = n.map((function(e) {
      return e.certid
    }));
    this.isShowContent(s), this.setData({
      idArr: i,
      selectedIdCards: n
    })
  },
  bindIdTypeChange: function(e) {
    var t = this,
      i = e.target.dataset.type,
      s = e.target.dataset.index,
      r = t.data.idTypes[e.detail.value],
      d = t.data.certidArr[e.detail.value],
      o = t.data.selectedIdCards,
      l = t.data.allFieldsStatus,
      c = [];
    "1" == i ? h(o, d) ? n.showToast("您已选择过该类型", "none", 1500) : (o[s].name = r, o[s].certid = d, o[s].idTypeIndex = (0, a.getCertByName)(r).index, t.data.idArr[s] = r, t.setData({
      selectedIdCards: o
    })) : h(o, d) ? n.showToast("您已选择过该类型", "none", 1500) : (t.data.selectedIdCards.push({
      name: r,
      value: "",
      certid: d,
      idTypeIndex: (0, a.getCertByName)(r).index
    }), t.data.idArr.push(r));
    for (var u = 0; u < this.data.selectedIdCards.length; u++) c.push(this.data.selectedIdCards[u].certid);
    t.isShowContent(c), t.setData({
      selectedIdCards: t.data.selectedIdCards,
      allFieldsStatus: l
    })
  },
  bindRelationChange: function(e) {
    var t = e.detail.value,
      a = this.data.relationArr[t],
      i = this.data.saveUserData;
    i.familyRelation = a.id, this.setData({
      saveUserData: i
    }), n.ev(c, 2e3, "常用旅客", "点击^选择旅客关系：".concat(a.name, "^"), "微信同程入口-我的-小程序", "常用信息")
  },
  inputBlurHandler: function(e) {
    var t = this,
      i = e.target.dataset.index,
      s = this.data.selectedIdCards;
    if (1 == e.target.id)
      if (e.detail.value.length < 19) {
        s[i].value = e.detail.value;
        var r = t.getBirthdayAndSex(e.detail.value);
        if (r) {
          var d = t.data.saveUserData;
          d.birthday = r.birthday, d.sex = r.sex;
          var o = 0 == r.sex;
          t.setData({
            saveUserData: d,
            date: r.birthday,
            famale: o,
            male: !o
          })
        }
      } else n.showToast("填写18位身份证号码", "none", 1e3);
    else {
      var l = e.target.id,
        c = e.detail.value;
      (0, a.isCertTypeUpper)(l) && (c = c.toUpperCase()), s[i].value = c
    }
    this.setData({
      selectedIdCards: s
    })
  },
  cidInfo: function(e) {
    var t = !0,
      a = 0;
    /^\d{17}(\d|x)$/i.test(e) || (t = !1), e = e.replace(/x$/i, "a"), null == {
      11: "北京",
      12: "天津",
      13: "河北",
      14: "山西",
      15: "内蒙古",
      21: "辽宁",
      22: "吉林",
      23: "黑龙江",
      31: "上海",
      32: "江苏",
      33: "浙江",
      34: "安徽",
      35: "福建",
      36: "江西",
      37: "山东",
      41: "河南",
      42: "湖北",
      43: "湖南",
      44: "广东",
      45: "广西",
      46: "海南",
      50: "重庆",
      51: "四川",
      52: "贵州",
      53: "云南",
      54: "西藏",
      61: "陕西",
      62: "甘肃",
      63: "青海",
      64: "宁夏",
      65: "新疆",
      71: "台湾",
      81: "香港",
      82: "澳门",
      91: "国外"
    } [parseInt(e.substr(0, 2))] && (t = !1);
    var i = e.substr(6, 4) + "-" + Number(e.substr(10, 2)) + "-" + Number(e.substr(12, 2)),
      n = new Date(i.replace(/-/g, "/"));
    i != n.getFullYear() + "-" + (n.getMonth() + 1) + "-" + n.getDate() && (t = !1);
    for (var s = 17; s >= 0; s--) a += Math.pow(2, s) % 11 * parseInt(e.charAt(17 - s), 11);
    return a % 11 != 1 && (t = !1), t
  },
  getBirthdayAndSex: function(e) {
    if (!this.cidInfo(e)) return !1;
    var t = {};
    return t.birthday = e.substr(6, 4) + "-" + e.substr(10, 2) + "-" + e.substr(12, 2), t.sex = e.substr(16, 1) % 2, t
  },
  chooseCountry: function() {
    wx.navigateTo({
      url: "/page/activetemplate/commonAdd/choNative/national"
    })
  },
  handleCertificate: function() {
    for (var e = this.data.selectedIdCards, t = [], a = 0; a < e.length; a++) {
      var i = e[a],
        n = {};
      if (!this.verifyCertificate(i)) return;
      n.certType = i.certid, n.certNo = i.value, n.certId = i.certId, n.certActiveTime = i.certActiveTime, t.push(n)
    }
    return this.setData({
      listNos: t
    }), t
  },
  verifyCertificate: function(e) {
    var t = e.value,
      a = e.name,
      i = e.certid;
    return "" === t ? (n.showToast("".concat(a, "号码不能为空"), "none", 2e3), !1) : !(-1 !== [2, 5, 6, 7, 9].indexOf(i) && (t.length < 5 || t.length > 15 || !d.test(t)) && (n.showToast("请正确填写".concat(a), "none", 2e3), 1))
  },
  inputFocus: function(t) {
    if (-1 !== t.detail.value.indexOf("*"))
      if ("mobile" == t.target.id) this.setData({
        "saveUserData.mobile": ""
      });
      else {
        var a = "selectedIdCards[".concat(t.target.dataset.index, "].value");
        this.setData(e({}, a, ""))
      }
  },
  inputChange: function(e) {
    var t = this.data.saveUserData;
    switch (e.target.id) {
      case "linkerName":
        var a = e.detail.value.replace(/[^\u4E00-\u9FA5.·]/g, "");
        /^[\u4e00-\u9fa5.·]*$/.test(e.detail.value) ? t.linkerName = a : n.showToast("请输入中文", "none", 1e3), this.setData({
          saveUserData: t
        });
        break;
      case "mobile":
        var i = e.detail.value;
        t.mobile = i, this.setData({
          saveUserData: t
        });
        break;
      case "englishXin":
        var s = e.detail.value;
        t.englishXin = s.toUpperCase(), this.setData({
          saveUserData: t
        });
        break;
      case "englishMing":
        var r = e.detail.value;
        t.englishMing = r.toUpperCase(), this.setData({
          saveUserData: t
        });
        break;
      case "birthday":
        var d = e.detail.value;
        t.birthday = d, this.setData({
          saveUserData: t,
          date: e.detail.value
        });
        break;
      case "sex":
        var o = e.detail.value;
        t.sex = o, this.setData({
          saveUserData: t
        });
        break;
      case "certActiveTime":
        var l = e.currentTarget.dataset.index,
          c = this.data.selectedIdCards;
        c[l].certActiveTime = e.detail.value, this.setData({
          selectedIdCards: c
        })
    }
  },
  isShowContent: function(e) {
    var t = this.data.allFieldsStatus;
    e.indexOf("2") < 0 && e.indexOf("5") < 0 && e.indexOf("6") < 0 && e.indexOf("7") < 0 && e.indexOf("9") < 0 && e.indexOf("10") < 0 && e.indexOf("17") < 0 && e.indexOf("18") < 0 ? (e.indexOf("3") < 0 && e.indexOf("4") < 0 && e.indexOf("8") < 0 ? (t.birth = "hide", t.gender = "hide") : (t.birth = "", t.gender = ""), t.nationality = "hide") : (t.birth = "", t.gender = "", t.eFmailyName = "", t.eName = "", t.nationality = "");
    var a = e.indexOf("13") > -1;
    a && Object.assign(t, {
      eFmailyName: "",
      eName: "",
      nationality: "",
      gender: "",
      birth: ""
    }), this.setData({
      has13: a,
      allFieldsStatus: t
    }), e.indexOf("1") > -1 || e.indexOf("3") > -1 || e.indexOf("4") > -1 || e.indexOf("8") > -1 || e.indexOf("11") > -1 ? this.setData({
      namePlaceholder: "与证件保持一致"
    }) : this.setData({
      namePlaceholder: "与证件保持一致(选填)"
    })
  },
  editUserInfo: function(e, t, i, d, o) {
    var c = this;
    c.setData({
      loadingShow: !0
    }), s.getUnionid((function(s, h, u, g) {
      r.requestData({
        url: l + "/user/linkman/detailLinkman",
        data: {
          unionId: e,
          openId: t,
          encryptOpenId: i,
          id: d,
          memberId: o
        },
        header: {
          "Content-Type": "application/json",
          sectoken: g
        },
        method: "POST",
        success: function(e) {
          var t = e.data;
          if (t && 0 == t.retCode && t.content) {
            var i, n, s = t.content;
            (null === (i = s) || void 0 === i || null === (n = i.listNos) || void 0 === n ? void 0 : n.length) && (s = (0, a.getFilterCerts)([s])[0]);
            var r = [],
              d = s.listNos,
              o = (c.data.allFieldsStatus, []),
              l = c.data.saveUserData,
              h = 0;
            if (d && d.length > 0) {
              h = (0, a.getCertById)(d[d.length - 1].certType).index;
              for (var u = 0; u < d.length; u++) {
                o.push({});
                var g = d[u];
                r.push(g.certType), o[u].name = (0, a.getCertById)(g.certType).name, o[u].id = g.id, o[u].value = g.certNo, o[u].certid = g.certType, o[u].certId = g.certId, o[u].linkmanId = g.linkmanId, o[u].idTypeIndex = (0, a.getCertById)(g.certType).index, o[u].certActiveTime = g.certActiveTime
              }
            } else o = [{
              name: "身份证",
              value: "",
              certid: "1",
              idTypeIndex: "0",
              certActiveTime: ""
            }];
            l.linkerName = s.linkerName || "", l.mobile = s.mobile, c.isShowContent(r), s.englishXin && (l.englishXin = s.englishXin), s.englishMing && (l.englishMing = s.englishMing), s.nationality && (l.nationality = s.nationality, c.setData({
              countryName: s.nationality
            })), l.sex = s.sex, l.birthday = s.birthday;
            var f = !1,
              m = !1;
            "1" == s.sex ? f = !0 : "0" == s.sex && (m = !0), l.personal = s.personal, l.familyRelation = s.personal ? 0 : s.familyRelation, c.setData({
              male: f,
              famale: m,
              date: s.birthday,
              selectedIdCards: o,
              saveUserData: l,
              beforeCertArr: JSON.parse(JSON.stringify(o)),
              pickValue: h
            })
          }
        },
        fail: function() {
          n.showToast("服务器错误", "none", 1500)
        },
        complete: function() {
          c.setData({
            loadingShow: !1
          })
        }
      })
    }))
  },
  selectQu: function() {
    var e = this;
    (0, t.clearmbstate)(), (0, t.setmbstate)({
      afterselectquhao: function(t, a) {
        var i = e.data.saveUserData;
        i.countryAreaCode = t, e.setData({
          saveUserData: i
        })
      },
      currentquhao: this.data.saveUserData.countryAreaCode
    }), wx.navigateTo({
      url: "/page/activetemplate/modmobile/selectquhao"
    })
  },
  judgedeletCert: function(e, t) {
    for (var a = [], i = [], n = [], s = 0; s < e.length; s++) a.push(e[s].certid);
    for (s = 0; s < t.length; s++) i.push(t[s].certid);
    for (s = 0; s < i.length; s++) n.push({
      certType: t[s].certid,
      id: t[s].id,
      certNo: t[s].value,
      certId: t[s].certId,
      linkmanId: t[s].linkmanId,
      certActiveTime: t[s].certActiveTime
    });
    for (s = 0; s < a.length; s++) i.indexOf(a[s]) < 0 && n.push({
      isDel: "1",
      id: e[s].id,
      certType: e[s].certid,
      certNo: e[s].value,
      certId: e[s].certId,
      linkmanId: e[s].linkmanId,
      certActiveTime: e[s].certActiveTime
    });
    return n
  },
  onLoad: function(e) {
    var t = this;
    wx.getSystemInfo({
      success: function(e, a, i, n, s, r) {
        t.setData({
          screenHeight: e.windowHeight,
          height: e.windowHeight - 121
        })
      }
    });
    var a = t.data.saveUserData,
      i = wx.getStorageSync("tongcheng.openid") || "",
      n = wx.getStorageSync("tongcheng.encryopenid") || "",
      r = wx.getStorageSync("tongcheng.unionid") || "";
    a.openId = i, a.encryptOpenId = n, a.unionId = r, t.setData({
      shareId: e.shareId || "",
      saveUserData: a
    }), s.getUnionid((function(e, a, i, n) {
      var s = t.data.saveUserData,
        r = wx.getStorageSync("tongcheng.encryopenid") || "";
      Object.assign(s, {
        openId: a,
        encryptOpenId: r,
        unionId: e
      }), t.setData({
        saveUserData: s
      })
    }));
    var d = e.id,
      o = e.memberid;
    d && o && (t.editUserInfo(r, i, n, d, o), t.setData({
      id: d,
      memid: o,
      ischange: !0
    }))
  },
  onSwitchChange: function(e) {
    this.setData({
      "saveUserData.personal": e.detail.value ? 1 : 0
    }), n.ev(c, 2e3, "常用旅客", "^点击^是否本人：".concat(e.detail.value ? "是" : "否", "^"), "微信同程入口-我的-小程序", "常用信息")
  },
  toHome: function() {
    wx.reLaunch({
      url: "/page/home/index/index"
    })
  },
  againAdd: function() {
    wx.reLaunch({
      url: "/page/activetemplate/commonAdd/contact/add?shareId=".concat(this.data.shareId)
    })
  }
});