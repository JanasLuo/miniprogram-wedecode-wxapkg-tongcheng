require("../../../../../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}

function i(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, i) {
      return function s(r, o) {
        try {
          var n = e[r](o),
            u = n.value
        } catch (t) {
          return void i(t)
        }
        return n.done ? void t(u) : Promise.resolve(u).then((function(t) {
          s("next", t)
        }), (function(t) {
          s("throw", t)
        }))
      }("next")
    }))
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var s = function(t, e) {
    if (Array.isArray(t)) return t;
    if (Symbol.iterator in Object(t)) return function(t, e) {
      var i = [],
        s = !0,
        r = !1,
        o = void 0;
      try {
        for (var n, u = t[Symbol.iterator](); !(s = (n = u.next()).done) && (i.push(n.value), !e || i.length !== e); s = !0);
      } catch (t) {
        r = !0, o = t
      } finally {
        try {
          !s && u.return && u.return()
        } finally {
          if (r) throw o
        }
      }
      return i
    }(t, e);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  r = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var i = arguments[e];
      for (var s in i) Object.prototype.hasOwnProperty.call(i, s) && (t[s] = i[s])
    }
    return t
  },
  o = e(require("../../../../../utils/api")),
  n = require("../../common/tourist"),
  u = require("../../common/touristForm"),
  a = e(require("../../../../../utils/navigation")),
  c = require("../../../../../utils/config"),
  d = require("../../../../../track/eventTrack"),
  l = e(require("../../../../../utils/eventBus")),
  p = (wx.tn.regeneratorRuntime, getApp());
exports.default = {
  touristsScrollCenter: function() {
    var t = this,
      e = 500 * (wx.getSystemInfoSync().windowWidth / 750),
      i = wx.createSelectorQuery().in(this);
    i.select("#navBarBox").boundingClientRect(), i.exec((function(i) {
      if (i && i.length) {
        var s = i[0].height;
        t.touristErrorScrollIntoViewOffset = -(e - s)
      }
    }))
  },
  setDataList: function(t, e, i) {
    this.setData({
      touristsList: t || [],
      fastTouristsList: t && t.slice(0, 3) || [],
      policyTouristsList: e
    }), this.computeAllPeopleCount(), this.checkPolicyPhoneRepeat(), this.updateShowInputModule(), i && i()
  },
  getTouristsList: function() {
    var e = this,
      s = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
    return i(t().mark((function i() {
      var r, n;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (e.touristsListIsLoading = !0, e.touristsListPageHasMore = !0, r = 10, 1 !== s) {
              t.next = 9;
              break
            }
            if (!(n = p.globalData && p.globalData.touristsList) || !n.length) {
              t.next = 9;
              break
            }
            return e.touristsListPageHasMore = n.length === r, p.globalData.touristsList = null, t.abrupt("return", n);
          case 9:
            return t.next = 11, o.default.getTouristsListPost({
              params: {
                unionId: e.unionId,
                openId: e.openId,
                page: s,
                size: r
              }
            }).then((function(t) {
              return 200 === t.StateCode && t.Body ? (e.touristsListPageHasMore = t.Body.length === r, t.Body) : []
            })).catch((function(t) {
              return []
            }));
          case 11:
            return t.abrupt("return", t.sent);
          case 12:
          case "end":
            return t.stop()
        }
      }), i, e)
    })))()
  },
  initTouristsList: function(e) {
    var s = this;
    return i(t().mark((function i() {
      var r, o, n, a, c, p, f, h, I, L, m, v;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (r = s.data, o = r.touristsListPageIndex, n = r.basicInfo, a = r.touristsData, c = r.touristsListLoading, p = r.noTouristsInfo, f = n || e, h = [], !s.data.touristsList || !s.data.touristsList.length) {
              t.next = 9;
              break
            }
            return t.next = 6, s.verifyAndSortTouristsList(f, s.data.touristsList);
          case 6:
            h = t.sent, t.next = 13;
            break;
          case 9:
            return s.setData({
              touristsListPageIndex: 1
            }), t.next = 12, s.getTouristsListAndVerify();
          case 12:
            h = t.sent;
          case 13:
            if (I = 1 === o, L = h && h.length < 1, !I || !L) {
              t.next = 26;
              break
            }
            if (m = null, p && p.formVal && Object.keys(p.formVal).length && (m = (0, u.convertFormToTouristInfo)("add", p.formVal)), !m) {
              t.next = 23;
              break
            }
            return t.next = 21, s.initNoTouristForm(n, "edit", m);
          case 21:
            t.next = 25;
            break;
          case 23:
            return t.next = 25, s.initNoTouristForm(n);
          case 25:
            a && a.showInputModule && l.default.emit("updateCertVal");
          case 26:
            v = s.initPolicyTouristsListItem(f, h, !0), s.setDataList(h, [v]), s.touristsListIsLoading = !1, c && s.setData({
              touristsListLoading: !1
            }), d.EventTrack.track(100435, {
              touristsData: a,
              touristsList: h,
              fastTouristsList: s.data.fastTouristsList,
              basicInfo: f
            }), s.touristsScrollCenter();
          case 32:
          case "end":
            return t.stop()
        }
      }), i, s)
    })))()
  },
  initNoTouristForm: function(e) {
    var s = this,
      r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "add",
      o = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
    return i(t().mark((function i() {
      var n, a, c, d;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return n = (0, u.useTouristForm)({
              policyInfo: e,
              type: r,
              touristInfo: o
            }), a = n.formConfig, c = n.formVal, d = n.init, t.next = 3, d();
          case 3:
            s.setData({
              "noTouristsInfo.formConfig": a,
              "noTouristsInfo.formVal": c
            }, (function() {
              s.updateShowInputModule()
            }));
          case 4:
          case "end":
            return t.stop()
        }
      }), i, s)
    })))()
  },
  getTouristsListAndVerify: function(e) {
    var s = this;
    return i(t().mark((function i() {
      var r, o, n, u, a;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return s.touristsListIsLoading = !0, r = s.data, o = r.basicInfo, n = r.touristsListPageIndex, t.next = 4, s.getTouristsList(n);
          case 4:
            return u = t.sent, t.next = 7, s.verifyAndSortTouristsList(e || o, u);
          case 7:
            return a = t.sent, t.abrupt("return", a);
          case 9:
          case "end":
            return t.stop()
        }
      }), i, s)
    })))()
  },
  verifyAndSortTouristsList: function(e, s) {
    var r = this;
    return i(t().mark((function i() {
      var o, u, a, c, d, l, p, f, h, I, L, m, v, T;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (s.length) {
              t.next = 2;
              break
            }
            return t.abrupt("return", []);
          case 2:
            for (o = r.data, u = o.selectDate, a = o.basicInfo, c = o.isTermTicket, d = [], l = [], p = [], f = !0, h = !1, I = void 0, t.prev = 9, L = s[Symbol.iterator](); !(f = (m = L.next()).done); f = !0) v = m.value, p.push((0, n.touristItemVerify)({
              unionId: r.unionId,
              openId: r.openId,
              policyInfo: e,
              touristItem: v,
              selectDate: u,
              basicInfo: a,
              isTermTicket: c
            }));
            t.next = 17;
            break;
          case 13:
            t.prev = 13, t.t0 = t.catch(9), h = !0, I = t.t0;
          case 17:
            t.prev = 17, t.prev = 18, !f && L.return && L.return();
          case 20:
            if (t.prev = 20, !h) {
              t.next = 23;
              break
            }
            throw I;
          case 23:
            return t.finish(20);
          case 24:
            return t.finish(17);
          case 25:
            return T = [], t.prev = 26, t.next = 29, Promise.all(p);
          case 29:
            (T = t.sent).length && T.forEach((function(t) {
              t.limitContent ? l.push(t) : d.push(t)
            })), t.next = 35;
            break;
          case 33:
            t.prev = 33, t.t1 = t.catch(26);
          case 35:
            return t.abrupt("return", d.concat(l));
          case 36:
          case "end":
            return t.stop()
        }
      }), i, r, [
        [9, 13, 17, 25],
        [18, , 20, 24],
        [26, 33]
      ])
    })))()
  },
  initPolicyTouristsListItem: function(t, e) {
    var i = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
      s = this.data.policyTouristsList,
      r = t.needCheckPhoneRepeat,
      o = t.needAllInfo,
      n = t.needIdentification,
      u = t.needAllCrowd,
      a = t.certificateType,
      c = t.allCrowdConfigList,
      d = void 0 === c ? [] : c,
      l = t.buyUserInfoList,
      p = t.orderLimitInfo,
      f = t.productName,
      h = t.inputNum,
      I = void 0 === h ? 0 : h,
      L = t.needName,
      m = t.needPhone,
      v = t.needEnglishName,
      T = t.policyId,
      y = t.price,
      x = void 0 === y ? 0 : y,
      g = t.phoneType,
      w = t.outSceneShowId,
      k = void 0 === w ? "" : w,
      P = t.showProductId,
      b = void 0 === P ? "" : P,
      C = 0,
      S = [],
      D = [];
    if (I > 0) {
      var N = [];
      if (i && e.length && s[C] && s[C].selectedTouristIdList && s[C].selectedTouristIdList.length && ((N = this.getMainPolicyTouristsList(e, s, d, C)).length && (e = N)), d.length > 0) {
        var A = !0,
          E = !1,
          M = void 0;
        try {
          for (var O, V = function() {
              var t = O.value,
                s = [],
                r = 2 === o ? I * t.num : t.num,
                n = r;
              if (1 === u && 0 === S.length || 0 === u) {
                if (i) {
                  var a = e.filter((function(e) {
                      return e.fitCrowdTypelist && e.fitCrowdTypelist.length && e.fitCrowdTypelist.includes(t.crowdType)
                    })),
                    c = 0,
                    l = 0;
                  if (a.length > 0)
                    for (; l < a.length; l++) {
                      var p = a[l];
                      if (p && !D.includes(p.id) && (s.push(JSON.parse(JSON.stringify(p))), c++, D.push(p.id), c >= r)) break
                    }
                  n = r - c
                }
                var h = [23323, 23329, 23328],
                  L = d.length ? d.filter((function(t) {
                    return h.indexOf(t.crowdType) > -1
                  })) : [],
                  m = f.indexOf("/") > -1,
                  v = "";
                1 === u ? 0 !== L.length || m || (v = d.length > 1 ? d.map((function(t) {
                  return t.crowdTypeName
                })).join("/") : t.crowdTypeName) : v = h.indexOf(t.crowdType) > -1 || m ? "" : t.crowdTypeName;
                var T = {
                  crowdType: t.crowdType,
                  crowdTypeName: t.crowdTypeName,
                  num: t.num,
                  peopleList: s,
                  needPeopleCount: r,
                  remainingPeopleCount: n,
                  limitCrowdName: v
                };
                S.push(T)
              }
            }, B = d[Symbol.iterator](); !(A = (O = B.next()).done); A = !0) V()
        } catch (t) {
          E = !0, M = t
        } finally {
          try {
            !A && B.return && B.return()
          } finally {
            if (E) throw M
          }
        }
      } else {
        var F = 0 !== o,
          q = F ? 1 : 0,
          R = F ? 1 : 0,
          _ = [];
        if (F && i && e.length > 0) {
          var j = e.filter((function(t) {
              return !t.limitContent
            })),
            J = j[0];
          J && !D.includes(J.id) && (R--, _.push(J), D.push(J.id))
        }
        var H = {
          peopleList: _,
          needPeopleCount: q,
          remainingPeopleCount: R,
          num: 1,
          limitCrowdName: ""
        };
        S.push(H)
      }
    }
    var Q = {
      needCheckPhoneRepeat: r,
      needAllInfo: o,
      needIdentification: n,
      needAllCrowd: u,
      certificateType: a,
      buyUserInfoList: l,
      orderLimitInfo: p,
      productName: f,
      customersList: S,
      needPhone: m,
      phoneType: g,
      needEnglishName: v,
      needName: L,
      inputNum: I,
      policyId: T,
      price: x,
      showId: k,
      shelfId: b,
      policyInfo: t,
      selectedTouristIdList: D
    };
    return Q
  },
  getMainPolicyTouristsList: function(t, e, i) {
    var s = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
      r = [],
      o = [],
      n = [],
      u = e[s].selectedTouristIdList || [];
    if (u.length && t.length && (o = u.map((function(e) {
        return t.find((function(t) {
          return t.id === e
        }))
      })).filter((function(t) {
        return void 0 !== t
      }))), o.length) {
      var a = !1;
      if (i.length > 0 && r.length) {
        var c = i.map((function(t) {
          return t.crowdType
        }));
        a = r.every((function(t) {
          return c.includes(t)
        }))
      }
      var d = 0 === i.length && 0 === r.length;
      (a || d) && (n = o.filter((function(t) {
        return !t.limitContent
      })))
    }
    return n
  },
  quickSelectTourists: function(e) {
    var s = this;
    return i(t().mark((function i() {
      var r, o, u, a, c, l, p, f, h, I, L, m, v, T, y, x, g, w, k, P, b;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (s.closeDownPromotions(), r = e.currentTarget.dataset, o = r.item, u = r.index, a = s.data, c = a.policyTouristsList, l = a.touristsData, 0, p = c[0], f = p.selectedTouristIdList, h = f.indexOf(o.id), !(-1 !== h) || !p.customersList.length) {
              t.next = 32;
              break
            }
            f.splice(f.indexOf(o.id), 1), I = p.customersList.length || 0, L = 0;
          case 12:
            if (!(I > L)) {
              t.next = 30;
              break
            }
            m = p.customersList[L], v = m.peopleList.length || 0, T = 0;
          case 16:
            if (!(v > T)) {
              t.next = 27;
              break
            }
            if (y = m.peopleList[T], !m || !y || y.id !== o.id) {
              t.next = 24;
              break
            }
            return m.peopleList.splice(T, 1), m.remainingPeopleCount++, l && l.remainingPeopleCount++, s.setData({
              touristsData: l,
              policyTouristsList: c
            }, (function() {
              s.computeAllPeopleCount(), s.updateShowInputModule()
            })), t.abrupt("return");
          case 24:
            T++, t.next = 16;
            break;
          case 27:
            L++, t.next = 12;
            break;
          case 30:
            return s.cleanAttach(), t.abrupt("return");
          case 32:
            if (!o.limitSubContent || "学信未认证" === o.limitSubContent) {
              t.next = 46;
              break
            }
            if (x = s.getPolicyInfoToPop(p, 0), g = s.data, w = g.basicInfo, k = g.selectDate, P = g.isTermTicket, !o.limitContent) {
              t.next = 41;
              break
            }
            return t.next = 38, (0, n.touristItemVerify)({
              unionId: s.unionId,
              openId: s.openId,
              policyInfo: x,
              touristItem: o,
              selectDate: k,
              basicInfo: w,
              isTermTicket: P,
              isCollectAllErrors: !0
            });
          case 38:
            t.t0 = t.sent, t.next = 42;
            break;
          case 41:
            t.t0 = o;
          case 42:
            b = t.t0, s.setData({
              touristsPop: {
                showEditPop: !0,
                unionId: s.unionId,
                openId: s.openId,
                policyIndex: 0,
                crowdIndex: 0,
                peopleIndex: -1,
                type: "edit",
                policyTouristsItem: p,
                policyInfo: x,
                touristInfo: b
              }
            }), t.next = 48;
            break;
          case 46:
            c = s.setQuickTouristItem(o), s.setData({
              policyTouristsList: c
            }, (function() {
              s.computeAllPeopleCount(), s.checkPolicyPhoneRepeat()
            }));
          case 48:
            d.EventTrack.track(100445, {
              index: u,
              limitText: o.limitSubContent
            });
          case 49:
          case "end":
            return t.stop()
        }
      }), i, s)
    })))()
  },
  checkPolicyPhoneRepeat: function() {
    var t = this.data.policyTouristsList;
    if (t && t.length) {
      var e = !0,
        i = !1,
        s = void 0;
      try {
        for (var r, o = t[Symbol.iterator](); !(e = (r = o.next()).done); e = !0) {
          var n = r.value,
            u = n.customersList,
            a = void 0 === u ? [] : u,
            c = n.needPhone,
            d = n.needCheckPhoneRepeat;
          if (n.phoneType, a.length && c && d) {
            var l = new Map,
              p = !0,
              f = !1,
              h = void 0;
            try {
              for (var I, L = a[Symbol.iterator](); !(p = (I = L.next()).done); p = !0)
                for (var m = I.value.peopleList, v = 0; v < m.length; v++) {
                  var T = m[v],
                    y = T.showPhoneNumber;
                  if (y)
                    if (l.has(y)) {
                      var x = l.get(y);
                      T.phoneRepeatContent = x.position ? "与" + x.position + "游客手机号重复" : ""
                    } else l.set(y, {
                      item: T,
                      position: "第" + (v + 1) + "位"
                    }), T.phoneRepeatContent = ""
                }
            } catch (t) {
              f = !0, h = t
            } finally {
              try {
                !p && L.return && L.return()
              } finally {
                if (f) throw h
              }
            }
            this.setData({
              policyTouristsList: t
            })
          }
        }
      } catch (t) {
        i = !0, s = t
      } finally {
        try {
          !e && o.return && o.return()
        } finally {
          if (i) throw s
        }
      }
    }
  },
  setQuickTouristItem: function(t) {
    var e = !1,
      i = this.data.policyTouristsList;
    if (i.length) {
      for (var s = i[0], r = s.customersList.length || 0, o = 0; r > o; o++) {
        var n = s.customersList[o];
        if (n && n.remainingPeopleCount) {
          n.peopleList.push(t), n.remainingPeopleCount--, e = !0, s.selectedTouristIdList.push(t.id);
          break
        }
      }
      var u = i.length || 0;
      if (!e && i[u - 1] && i[u - 1].customersList) {
        var a = i[u - 1].customersList.length || 0,
          c = i[u - 1].customersList[a - 1].peopleList || [];
        if (s.selectedTouristIdList.length && c && c[c.length - 1]) {
          var d = c[c.length - 1].id,
            l = s.selectedTouristIdList.indexOf(d);
          l > -1 && s.selectedTouristIdList.splice(l, 1, t.id)
        }
        c.splice(-1, 1, t)
      }
      return this.cleanAttach(), i
    }
  },
  computeAllPeopleCount: function() {
    var t = this,
      e = this.data,
      i = e.policyTouristsList,
      s = void 0 === i ? [] : i,
      o = e.touristsData,
      n = e.scrollId,
      u = e.touristsList,
      a = o.needPeopleCount || 0;
    if (s.length) {
      var c = 0,
        d = 0,
        l = !0,
        p = !1,
        f = void 0;
      try {
        for (var h, I = s[Symbol.iterator](); !(l = (h = I.next()).done); l = !0) {
          var L = h.value.customersList,
            m = void 0 === L ? [] : L;
          if (m.length) {
            var v = !0,
              T = !1,
              y = void 0;
            try {
              for (var x, g = m[Symbol.iterator](); !(v = (x = g.next()).done); v = !0) {
                var w = x.value;
                c += w.needPeopleCount, d += w.remainingPeopleCount
              }
            } catch (t) {
              T = !0, y = t
            } finally {
              try {
                !v && g.return && g.return()
              } finally {
                if (T) throw y
              }
            }
          }
        }
      } catch (t) {
        p = !0, f = t
      } finally {
        try {
          !l && I.return && I.return()
        } finally {
          if (p) throw f
        }
      }
      var k = {
        touristsData: o = r({}, o, {
          needPeopleCount: c,
          remainingPeopleCount: d
        })
      };
      0 === d && "order_tourists" === n && (k.scrollId = ""), this.setData(k, (function() {
        t.updateShowInputModule()
      })), this.isFirstcomputeAllPeopleCount || (c > 0 && c > a && u.length ? this.setData({
        showInsteadTip: !1,
        insteadStr: "",
        showMesTip: !1
      }) : this.attachMsgMobileTip()), this.isFirstcomputeAllPeopleCount = !1
    }
  },
  handlePeopleCount: function(e, s, o) {
    var n = this;
    return i(t().mark((function i() {
      var u, a, c, d, l, p, f, h, I, L;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (u = n.data, a = u.touristsData, c = u.policyTouristsList, d = u.touristsList, l = u.basicInfo, p = u.packageInfos, f = u.scrollId, h = {}, c && c.length) {
              t.next = 4;
              break
            }
            return t.abrupt("return", !0);
          case 4:
            if ("order_tourists" === f && (h.scrollId = ""), I = c.findIndex((function(t) {
                return t.policyId === s
              })), L = e - 1, -1 === I && p && p[L] && p[L].frontDeskPolicyInfo && n.addShoppingCartPolicy(p[L], e, c), 0 !== o) {
              t.next = 13;
              break
            }
            return t.next = 11, n.removePolicy(I, c, d, l);
          case 11:
            t.next = 14;
            break;
          case 13:
            n.updatePolicyCount(I, c, o);
          case 14:
            n.setData(r({
              policyTouristsList: c,
              touristsData: a
            }, h), (function() {
              n.computeAllPeopleCount()
            }));
          case 15:
          case "end":
            return t.stop()
        }
      }), i, n)
    })))()
  },
  addShoppingCartPolicy: function(t, e, i) {
    var s = t.inputNum,
      o = t.outSceneShowId,
      n = t.showProductId,
      u = t.ticketId,
      a = t.productName,
      c = t.frontDeskPolicyInfo,
      d = r({}, c, {
        productName: a,
        inputNum: s,
        outSceneShowId: o,
        showProductId: n,
        ticketId: u
      }),
      l = this.initPolicyTouristsListItem(d, this.data.touristsList || [], !1);
    i.push(r({}, l, {
      index: e
    })), i.sort((function(t, e) {
      return t.index - e.index
    }))
  },
  removePolicy: function(e, s, r, o) {
    var n = this;
    return i(t().mark((function i() {
      var u;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (!(e > -1)) {
              t.next = 7;
              break
            }
            if (s.splice(e, 1), 1 !== s.length) {
              t.next = 7;
              break
            }
            return t.next = 5, n.verifyAndSortTouristsList(o, r || []);
          case 5:
            u = t.sent, n.setData({
              touristsList: u,
              fastTouristsList: u && u.slice(0, 3) || []
            }, (function() {
              n.updateShowInputModule()
            }));
          case 7:
          case "end":
            return t.stop()
        }
      }), i, n)
    })))()
  },
  updatePolicyCount: function(t, e, i) {
    var s = e[t];
    if (s && s.customersList && s.customersList.length) {
      s.inputNum = i;
      var r = s.customersList,
        o = s.needAllInfo,
        n = s.selectedTouristIdList;
      this.handleCrowdPeopleCount(r, o, i, n)
    }
  },
  handleCrowdPeopleCount: function(t, e, i, s) {
    if (t && t.length && 0 !== e) {
      var r = !0,
        o = !1,
        n = void 0;
      try {
        for (var u, a = t[Symbol.iterator](); !(r = (u = a.next()).done); r = !0) {
          var c = u.value;
          if (c) {
            var d = this.calculateNeedPeopleCount(e, i, c.num),
              l = c.peopleList && c.peopleList.length || 0;
            c.needPeopleCount = d, c.remainingPeopleCount = Math.max(0, d - l), l > d && this.removeExcessTourists(c, d, s)
          }
        }
      } catch (t) {
        o = !0, n = t
      } finally {
        try {
          !r && a.return && a.return()
        } finally {
          if (o) throw n
        }
      }
    }
  },
  calculateNeedPeopleCount: function(t, e, i) {
    return 2 === t ? e * i : i
  },
  removeExcessTourists: function(t, e, i) {
    if (t.peopleList && i)
      for (var s = t.peopleList.length - e, r = 0; s > r; r++) {
        var o = t.peopleList.pop();
        if (o && o.id) {
          var n = i.indexOf(o.id);
          n > -1 && i.splice(n, 1)
        }
      }
  },
  multiplyCrowdVerityTouristsList: function(e, s) {
    var r = this;
    return i(t().mark((function i() {
      var o, n, u, a, c;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (o = r.data, n = o.policyTouristsList, u = o.touristsList, a = r.getPolicyInfoToPop(e, s), c = u, !(n && n.length > 1 || e.customersList && e.customersList.length > 1)) {
              t.next = 7;
              break
            }
            return t.next = 6, r.verifyAndSortTouristsList(a, u || []);
          case 6:
            c = t.sent;
          case 7:
            return t.abrupt("return", {
              touristsList: c,
              policyInfo: a
            });
          case 8:
          case "end":
            return t.stop()
        }
      }), i, r)
    })))()
  },
  getPolicyInfoToPop: function(t, e) {
    var i = JSON.parse(JSON.stringify(t.policyInfo));
    if (t.customersList && t.customersList.length > 1 && i) {
      var s = !0;
      if (i.allCrowdConfigList.length > 1 && 1 === i.needAllCrowd && (s = !1), s) {
        var r = t.customersList[e].crowdType;
        i.allCrowdConfigList = i.allCrowdConfigList.filter((function(t) {
          return t.crowdType === r
        }))
      }
    }
    return i
  },
  openAddTouristPop: function(t) {
    var e = t.detail || {},
      i = e.touristsPop,
      s = {
        currentTarget: {
          dataset: {
            type: e.type,
            policyIndex: i.policyIndex,
            crowdIndex: i.crowdIndex,
            peopleIndex: i.peopleIndex
          }
        }
      };
    this.openTouristsPop(s)
  },
  openTouristsPop: function(e) {
    var s = this;
    return i(t().mark((function i() {
      var o, n, u, a, c, l, p, f, h, I, L, m, v, T, y, x, g, w, k;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (s.closeDownPromotions(), o = s.data, n = o.policyTouristsList, u = o.touristsData, a = o.touristsPop, c = e.currentTarget.dataset, l = c.type, p = c.policyIndex, f = void 0 === p ? 0 : p, h = c.crowdIndex, I = void 0 === h ? 0 : h, L = c.peopleIndex, m = void 0 === L ? -1 : L, v = c.from, t.prev = 3, T = JSON.parse(JSON.stringify(n[f])), "add" !== l) {
              t.next = 10;
              break
            }
            y = s.getPolicyInfoToPop(T, I), s.setData({
              touristsPop: r({}, a, {
                showEditPop: !0,
                policyTouristsItem: T,
                policyIndex: f,
                crowdIndex: I,
                peopleIndex: m,
                unionId: s.unionId,
                openId: s.openId,
                policyInfo: y,
                type: "add",
                selectedTouristIdList: T.selectedTouristIdList || []
              })
            }), t.next = 23;
            break;
          case 10:
            if ("list" !== l) {
              t.next = 23;
              break
            }
            return t.next = 13, s.multiplyCrowdVerityTouristsList(T, I);
          case 13:
            if (t.t0 = t.sent, t.t0) {
              t.next = 16;
              break
            }
            t.t0 = {};
          case 16:
            x = t.t0, g = x.touristsList, w = x.policyInfo, {}, k = "quick" === v ? {
              fromBtn: "fastTourists",
              selectedTouristIdList: T.selectedTouristIdList || [],
              disableSelectedTouristIdList: [],
              needSelectTouristCount: u.needPeopleCount || 1
            } : {
              fromBtn: "peopleList",
              selectedTouristIdList: [],
              disableSelectedTouristIdList: T.selectedTouristIdList || [],
              needSelectTouristCount: T.customersList[I].remainingPeopleCount || 1
            }, s.setData({
              touristsPop: r({
                showListPop: !0,
                policyTouristsItem: T,
                policyIndex: f,
                crowdIndex: I,
                peopleIndex: m
              }, k, {
                unionId: s.unionId,
                openId: s.openId,
                policyInfo: w
              }),
              touristsList: g,
              fastTouristsList: g && g.slice(0, 3) || []
            }, (function() {
              s.updateShowInputModule()
            })), d.EventTrack.track(100456, {
              count: g.length
            });
          case 23:
            "quick" === v && d.EventTrack.track(100439, {
              touristsList: s.data.touristsList
            }), "big-add" === v && d.EventTrack.track(100441), "empty" === v && d.EventTrack.track(100443, {
              type: "list" === l ? "选择" : "新增"
            }), t.next = 30;
            break;
          case 28:
            t.prev = 28, t.t1 = t.catch(3);
          case 30:
          case "end":
            return t.stop()
        }
      }), i, s, [
        [3, 28]
      ])
    })))()
  },
  openEditTouristPop: function(t) {
    this.closeDownPromotions();
    var e = this.data.policyTouristsList,
      i = t.currentTarget.dataset,
      s = i.policyIndex,
      r = void 0 === s ? 0 : s,
      o = i.crowdIndex,
      n = void 0 === o ? 0 : o,
      u = i.peopleIndex,
      a = void 0 === u ? 0 : u,
      c = e[r],
      l = this.getPolicyInfoToPop(c, n),
      p = c.customersList && c.customersList[n] && c.customersList[n].peopleList && c.customersList[n].peopleList[a];
    this.setData({
      touristsPop: {
        showEditPop: !0,
        policyTouristsItem: c,
        policyIndex: r,
        crowdIndex: n,
        peopleIndex: a,
        unionId: this.unionId,
        openId: this.openId,
        policyInfo: l,
        touristInfo: p,
        type: "edit"
      }
    }), d.EventTrack.track(100446, {
      type: "编辑"
    })
  },
  openEditTouristPopFromTouristsList: function(e) {
    var s = this;
    return i(t().mark((function i() {
      var o, u, a, c, d, l, p, f, h, I;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (o = s.data, u = o.touristsPop, a = void 0 === u ? {} : u, c = o.basicInfo, d = o.selectDate, l = o.isTermTicket, p = e.detail, f = p.touristItem, h = p.type, !f.limitContent) {
              t.next = 8;
              break
            }
            return t.next = 5, (0, n.touristItemVerify)({
              unionId: s.unionId,
              openId: s.openId,
              policyInfo: a.policyInfo,
              touristItem: f,
              selectDate: d,
              basicInfo: c,
              isTermTicket: l,
              isCollectAllErrors: !0
            });
          case 5:
            t.t0 = t.sent, t.next = 9;
            break;
          case 8:
            t.t0 = f;
          case 9:
            I = t.t0, s.setData({
              touristsPop: r({}, a, {
                showEditPop: !0,
                type: h,
                touristInfo: I
              })
            });
          case 11:
          case "end":
            return t.stop()
        }
      }), i, s)
    })))()
  },
  handleChangeTourist: function(e) {
    var s = this;
    return i(t().mark((function i() {
      var r, o, n, u, a, c, l, p, f, h, I, L, m, v, T, y, x, g;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            return s.closeDownPromotions(), r = s.data.policyTouristsList, o = void 0 === r ? [] : r, n = e.currentTarget.dataset, u = n.policyIndex, a = void 0 === u ? 0 : u, c = n.crowdIndex, l = void 0 === c ? 0 : c, p = n.peopleIndex, f = void 0 === p ? -1 : p, h = o[a] || {}, I = h.customersList && h.customersList[l] || {}, L = I.peopleList || [], m = L[f] || {}, v = [m.id], T = h.selectedTouristIdList.filter((function(t) {
              return t !== m.id
            })), t.next = 11, s.multiplyCrowdVerityTouristsList(h, l);
          case 11:
            if (t.t0 = t.sent, t.t0) {
              t.next = 14;
              break
            }
            t.t0 = {};
          case 14:
            y = t.t0, x = y.touristsList, g = y.policyInfo, s.setData({
              touristsPop: {
                showListPop: !0,
                fromBtn: "userChange",
                policyTouristsItem: h,
                policyIndex: a,
                crowdIndex: l,
                peopleIndex: f,
                selectedTouristIdList: v,
                disableSelectedTouristIdList: T,
                needSelectTouristCount: 1,
                unionId: s.unionId,
                openId: s.openId,
                policyInfo: g
              },
              touristsList: x,
              fastTouristsList: x && x.slice(0, 3) || []
            }), d.EventTrack.track(100446, {
              type: "更换"
            }), d.EventTrack.track(100456, {
              count: x.length
            });
          case 20:
          case "end":
            return t.stop()
        }
      }), i, s)
    })))()
  },
  closeTouristsPop: function(t) {
    var e = t.detail.type,
      i = this.data.touristsPop;
    "list" === e ? (i.showListPop = !1, i.fromBtn = "") : "edit" === e && (i.showEditPop = !1), this.setData({
      touristsPop: i
    }), d.EventTrack.track(100458, {
      type: "关闭"
    })
  },
  cancelSelectTourist: function(t) {
    var e = this;
    this.closeDownPromotions();
    var i = this.data.policyTouristsList,
      s = t.currentTarget.dataset,
      r = s.policyIndex,
      o = void 0 === r ? 0 : r,
      n = s.crowdIndex,
      u = void 0 === n ? 0 : n,
      a = s.peopleIndex,
      c = void 0 === a ? -1 : a,
      l = i[o],
      p = l.customersList && l.customersList[u] || {},
      f = p.peopleList && p.peopleList.splice(c, 1)[0];
    p.remainingPeopleCount++;
    var h = l.selectedTouristIdList && l.selectedTouristIdList.findIndex((function(t) {
      return t === f.id
    }));
    h > -1 && l.selectedTouristIdList.splice(h, 1), this.setData({
      policyTouristsList: i
    }, (function() {
      e.computeAllPeopleCount()
    })), d.EventTrack.track(100446, {
      type: "取消选中"
    })
  },
  touristsListPopSelectedBack: function(t) {
    var e = this,
      i = t.detail.selectedTouristIds,
      s = this.data,
      r = s.policyTouristsList,
      o = void 0 === r ? [] : r,
      n = s.touristsPop,
      u = void 0 === n ? {} : n,
      a = s.touristsList,
      c = void 0 === a ? [] : a,
      l = u.policyIndex,
      p = u.crowdIndex,
      f = u.peopleIndex,
      h = u.fromBtn,
      I = o[l] || {},
      L = I.customersList && I.customersList[p] || {},
      m = L.peopleList && L.peopleList[f];
    switch (h) {
      case "fastTourists":
        for (var v = L.peopleList.length - 1; v >= 0; v--) {
          var T = L.peopleList[v];
          i.includes(T.id) || (L.peopleList.splice(v, 1), L.remainingPeopleCount++)
        }(i = i.filter((function(t) {
          return !I.selectedTouristIdList.includes(t)
        }))).forEach((function(t) {
          var e = c.find((function(e) {
            return e.id === t
          })) || {};
          e && (L.peopleList.push(e), L.remainingPeopleCount--)
        })), I.selectedTouristIdList = L.peopleList.map((function(t) {
          return t.id
        })), this.computeAllPeopleCount();
        break;
      case "userChange":
        var y = f >= 0 ? f : 0,
          x = i[0] || {},
          g = c.find((function(t) {
            return t.id === x
          })) || {};
        if (g && m) {
          L.peopleList.splice(y, 1, g);
          var w = I.selectedTouristIdList.findIndex((function(t) {
            return t === m.id
          }));
          w > -1 && I.selectedTouristIdList.splice(w, 1, x)
        } else L.peopleList.push(g), L.remainingPeopleCount--, I.selectedTouristIdList.push(g.id), this.computeAllPeopleCount();
        break;
      case "peopleList":
        i.forEach((function(t) {
          var e = c.find((function(e) {
            return e.id === t
          })) || {};
          e && (L.peopleList.push(e), L.remainingPeopleCount--, I.selectedTouristIdList.push(t))
        })), this.computeAllPeopleCount()
    }
    var k = this.sortTouristsList(c);
    this.setData({
      touristsPop: {
        showListPop: !1,
        peopleIndex: -1,
        crowdIndex: -1,
        policyIndex: -1,
        fromBtn: ""
      },
      policyTouristsList: o,
      touristsList: k,
      fastTouristsList: k && k.slice(0, 3) || []
    }, (function() {
      e.updateShowInputModule()
    })), this.cleanAttach(), this.attachMsgMobileTip(), d.EventTrack.track(100458, {
      type: "选择游客"
    })
  },
  handleDeleteTourist: function(e) {
    var s = this;
    return i(t().mark((function i() {
      var r, o, n, u, a;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (r = e.detail.id, o = s.data, n = o.touristsList, u = o.policyTouristsList, a = o.basicInfo, n = n.filter((function(t) {
                return t.id !== r
              })) || [], u.forEach((function(t) {
                var e = t.selectedTouristIdList,
                  i = t.customersList;
                (void 0 === i ? [] : i).forEach((function(t) {
                  var e = t.peopleList || [],
                    i = e.findIndex((function(t) {
                      return t.id === r
                    }));
                  i > -1 && (e.splice(i, 1), t.remainingPeopleCount++)
                }));
                var s = e.findIndex((function(t) {
                  return t === r
                }));
                s > -1 && e.splice(s, 1)
              })), s.setDataList(n, u), !a || !n || 0 !== n.length) {
              t.next = 8;
              break
            }
            return t.next = 8, s.initNoTouristForm(a);
          case 8:
          case "end":
            return t.stop()
        }
      }), i, s)
    })))()
  },
  getMoreTouristInfo: function() {
    var e = this,
      s = this.data,
      r = s.touristsListPageIndex,
      o = s.touristsPop,
      n = s.touristsList;
    r >= 5 || this.touristsListIsLoading || !this.touristsListPageHasMore || this.setData({
      touristsListPageIndex: r + 1
    }, i(t().mark((function i() {
      var s;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (!o || !o.policyInfo) {
              t.next = 5;
              break
            }
            return t.next = 3, e.getTouristsListAndVerify(o.policyInfo);
          case 3:
            s = t.sent, e.setData({
              touristsList: n.concat(s),
              fastTouristsList: n.concat(s) && n.concat(s).slice(0, 3) || []
            }, (function() {
              e.touristsListIsLoading = !1, e.updateShowInputModule()
            }));
          case 5:
          case "end":
            return t.stop()
        }
      }), i, e)
    }))))
  },
  sortTouristsList: function(t) {
    if (!t) return [];
    var e = this.data.policyTouristsList.map((function(t) {
      return t.selectedTouristIdList
    })).flat();
    return t.sort((function(t, i) {
      var s = e.includes(t.id);
      return e.includes(i.id) - s
    })), t
  },
  handleErrorTourist: function(t) {
    var e = t.currentTarget.dataset,
      i = e.item,
      s = e.policyIndex,
      r = e.crowdIndex,
      o = e.peopleIndex;
    if ("学信未认证" === i.limitContent && i.certNo) {
      var n = c.mobile + "scenery_1/studentCertification?a=" + i.linkerName + "&b=" + i.certNo + "&c=" + i.id + "&unionid=" + this.unionId + "&sid=" + this.sceneryId + "&policyid=" + this.policyId + "&t=" + i.studentValidateType;
      a.default.go({
        url: "/page/top/pages/webview/webview?id=" + encodeURIComponent(n)
      }), this.clickStudentTourist = {
        click: !0,
        policyIndex: s,
        crowdIndex: r,
        peopleIndex: o
      }, d.EventTrack.track(100447)
    }
  },
  studentCertificationBack: function() {
    var e = this;
    return i(t().mark((function i() {
      var s, r, o, u, a, c, d, l, p, f, h, I, L, m, v, T;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (s = e.data, r = s.policyTouristsList, o = s.touristsList, u = s.basicInfo, a = s.selectDate, c = s.isTermTicket, d = e.clickStudentTourist || {}, l = d.click, p = d.policyIndex, f = d.crowdIndex, h = d.peopleIndex, !(l && p > -1 && f > -1 && h > -1)) {
              t.next = 11;
              break
            }
            return e.clickStudentTourist.click = !1, I = r[p], L = I.customersList[f].peopleList[h], m = e.getPolicyInfoToPop(I, f), t.next = 9, (0, n.touristItemVerify)({
              unionId: e.unionId,
              openId: e.openId,
              policyInfo: m,
              touristItem: L,
              selectDate: a,
              basicInfo: u,
              isTermTicket: c
            });
          case 9:
            !(v = t.sent).limitContent && o.length > 0 && ((T = o.findIndex((function(t) {
              return t.id === L.id
            }))) > -1 && (o.splice(T, 1, v), I.customersList[f].peopleList[h] = v, e.setData({
              policyTouristsList: r,
              touristsList: o,
              fastTouristsList: o && o.slice(0, 3) || []
            }, (function() {
              e.updateShowInputModule()
            }))));
          case 11:
          case "end":
            return t.stop()
        }
      }), i, e)
    })))()
  },
  touristModuleNoClick: function() {
    this.showToast("请选择使用日期")
  },
  handleAddOrEditTouristsPopBack: function(t) {
    var e = t.detail,
      i = e.from,
      s = e.popType,
      r = e.touristItem,
      o = this.data.touristsList;
    if ("add" === s) {
      var n = this.handleAddChangeEditTourist(r);
      n && (o = n.touristsList, s = n.isAdd ? "add" : "edit")
    }
    "touristsList" === i ? this.handleEditTouristsPopFromTouristsList(s, r, o) : this.handleEditTouristsPopFromTouristsModule(s, r, o), r.limitSubContent || this.cleanAttach()
  },
  handleEditTouristsPopFromTouristsList: function(e, o, u) {
    var a = this;
    return i(t().mark((function c() {
      var d, l, p, f, h, I, L, m, v, T, y, x, g;
      return t().wrap((function(c) {
        for (;;) switch (c.prev = c.next) {
          case 0:
            if (d = a.data, l = d.policyTouristsList, p = d.basicInfo, f = d.selectDate, h = d.touristsPop, I = d.isTermTicket, "add" !== e) {
              c.next = 5;
              break
            }
            return u = a.sortTouristsList(u), a.setData({
              touristsList: u,
              fastTouristsList: u && u.slice(0, 3) || []
            }, (function() {
              a.updateShowInputModule()
            })), c.abrupt("return");
          case 5:
            return (L = u.findIndex((function(t) {
              return t.id === o.id
            }))) > -1 && u.splice(L, 1, o), m = function() {
              var e = i(t().mark((function e() {
                var i, r, u, c, d, h, L, m, v, T, y, x, g, w, k, P, b, C, S, D, N, A, E, M, O, V;
                return t().wrap((function(t) {
                  for (;;) switch (t.prev = t.next) {
                    case 0:
                      i = !0, r = !1, u = void 0, t.prev = 3, c = l.entries()[Symbol.iterator]();
                    case 5:
                      if (i = (d = c.next()).done) {
                        t.next = 71;
                        break
                      }
                      if (h = s(d.value, 2), h[0], (L = h[1]).customersList && L.customersList.length) {
                        t.next = 9;
                        break
                      }
                      return t.abrupt("continue", 68);
                    case 9:
                      m = !0, v = !1, T = void 0, t.prev = 12, y = L.customersList.entries()[Symbol.iterator]();
                    case 14:
                      if (m = (x = y.next()).done) {
                        t.next = 54;
                        break
                      }
                      if (g = s(x.value, 2), w = g[0], (k = g[1]).peopleList && k.peopleList.length) {
                        t.next = 18;
                        break
                      }
                      return t.abrupt("continue", 51);
                    case 18:
                      P = !0, b = !1, C = void 0, t.prev = 21, S = k.peopleList.entries()[Symbol.iterator]();
                    case 23:
                      if (P = (D = S.next()).done) {
                        t.next = 37;
                        break
                      }
                      if (N = s(D.value, 2), A = N[0], E = N[1], o.id === E.id) {
                        t.next = 27;
                        break
                      }
                      return t.abrupt("continue", 34);
                    case 27:
                      return M = a.getPolicyInfoToPop(L, w), t.next = 30, (0, n.touristItemVerify)({
                        unionId: a.unionId,
                        openId: a.openId,
                        policyInfo: M,
                        touristItem: o,
                        selectDate: f,
                        basicInfo: p,
                        isTermTicket: I
                      });
                    case 30:
                      if (O = t.sent) {
                        t.next = 33;
                        break
                      }
                      return t.abrupt("continue", 34);
                    case 33:
                      O.limitContent && "学信未认证" !== O.limitContent ? (k.peopleList.splice(A, 1), k.remainingPeopleCount++, (V = L.selectedTouristIdList.findIndex((function(t) {
                        return t === o.id
                      }))) > -1 && L.selectedTouristIdList.splice(V, 1)) : k.peopleList[A] = O;
                    case 34:
                      P = !0, t.next = 23;
                      break;
                    case 37:
                      t.next = 43;
                      break;
                    case 39:
                      t.prev = 39, t.t0 = t.catch(21), b = !0, C = t.t0;
                    case 43:
                      t.prev = 43, t.prev = 44, !P && S.return && S.return();
                    case 46:
                      if (t.prev = 46, !b) {
                        t.next = 49;
                        break
                      }
                      throw C;
                    case 49:
                      return t.finish(46);
                    case 50:
                      return t.finish(43);
                    case 51:
                      m = !0, t.next = 14;
                      break;
                    case 54:
                      t.next = 60;
                      break;
                    case 56:
                      t.prev = 56, t.t1 = t.catch(12), v = !0, T = t.t1;
                    case 60:
                      t.prev = 60, t.prev = 61, !m && y.return && y.return();
                    case 63:
                      if (t.prev = 63, !v) {
                        t.next = 66;
                        break
                      }
                      throw T;
                    case 66:
                      return t.finish(63);
                    case 67:
                      return t.finish(60);
                    case 68:
                      i = !0, t.next = 5;
                      break;
                    case 71:
                      t.next = 77;
                      break;
                    case 73:
                      t.prev = 73, t.t2 = t.catch(3), r = !0, u = t.t2;
                    case 77:
                      t.prev = 77, t.prev = 78, !i && c.return && c.return();
                    case 80:
                      if (t.prev = 80, !r) {
                        t.next = 83;
                        break
                      }
                      throw u;
                    case 83:
                      return t.finish(80);
                    case 84:
                      return t.finish(77);
                    case 85:
                    case "end":
                      return t.stop()
                  }
                }), e, a, [
                  [3, 73, 77, 85],
                  [12, 56, 60, 68],
                  [21, 39, 43, 51],
                  [44, , 46, 50],
                  [61, , 63, 67],
                  [78, , 80, 84]
                ])
              })));
              return function() {
                return e.apply(this, arguments)
              }
            }(), c.next = 10, m();
          case 10:
            h.policyTouristsItem && (v = h.policyIndex, T = l[v], y = {}, "fastTourists" === h.fromBtn ? y = {
              selectedTouristIdList: T.selectedTouristIdList || [],
              disableSelectedTouristIdList: []
            } : "userChange" === h.fromBtn ? (x = [o.id], g = T.selectedTouristIdList.filter((function(t) {
              return t !== o.id
            })), y = {
              selectedTouristIdList: x,
              disableSelectedTouristIdList: g
            }) : y = {
              selectedTouristIdList: [],
              disableSelectedTouristIdList: T.selectedTouristIdList || []
            }, a.setData({
              touristsPop: r({}, h, {
                policyTouristsItem: T
              }, y)
            })), a.setDataList(u, l);
          case 12:
          case "end":
            return c.stop()
        }
      }), c, a)
    })))()
  },
  handleEditTouristsPopFromTouristsModule: function(e, s, r) {
    var o = this;
    return i(t().mark((function i() {
      var n, u, a, c, d, l, p, f;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (n = o.data, u = n.policyTouristsList, a = n.touristsPop, c = a.policyIndex, d = a.crowdIndex, l = a.peopleIndex, r.length ? (p = r.findIndex((function(t) {
                return t.id === s.id
              }))) > -1 && r.splice(p, 1, s) : r.push(s), !s.limitContent || "学信未认证" === s.limitContent || "add" === e) {
              t.next = 15;
              break
            }
            if (!(c > -1 && d > -1 && l > -1)) {
              t.next = 13;
              break
            }
            return u[c].customersList[d].peopleList.splice(l, 1), f = u[c].selectedTouristIdList.findIndex((function(t) {
              return t === s.id
            })), u[c].selectedTouristIdList.splice(f, 1), u[c].customersList[d].remainingPeopleCount++, o.setDataList(r, u), t.abrupt("return");
          case 13:
            return o.setDataList(r, u), t.abrupt("return");
          case 15:
            "add" === e ? u = o.handleAddTouristToPolicy(s) : c > -1 && d > -1 && l > -1 ? u[c] && u[c].customersList[d] && u[c].customersList[d].peopleList[l] && (u[c].customersList[d].peopleList[l] = s) : u = o.setQuickTouristItem(s), o.setDataList(r, u);
          case 17:
          case "end":
            return t.stop()
        }
      }), i, o)
    })))()
  },
  handleAddTouristToPolicy: function(t) {
    var e = this.data,
      i = e.policyTouristsList,
      s = e.touristsPop,
      r = s.policyIndex,
      o = s.crowdIndex,
      n = o > -1 ? o : 0,
      u = i[r > -1 ? r : 0],
      a = u && u.customersList && u.customersList[n] || {};
    if (!a) return i;
    if (a && a.remainingPeopleCount > 0) a.peopleList.push(t), a.remainingPeopleCount = a.needPeopleCount - a.peopleList.length, u.selectedTouristIdList.push(t.id);
    else {
      var c = a.peopleList.length,
        d = a.peopleList[c - 1].id;
      a.peopleList[c - 1] = t;
      var l = u.selectedTouristIdList && u.selectedTouristIdList.findIndex((function(t) {
        return String(t) === String(d)
      }));
      l > -1 && u.selectedTouristIdList.splice(l, 1, t.id), t.id !== d && this.showToast("游客切换为" + t.linkerName)
    }
    return i
  },
  handleAddChangeEditTourist: function(t) {
    var e = this.data.touristsList,
      i = t.linkerName,
      s = t.listNos,
      r = t.mobile;
    if (!e || !e.length) return {
      touristsList: e = [t],
      isAdd: !0
    };
    var o = !1;
    return e = e.map((function(e) {
      if (e.listNos && e.listNos.length && e.listNos.some((function(t) {
          return s && s.some((function(e) {
            return t.certType === e.certType && t.certNo === e.certNo
          }))
        }))) return o = !0, t;
      return e.linkerName === i && e.mobile === r || e.id === t.id ? (o = !0, t) : e
    })), o || e.unshift(t), {
      touristsList: e,
      isAdd: !o
    }
  },
  updateNoTouristsFormVal: function(t) {
    var e = t.detail;
    this.setData({
      "noTouristsInfo.formVal": e
    })
  },
  updateShowInputModule: function() {
    var e = this;
    return i(t().mark((function i() {
      var s, r, o, n, u, a, c, d, l;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            s = e.data, r = s.basicInfo, o = s.touristsList, n = s.noTouristsInfo, u = s.touristsData, a = s.policyTouristsList, c = r && r.needEnglishName ? 3 : 4, d = a && a.length && (a.length > 1 || a[0].customersList && a[0].customersList.length > 1), l = !(!(n.formConfig && n.formConfig.length <= c && o && 0 === o.length && u && 1 === u.needPeopleCount) || d), e.setData({
              "touristsData.showInputModule": l
            });
          case 5:
          case "end":
            return t.stop()
        }
      }), i, e)
    })))()
  },
  clearPageAnchor: function() {
    this.setData({
      scrollId: ""
    })
  }
};