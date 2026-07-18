var e = require("../../../../../../@babel/runtime/helpers/createForOfIteratorHelper"),
  t = require("../../../util/index"),
  a = t.go,
  r = t.vm,
  i = t.replaceOrAddRefid,
  n = t.addParamToH5UrlInWebview;
Component({
  options: {
    virtualHost: !0,
    pureDataPattern: /^_/
  },
  properties: {
    allCategoryWelfares: {
      type: Object,
      value: {}
    },
    memberInfo: {
      type: Object,
      value: {}
    },
    mixMember: {
      type: Object,
      value: {}
    },
    authInfo: {
      type: Object,
      value: {}
    },
    recordCount: {
      type: Number,
      value: 0
    },
    allUrlObj: {
      type: Object,
      value: {}
    },
    isStyleV2: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    refid: "",
    iconUrl: "https://file.40017.cn/touchweixinqq/wxapp/img/membermax/home/",
    currentSwiperIndex: 0,
    defaultSwiperIndex: 0,
    starBusinessCarriersLength: 0,
    threeAuthUrl: null,
    twoAuthUrl: null,
    hasAllCategoryWelfares: !1,
    categoryWelfares: null,
    topList: [],
    experience: !1,
    currentCWList: [],
    domQueryFun: null,
    showPlatinumStarsDescPopup: !0,
    showAtOnce: !0,
    _swiperChanging: !1
  },
  lifetimes: {
    attached: function() {
      this.data.memberInfo, this._initData(!0), this.setData({
        domQueryFun: this.createSelectorQuery,
        refid: r.wxrefid,
        headFile: this.data.isStyleV2 ? "head3" : "head2"
      })
    }
  },
  observers: {
    "memberInfo, allCategoryWelfares": function() {
      this._initData()
    },
    "mixMember, recordCount": function() {
      this.setData({
        topList: this._calcTopList(this.data.memberInfo, this.data.mixMember)
      })
    }
  },
  methods: {
    _initData: function(e) {
      var t, a, i = this.data.memberInfo || {},
        n = i.businessCarriers || [],
        l = n[i.grade - 1] || {},
        s = this.data.mixMember || {};
      r.ev("会员卡片", "里程".concat(null == i || null === (t = i.mileageInfo) || void 0 === t ? void 0 : t.balance, "^等级分").concat(null == i ? void 0 : i.gradeScore), "显示");
      var u = n.findIndex((function(e) {
          return (null == e ? void 0 : e.relId) === (null == l ? void 0 : l.relId)
        })),
        o = u >= 0 ? u : 0,
        d = e || !e && o != this.data.defaultSwiperIndex ? o : this.data.currentSwiperIndex,
        c = this._calcThreeAuthUrl(i, d, o),
        h = this._calcTwoAuthUrl(i, d, o),
        f = i.starBusinessCarriers || [],
        m = this._calcTopList(i, s),
        v = (null === (a = this.data.allCategoryWelfares) || void 0 === a ? void 0 : a[d]) || null,
        p = this._calcCurrentCWList(v),
        g = !(null == v || !v.experience);
      this.setData({
        starBusinessCarriersLength: f.length,
        currentSwiperIndex: d,
        defaultSwiperIndex: o,
        threeAuthUrl: c,
        twoAuthUrl: h,
        hasAllCategoryWelfares: Object.keys(this.data.allCategoryWelfares || {}).length > 0,
        categoryWelfares: v,
        experience: g,
        currentCWList: p,
        topList: m
      })
    },
    _calcThreeAuthUrl: function(e, t, a) {
      var r, i = null === (r = (e.businessCarriers || [])[t]) || void 0 === r ? void 0 : r.threeAuthUrl;
      return i && t <= a ? i : null
    },
    _calcTwoAuthUrl: function(e, t, a) {
      var r, i, n = e.businessCarriers || [],
        l = null === (r = n[t]) || void 0 === r ? void 0 : r.twoAuthUrl;
      return (null === (i = n[t]) || void 0 === i ? void 0 : i.threeAuthUrl) && t > a ? l || this._getRealNameLink() : l || null
    },
    _getRealNameLink: function() {
      return "/page/common/realname/index"
    },
    onSwiperChange: function(e) {
      if (("touch" === e.detail.source || "autoplay" === e.detail.source) && !this.data._swiperChanging) {
        var t = e.detail.current;
        this._onIndexChange(t)
      }
    },
    _onIndexChange: function(e) {
      var t, a;
      if (e !== this.data.currentSwiperIndex) {
        this.setData({
          _swiperChanging: !0
        });
        var i = this.data.memberInfo || {},
          n = this.data.authInfo || {},
          l = this.data;
        r.ev("会员等级^会员头部^实名入口", "实名状态：" + (null != n && n.auth && l.threeAuthUrl || null != n && n.realNo && l.twoAuthUrl ? "已实名" : "未实名"), "显示"), r.ev("会员卡片^切换等级", "等级会员切换后等级：".concat(e + 1), "切换"), r.ev("会员头部^切换等级", "等级会员切换后等级：".concat(null === (t = i.businessCarriers[e]) || void 0 === t ? void 0 : t.name), "切换");
        var s = (null === (a = this.data.allCategoryWelfares) || void 0 === a ? void 0 : a[e]) || {},
          u = this._calcCurrentCWList(s),
          o = !!s.experience;
        this.setData({
          currentSwiperIndex: e,
          categoryWelfares: s,
          threeAuthUrl: this._calcThreeAuthUrl(this.data.memberInfo || {}, e, this.data.defaultSwiperIndex),
          twoAuthUrl: this._calcTwoAuthUrl(this.data.memberInfo || {}, e, this.data.defaultSwiperIndex),
          experience: o,
          currentCWList: u,
          _swiperChanging: !1
        }), this.triggerEvent("indexChange", {
          index: e,
          defaultIndex: this.data.defaultSwiperIndex
        })
      }
    },
    changeVip: function(e) {
      var t = e.currentTarget.dataset.index;
      t !== this.data.currentSwiperIndex && (this.data._swiperChanging || this._onIndexChange(t))
    },
    clickRealName: function() {
      var e = this.data.authInfo || {},
        t = this.data;
      r.ev("会员等级^会员头部^实名入口", "实名状态：" + (null != e && e.auth && t.threeAuthUrl || null != e && e.realNo && t.twoAuthUrl ? "已实名" : "未实名"), "点击");
      var i = this.data.threeAuthUrl;
      if (i) a(i);
      else {
        var n = this.data.twoAuthUrl;
        a(n)
      }
    },
    clickStars: function() {
      this.setData({
        showAtOnce: !1,
        showPlatinumStarsDescPopup: !0
      }), r.ev("星级介绍入口", "", "点击")
    },
    defaultImgLoaded: function(e) {},
    _calcTopList: function(e, t) {
      var a = [],
        r = e.mileageInfo || {};
      a.push({
        type: 0,
        name: "等级分",
        num: this.data.memberInfo.gradeScore || 0,
        cardIcons: null
      }), a.push({
        type: 1,
        name: "里程积分",
        num: r.balance || 0,
        cardIcons: null
      }), a.push({
        type: 2,
        name: "已领福利",
        num: this.data.recordCount,
        cardIcons: null
      });
      var i = (null == t ? void 0 : t.cardIcons) || [];
      return a.push({
        type: 3,
        name: "我的卡包",
        num: (null == t ? void 0 : t.cardCount) || 0,
        cardIcons: i.length ? i : null
      }), a
    },
    _calcCurrentCWList: function(t) {
      var a = t.welfares || [],
        r = t.curatedWelfares || [];
      return r && r.length && a.forEach((function(t) {
        var a, i = e(r);
        try {
          for (i.s(); !(a = i.n()).done;) {
            if (a.value.uuid === t.uuid) {
              t.nativeIsCurated = 1;
              break
            }
          }
        } catch (e) {
          i.e(e)
        } finally {
          i.f()
        }
      })), a = a.filter((function(e) {
        return 1 !== e.nativeIsCurated
      })).slice(0, 10) || []
    },
    jump: function(e) {
      var t = e.currentTarget.dataset.type,
        n = this.data.allUrlObj || {},
        l = this.data.mixMember || {};
      if (0 === t) r.ev("会员卡片^等级入口", "", "点击"), r.ev("等级分规则", "", ""), r.ev("会员卡片^等级分入口", "", ""), a(i(n.gradeScoreUrl, r.wxrefid));
      else if (1 === t) r.ev("里程余额", "", ""), r.ev("里程兑权益^里程入口", "", "点击"), a("/page/home/mallassist/mallhome/mall?wxrefid=1937365873&needBack=1");
      else if (2 === t) r.ev("已领权益跳转入口", "", ""), a(i(n.welfareRecordUrl, r.wxrefid));
      else if (3 === t) {
        r.ev("我的卡包入口", "", "");
        var s = l.cardPackageLinkUrl || "https://wx.17u.cn/wxmembercenterh5/html/max/center/cards?from=1";
        a(i(s, r.wxrefid))
      } else if (4 === t) {
        var u;
        r.ev("我的勋章入口", "", "点击");
        var o = null === (u = l.medalMemberInfo) || void 0 === u ? void 0 : u.url;
        a(i(o, r.wxrefid))
      }
    },
    goEquityList: function() {
      var e = n(this.data.allUrlObj.welfareAllUrl, {
        businessCode: this.data.memberInfo.businessCarriers[this.data.currentSwiperIndex].businessCarrierCode
      });
      a(i(e, r.wxrefid)), r.ev("全部会员权益入口", "", "")
    },
    goEquityDetail: function(e) {
      var t = e.currentTarget.dataset.item;
      if (t)
        if ("全部权益" !== t.mainTitle) {
          var l = n(this.data.allUrlObj.resourceInfoUrl, {
            welfareUuid: t.uuid
          });
          a(i(l, r.wxrefid));
          try {
            var s, u = (null === (s = this.data.memberInfo.businessCarriers[this.data.currentSwiperIndex]) || void 0 === s ? void 0 : s.relId) || "",
              o = t.locked ? "待解锁" : "已拥有";
            r.ev("会员权益", "等级会员切换后等级：".concat(u, "^权益：").concat(t.uuid, "_").concat(t.mainTitle, "^权益状态：").concat(o), "点击"), r.ev("会员权益", "等级会员切换后等级：".concat(this.data.categoryWelfares.businessCarrieName, "^权益：").concat(t.mainTitle, "^权益状态：").concat(t.locked), "")
          } catch (e) {}
        } else this.goEquityList()
    }
  }
});