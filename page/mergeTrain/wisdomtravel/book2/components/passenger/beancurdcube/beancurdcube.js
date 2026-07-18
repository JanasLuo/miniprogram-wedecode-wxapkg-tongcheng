require("../../../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../common/js/util"),
  t = require("../../../../common/js/bookOrder");
require("../../../../../../mergeTraincommon/script/tUtil");
Component({
  properties: {
    showTips: Boolean,
    planInfo: {
      type: Object
    },
    transferType: String,
    bookType: String,
    beancurdCubePassengers: {
      type: Array,
      value: [],
      observer: function(e) {
        this.setPassengers(e)
      }
    },
    allAddValue: Array,
    choosedSeatShelf: Array,
    bianjiePassengerPVal: Object,
    passengerAdjustSwitch: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    showList: !1,
    passengers: [],
    studentList: [],
    isShowStuConfirm: !1,
    stuConfirmMsg: {
      slotMsg: !0,
      confirmText: "购买成人票",
      cancelText: "暂不添加"
    }
  },
  methods: {
    setPassengers: function(e) {
      var t = !1,
        a = [];
      e && e.length && (t = !0, e.forEach((function(e, t) {
        a.push({
          name: e.name,
          checked: 1 == e.isChecked,
          idx: t
        })
      }))), this.setData({
        showList: t,
        passengers: a
      })
    },
    chooseItem: function(e) {
      var a = this.data,
        s = a.passengers,
        i = a.beancurdCubePassengers,
        n = e.currentTarget.dataset,
        r = n.index,
        o = n.idx,
        c = !s[r].checked,
        h = function(e, t, a) {
          return t in e ? Object.defineProperty(e, t, {
            value: a,
            enumerable: !0,
            configurable: !0,
            writable: !0
          }) : e[t] = a, e
        }({}, "passengers[" + r + "].checked", c),
        u = i[o];
      if (c) {
        if (this.childModalShow(u, {
            data: h,
            item: u,
            checked: c
          })) return;
        if ("3" == u.pType) return this.tempData = {
          data: h,
          item: u,
          checked: c
        }, void((0, t.getIsEticketStatus)(this.getShelfAll()) ? this.setData({
          isShowStuConfirm: !0,
          studentList: [u]
        }) : this.showStuConfirmPop([u]))
      }
      this.updateCheckStatus({
        data: h,
        item: u,
        checked: c
      })
    },
    updateCheckStatus: function(e) {
      var t = e.data,
        a = e.item,
        s = e.checked;
      this.setData(t), a.isChecked = s ? 1 : 0, this.triggerEvent("updatePassengers", {
        checked: s,
        item: a
      })
    },
    childModalShow: function(t, a) {
      var s = this,
        i = !1,
        n = t.birthday,
        r = void 0 === n ? "" : n,
        o = this.data.planInfo,
        c = [{
          text: "无需购票",
          style: "color: #333",
          fn: function() {
            s.childPopClose()
          }
        }, {
          text: "购买儿童票",
          style: "font-weight: bold",
          fn: function() {
            s.updateCheckStatus(a)
          }
        }],
        h = r ? (0, e.getAgeNumberNew)(t.birthday, o.fromDateTime) : -1,
        u = this.selectComponent("#childModal");
      return 6 > h && (i = !0, u && u.show({
        title: "6周岁以下儿童票规则",
        type: "A",
        isSlot: !0,
        showCross: !1,
        bgCloseFn: function() {
          s.childPopClose()
        },
        button: c
      })), i
    },
    childPopClose: function() {},
    getShelfAll: function() {
      var e = this.data,
        t = e.allAddValue,
        a = e.choosedSeatShelf,
        s = [].concat(function(e) {
          if (Array.isArray(e)) {
            for (var t = 0, a = Array(e.length); t < e.length; t++) a[t] = e[t];
            return a
          }
          return Array.from(e)
        }(t));
      return a.forEach((function(e) {
        e && e.value && e.value.forEach((function(e) {
          e.skuCode && e.num > 0 && s.push(e)
        }))
      })), s
    },
    confirmStu: function() {
      this.setData({
        isShowStuConfirm: !1
      });
      var e = this.tempData,
        t = e.data,
        a = e.item,
        s = e.checked;
      a.buyType = "1", this.updateCheckStatus({
        data: t,
        item: a,
        checked: s
      })
    },
    cancelStu: function() {
      this.setData({
        isShowStuConfirm: !1
      })
    },
    showStuConfirmPop: function(e) {
      var t, a = this,
        s = this.data,
        i = s.transferType,
        n = s.bookType,
        r = ["TT", "TTT"].includes(i);
      t = r && "12306split" == n || !r ? "本订单预计消耗1次优惠次数" : "本订单为联程，预计消耗2次优惠次数";
      var o = this.selectComponent("#stuConfirmPop");
      o && o.init({
        hxTips: t,
        stuList: e,
        leftBtnText: "购买成人票",
        rightBtnText: "购买学生票",
        leftBtnFn: function() {
          var e = a.tempData,
            t = e.data,
            s = e.item,
            i = e.checked;
          s.buyType = "1", a.updateCheckStatus({
            data: t,
            item: s,
            checked: i
          })
        },
        rightBtnFn: function() {
          var e = a.tempData,
            t = e.data,
            s = e.item,
            i = e.checked;
          s.buyType = "3", a.updateCheckStatus({
            data: t,
            item: s,
            checked: i
          })
        }
      }), o && o.show()
    }
  }
});