var e = require("../../../util/index"),
  t = e.ajax,
  a = e.go,
  i = e.showToast,
  o = e.vmV3;
Component({
  properties: {},
  data: {
    list: null,
    receiveNum: 0,
    showRule: !1,
    ruleText: null,
    _isFirst: !0,
    _isDoing: !1
  },
  lifetimes: {
    attached: function() {
      this.getModuleList()
    }
  },
  methods: {
    onPageShow: function() {
      console.log("memberUpFreq-onPageShow-coupon"), this.data._isFirst || this.getModuleList()
    },
    getModuleList: function() {
      var e = this;
      t({
        url: "couponcenter/moduleList",
        method: "post",
        data: {}
      }).then((function(t) {
        var a, i, n, c, s, r = t.data || {};
        if (200 == r.code && (null === (a = r.data) || void 0 === a || null === (i = a.couponList) || void 0 === i ? void 0 : i.length) > 0) {
          e.setData({
            receiveNum: r.data.receiveNum > 0 ? r.data.receiveNum : 0,
            list: r.data.couponList
          });
          for (var u = 0; u < r.data.couponList.length; u++) {
            var d = r.data.couponList[u];
            o.evFreq("券模块", "曝光^券类型：".concat(d.currentType, "^券金额：").concat(d.marketPrice), "曝光")
          }
        } else 200 != r.code || (null === (n = r.data) || void 0 === n ? void 0 : n.couponList) && 0 != (null === (c = r.data) || void 0 === c || null === (s = c.couponList) || void 0 === s ? void 0 : s.length) || e.setData({
          list: null
        })
      })).finally((function() {
        e.setData({
          _isFirst: !1
        })
      }))
    },
    getModuleReceive: function(e) {
      var a = this;
      if (!this.data._isDoing) {
        this.setData({
          _isDoing: !0
        });
        var n = "";
        t({
          url: "couponcenter/moduleReceive",
          method: "post",
          data: {
            resGuid: e.resGuid,
            prizeId: e.prizeId
          }
        }).then((function(e) {
          var t = e.data || {};
          200 == t.code && t.data ? (i("领取成功"), a.getModuleList()) : n = t.msg || "领取失败，请稍后再试"
        })).catch((function() {
          n = "领取失败，请稍后再试"
        })).finally((function() {
          n && i(n), o.evFreq("券模块", "点击：去领取_".concat(n || "成功", "^券类型：").concat(e.currentType, "^券金额：").concat(e.marketPrice), "点击"), a.setData({
            _isDoing: !1
          })
        }))
      }
    },
    clickButton: function(e) {
      var t = e.currentTarget.dataset.item;
      if (o.evFreq("券模块", "点击：".concat(0 == t.state ? "去领取" : "去使用", "^券类型：").concat(t.currentType, "^券金额：").concat(t.marketPrice), "点击"), 0 != t.state) {
        var i = this.getResInfo(t.resType).tabId;
        a("/page/home/index/index?wxrefid=".concat(o.wxrefid).concat(i >= 0 ? "&tab=" + i : ""))
      } else this.getModuleReceive(t)
    },
    clickRule: function(e) {
      var t = e.currentTarget.dataset.item;
      this.getModuleDetail(t)
    },
    getModuleDetail: function(e) {
      var a = this;
      this.data._isDoing || (this.setData({
        _isDoing: !0
      }), t({
        url: "couponcenter/moduleDetail",
        method: "post",
        data: {
          resGuid: e.resGuid,
          prizeId: e.prizeId
        }
      }).then((function(e) {
        var t, i, o = e.data || {};
        200 == o.code && (null === (t = o.data) || void 0 === t || null === (i = t.dynamicDto) || void 0 === i ? void 0 : i.useDesc) && a.setData({
          showRule: !0,
          ruleText: o.data.dynamicDto.useDesc
        })
      })).finally((function() {
        a.setData({
          _isDoing: !1
        })
      })))
    },
    getResInfo: function(e) {
      var t = -1;
      switch (e) {
        case 110:
        case 133:
          t = 3;
          break;
        case 109:
        case 131:
          t = 1;
          break;
        case 108:
          t = 0;
          break;
        case 112:
          t = 33;
          break;
        case 113:
          t = 2;
          break;
        case 111:
          t = 24;
          break;
        case 132:
          t = 5;
          break;
        case 134:
          t = 6
      }
      return {
        tabId: t,
        resName: ""
      }
    }
  }
});