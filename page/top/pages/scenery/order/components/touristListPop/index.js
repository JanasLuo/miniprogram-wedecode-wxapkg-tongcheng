var t = require("../../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
require("../../../../../../../@babel/runtime/helpers/Arrayincludes");
var i = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var i = arguments[e];
      for (var s in i) Object.prototype.hasOwnProperty.call(i, s) && (t[s] = i[s])
    }
    return t
  },
  s = require("../../../../../utils/proxy"),
  r = require("../../common/tourist"),
  n = require("../../../../../track/eventTrack"),
  o = e(require("../../../../../utils/api")),
  a = e(require("../../../../../behaviors/modalBehavior"));
wx.tn.regeneratorRuntime;
(0, s.$Component)({
  behaviors: [a.default],
  properties: {
    touristsList: {
      type: Array,
      value: [],
      observer: function(t) {
        this.initFn()
      }
    },
    touristsPop: {
      type: Object,
      value: {}
    }
  },
  data: {
    needBottomSafeArea: !1,
    selectedTouristIds: [],
    remainingSelectedPeopleCount: 0,
    showTouristList: [],
    swipeStates: {},
    tipsPop: {
      show: !1,
      title: {
        text: "",
        color: ""
      },
      content: [{
        text: "",
        color: ""
      }],
      confirmButtom: "",
      cancelButtom: "",
      submitFn: function() {},
      cancelFn: function() {}
    }
  },
  currentSwipeId: null,
  startX: 0,
  lifetimes: {
    attached: function() {
      this.handleNeedBottomSafeArea()
    }
  },
  methods: {
    initFn: function() {
      var t = this.data,
        e = t.touristsPop,
        i = t.touristsList,
        s = e || {},
        r = s.needSelectTouristCount,
        n = s.selectedTouristIdList;
      this.setData({
        selectedTouristIds: n || [],
        remainingSelectedPeopleCount: (r || 0) - ((n || []).length || 0)
      }), this.handleTouristList(i)
    },
    closeTouristsListPop: function() {
      this.triggerEvent("closeTouristsListPop", {
        type: "list"
      })
    },
    handleNeedBottomSafeArea: function() {
      var t = this.data.touristsPop.needSelectTouristCount;
      this.setData({
        needBottomSafeArea: t > 1
      })
    },
    handleNeedSelectTouristCount: function() {
      var t = this.data,
        e = t.touristsPop,
        i = t.selectedTouristIds,
        s = e.needSelectTouristCount;
      this.setData({
        remainingSelectedPeopleCount: s - (i.length || 0)
      })
    },
    handleTouristList: function(t) {
      var e = this.data,
        s = e.touristsPop,
        n = e.selectedTouristIds,
        o = s.disableSelectedTouristIdList,
        a = s.policyTouristsItem,
        u = a.needPhone,
        d = a.phoneType,
        c = t.map((function(t) {
          var e = n && n.includes(t.id),
            s = o && o.includes(t.id),
            a = "";
          u && (t.mobile ? a = (0, r.certificateToPrivacy)(t.mobile, 0) : t.overSeasMobilephone && 2 !== d && (a = (0, r.certificateToPrivacy)(t.overSeasMobilephone, 2)));
          var c = (t.showCardList || []).map((function(t) {
            return i({}, t, {
              certTypeName: r.CertificateTypeId[t.certType] && r.CertificateTypeId[t.certType].name || "",
              starShowCardNo: (0, r.certificateToPrivacy)(t.certNo, t.certType)
            })
          }));
          return i({}, t, {
            isSelected: e,
            isDisabled: s,
            starShowPhone: a,
            starShowCardList: c
          })
        }));
      this.setData({
        showTouristList: c
      })
    },
    showToast: function(t) {
      var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
      this.showCustomToast({
        title: t,
        duration: e
      })
    },
    handleSelected: function(t) {
      var e = this,
        i = t.currentTarget.dataset,
        s = i.item,
        r = i.index,
        o = this.data,
        a = o.showTouristList,
        u = void 0 === a ? [] : a,
        d = o.selectedTouristIds,
        c = void 0 === d ? [] : d,
        l = o.touristsPop,
        h = o.touristsList,
        p = void 0 === h ? [] : h,
        f = l.disableSelectedTouristIdList,
        S = s;
      if (n.EventTrack.track(100457, {
          type: "选择",
          touristNum: p.length,
          clickIndex: r
        }), f && f.includes(S.id)) this.showToast("游客已选中");
      else if (S.limitContent && "学信未认证" !== S.limitContent) "信息缺失" === S.limitSubContent ? this.triggerEvent("openEditPop", {
        type: "edit",
        touristItem: S
      }) : this.setData({
        tipsPop: {
          show: !0,
          title: {
            text: S.limitSubContent,
            color: "#333"
          },
          content: [{
            text: S.tips || S.limitContent,
            color: "#333"
          }],
          confirmButtom: "我知道了",
          cancelButtom: "修改游客信息",
          submitFn: function() {},
          cancelFn: function() {
            e.triggerEvent("openEditPop", {
              type: "edit",
              touristItem: S
            })
          }
        }
      });
      else if (1 !== l.needSelectTouristCount) {
        var T = c.findIndex((function(t) {
            return t === S.id
          })),
          v = u.findIndex((function(t) {
            return t.id === S.id
          }));
        if (T >= 0) c.splice(T, 1), u[v] && (u[v].isSelected = !1);
        else {
          if (l.needSelectTouristCount && c.length >= l.needSelectTouristCount) return void this.showToast("您只需选择" + l.needSelectTouristCount + "位游客");
          c.push(S.id), u[v] && (u[v].isSelected = !0)
        }
        this.setData({
          selectedTouristIds: c,
          remainingSelectedPeopleCount: l.needSelectTouristCount - c.length,
          showTouristList: u
        }), this.handleNeedSelectTouristCount()
      } else this.triggerEvent("handleSelected", {
        selectedTouristIds: [S.id],
        disableSelectedTouristIds: f
      })
    },
    openEditPop: function(t) {
      var e = t.currentTarget.dataset,
        i = e.item,
        s = e.index;
      n.EventTrack.track(100457, {
        type: "编辑",
        touristNum: this.data.touristsList.length,
        clickIndex: s
      }), this.triggerEvent("openEditPop", {
        type: "edit",
        touristItem: i
      })
    },
    handleSubmit: function() {
      var t = this.data,
        e = t.selectedTouristIds,
        i = t.touristsPop,
        s = void 0 === i ? {} : i,
        r = t.remainingSelectedPeopleCount,
        n = s.disableSelectedTouristIdList;
      if (r > 0) this.showToast("您还需选择" + r + "位游客");
      else {
        var o = e.filter((function(t) {
          return !n.includes(t)
        }));
        this.triggerEvent("handleSelected", {
          selectedTouristIds: o,
          disableSelectedTouristIds: n
        })
      }
    },
    openAddPop: function() {
      n.EventTrack.track(100457, {
        type: "新增游客",
        touristNum: this.data.touristsList.length,
        clickIndex: 0
      }), this.triggerEvent("openAddTouristPop", {
        type: "add",
        touristsPop: this.data.touristsPop
      })
    },
    handleDelete: function(e) {
      var i = this,
        s = e.currentTarget.dataset,
        r = s.id,
        a = s.index;
      this.showCustomModal({
        title: "提示",
        content: "确认删除该游客信息？",
        success: function() {
          var e = function(t) {
            return function() {
              var e = t.apply(this, arguments);
              return new Promise((function(t, i) {
                return function s(r, n) {
                  try {
                    var o = e[r](n),
                      a = o.value
                  } catch (t) {
                    return void i(t)
                  }
                  return o.done ? void t(a) : Promise.resolve(a).then((function(t) {
                    s("next", t)
                  }), (function(t) {
                    s("throw", t)
                  }))
                }("next")
              }))
            }
          }(t().mark((function e(s) {
            var u, d, c, l, h, p, f, S, T, v;
            return t().wrap((function(t) {
              for (;;) switch (t.prev = t.next) {
                case 0:
                  if (!s.confirm) {
                    t.next = 10;
                    break
                  }
                  return u = i.data, d = u.selectedTouristIds, c = u.touristsPop, l = u.swipeStates, h = u.showTouristList, p = u.touristsList, f = c.unionId, S = c.openId, n.EventTrack.track(100457, {
                    type: "删除",
                    touristNum: p.length,
                    clickIndex: a
                  }), t.next = 6, o.default.delTouristInfoPost({
                    params: {
                      id: r,
                      unionId: f,
                      openId: S
                    }
                  });
                case 6:
                  (T = t.sent) && 200 === T.StateCode ? ((v = d.findIndex((function(t) {
                    return t === r
                  }))) >= 0 && d.splice(v, 1), h = h.filter((function(t) {
                    return t.id !== r
                  })) || [], l[r] && delete l[r], i.setData({
                    swipeStates: l,
                    showTouristList: h,
                    selectedTouristIds: d
                  }, (function() {
                    i.handleNeedSelectTouristCount()
                  })), i.triggerEvent("handleDeleteTourist", {
                    id: r
                  })) : (i.showToast(T && T.errMsg || "删除失败"), i.resetSwipe(r)), t.next = 11;
                  break;
                case 10:
                  s.cancel;
                case 11:
                case "end":
                  return t.stop()
              }
            }), e, i)
          })));
          return function(t) {
            return e.apply(this, arguments)
          }
        }()
      })
    },
    startSwipe: function(t) {
      var e = t.currentTarget.dataset.id;
      this.currentSwipeId && this.currentSwipeId !== e && this.resetSwipe(this.currentSwipeId), this.currentSwipeId = e, this.startX = t.touches[0].clientX;
      var i = this.data.swipeStates;
      i[e] || (i[e] = {
        offset: 0,
        isSwiped: !1
      }, this.setData({
        swipeStates: i
      }))
    },
    handleSwipe: function(t) {
      var e = t.currentTarget.dataset.id,
        i = this.data.swipeStates;
      if (this.currentSwipeId === e) {
        var s = t.touches[0].clientX - this.startX,
          r = Math.max(-96, Math.min(0, s));
        i[e] && (i[e].isSwiped && s > 0 && (r = Math.max(-96, s)), i[e].offset = this.px2ScreenPx(r), this.setData({
          swipeStates: i
        }))
      }
    },
    endSwipe: function(t) {
      var e = t.currentTarget.dataset.id;
      if (this.currentSwipeId === e) {
        var i = this.data.swipeStates,
          s = i[e].offset <= -this.px2ScreenPx(96);
        i[e].offset = s ? -this.px2ScreenPx(96) : 0, i[e].isSwiped = s, this.setData({
          swipeStates: i
        })
      }
    },
    resetSwipe: function(t) {
      var e = this.data.swipeStates;
      e[t] && (e[t].offset = 0, e[t].isSwiped = !1, this.setData({
        swipeStates: e
      }))
    },
    px2ScreenPx: function(t) {
      var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 750,
        i = wx.tcUtil.getSystemInfoSync().screenWidth;
      return t / e * i
    },
    handleScrollToLower: function() {
      this.triggerEvent("getMoreTouristInfo")
    },
    closeTipsPop: function() {
      this.setData({
        tipsPop: {
          show: !1
        }
      })
    },
    noop: function() {}
  }
});