var e = require("../../../../common/js/util"),
  s = require("../../../../common/js/api/index"),
  a = require("../../../../../../traincommon/script/validator.js"),
  n = require("../../../../../../mergeTraincommon/script/tUtil"),
  t = require("../../../../common/js/passenger"),
  r = require("../../../../common/np");
Component({
  properties: {
    showAddPassenger: {
      type: Number,
      value: -1
    },
    planInfo: {
      type: Object
    },
    refId: String,
    planCode: String,
    canjunTypeConfig: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    cttmConfirm: {
      cancelText: "返回修改",
      confirmText: "确认无误",
      cancelStyle: "color:#333333",
      slotTitle: !0,
      slotMsg: !0
    },
    backEditAni: null,
    isShowCTTM: !1,
    linkerId: "",
    passengerCertNoFormat: "",
    addPassengerInfo: {
      passengerName: "",
      passengerCertNo: "",
      passengerMobile: ""
    }
  },
  methods: {
    nameChange: function(e) {
      this.setData({
        "addPassengerInfo.passengerName": e.detail.value
      })
    },
    certNoChange: function(e) {
      var s = e.detail.value || "",
        n = {
          "addPassengerInfo.passengerCertNo": s
        },
        t = {
          1: "男",
          2: "女"
        };
      if (function(e) {
          e.toArray = function() {
            var e = [];
            for (var s in this) /\d/.test(s) && e.push({
              id: s,
              text: this[s]
            });
            return e
          }
        }(t), a.isIdCard(s)) {
        var r = Number(s.slice(16, 17)) % 2 ? 1 : 2,
          o = t.toArray().find((function(e) {
            return e.id == r
          })) || {},
          i = s.slice(6, 10) + "-" + s.slice(10, 12) + "-" + s.slice(12, 14);
        n["addPassengerInfo.gender"] = o, n["addPassengerInfo.bornDate"] = i || ""
      }
      this.setData(n)
    },
    phoneChange: function(e) {
      this.setData({
        "addPassengerInfo.passengerMobile": e.detail.value
      })
    },
    chooseCertTypeJump: function() {
      var e = this.data,
        s = this;
      r.jumpDetailPage({
        chooseCertType: 1,
        isAdd: !0,
        isGrab: !1,
        depDate: e.planInfo.fromDateTime,
        hx: JSON.stringify({
          flag: !0,
          isTrainPlane: !1,
          isTrainBus: !1,
          isTrainTrain: !0,
          isSupportChild: !1,
          isSupportStu: !1,
          isSupportCJ: this.data.canjunTypeConfig,
          minNum: 1,
          ageLimit: null,
          isCanUsePassport: !1,
          isCanUseGangAoPass: !1,
          isFTAutho: !1
        })
      }), setTimeout((function() {
        s.setData({
          "addPassengerInfo.passengerName": "",
          "addPassengerInfo.passengerCertNo": "",
          "addPassengerInfo.passengerMobile": "",
          "addPassengerInfo.gender": null,
          "addPassengerInfo.bornDate": ""
        })
      }), 400);
      var a = getApp() || {};
      a.globalData.train = a.globalData.train || {}, a.globalData.train.isBJAddPassengerToDetail = !0
    },
    submit: function(s, a) {
      var r = this,
        o = this.data;
      this.setData({
        "addPassengerInfo.passengerName": (o.addPassengerInfo.passengerName || "").trim()
      });
      var i = this.validateCommPassInfo() || {};
      if (i.pass) {
        if (!0 === a) {
          var d = "white",
            g = "#fedddd",
            p = wx.createAnimation({
              duration: 300,
              timingFunction: "ease"
            });
          p.backgroundColor(g).step().backgroundColor(d).step().backgroundColor(g).step().backgroundColor(d).step();
          var c = p.export();
          return n.showToast("请点击“完成”以添加乘客"), this.setData({
            backEditAni: c
          }), void setTimeout((function() {
            r.setData({
              backEditAni: ""
            })
          }), 1200)
        }
        if (14 >= (0, e.getAgeNumberNew)(o.addPassengerInfo.bornDate, o.planInfo.fromDateTime)) return void wx.showModal({
          content: "乘客不满14周岁，无法单独乘车，请先添加18周岁以上成人乘客",
          showCancel: !1,
          confirmText: "知道了",
          confirmColor: "#00C777"
        });
        var l = t.getPassengers("TT") || [];
        if (l.length > 0) return void this.triggerEvent("updatePassengers", l);
        this.showConfirmTwoTimesMsg()
      } else n.showToast(i.msg)
    },
    validateCommPassInfo: function() {
      var e = this.data;
      if (0 === (e.addPassengerInfo.passengerName || "").length) return {
        pass: !1,
        msg: "请填写乘客姓名",
        errCode: "10"
      };
      if ((e.addPassengerInfo.passengerName || "").length < 2) return {
        pass: !1,
        msg: n.miniAppTipsData.passenger.nameLengthTip,
        errCode: "11"
      };
      if (0 === (e.addPassengerInfo.passengerCertNo || "").length) return {
        certFocusProp: {
          id: "1",
          prop: "certNoFocus"
        },
        pass: !1,
        msg: "请填写乘客身份证号"
      };
      var s = this.validateAdultOrChild();
      if (!s.pass) return s;
      if (0 === (e.addPassengerInfo.passengerMobile || "").length) return {
        focusProp: "phoneFocus",
        pass: !1,
        msg: "请填写乘客本人手机号"
      };
      if ((e.addPassengerInfo.passengerMobile || "").length > 0 && !/^\d{3}\*{4}\d{4}$/.test(e.addPassengerInfo.passengerMobile)) {
        if (!a.isMobile(e.addPassengerInfo.passengerMobile)) return {
          focusProp: "phoneFocus",
          pass: !1,
          msg: n.miniAppTipsData.trainBook.phoneNotRightTip,
          errCode: ""
        };
        if ("13000000016" === e.addPassengerInfo.passengerMobile) return {
          focusProp: "phoneFocus",
          pass: !1,
          msg: n.miniAppTipsData.trainBook.checkPhoneTip,
          errCode: ""
        }
      }
      return {
        pass: !0
      }
    },
    isCardEnhanced: function(e) {
      return a.isIdCard(e)
    },
    validateAdultOrChild: function() {
      return this.isCardEnhanced(this.data.addPassengerInfo.passengerCertNo) ? {
        pass: !0
      } : {
        certFocusProp: {
          id: "1",
          prop: "certNoFocus"
        },
        pass: !1,
        msg: "请输入有效的身份证号码",
        errCode: "15"
      }
    },
    showConfirmTwoTimesMsg: function() {
      var e = this.data;
      this.setData({
        passengerCertNoFormat: function(e) {
          return e.replace(/(\d{0,6})\s*(\d{0,8})\s*(\d{0,3}[0-9xX]?)/g, "$1 $2 $3").trim()
        }(e.addPassengerInfo.passengerCertNo || ""),
        isShowCTTM: !0
      })
    },
    goBackEdit: function() {
      this.setData({
        isShowCTTM: !1
      })
    },
    updateSelectedPassForAdd: function(e) {
      var s = n.getStorage("train.selectPassengerListNew_TC") || [];
      s.push(e), n.setStorage("train.selectPassengerListNew_TC", s)
    },
    getTcPassCacheModel: function(s) {
      var a = this.data;
      return {
        name: a.addPassengerInfo.passengerName,
        pType: "1",
        buyType: "1",
        Lid: a.linkerId,
        birthday: a.addPassengerInfo.bornDate || "",
        sex: (a.addPassengerInfo.gender || {}).id,
        nationality: "",
        nationalityCode: "",
        is12306: !1,
        isImport12306Passenger: !1,
        importFromAccountName: "",
        hasFullStuInfo: !0,
        LinkerNoList: s,
        certActiveTimeStr: "",
        cardType: 1,
        cardNo: a.addPassengerInfo.passengerCertNo,
        showStatus: 0,
        checkStatus: 1,
        isChecked: 1,
        IsAccountOwner: 0,
        IsEncrypted: !1,
        age: (0, e.getAgeNumberNew)(a.addPassengerInfo.bornDate, a.planInfo.fromDateTime),
        contactPhone: a.addPassengerInfo.passengerMobile,
        mobileStatus: 1
      }
    },
    addtcLinker: function() {
      var e = this;
      this.setData({
        isShowCTTM: !1
      });
      var a, r = this.data,
        o = {
          linkerType: "1",
          linkerName: r.addPassengerInfo.passengerName,
          birthday: r.addPassengerInfo.bornDate,
          sex: (r.addPassengerInfo.gender || {}).id,
          IsDefault: 0,
          PlatformId: 2,
          DefaultCertType: "1",
          listNos: [],
          Phone: "",
          mobile: r.addPassengerInfo.passengerMobile
        };
      o.listNos = [{
        certActiveTime: "1900-01-01",
        certNo: r.addPassengerInfo.passengerCertNo,
        certType: "1",
        isDefault: 1
      }], a = o.listNos, n.showLoading("加载中"), (0, s.addTcPassenger)(o).then((function(s) {
        n.hideLoading(), s && s.data && s.data.data ? (e.setData({
          linkerId: (s.data.data || {}).id || ""
        }), e.updateSelectedPassForAdd(e.getTcPassCacheModel(a)), n.setStorage("train_kyfwPhone", r.addPassengerInfo.passengerMobile), setTimeout((function() {
          var s = t.getPassengers("TT") || [];
          e.triggerEvent("updatePassengers", s)
        }), 4)) : wx.showModal({
          title: "乘客添加失败",
          content: (s || {}).message || "添加同程常旅失败",
          showCancel: !1,
          confirmText: "知道了",
          confirmColor: "#00C777"
        })
      }))
    }
  }
});