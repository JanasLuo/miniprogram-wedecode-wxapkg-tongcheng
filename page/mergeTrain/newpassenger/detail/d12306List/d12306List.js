var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");
var t, n = require("../../../../mergeTraincommon/new/script/reqService.js"),
  r = (t = n) && t.__esModule ? t : {
    default: t
  },
  s = require("../../../../mergeTraincommon/new/script/api.js"),
  i = require("../../common/np"),
  a = require("../../../../mergeTraincommon/script/tUtil.js");
require("../../../../../util/regenerator-runtime.js");
Component({
  properties: {},
  data: {
    checkedIndex: -1,
    list: []
  },
  methods: {
    init: function(t, n) {
      var o = this;
      return function(e) {
        return function() {
          var t = e.apply(this, arguments);
          return new Promise((function(e, n) {
            return function r(s, i) {
              try {
                var a = t[s](i),
                  o = a.value
              } catch (e) {
                return void n(e)
              }
              return a.done ? void e(o) : Promise.resolve(o).then((function(e) {
                r("next", e)
              }), (function(e) {
                r("throw", e)
              }))
            }("next")
          }))
        }
      }(e().mark((function c() {
        var u, d, h, l, p;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (o.delFn = n, !o.data.list.length) {
                e.next = 5;
                break
              }
              return o.showListPop(), a.hideLoading(), e.abrupt("return");
            case 5:
              return u = {
                username: t,
                real: 1
              }, e.next = 8, r.default.apiPost(s.apiList.passengerList, u);
            case 8:
              d = e.sent, a.hideLoading(), (h = (d || {}).passengerList) && h.length ? (l = [], p = null, h.forEach((function(e) {
                e.showCtype = i.kyCertTypes[e.cardType], e.showStatus = o.get12306CheckStatus(e.status), e.cardNoEn = o.getCardNoEn(e.cardNo), e.isOwner ? p = e : l.push(e)
              })), l.sort((function(e, t) {
                return e.status - t.status
              })), p && l.push(p), o.setData({
                list: l
              }), o.showListPop()) : a.showAlert("您的12306常旅数量已达上限");
            case 12:
            case "end":
              return e.stop()
          }
        }), c, o)
      })))()
    },
    get12306CheckStatus: function(e) {
      var t;
      switch (e) {
        case -1:
          t = "未通过";
          break;
        case 0:
          t = "待核验";
          break;
        default:
          t = ""
      }
      return t
    },
    getCardNoEn: function(e) {
      if (e && e.length) {
        for (var t = e[0], n = e[e.length - 1], r = "", s = 1; s < e.length - 1; s++) r += "*";
        return "" + t + r + n
      }
      return e
    },
    showListPop: function() {
      var e = this; - 1 != this.data.checkedIndex && this.setData({
        checkedIndex: -1
      });
      var t = this.selectComponent("#pList");
      t && t.setConfig({
        title: "温馨提示",
        closeFn: function() {},
        buttons: [{
          txt: "确认删除",
          fn: function() {
            if (-1 == e.data.checkedIndex) return a.showToast("请选择一个乘客"), !1;
            var t = e.data.list[e.data.checkedIndex];
            return t.fromSource = "deleteModal", e.delFn(t), !1
          },
          exefn: !0
        }]
      }).show()
    },
    checkItem: function(e) {
      var t = e.currentTarget.dataset.index;
      return this.data.list[t].isOwner ? void a.showToast("因12306限制，不支持删除账号所属人") : void this.setData({
        checkedIndex: t
      })
    },
    deleteSuccess: function() {
      var e = this.selectComponent("#pList");
      e && e.hide(), this.data.list.splice(this.data.checkedIndex, 1), this.setData({
        list: this.data.list
      })
    }
  }
});