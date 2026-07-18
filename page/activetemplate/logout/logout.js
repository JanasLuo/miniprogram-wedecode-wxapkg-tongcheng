var e = "../../../util/",
  t = require(e + "userInfo.js"),
  n = (require(e + "api.js"), require(e + "common.js")),
  a = require(e + "util.js"),
  o = "page/activetemplate/logout/logout";
getApp();
Page({
  data: {
    getNewCodeText: "获取验证码",
    tel: "",
    time: 0,
    code: "",
    locknewcheck: !0,
    isSubmit: 0,
    resP: ["1、会员个人信息被删除，无法修改或查询", "2、账户内剩余资产和虚拟资产将清空，如返现、礼品卡、红包抵用券等", "3、取消会员积分、等级及相关权益，含付费会员权益，如PLUS会员、黑鲸会员等", "4、订单记录将删除，无法查询、评价历史订单", "5、账户注销后无法恢复，请谨慎操作"],
    MileBalance: 0,
    ElongBalance: 0,
    mindObj: {
      GradeName: "",
      IsBlackCard: 0
    },
    loadingShow: !0,
    errmsg: "",
    failpage: !1,
    successpage: !1,
    firstpage: !0,
    lastpage: !1,
    quhao: "86",
    itemList: []
  },
  onLoad: function(e) {
    this.getUserinfo(), this.setData({
      loadingShow: !1
    }), n.page(o, 2e3)
  },
  onUnload: function() {},
  makePhone: function() {
    var e = this;
    wx.showModal({
      title: "注销账户后不可恢复",
      content: "请确认是否继续",
      success: function(a) {
        if (a.confirm) {
          e.cancelbyunionId_ext();
          n.clearStorage(["addOrEditPassengerComplete", "alternativeTrainListInfo", "cancelFrom", "defaultComboFromList", "failTrainData", "filter", "fromStation", "hasLoadedAnimation", "login_btn_code", "orders_has_showed_go_grab_layer", "orderSource", "payStatus", "selectPassengerList_TC", "sellSolutionConfig", "showPersonalSeatDialog", "stopOvers", "subscribeStatus", "tc_train_orderdetail_pay_way", "tmp_loginCallbackUrl", "tongcheng.memberid", "toStation", "train.all.passenger.list.TC", "train.allPassengerList", "train.contactFastMode.list", "train.contactFastMode.phone", "train.firstShowAddChildTips", "train.hiddenCourseImg", "train.HKmodel.hasGetVoucher", "train.import12306.record", "train.isBuyMonthCard", "train.newusermodel.hasGetVoucher", "train.trainbook.peisongnotshow_1", "train.trainbook.peisongnotshow_2", "train.trainbook.peisongnotshow_3", "train.trainbook.peisongnotshow_4", "train.yiqichuxing.tips", "train_accountHistory", "train_agreement_status", "train_changeSubmit_options", "train_detail", "train_first_sticky", "train_kyfwPhone", "train_last12306UserName", "train_login_options", "train_orderdetail_backfrom", "train_orderdetail_Welfare", "train_passlist_continuebook_flag", "train_passlist_hasdishonest_pass", "train_passlist_nodishonest_pass", "train_selected_user", "train_sticky_data", "train_tcPhone", "trainDataObj", "trainNo", "tranBookWithHolding", "tranGrabWithHolding", "tranGrabWithHolding", "withHoldingInfoKey", "wxdk_fc", "topSearch", "topCitySelect", "elong.elCardNo", "elong.cardno", "tongcheng.memberid1"]), n.ev(o, "2000", "继续注销", "^操作:点击", "微信同程入口-我的-小程序", "账户注销"), wx.elong_api.removeCookie("SessionToken"), wx.elong_api.removeCookie("sessiontoken"), wx.elong_api.removeCookie("elCardNo"), wx.elong_api.removeCookie("cardno"), wx.elong_api.cleanAuthData().then((function(e) {
            console.log(" 登录信息清理成功 ", e)
          })).catch((function(e) {
            console.log(" 登录信息清理失败 ", e)
          })), t.memberId = "", t.clearUser()
        }
      }
    })
  },
  getUserinfo: function() {
    var e = this;
    t.getUnionid((function(t, n, o, i) {
      a.requestData({
        url: "https://wx.17u.cn/wechatmymemberapi/memberCancel/getUserInfo",
        header: {
          "Content-Type": "application/json",
          sectoken: i
        },
        data: {
          openId: n,
          unionId: t,
          aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
          aesUnionId: wx.getStorageSync("tongcheng.aesUnionId")
        },
        method: "POST",
        success: function(t) {
          if (0 == t.data.retCode) {
            var n = t.data.content;
            e.setData({
              itemList: n.itemList
            })
          }
        }
      })
    }))
  },
  nexttap: function() {
    var e = this;
    t.getUnionid((function(t, n, o, i) {
      a.requestData({
        url: "https://wx.17u.cn/wechatmymemberapi/memberCancel/canCancel",
        data: {
          openId: n,
          unionId: t,
          aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
          aesUnionId: wx.getStorageSync("tongcheng.aesUnionId")
        },
        header: {
          "Content-Type": "application/json",
          sectoken: i
        },
        method: "POST",
        success: function(t) {
          0 == t.data.retCode && t.data.isSucceed ? e.setData({
            successpage: !0,
            firstpage: !1
          }) : (e.setData({
            failpage: !0,
            firstpage: !1
          }), t.data && t.data.retMsg && e.setData({
            errmsg: t.data.retMsg
          }))
        },
        complete: function() {}
      })
    }))
  },
  cancelbyunionId_ext: function() {
    var e = this;
    t.getUnionid((function(t, n, o, i) {
      a.requestData({
        url: "https://wx.17u.cn/wechatmymemberapi/memberCancel/cancel",
        data: {
          openId: n,
          unionId: t,
          aesOpenId: wx.getStorageSync("tongcheng.aesOpenId"),
          aesUnionId: wx.getStorageSync("tongcheng.aesUnionId")
        },
        header: {
          "Content-Type": "application/json",
          sectoken: i
        },
        method: "POST",
        success: function(t) {
          0 == t.data.retCode && t.data.isSucceed ? (e.setData({
            lastpage: !0,
            successpage: !1
          }), wx.showModal({
            title: "温馨提示",
            content: "注销成功",
            showCancel: !1,
            confirmText: "确定",
            complete: function(e) {
              wx.restartMiniProgram({
                path: "page/home/index/index"
              })
            }
          })) : wx.showToast({
            title: t.data.retMsg || "注销失败，请重试",
            icon: "none"
          })
        },
        complete: function() {}
      })
    }))
  },
  returnbtn: function() {
    this.setData({
      failpage: !1,
      firstpage: !0
    })
  },
  backbtn: function() {
    wx.redirectTo({
      url: "/page/pubBusiness/setting/setting"
    })
  }
});