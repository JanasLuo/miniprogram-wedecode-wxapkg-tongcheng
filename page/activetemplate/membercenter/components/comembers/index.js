var t = require("../../../../../@babel/runtime/helpers/toConsumableArray"),
  e = require("../../util/index");
Component({
  options: {
    pureDataPattern: /^_/
  },
  properties: {
    adlist: {
      type: Array,
      value: null
    },
    refid: {
      type: String,
      value: null
    }
  },
  data: {
    isFirst: !0,
    list: null,
    _cardList: null,
    _recoList: null
  },
  pageLifetimes: {
    show: function() {
      this.data.isFirst || this.getList()
    }
  },
  lifetimes: {
    attached: function() {
      this.getList()
    },
    ready: function() {},
    detached: function() {}
  },
  methods: {
    getList: function() {
      var a = this;
      !this.data.adlist || this.data.adlist.length <= 0 || Promise.all([this.getCardList(), this.getRecoList()]).then((function(i) {
        e.vm.ev("新联名会员", "", "显示");
        var r = a.data._recoList || [];
        r && r.length && r.forEach((function(t) {
          t.nativeRecom = !0
        }));
        var n = a.data._cardList || [];
        n && n.length && (n = n.filter((function(t) {
          return 1 == t.cardStatus && 1 != t.companyType
        })));
        var s = [].concat(t(r), t(n));
        a.setData({
          isFirst: !1,
          list: s
        })
      }))
    },
    getCardList: function() {
      var t = this;
      return new Promise((function(a, i) {
        (0, e.ajax)({
          url: "/memberexchange/cardList",
          method: "post",
          data: {
            companyType: 0
          }
        }).then((function(e) {
          var i = e.data || {};
          200 == i.code && i.data && t.setData({
            _cardList: i.data.cardList
          }), a && a(e)
        })).catch((function(t) {
          a && a()
        }))
      }))
    },
    getRecoList: function() {
      var t = this;
      return new Promise((function(a, i) {
        (0, e.ajax)({
          url: "/memberexchange/recommendCardList",
          method: "post",
          data: {
            companyType: 0
          }
        }).then((function(e) {
          var i = e.data || {};
          200 == i.code && i.data && t.setData({
            _recoList: i.data.cardList
          }), a && a(e)
        })).catch((function(t) {
          a && a()
        }))
      }))
    },
    goAllComembers: function() {
      var t = this.data.adlist[0];
      (0, e.go)(t.jumpUrl), e.vm.ev("新联名会员^全部", "", "点击")
    },
    goCard: function(t) {
      var a = t.currentTarget.dataset.item;
      if (e.vm.ev("新联名会员^卡片", "专区项目名称：".concat(a.title || a.companyName), "点击"), a.redirectUrl)(0, e.go)(a.redirectUrl);
      else {
        var i = (0, e.getRefidFromLink)(this.data.adlist[0].jumpUrl),
          r = "https://wx.17u.cn/wxmembercenterh5/html/max/comembers/detail?cpIdent=".concat(a.companyIdent).concat(i ? "&refid=" + i : "");
        (0, e.go)(r)
      }
    }
  }
});