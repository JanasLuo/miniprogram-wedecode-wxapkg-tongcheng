var e, t, a = require("../../../@babel/runtime/helpers/interopRequireDefault").default,
  n = require("../../../@babel/runtime/helpers/toConsumableArray"),
  o = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
  i = require("../../../@babel/runtime/helpers/asyncToGenerator"),
  s = (a(require("../../../util/regenerator-runtime")), require("../../home/index/store/index")),
  r = require("../commonAdd/contact/util"),
  d = "../../../util/",
  c = require(d + "common.js"),
  l = require(d + "api.js"),
  u = "/page/activetemplate/",
  m = require(d + "userInfo.js"),
  h = require(d + "util.js"),
  p = "https://wx.17u.cn/wechatmymemberapi",
  g = (getApp(), "微信同程入口-我的-小程序"),
  f = "page/activetemplate/commonIndex/commonIndex",
  v = [],
  I = !1,
  T = "",
  w = 0;
Page({
  data: {
    imgRoot: "https://file.40017.cn/img140017cnproduct/touch/pushcode/nail/xcxcommon/",
    iconRoot: "//file.40017.cn/touchweixinqq/wxapp/img/myinfornew/",
    showContactSelf: !1,
    selectTab: "0",
    isFromProject: "0",
    projectTag: "",
    selectId: "",
    multi: "1",
    selectIdList: [],
    travellerList: [],
    addressList: [],
    invoiceList: [],
    addressUserName: "",
    addressTelNumber: "",
    addressPostalCode: "",
    addressProvinceId: "",
    addressCityId: "",
    addressRegionId: "",
    addressProvince: "",
    addressCityName: "",
    addressRegion: "",
    addressDetail: "",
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
    selectedRelation: {
      name: "",
      id: "",
      value: 0
    },
    nomore: !1,
    encryMemberId: "",
    showBottom: "",
    showBottomText: "",
    IsBind: !1,
    loadingShow: !1,
    ishow: !1,
    isAn: !1,
    left: 0,
    top: 0,
    ssInfo: {},
    sX: 0,
    mX: 0,
    eX: 0,
    cX: 0,
    iscroll: !0,
    isNeedRefresh: !1,
    isShowMore: !0,
    authPhone: !1,
    isAuthState: !1,
    isnavbar: !1,
    showContactBox: !1,
    isOldCustomer: !1,
    isFamilyMember: !1,
    isTravelRelPop: !1,
    shareId: ""
  },
  onLoad: (t = i(o().mark((function e(t) {
    var a, n;
    return o().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return wx.hideShareMenu(), w = 0, wx.removeStorage({
            key: "selectCommonInfo"
          }), e.next = 5, wx.tcCommon.showPrivacyAuthorization(1);
        case 5:
          if (e.t0 = e.sent, e.t0) {
            e.next = 8;
            break
          }
          e.t0 = {};
        case 8:
          if (!e.t0.agree) {
            e.next = 15;
            break
          }(a = this).setData({
            selectTab: t.selectTab || "0",
            isFromProject: t.isFromProject || "0",
            projectTag: t.projectTag || "",
            selectId: t.selectId || "",
            multi: t.multi && t.multi >= 1 ? t.multi : "1",
            isShowMore: "2" != t.selectTab
          }), T = t.backUrl || "", console.log(t.selectId), (n = wx.tcUtil.getUser() || {}).encryopenId = n.encryOpenId, a.setData(n), wx.getSystemInfo({
            success: function(e) {
              console.log(e), a.setData({
                ssInfo: e
              })
            }
          }), this.handleSelectTraveler(t), e.next = 16;
          break;
        case 15:
          wx.navigateBack({
            delta: 1
          });
        case 16:
          this.getGuid();
        case 17:
        case "end":
          return e.stop()
      }
    }), e, this)
  }))), function(e) {
    return t.apply(this, arguments)
  }),
  onShow: (e = i(o().mark((function e() {
    var t, a = this;
    return o().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return w++ > 0 && this.confirmCheck("", {
            isUpdate: 1
          }), e.next = 3, wx.tcCommon.showPrivacyAuthorization(1);
        case 3:
          if (e.t0 = e.sent, e.t0) {
            e.next = 6;
            break
          }
          e.t0 = {};
        case 6:
          if (!e.t0.agree) {
            e.next = 9;
            break
          }
          t = this, m.getUnionid((function() {
            "0" == t.data.selectTab ? (0 == t.data.travellerList.length || t.data.isNeedRefresh) && (t.getTralverList(0), t.getFamily(), c.ev(f, 2e3, "常用旅客", "^家庭权益^", g, "曝光")) : "1" == t.data.selectTab ? (0 == t.data.addressList.length || t.data.isNeedRefresh) && t.getAddressList() : "2" == t.data.selectTab && (0 == t.data.invoiceList.length || t.data.isNeedRefresh) && (t.setData({
              loadingShow: !0
            }), setTimeout((function() {
              t.getInvoiceList()
            }), 500))
          })), t.getAuthInfo(), setTimeout((function() {
            t.setData({
              showBottom: "",
              showBottomText: ""
            })
          }), 1500), t.isbind();
        case 9:
          getApp().globalData.contactRefreshTag && (getApp().globalData.contactRefreshTag = !1, setTimeout((function() {
            a.getTralverList(0)
          }), 10));
        case 10:
        case "end":
          return e.stop()
      }
    }), e, this)
  }))), function() {
    return e.apply(this, arguments)
  }),
  onPullDownRefresh: function() {
    var e = this;
    "0" == e.data.selectTab ? (e.getTralverList(0), e.getFamily()) : "1" == e.data.selectTab ? e.getAddressList() : "2" == e.data.selectTab && e.getInvoiceList()
  },
  onShareAppMessage: function(e) {
    return {
      title: "我正在同程旅行小程序为你购票，邀请你填写出行人信息",
      path: "/page/activetemplate/commonAdd/contact/add?shareId=".concat(this.data.shareId),
      imageUrl: "https://file.40017.cn/xcxpub/xcx/ac/p_share_img.png"
    }
  },
  changeTab: function(e) {
    var t = this,
      a = e.target.dataset.tab;
    t.setData({
      selectTab: a,
      ishow: !1,
      isShowMore: "2" != a
    }), "0" == t.data.selectTab && 0 == t.data.travellerList.length ? t.getTralverList(0) : "1" == t.data.selectTab && 0 == t.data.addressList.length ? t.getAddressList() : "2" == t.data.selectTab && 0 == t.data.invoiceList.length && t.getInvoiceList()
  },
  handleSelectTraveler: function(e) {
    var t = !1,
      a = wx.getSystemInfoSync();
    a.model.indexOf("iPhone") >= 0 && a.screenWidth >= 375 && a.screenHeight >= 812 && (t = !0), this.setData({
      ipX: t
    }), v = [];
    var o = e || {},
      i = o.selectTab,
      s = o.isFromProject,
      r = o.selectId,
      d = this.data.multi;
    if (0 == i && 1 == s && (wx.setNavigationBarTitle({
        title: "常用旅客"
      }), I = !0), 0 == i && 1 == s && r) {
      var c, l = r;
      (l = l.indexOf(",") > -1 ? l.split(",") : [l]) && l.length > 0 && (l = l.filter((function(e) {
        return e && e.length > 0
      }))), l && l.length > 0 && (c = v).push.apply(c, n(l)), v.length > d && (v = v.slice(0, d))
    }
    this.setData({
      selectIdList: v.length > 0 ? v : []
    })
  },
  checkEnterParam: function(e) {
    if (v && v.length > 0) {
      if (e && e.length > 0) {
        for (var t = [], a = 0; a < v.length; a++) {
          for (var n = v[a], o = !1, i = 0; i < e.length; i++)
            if (e[i].id == n) {
              o = !0;
              break
            }! o && t.push(n)
        }
        t.length > 0 && t.forEach((function(e) {
          var t = v.indexOf(e);
          v.splice(t, 1)
        }))
      } else v = [];
      this.setData({
        selectIdList: v.length > 0 ? v : []
      })
    }
  },
  selectTraveler: function(e) {
    var t = e.currentTarget.dataset.id,
      a = this.data.multi;
    if (a > 1) {
      var n = v.length;
      if (v.indexOf(t) < 0) {
        if (!(n < a)) return void wx.showToast({
          title: "最多可选".concat(a, "个常用旅客"),
          icon: "none"
        });
        v.push(t)
      } else {
        var o = v.indexOf(t);
        v.splice(o, 1)
      }
    } else(v = []).push(t);
    this.setData({
      selectIdList: v
    }), 1 == a && this.confirmCheck()
  },
  confirmCheck: function(e, t) {
    var a = this;
    return i(o().mark((function e() {
      var n, i, r, d, c, l, u;
      return o().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (!(a.data.multi > 1 && v.length <= 0)) {
              e.next = 2;
              break
            }
            return e.abrupt("return");
          case 2:
            for (n = a.data.travellerList, i = [], r = [], d = 0; d < n.length; d++)
              for (c = n[d].id, l = 0; l < v.length; l++) v[l] == c && (a.data.isAuthState ? i.push(n[d]) : (u = n[d].memberId, r.push({
                id: c,
                memberId: u
              })));
            if (!r.length) {
              e.next = 11;
              break
            }
            return e.next = 7, a.getOriginalData(r);
          case 7:
            if ((i = e.sent).length) {
              e.next = 10;
              break
            }
            return e.abrupt("return", void wx.showToast({
              title: "选择失败，请稍后重试"
            }));
          case 10:
            i.forEach((function(e, t) {
              e.mobile = e.pureMobile, e.listNos.forEach((function(e, t) {
                e.certNo = e.pureCertNo
              }))
            }));
          case 11:
            if (!(i.length > 0)) {
              e.next = 17;
              break
            }
            if (console.log("选中信息:" + JSON.stringify(i)), !t || 1 != t.isUpdate) {
              e.next = 14;
              break
            }
            return e.abrupt("return", void wx.setStorage({
              key: "selectCommonInfo",
              data: JSON.stringify(i)
            }));
          case 14:
            if (!s.commonVm.isLock(1500)) {
              e.next = 16;
              break
            }
            return e.abrupt("return");
          case 16:
            setTimeout((function() {
              wx.setStorage({
                key: "selectCommonInfo",
                data: JSON.stringify(i)
              }), T && getApp().comWebSetH5Data({
                data: JSON.stringify(i),
                backUrl: T
              }), wx.navigateBack()
            }), 300);
          case 17:
          case "end":
            return e.stop()
        }
      }), e)
    })))()
  },
  getOriginalData: function(e) {
    return new Promise((function(t, a) {
      m.getUnionid((function(a, n, o, i) {
        h.requestData({
          url: p + "/user/linkman/listLinkmanByUser",
          header: {
            "Content-Type": "application/json",
            sectoken: i
          },
          data: {
            openId: n,
            unionId: a,
            list: e,
            pure: !0
          },
          method: "POST",
          complete: function(e) {
            var a = wx.tcUtil.get(e, "data.content.list", []);
            t(a)
          }
        })
      }))
    }))
  },
  selectInfo: function(e) {
    var t = this,
      a = e.currentTarget.dataset.id,
      n = t.data.selectId;
    a != n && (n = a), t.setData({
      selectId: n
    });
    var o = [];
    "0" == t.data.selectTab ? o = t.data.travellerList : "1" == t.data.selectTab ? o = t.data.addressList : "2" == t.data.selectTab && (o = t.data.invoiceList);
    for (var i = {}, s = 0; s < o.length; s++) {
      var r = "";
      if ("0" == t.data.selectTab ? r = o[s].id : "1" == t.data.selectTab ? r = o[s].PostAddressId : "2" == t.data.selectTab && (r = o[s].Id), n == r) return i = o[s], console.log("选中信息:" + JSON.stringify(i)), void setTimeout((function() {
        wx.setStorage({
          key: "selectCommonInfo",
          data: JSON.stringify(i)
        }), T && getApp().comWebSetH5Data({
          data: JSON.stringify(i),
          backUrl: T
        });
        var e = getCurrentPages();
        e[e.length - 1], e[e.length - 2], wx.navigateBack()
      }), 300)
    }
  },
  getAuthInfo: function() {
    var e = this;
    m.getUnionid((function(t, a, n, o) {
      h.requestData({
        url: "https://wx.17u.cn/xcxpubapi/passenger/getPrivacyStatus",
        header: {
          "Content-Type": "application/json",
          sectoken: o
        },
        data: {
          openId: a,
          unionId: t,
          aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
          aesUnionId: wx.getStorageSync("tongcheng.aesUnionId")
        },
        method: "POST",
        success: function(t) {
          if (0 == t.data.retCode) {
            var a = t.data.retObj;
            e.setData({
              authPhone: !a.openAuth,
              isAuthState: a.openPrivacy,
              isnavbar: !0
            })
          }
        },
        fail: function(e) {},
        complete: function(e) {}
      })
    }))
  },
  orderBind2: function(e) {
    var t = wx.tcUtil.get(e, "detail", {});
    if (e.detail.errMsg.indexOf("user deny") >= 0) return !1;
    t.encryptedData && t.iv && t.code && this.privacy(e)
  },
  privacy: function(e) {
    var t = this;
    c.ev(f, 2e3, "隐私保护", "^[".concat(t.data.isAuthState ? "关闭" : "打开", "]^[").concat(0 == t.data.selectTab ? "常用信息" : "常用地址", "]"), g, "常用信息"), c.alert("".concat(t.data.isAuthState ? "打开" : "关闭", "后将").concat(t.data.isAuthState ? "隐藏" : "显示", "常用信息列表中的证件号、手机号等个人信息"), "要".concat(t.data.isAuthState ? "打开" : "关掉", "隐私保护吗？"), !0, "取消", t.data.isAuthState ? "打开" : "关闭", (function(a) {
      a.confirm && t.setAuthPrivacy(e)
    }))
  },
  setAuthPrivacy: function(e) {
    var t = this,
      a = wx.tcUtil.get(e, "detail", {});
    m.getUnionid((function(e, n, o, i) {
      h.requestData({
        url: "https://wx.17u.cn/xcxpubapi/passenger/setPrivacyStatus",
        header: {
          "Content-Type": "application/json",
          sectoken: i
        },
        data: {
          openId: n,
          unionId: e,
          aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
          aesUnionId: wx.getStorageSync("tongcheng.aesUnionId"),
          encryptedData: a.encryptedData,
          iv: a.iv,
          code: a.code || "",
          status: t.data.isAuthState ? "CLOSE" : "OPEN"
        },
        method: "POST",
        success: function(e) {
          0 == e.data.retCode && e.data.retObj && e.data.retObj.setPrivacy ? (t.setData({
            isAuthState: !t.data.isAuthState,
            authPhone: !0
          }), t.getTralverList(0)) : wx.showToast({
            title: "设置隐私失败，请重试",
            icon: "none",
            duration: 2e3
          })
        },
        fail: function(e) {},
        complete: function(e) {}
      })
    }))
  },
  jump: function(e) {
    console.log(e);
    var t = e.currentTarget.dataset.position,
      a = this.data.travellerList[t].id,
      n = this.data.travellerList[t].memberId;
    return c.ev(f, 2e3, "常用旅客", "^点击^编辑常旅^", g, "常用信息"), wx.navigateTo({
      url: u + "commonAdd/contact/add?id=" + a + "&memberid=" + n
    }), this.setData({
      ishow: !1
    }), !1
  },
  addTrav: function() {
    this.data.IsBind && (c.ev(f, 2e3, "常用旅客", "^点击^添加常旅^", g, "常用信息"), wx.navigateTo({
      url: u + "commonAdd/contact/add"
    }))
  },
  getTralverList: function(e, t) {
    t || this.setData({
      loadingShow: !0
    });
    var a = this;
    m.getUnionid((function(t, n, o, i) {
      h.requestData({
        url: p + "/user/linkman/listLinkman",
        method: "POST",
        data: {
          openId: a.data.openId,
          unionId: a.data.unionId,
          encryptOpenId: a.data.encryopenId,
          page: e
        },
        header: {
          "Content-Type": "application/json",
          sectoken: i
        },
        success: function(e) {
          var t = e.data;
          if (0 == t.retCode)
            if (t && t.content && t.content.list && t.content.list.length > 0) {
              a.setData({
                isList: !0,
                travellerList: []
              });
              for (var n, o, i = ["2", "5", "6", "7", "9", "10", "17", "18", "13", "20"], s = (0, r.getFilterCerts)(t.content.list), d = [], c = 0; c < s.length; c++) {
                d.push({});
                var l = s[c];
                Object.assign(d[c], l), l.personal && (n = !0), a.data.familyArr[l.familyRelation] && (o = !0);
                var u = l.listNos,
                  m = [];
                if (d[c].id = l.id, d[c].memberId = l.memberId, d[c].name = l.linkerName ? l.linkerName : "", d[c].mobile = l.mobile ? l.mobile : "", d[c].familyRelation = l.familyRelation ? l.familyRelation : "", d[c].linkerName = l.linkerName ? l.linkerName : "", d[c].listNos = l.listNos ? l.listNos : "", u.length > 0)
                  for (var h = 0; h < u.length; h++) m.push(u[h].certType);
                a.resolveArr(i, m) && (l.englishMing && l.englishXin ? d[c].eName = l.englishXin + "/" + l.englishMing : (l.englishMing && (d[c].eName = l.englishMing), l.englishXin && (d[c].eName = l.englishXin)));
                var p = [];
                for (h = 0; h < m.length; h++) p.push({
                  cerName: (0, r.getCertById)(m[h]).name,
                  certId: u[h].certNo,
                  certType: u[h].certType
                });
                d[c].certList = p, d[c].personal = l.personal
              }
              I && a.checkEnterParam(d), a.setData({
                travellerList: d,
                showContactSelf: !n && d.length,
                showContactFamily: !o,
                showContactBox: d.length
              })
            } else a.setData({
              travellerList: [],
              showContactSelf: !1,
              showContactBox: !1
            });
          else a.setData({
            loadingShow: !1,
            isNeedRefresh: !1
          }), wx.showToast({
            title: t.retMsg,
            icon: "none",
            duration: 2e3
          })
        },
        fail: function(e) {
          a.setData({
            loadingShow: !1,
            isNeedRefresh: !1
          }), wx.showToast({
            title: "服务器错误",
            icon: "none"
          })
        },
        complete: function() {
          wx.stopPullDownRefresh(), setTimeout((function() {
            a.setData({
              loadingShow: !1,
              isNeedRefresh: !1
            })
          }), 500)
        }
      })
    }))
  },
  getGuid: function() {
    var e = this;
    m.getUnionid((function(t, a, n, o) {
      h.requestData({
        url: p + "/user/linkman/inviteLinkman",
        method: "POST",
        data: {
          unionId: t,
          openId: a
        },
        header: {
          "Content-Type": "application/json",
          sectoken: o
        },
        complete: function(t) {
          var a, n = t.data,
            o = (null == n || null === (a = n.content) || void 0 === a ? void 0 : a.inviteGuid) || "";
          e.setData({
            shareId: o
          })
        }
      })
    }))
  },
  toShare: function() {
    wx.showToast({
      title: "请稍等，还未准备好",
      icon: "none",
      duration: 2e3
    })
  },
  toShare2: function() {
    c.ev(f, 2e3, "常用旅客", "^点击^邀请好友填写^", g, "常用信息")
  },
  resolveArr: function(e, t) {
    for (var a = 0; a < e.length; a++)
      if (t.indexOf(e[a]) > -1) return !0;
    return !t || 0 == t.length
  },
  removeContacts: function(e) {
    var t, a = this,
      n = e.currentTarget.dataset.position,
      o = a.data.travellerList[n].id;
    t = a.data.travellerList[n].memberId, console.log(o, t), a.setData({
      ishow: !1
    }), c.ev(f, 2e3, "常用旅客", "^点击^删除常旅^", g, "常用信息"), c.alert("确认要删除该联系人", "", !0, "取消", "", (function(e) {
      e.confirm && (c.showToast("删除中...", "none", 2e3), a.deleteContect(o, t))
    }))
  },
  deleteContect: function(e, t) {
    var a = this;
    m.getUnionid((function(n, o, i, s) {
      h.requestData({
        url: p + "/user/linkman/deleteLinkman",
        data: {
          openId: a.data.openId,
          unionId: a.data.unionId,
          encryptOpenId: a.data.encryopenId,
          id: e,
          memberId: t
        },
        header: {
          "Content-Type": "application/json",
          sectoken: s
        },
        method: "POST",
        success: function(e) {
          0 == e.data.retCode && setTimeout((function() {
            a.getTralverList(0)
          }), 2e3)
        },
        fail: function(e) {},
        complete: function(e) {}
      })
    }))
  },
  bindRelationChange: function(e) {
    var t = e.target.dataset.index,
      a = e.detail.value;
    this.changeUers(t, a)
  },
  changeUers: function(e, t, a) {
    var n = this,
      o = this.data,
      i = o.openId,
      s = o.unionId,
      r = o.encryopenId,
      d = {},
      l = n.data.relationArr[t],
      u = this.data.travellerList[e];
    d.familyRelation = l.id, d.personal = u.personal, d.mobile = u.mobile, d.linkerName = u.linkerName, d.englishMing = u.englishMing || "", d.englishXin = u.englishXin || "", d.listNos = u.listNos, d.memberId = u.memberId, d.id = u.id, d.openId = i, d.encryptOpenId = r, d.unionId = s, m.getUnionid((function(e, t, o, i) {
      h.requestData({
        url: p + "/user/linkman/updateLinkman",
        data: d,
        method: "POST",
        header: {
          "Content-Type": "application/json",
          sectoken: i
        },
        success: function(e) {
          0 != e.data.retCode ? (n.showtoast(e.data.retMsg || "保存失败", "none"), setTimeout((function() {
            n.getTralverList(0, !0)
          }), 100)) : (n.getTralverList(0), a && a())
        },
        fail: function() {
          n.showtoast("哎呀，网络开小差了，请稍后再试~~", "none")
        },
        complete: function() {}
      })
    })), c.ev(f, 2e3, "常用旅客", "点击^选择旅客关系：".concat(l.name, "^"), g, "常用信息")
  },
  getFamily: function() {
    var e = this;
    m.getUnionid((function(t, a, n, o) {
      h.requestData({
        url: p + "/user/linkman/getFamily",
        method: "POST",
        data: {
          unionId: t,
          openId: a
        },
        header: {
          "Content-Type": "application/json",
          sectoken: o
        },
        complete: function(t) {
          var a = t.data,
            n = wx.tcUtil.get(a, "content.userStatus", 0),
            o = wx.tcUtil.get(a, "content.bindStatus", 0);
          e.setData({
            isOldCustomer: 1 == n,
            isFamilyMember: 1 == o
          }), 1 == n && c.ev(f, 2e3, "常用旅客", "^曝光类型:顶部小卡片^", g, "曝光")
        }
      })
    }))
  },
  addFamily: function() {
    var e = this,
      t = this.data.projectTag;
    m.getUnionid((function(a, n, o, i) {
      h.requestData({
        url: "https://wx.17u.cn/platformpubapi/userFamily/addFamily",
        method: "POST",
        data: {
          unionId: a,
          openId: n,
          projectTag: t
        },
        header: {
          "Content-Type": "application/json",
          platform: "WX_MP",
          sectoken: i
        },
        success: function(t) {
          var a = t.data;
          0 == a.retCode ? (e.setData({
            isFamilyMember: !0
          }), e.showtoast("恭喜您已成功加入家庭会员~", "none")) : (e.getFamily(), e.showtoast(a.retMsg || "哎呀，网络开小差了，请稍后再试~~", "none"))
        },
        fail: function() {
          e.showtoast("哎呀，网络开小差了，请稍后再试~~", "none")
        }
      })
    }))
  },
  openAuthorize: function() {
    var e = this;
    wx.showModal({
      title: "是否确定加入家庭会员？",
      content: "",
      cancelText: "取消",
      confirmText: "确认",
      cancelColor: "#666",
      confirmColor: "#45CC6D",
      success: function(t) {
        t.confirm && e.addFamily()
      }
    }), c.ev(f, 2e3, "常用旅客", "^去授权^", g, "点击")
  },
  submitTravelRelPop: function(e) {
    console.log(e);
    var t = e.detail || {},
      a = (t.selectId, t.selectIndex);
    t.isAuthorize;
    this.changeUers(this.data.travelRelIndex, a, (function() {}))
  },
  openTravelRelPop: function(e) {
    var t = e.currentTarget.dataset.index,
      a = e.currentTarget.dataset.item || {};
    this.setData({
      isTravelRelPop: !0,
      travelRelIndex: t,
      travelRelName: a.name || a.eName || ""
    }), c.ev(f, 2e3, "常用旅客", "^曝光类型:选择旅客关系弹窗^", g, "曝光")
  },
  closeTravelRelPop: function() {
    this.setData({
      isTravelRelPop: !1
    }), c.ev(f, 2e3, "常用旅客", "^关闭旅客关系弹窗^", g, "点击")
  },
  jumpFamilyRights: function() {
    var e = "/page/home/webview/webview?src=".concat(encodeURIComponent("https://wx.17u.cn/wxmembercenterh5/html/max/crowds/home?showTab=1&refid=2000501426"), "&needwrap=1");
    console.log("跳转地址：", e), wx.navigateTo({
      url: e
    }), c.ev(f, 2e3, "常用旅客", "^家庭会员落地页^", g, "点击")
  },
  getAddressList: function() {
    var e = this;
    e.setData({
      addressList: []
    }), e.setData({
      loadingShow: !0
    }), h.requestData({
      url: l.commonInfoUrl + "PostAddress/PostAddressList?OpenId=" + e.data.openId + "&encryopenId=" + e.data.encryopenId + "&unionId=" + e.data.unionId,
      data: {},
      method: "GET",
      header: {
        "content-type": "application/json"
      },
      success: function(t) {
        var a = t.data,
          n = a.Data || [];
        if ("0" == a.RspCode && n && n.length > 0) {
          for (var o = 0; o < n.length; o++) {
            var i = n[o].Mobile.substr(0, 3) + "****" + n[o].Mobile.substr(7);
            n[o].showMobile = i
          }
          e.setData({
            addressList: n,
            nomore: !1
          })
        } else e.setEmpty()
      },
      complete: function() {
        wx.stopPullDownRefresh();
        var t = setTimeout((function() {
          clearTimeout(t), e.setData({
            loadingShow: !1,
            isNeedRefresh: !1
          })
        }), 500)
      }
    })
  },
  addAddress: function() {
    c.ev(f, 2e3, "邮寄地址", "^点击^添加邮寄地址^", g, "常用信息"), wx.navigateTo({
      url: u + "commonAdd/address/add"
    })
  },
  selectAddress: function() {
    var e = this;
    c.ev(f, 2e3, "邮寄地址", "^点击^从微信选择^", g, "常用信息"), wx.chooseAddress({
      success: function(t) {
        console.log(JSON.stringify(t)), e.setData({
          addressUserName: t.userName,
          addressTelNumber: t.telNumber,
          addressPostalCode: t.postalCode,
          addressProvince: t.provinceName,
          addressCityName: t.cityName,
          addressRegion: t.countyName,
          addressDetail: t.detailInfo
        }), e.addAddressFromWx()
      },
      fail: function(e) {
        if (-1 != e.errMsg.indexOf("auth")) {
          var t = getCurrentPages(),
            a = t[t.length - 1];
          a.setData({
            showSetting: !0
          }), a.myEventListener = function(e) {
            e = e.detail || {}, console.log("授权：" + JSON.stringify(e))
          }
        }
      }
    })
  },
  addAddressFromWx: function() {
    var e, t, a = this;
    e = l.commonInfoUrl + "PostAddress/AddPostAddress", t = {
      From: "1",
      OpenId: a.data.openId,
      encryopenId: a.data.encryopenId,
      unionId: a.data.unionId,
      Mobile: a.data.addressTelNumber,
      Name: a.data.addressUserName,
      Province: a.data.addressProvince,
      City: a.data.addressCityName,
      Region: a.data.addressRegion,
      StreetAddress: a.data.addressDetail,
      IsDefault: !1
    }, h.requestData({
      url: e,
      data: t,
      method: "POST",
      header: {
        "content-type": "application/json"
      },
      success: function(e) {
        var t = e.data;
        "0" == t.RspCode ? a.getAddressList() : a.showtoast(t.Message, "none")
      },
      complete: function() {
        setTimeout((function() {
          wx.hideLoading()
        }), 1e3)
      }
    })
  },
  editAddress: function(e) {
    var t = e.currentTarget.dataset.position;
    this.setData({
      ishow: !1
    });
    var a = this.data.addressList[t] || {};
    console.log(a), c.ev(f, 2e3, "邮寄地址", "^点击^编辑邮寄地址^", g, "常用信息"), wx.navigateTo({
      url: u + "commonAdd/address/add?addressInfo=" + JSON.stringify(a)
    })
  },
  deleteAdd: function(e) {
    var t = this,
      a = e.currentTarget.dataset.position;
    this.setData({
      ishow: !1
    });
    var n = t.data.addressList[a] || {};
    c.ev(f, 2e3, "邮寄地址", "^点击^删除邮寄地址^", g, "常用信息"), c.alert("确认要删除该地址么", "", !0, "取消", "", (function(e) {
      e.confirm && (t.showtoast("删除中...", "none"), t.deleteAddress(n))
    }))
  },
  deleteAddress: function(e) {
    var t = this;
    h.requestData({
      url: l.commonInfoUrl + "PostAddress/DeletePostAddress",
      data: {
        encryMemberId: e.MemberId,
        encryopenId: t.data.encryopenId,
        openId: t.data.openId,
        PostAddressId: e.PostAddressId
      },
      method: "POST",
      header: {
        "content-type": "application/json"
      },
      success: function(e) {
        var a = e.data;
        "0" == a.RspCode ? setTimeout((function() {
          t.getAddressList()
        }), 1500) : t.showtoast(a.Message, "none")
      },
      complete: function() {
        setTimeout((function() {
          wx.hideLoading()
        }), 1e3)
      }
    })
  },
  getInvoiceList: function() {
    var e = this;
    e.setData({
      invoiceList: []
    }), e.setData({
      loadingShow: !0
    }), h.requestData({
      url: l.commonInfoUrl + "Invoice/InvoiceList",
      data: {
        OpenId: e.data.openId,
        encryopenId: e.data.encryopenId,
        unionId: e.data.unionId
      },
      method: "POST",
      header: {
        "content-type": "application/json"
      },
      success: function(t) {
        var a = t.data,
          n = a.Data || [];
        "0" == a.RspCode && n && n.length > 0 ? e.setData({
          invoiceList: n,
          nomore: !1
        }) : e.setEmpty()
      },
      complete: function() {
        wx.stopPullDownRefresh();
        var t = setTimeout((function() {
          clearTimeout(t), e.setData({
            loadingShow: !1,
            isNeedRefresh: !1
          })
        }), 500)
      }
    })
  },
  addInv: function() {
    c.ev(f, 2e3, "发票抬头", "^点击^添加发票抬头^", g, "常用信息"), wx.navigateTo({
      url: u + "commonAdd/invoice/add"
    })
  },
  selectInv: function() {
    var e = this;
    c.ev(f, 2e3, "发票抬头", "^点击^从微信选择^", g, "常用信息"), wx.chooseInvoiceTitle({
      success: function(t) {
        var a = t.type;
        t.type = 1 == a ? 1 : 2, e.submitInv(t)
      },
      fail: function(e) {
        if (-1 != e.errMsg.indexOf("auth")) {
          var t = getCurrentPages(),
            a = t[t.length - 1];
          a.setData({
            showSetting: !0
          }), a.myEventListener = function(e) {
            e = e.detail || {}, console.log("授权：" + JSON.stringify(e))
          }
        }
      }
    })
  },
  submitInv: function(e) {
    var t = this;
    h.requestData({
      url: l.commonInfoUrl + "Invoice/AddInvoice",
      data: {
        OpenId: t.data.openId,
        encryopenId: t.data.encryopenId,
        unionId: t.data.unionId,
        Title: e.title,
        Type: e.type,
        TaxpayerNum: e.taxNumber
      },
      method: "POST",
      header: {
        "content-type": "application/json"
      },
      success: function(e) {
        var a = e.data;
        "0" == a.RspCode ? t.getInvoiceList() : t.showtoast(a.Message, "none")
      },
      complete: function() {
        setTimeout((function() {
          wx.hideLoading()
        }), 1e3)
      }
    })
  },
  editInv: function(e) {
    var t = e.currentTarget.dataset.position;
    this.setData({
      ishow: !1
    });
    var a = this.data.invoiceList[t] || {};
    console.log(a);
    var n = a.Id,
      o = a.MemberId,
      i = a.TaxpayerNum,
      s = a.Type,
      r = a.Title,
      d = a.SignUpAddress,
      l = a.CompanyTelephone,
      m = a.BankName,
      h = a.BankAccount;
    c.ev(f, 2e3, "发票抬头", "^点击^编辑发票抬头^", g, "常用信息"), wx.navigateTo({
      url: u + "commonAdd/invoice/add?title=" + r + "&taxpayerNum=" + i + "&invoiceType=" + s + "&memberId=" + o + "&Id=" + n + "&SignUpAddress=" + d + "&CompanyTelephone=" + l + "&BankName=" + m + "&BankAccount=" + h
    })
  },
  deleteInv: function(e) {
    var t = this,
      a = e.currentTarget.dataset.position;
    this.setData({
      ishow: !1
    });
    var n = t.data.invoiceList[a] || {};
    c.ev(f, 2e3, "发票抬头", "^点击^删除发票抬头^", g, "常用信息"), c.alert("确认要删除发票抬头么", "", !0, "取消", "", (function(e) {
      e.confirm && (t.showtoast("删除中...", "none"), t.deleteRequest(n))
    }))
  },
  deleteRequest: function(e) {
    var t = this;
    h.requestData({
      url: l.commonInfoUrl + "Invoice/DeleteInvoice",
      data: {
        encryMemberId: e.MemberId,
        openId: t.data.openId,
        encryopenId: t.data.encryopenId,
        invoiceId: e.Id
      },
      method: "POST",
      header: {
        "content-type": "application/json"
      },
      success: function(e) {
        var a = e.data;
        "0" == a.RspCode ? setTimeout((function() {
          t.getInvoiceList()
        }), 1500) : t.showtoast(a.Message, "none")
      },
      complete: function() {
        setTimeout((function() {
          wx.hideLoading()
        }), 1e3)
      }
    })
  },
  showtoast: function(e, t) {
    wx.showToast({
      title: e,
      icon: t,
      duration: 2e3
    })
  },
  setEmpty: function() {
    var e = this;
    "0" == e.data.selectTab ? e.setData({
      contactList: []
    }) : "1" == e.data.selectTab ? e.setData({
      addressList: []
    }) : "2" == e.data.selectTab && e.setData({
      invoiceList: []
    }), e.setData({
      nomore: !0
    });
    var t = setTimeout((function() {
      clearTimeout(t), wx.hideLoading()
    }), 500)
  },
  isbind: function() {
    var e = this;
    m.getUnionid((function() {
      h.requestData({
        url: l.isbindxcx,
        data: {
          openId: wx.getStorageSync("tongcheng.openid"),
          unionId: wx.getStorageSync("tongcheng.unionid"),
          encryOpenId: wx.getStorageSync("tongcheng.encryopenid")
        },
        method: "POST",
        success: function(t) {
          0 == t.data.RspCode && (e.setData({
            IsBind: t.data.Data.IsBind
          }), "0" == e.data.selectTab && 0 == e.data.travellerList.length ? e.getTralverList(0) : "1" == e.data.selectTab && 0 == e.data.addressList.length ? e.getAddressList() : "2" == e.data.selectTab && 0 == e.data.invoiceList.length && e.getInvoiceList())
        }
      })
    }))
  },
  orderBind1: function(e) {
    var t = e.currentTarget.dataset.type,
      a = e.currentTarget.dataset.from,
      n = null,
      o = "";
    "1" == t ? o = encodeURIComponent(u + "commonAdd/contact/add") : "2" == t ? "1" == a && (o = encodeURIComponent(u + "commonAdd/address/add")) : "3" == t && "1" == a && (o = encodeURIComponent(u + "commonAdd/invoice/add"));
    try {
      n = wx.getSystemInfoSync()
    } catch (e) {}
    if (1 * n.version.replace(/\./g, "") < 658) {
      o || (o = encodeURIComponent("/page/activetemplate/commonIndex/commonIndex?selectTab=" + this.data.selectTab));
      var i = encodeURIComponent(JSON.stringify({
        successAction: "redirectTo",
        link: o
      }));
      return wx.navigateTo({
        url: "/page/activetemplate/bindnew/index?bindoption=" + i
      }), !1
    }
  },
  orderBind: function(e) {
    var t = this,
      a = e.currentTarget.dataset.type,
      n = e.currentTarget.dataset.from,
      o = "";
    if ("1" == a ? o = encodeURIComponent(u + "commonAdd/contact/add") : "2" == a ? "1" == n && (o = encodeURIComponent(u + "commonAdd/address/add")) : "3" == a && "1" == n && (o = encodeURIComponent(u + "commonAdd/invoice/add")), e.detail.errMsg.indexOf("user deny") >= 0) {
      o || (o = encodeURIComponent("/page/activetemplate/commonIndex/commonIndex?selectTab=" + t.data.selectTab));
      var i = encodeURIComponent(JSON.stringify({
        successAction: "redirectTo",
        link: o
      }));
      return wx.navigateTo({
        url: "/page/activetemplate/bindnew/index?bindoption=" + i
      }), !1
    }
    wx.checkSession({
      success: function() {
        m.getUnionid((function(o, i, s, r) {
          h.requestData({
            url: l.wxbindxcx,
            method: "POST",
            header: {
              "Content-Type": "application/json",
              sectoken: r
            },
            data: {
              openId: i,
              unionId: o,
              encryptedData: e.detail.encryptedData,
              iv: e.detail.iv,
              code: e.detail.code || "",
              encryOpenId: wx.getStorageSync("tongcheng.encryopenid")
            },
            success: function(e) {
              if (0 == e.data.RspCode)
                if (e.data.Data.IsSuccess) {
                  t.isbind();
                  var o = "";
                  "1" == a ? o = u + "commonAdd/contact/add" : "2" == a ? o = u + "commonAdd/address/add" : "3" == a && (o = u + "commonAdd/invoice/add"), "1" == a || "2" == a && "1" == n || "3" == a && "1" == n ? wx.navigateTo({
                    url: o
                  }) : "1" != a && ("2" == a && "2" == n ? t.selectAddress() : "3" == a && "2" == n && t.selectInv())
                } else e.data.Data && e.data.Data.ErrMsg && wx.showModal({
                  content: e.data.Data.ErrMsg,
                  showCancel: !1
                });
              else e.data.Data && e.data.Data.ErrMsg && wx.showModal({
                content: e.data.Data.ErrMsg,
                showCancel: !1
              })
            }
          })
        }))
      },
      fail: function() {
        m.getUnionid((function(o, i, s, r) {
          wx.login({
            success: function(s) {
              h.requestData({
                url: l.login,
                data: {
                  code: s.code
                },
                method: "POST",
                header: {
                  "Content-Type": "application/json",
                  sectoken: r
                },
                success: function(s) {
                  h.requestData({
                    url: l.wxbindxcx,
                    method: "POST",
                    header: {
                      "Content-Type": "application/json"
                    },
                    data: {
                      openId: i,
                      unionId: o,
                      encryptedData: e.detail.encryptedData,
                      iv: e.detail.iv,
                      code: e.detail.code || "",
                      encryOpenId: wx.getStorageSync("tongcheng.encryopenid")
                    },
                    success: function(e) {
                      if (0 == e.data.RspCode)
                        if (e.data.Data.IsSuccess) {
                          t.isbind();
                          var o = "";
                          "1" == a ? o = u + "commonAdd/contact/add" : "2" == a ? o = u + "commonAdd/address/add" : "3" == a && (o = u + "commonAdd/invoice/add"), "1" == a || "2" == a && "1" == n || "3" == a && "1" == n ? wx.navigateTo({
                            url: o
                          }) : "1" != a && ("2" == a && "2" == n ? t.selectAddress() : "3" == a && "2" == n && t.selectInv())
                        } else e.data.Data && e.data.Data.ErrMsg && wx.showModal({
                          content: e.data.Data.ErrMsg,
                          showCancel: !1
                        });
                      else e.data.Data && e.data.Data.ErrMsg && wx.showModal({
                        content: e.data.Data.ErrMsg,
                        showCancel: !1
                      })
                    }
                  })
                }
              })
            }
          })
        }))
      }
    })
  },
  onBindSelf: function(e) {
    var t = this,
      a = e.currentTarget.dataset.contact,
      n = "姓名：".concat(a.name, "\r\n");
    a.certList && a.certList.length && (n += a.certList.reduce((function(e, t) {
      return e + "".concat(t.cerName, "：").concat(t.certId, "\r\n")
    }), "")), wx.showModal({
      title: "请确认本人信息",
      content: n,
      cancelText: "取消",
      confirmText: "确认",
      success: function(e) {
        e.confirm && t.setMyself(a)
      }
    }), c.ev(f, 2e3, "常用旅客", "^点击^设置本人^", g, "点击")
  },
  setMyself: function(e) {
    var t = e.id,
      a = e.memberId,
      n = this,
      o = this.data,
      i = o.openId,
      s = o.unionId,
      r = o.encryopenId;
    m.getUnionid((function(e, o, d, c) {
      h.requestData({
        url: p + "/user/linkman/setSelf",
        method: "POST",
        data: {
          openId: i,
          unionId: s,
          encryptOpenId: r,
          id: t,
          memberId: a,
          personal: 1
        },
        header: {
          "Content-Type": "application/json",
          sectoken: c
        },
        success: function(e) {
          0 != e.data.retCode ? n.showtoast(e.data.retMsg || "保存失败", "none") : setTimeout((function() {
            n.getTralverList(0), n.onContactSelfClose()
          }), 1e3)
        },
        fail: function(e) {
          wx.showToast({
            title: "服务器错误",
            icon: "none",
            duration: 2e3
          })
        },
        complete: function() {}
      })
    }))
  },
  onContactSelfClose: function() {
    this.setData({
      showContactBox: !1
    }), c.ev(f, 2e3, "常用旅客", "^关闭顶部卡片^", g, "点击")
  }
});