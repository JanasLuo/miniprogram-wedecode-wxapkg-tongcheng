var e, t = require("../../../../../@babel/runtime/helpers/createForOfIteratorHelper"),
  a = require("../../util/index"),
  i = require("../../../../../util/userInfo.js"),
  o = function() {
    return e = e || require("../../../../home/index/store/index").commonVm
  };
Component({
  options: {
    virtualHost: !0,
    pureDataPattern: /^_/
  },
  properties: {
    visible: {
      type: Boolean,
      observer: function(e) {
        e && this.setData({
          isAnimate: !0
        })
      }
    },
    abKey: {
      type: String,
      value: ""
    },
    abResult: {
      type: String,
      value: ""
    },
    refid: {
      type: String,
      value: "2000257322"
    },
    wxrefid: {
      type: String,
      value: ""
    }
  },
  data: {
    iconUrl: "https://file.40017.cn/touchweixinqq/actMall/equityPoolV2/",
    isAnimate: !1,
    _isLoading: !1,
    nickName: "同程旅行会员",
    avatarUrl: "https://pic5.40017.cn/i/ori/1J7lAzHXIGI.png",
    grade: "",
    gradeName: "",
    gradeStar: 0,
    gradeIcon: "",
    isClickSign: !1,
    trackRefid: "",
    trackPrefix: "",
    couponList: null,
    project: "",
    recommendList: null,
    layoutStyle: "margin: 20rpx 0 0;",
    messageBoxConfig: {
      show: !0,
      messageCategory: "首页半浮层",
      messageOutStyle: "margin:20rpx 0 0;padding:25rpx;",
      messagePath: "page/activetemplate/membercenter/components/equityPoolV2"
    },
    footprintConfig: {
      show: !0,
      hasInterest: !0,
      hasOrder: !1,
      hasData: !0
    }
  },
  pageLifetimes: {
    show: function() {
      console.log("equityPoolV2-show refid", a.vmV2.refid), this.loadData()
    }
  },
  lifetimes: {
    attached: function() {
      console.log("equityPoolV2-attached refid", a.vmV2.refid), a.vmV2.refid = this.data.wxrefid || this.data.refid || "", a.vmV2.prefix = this._initTrackInfo(), this.getUserInfo(), this.loadData()
    },
    ready: function() {
      console.log("equityPoolV2-ready")
    },
    detached: function() {
      console.log("equityPoolV2-detached")
    }
  },
  methods: {
    onTouchMove: function() {
      return !1
    },
    close: function() {
      var e = this;
      console.log("equityPoolV2-close"), this.setData({
        isAnimate: !1
      }), setTimeout((function() {
        e.setData({
          visible: !1
        })
      }), 195)
    },
    onUser: function() {
      o().navigateTo("/page/activetemplate/membercenter/home/index?wxrefid=2000257245"), a.vmV2.evEPV2("用户信息", "", "点击")
    },
    doSign: function() {
      o().navigateTo("/page/AC/sign/msindex/msindex?wxrefid=2000642057"), this.setData({
        isClickSign: !0
      }), a.vmV2.isClickSign = !0, a.vmV2.evEPV2("签到", "", "点击")
    },
    _getData: function(e, t) {
      var a, i;
      return 200 == (null == e || null === (a = e.Data) || void 0 === a || null === (i = a[t]) || void 0 === i ? void 0 : i[t + "__code"]) && e.Data[t]
    },
    _initTrackInfo: function(e) {
      var t = (null == e ? void 0 : e.gradeStar) || this.data.gradeStar,
        i = "会员等级[".concat((null == e ? void 0 : e.gradeName) || this.data.gradeName).concat(t ? "".concat(t, "星") : "", "]^实验号[").concat(this.data.abKey, "]^实验组[").concat(this.data.abResult, "]");
      return this.setData({
        trackPrefix: i,
        trackRefid: a.vmV2.refid
      }), i
    },
    loadData: function() {
      var e = this;
      this.data._isLoading || (this.data._isLoading = !0, i.getUnionid((function(i, n, r, s) {
        o().ajax4({
          alone: !0,
          url: "".concat(a.vmV2.apiUrl, "/homemarketapi/aggregator/index"),
          apis: [{
            method: "membergrade"
          }, {
            method: "logolhfrecommend"
          }, {
            method: "logolhfcouponlist",
            data: {
              osType: wx.tcUtil.getSystemInfoSync().platform
            }
          }],
          timeout: 6e3,
          success: function(i) {
            var o = i.data;
            e.data._isLoading = !1;
            var n = e._getData(o, "membergrade"),
              r = e._getData(o, "logolhfcouponlist"),
              s = e._getData(o, "logolhfrecommend"),
              c = {
                isClickSign: a.vmV2.isClickSign
              };
            if (n && +n.grade) {
              c.grade = n.grade || "1", c.gradeName = n.gradeName || "", c.gradeStar = n.gradeStar || 0;
              var l = "";
              n.isVvip ? (c.grade = "5", c.gradeName = "黑卡") : 4 == c.grade && !n.isExperienceCard && c.gradeStar > 0 && c.gradeStar <= 6 && (l = "_s".concat(c.gradeStar)), c.gradeIcon = "".concat(e.data.iconUrl, "v").concat(c.grade).concat(l, ".png"), a.vmV2.prefix = e._initTrackInfo(c)
            } else e.data.grade || (0, a.showToast)("网络异常，请稍后再试~");
            if (a.vmV2.evEPV2("用户信息", "", "曝光"), a.vmV2.evEPV2("签到", "", "曝光"), c.couponList = (null == r ? void 0 : r.list) || [], r) switch (r.project) {
              case "flight":
                c.project = "机票";
                break;
              case "train":
                c.project = "火车票";
                break;
              case "hotel":
                c.project = "酒店"
            }
            if (s) {
              var d, g, u, f = [];
              if (null !== (d = s.train) && void 0 !== d && d.length) {
                var h, m = t(s.train);
                try {
                  for (m.s(); !(h = m.n()).done;) {
                    var v = h.value;
                    v.project = "火车票", f.push(v)
                  }
                } catch (e) {
                  m.e(e)
                } finally {
                  m.f()
                }
              }
              if (null !== (g = s.flight) && void 0 !== g && g.length) {
                var p, y = t(s.flight);
                try {
                  for (y.s(); !(p = y.n()).done;) {
                    var V = p.value;
                    V.project = "机票", f.push(V)
                  }
                } catch (e) {
                  y.e(e)
                } finally {
                  y.f()
                }
              }
              if (null !== (u = s.hotel) && void 0 !== u && u.length) {
                var S, x = t(s.hotel);
                try {
                  for (x.s(); !(S = x.n()).done;) {
                    var D = S.value;
                    D.project = "酒店", +D.orgPrice > +D.price && (D.showOrgPrice = !0), f.push(D)
                  }
                } catch (e) {
                  x.e(e)
                } finally {
                  x.f()
                }
              }
              c.recommendList = f
            } else c.recommendList = [];
            e.setData(c)
          },
          fail: function(t) {
            e.data._isLoading = !1, console.log(t), e.data.grade || (0, a.showToast)("网络异常，请稍后再试~")
          }
        })
      })))
    },
    getUserInfo: function() {
      var e = this;
      i.getUserInfo1((function(t) {
        e.setData({
          nickName: t.nickName || "同程旅行会员",
          avatarUrl: t.avatarUrl || "https://pic5.40017.cn/i/ori/1J7lAzHXIGI.png"
        })
      }), (function() {}))
    },
    onFootprintsShow: function(e) {
      console.log("onFootprintsShow", e), this.setData({
        "footprintConfig.hasData": e.detail.show
      })
    },
    onCountdownFinish: function(e) {
      var t = this;
      console.log("equityPoolV2 倒计时结束回调", e), setTimeout((function() {
        t.loadData()
      }), 1e3)
    }
  }
});