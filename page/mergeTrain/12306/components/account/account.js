var e, t = require("../../../../mergeTraincommon/new/script/reqService"),
  r = (e = t) && e.__esModule ? e : {
    default: e
  },
  o = require("../../../../mergeTraincommon/new/script/api"),
  n = require("../../../../mergeTraincommon/script/tUtil.js"),
  a = require("../../../../mergeTraincommon/script/user.js");
Component({
  properties: {
    showHistoryBottom: Boolean,
    history: {
      type: Array,
      value: [],
      observer: function(e, t, r) {}
    }
  },
  data: {
    selected: !1,
    dIndex: null
  },
  methods: {
    addAccount: function(e) {
      this.triggerEvent("addAccount")
    },
    deleteAccount: function() {
      this.setData({
        selected: !0
      })
    },
    removePassenger: function(e, t) {
      var i = this;
      n.showLoading(), r.default.apiPost(o.apiList.relationDelete, {
        username: t.userName
      }).then((function(r) {
        n.hideLoading(), r && r.success ? (i.data.history[e].isdeleted = !0, i.setData({
          history: i.data.history
        }), setTimeout((function() {
          var r = i.data.history || [];
          if (r.splice(e, 1), r.length && a.getTrainLogged() && a.getTrainUser()) {
            var o = !0,
              n = !1,
              s = void 0;
            try {
              for (var c, u = r[Symbol.iterator](); !(o = (c = u.next()).done); o = !0) {
                var l = c.value;
                if (l.userName == a.getTrainUser().username) {
                  l.cur = !0;
                  break
                }
              }
            } catch (e) {
              n = !0, s = e
            } finally {
              try {
                !o && u.return && u.return()
              } finally {
                if (n) throw s
              }
            }
          }
          i.data.showHistoryBottom || 1 != r.length || i.setData({
            selected: !1
          }), i.setData({
            history: r
          }), i.triggerEvent("removePassenger", {
            userName: t.userName,
            history: r
          })
        }), 500)) : n.showToast("删除失败，请重试")
      }))
    },
    quxiao: function() {
      this.setData({
        selected: !1
      })
    },
    showRemove: function(e) {
      var t = e.currentTarget.dataset,
        r = this;
      wx.showModal({
        title: "",
        content: "确定删除账号\n" + t.item.userName + "吗?",
        confirmText: "确定",
        cancelText: "取消",
        confirmColor: "#00C777",
        cancelColor: "#333333",
        success: function(e) {
          e.confirm ? r.removePassenger(t.dindex, t.item) : e.cancel && console.log("用户点击取消")
        }
      })
    },
    toggleAccount: function(e) {
      this.data.selected || this.triggerEvent("toggleAccount", {
        info: e.currentTarget.dataset.info
      })
    },
    cancel: function() {
      this.setData({
        selected: !1,
        dIndex: null
      })
    }
  },
  attached: function() {}
});