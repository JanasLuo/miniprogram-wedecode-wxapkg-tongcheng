var t = require("../../../../@babel/runtime/helpers/typeof");
var e = require("../../../mergeTraincommon/new/script/base.js"),
  a = require("../../../mergeTraincommon/new/script/tPage.js"),
  r = function(t) {
    if (t && t.__esModule) return t;
    var e = {};
    if (null != t)
      for (var a in t) Object.prototype.hasOwnProperty.call(t, a) && (e[a] = t[a]);
    return e.default = t, e
  }(require("../grabBaodiPlan/utils/optionUtil")),
  i = require("../grabBaodiPlan/utils/advanceUtil"),
  n = require("../../../mergeTraincommon/script/tUtil.js"),
  o = getApp(),
  s = function(a) {
    function s(e) {
      ! function(t, e) {
        if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function")
      }(this, s);
      var a = function(e, a) {
        if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return !a || "object" != t(a) && "function" != typeof a ? e : a
      }(this, (s.__proto__ || Object.getPrototypeOf(s)).call(this, e));
      return a.data = {
        isIphoneX: wx.tcValidate.isIPhoneX(),
        sortTrainList: [],
        checkedList: [],
        grabRate: 0,
        trainList: [],
        grabMatchRule: o.globalData.train.grabMatchRule,
        grabFitRule: o.globalData.train.grabFitRule
      }, a.onLoad = function(t) {
        this.backupMaxNum = t.backupMaxNum, this.initPage(), n.pageEvent()
      }, a.initPage = function() {
        var t = this,
          e = n.getStorage("train_grabGuarantee_grabRate"),
          a = n.getStorage("train_grabGuarantee_grabTrainList");
        this.setData({
          baseRate: e / 100 || .4989
        }, (function() {
          t.sortTrainList(a, !0)
        }))
      }, a.sortTrainList = function(t) {
        var e = r.getOptionSortTrainList({
          trainList: t
        });
        this.setData({
          sortTrainList: e,
          trainList: t
        });
        var a = t.filter((function(t) {
            return t.checked
          })),
          i = a && a.length || 0;
        this.setTrainRate(i)
      }, a.setTrainRate = function(t) {
        var e = this.data.baseRate,
          a = parseFloat(this.options.baseGrabRate || "0"),
          r = (100 * (e + (0, i.calcTrain)({
            baseRate: a || e,
            rateData: {
              trainLen: t
            }
          }))).toFixed(1);
        a && r > 95 && (r = 95), this.setData({
          grabRate: r
        })
      }, a.checkItemEv = function(t) {
        this.checked = !0;
        var e = t.currentTarget.dataset.item,
          a = e.checked,
          r = void 0 !== a && a,
          i = this.data.trainList;
        if (!r && i.filter((function(t) {
            return t.checked
          })).length >= this.backupMaxNum) return void wx.showModal({
          title: "提示信息",
          content: "备选车次不能超过" + this.backupMaxNum + "个",
          confirmText: "我知道了",
          showCancel: !1
        });
        var n = i.map((function(t) {
          return e.id == t.id && (t.checked = !t.checked), t
        }));
        this.sortTrainList(n)
      }, a.confirmEv = function() {
        n.setStorage("train_grabBackupList_grabGuarantee", !0), n.setStorage("train_grabGuarantee_grabTrainList", this.data.trainList), n.setStorage("train_grabGuarantee_grabRate", this.data.grabRate), wx.navigateBack()
      }, a
    }
    return function(e, a) {
      if ("function" != typeof a && null !== a) throw new TypeError("Super expression must either be null or a function, not " + t(a));
      e.prototype = Object.create(a && a.prototype, {
        constructor: {
          value: e,
          enumerable: !1,
          writable: !0,
          configurable: !0
        }
      }), a && (Object.setPrototypeOf ? Object.setPrototypeOf(e, a) : e.__proto__ = a)
    }(s, e.BasePage), s
  }();
(0, a.tPage)(new s);