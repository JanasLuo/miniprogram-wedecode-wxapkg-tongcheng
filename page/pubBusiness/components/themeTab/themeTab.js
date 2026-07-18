require("../../../../@babel/runtime/helpers/Objectentries");
var t = require("../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t) {
  return function() {
    var e = t.apply(this, arguments);
    return new Promise((function(t, a) {
      return function i(r, n) {
        try {
          var o = e[r](n),
            d = o.value
        } catch (t) {
          return void a(t)
        }
        return o.done ? void t(d) : Promise.resolve(d).then((function(t) {
          i("next", t)
        }), (function(t) {
          i("throw", t)
        }))
      }("next")
    }))
  }
}

function a(t, e, a) {
  return e in t ? Object.defineProperty(t, e, {
    value: a,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[e] = a, t
}
var i, r = function(t, e) {
    if (Array.isArray(t)) return t;
    if (Symbol.iterator in Object(t)) return function(t, e) {
      var a = [],
        i = !0,
        r = !1,
        n = void 0;
      try {
        for (var o, d = t[Symbol.iterator](); !(i = (o = d.next()).done) && (a.push(o.value), !e || a.length !== e); i = !0);
      } catch (t) {
        r = !0, n = t
      } finally {
        try {
          !i && d.return && d.return()
        } finally {
          if (r) throw n
        }
      }
      return a
    }(t, e);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  n = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var a = arguments[e];
      for (var i in a) Object.prototype.hasOwnProperty.call(a, i) && (t[i] = a[i])
    }
    return t
  },
  o = require("../../../../util/calendar"),
  d = (i = o) && i.__esModule ? i : {
    default: i
  },
  s = require("../../config"),
  c = require("../../util/storage"),
  u = require("../../util/tool"),
  p = require("../../util/track"),
  m = require("../../util/wrapConfig"),
  l = /^1\d{10}$/,
  v = {
    vacation: {
      modid: "mgMIMKdQD",
      refid: "2000068887"
    },
    tailor: {
      modid: "my33aPZZp",
      refid: "2000317636"
    },
    usecar: {
      modid: "m770zSuzb",
      refid: "2000317637"
    }
  },
  f = {
    travel: {
      tailor: "21",
      usecar: "22"
    }
  },
  h = function() {
    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
      e = arguments[1];
    (0, p.track)(n({
      category: "cvg2021_xdj_度假_去旅行频道"
    }, t), e)
  };
Component((0, m.wrapComponentConfig)({
  properties: {
    pageName: {
      type: String,
      value: ""
    },
    activeThemeId: {
      type: String,
      value: "",
      observer: function(t) {
        t && this.setData({
          activeId: t
        })
      }
    },
    locationType: {
      type: Number,
      value: 1
    },
    locationCity: {
      type: Object,
      value: {},
      observer: function(t, e) {
        (t && t.cid) != (e && e.cid) && (this.getKeywords(t.cid), this.setData({
          depId: t.cid,
          depName: t.cname
        }))
      }
    },
    gpsCity: {
      type: Object,
      value: {},
      observer: function(t) {
        t.cid && this.setData({
          dpDepId: t.cid,
          dpDepName: t.cname
        })
      }
    },
    privateConfig: {
      type: Object,
      value: {}
    }
  },
  data: {
    activeId: "groupTour",
    activeName: "跟团游",
    themeList: [{
      id: "groupTour",
      text: "跟团游",
      image: "https://pic5.40017.cn/i/ori/1z3PfoCW2K4.png",
      btnText: "查询"
    }, {
      id: "tailor",
      text: "定制旅行",
      image: "https://pic5.40017.cn/i/ori/1z3PgVR4Ewg.png",
      btnText: "一键定制"
    }, {
      id: "dp",
      text: "机票+酒店",
      image: "https://pic5.40017.cn/i/ori/1z3Pgj95HUY.png",
      btnText: "查询"
    }, {
      id: "usecar",
      text: "包车游",
      image: "https://pic5.40017.cn/i/ori/1z3PdSScl6U.png",
      btnText: "一键包车"
    }],
    depId: "",
    depName: "",
    destId: "",
    destName: "",
    entityName: "",
    destBelong: "",
    quickOptionMap: {},
    quickOptions: [],
    mobile: "",
    keywordId: "",
    visible: !1,
    succeed: !1,
    orderNo: "",
    tripType: "comeback",
    minDate: "",
    minDateDisplay: "",
    maxDate: "",
    maxDateDisplay: "",
    cityType: "",
    dpDepId: "321",
    dpDepName: "上海",
    depPortCode: "",
    depPortName: "",
    dpDestId: "",
    dpDestName: "",
    destPortCode: "",
    destPortName: "",
    rotate: 0,
    animationData: {},
    animationData2: {},
    btnText: "查询",
    disabled: !1,
    privateInfo: {
      isAdd: !1
    }
  },
  lifetimes: {
    attached: function() {
      this.animation = wx.createAnimation({
        duration: 300,
        timingFunction: "ease"
      }), this.animation2 = wx.createAnimation({
        duration: 300,
        timingFunction: "ease"
      })
    }
  },
  pageLifetimes: {
    show: function() {
      if ("dp" !== this.data.activeId) {
        if ("groupTour" !== this.data.activeId) {
          var t = (0, c.getStorageSync)("selectDestCity") || {},
            e = t.cityId,
            i = t.keyword,
            r = t.entityName,
            n = void 0 === r ? "" : r;
          !i || i === this.data.destName && n === this.data.destName || (this.setData({
            destId: e || "",
            destName: i,
            entityName: n
          }), e || this.onQuick({
            type: "autoTap",
            currentTarget: {
              dataset: {
                item: {
                  name: i
                }
              }
            }
          }), (0, c.setStorageSync)("selectDestCity", null))
        }
      } else {
        var o, d = (0, c.getStorageSync)("selectAirportCity") || {},
          s = d.cid,
          u = d.cname,
          p = d.portCode,
          m = d.portName,
          l = this.data.cityType,
          v = l.charAt(0).toUpperCase() + l.slice(1);
        s && u && this.setData((a(o = {}, "dp" + v + "Id", s), a(o, "dp" + v + "Name", u), a(o, l + "PortCode", p || ""), a(o, l + "PortName", m ? m + "机场" : ""), o)), (0, c.setStorageSync)("selectAirportCity", null)
      }
    }
  },
  methods: {
    getKeywords: function(a) {
      var i = this;
      return e(t().mark((function e() {
        var r, n;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return t.next = 2, (0, u.djRequest)({
                method: "POST",
                url: s.baseURL + "/vacation/webapp/travel/keyword",
                data: {
                  cityId: a
                }
              });
            case 2:
              r = t.sent, n = r || {}, i.setData({
                quickOptionMap: n,
                quickOptions: n[i.data.activeId] || []
              }, (function() {
                i.keywordExpose()
              }));
            case 5:
            case "end":
              return t.stop()
          }
        }), e, i)
      })))()
    },
    keywordExpose: function() {
      var t = this,
        e = this.data,
        a = e.activeName,
        i = e.quickOptions;
      (void 0 === i ? [] : i).forEach((function(e) {
        h({
          action: "view",
          label: "推荐词",
          value: {
            tab: a,
            content: e.name
          },
          observer: {
            dom: ".quick-option"
          }
        }, t)
      }))
    },
    onThemeClick: function(t) {
      var e = this,
        a = t.currentTarget.dataset.item,
        i = this.data,
        r = i.activeId,
        n = i.quickOptionMap,
        o = i.destId,
        d = i.destName;
      a.id !== r && (this.setData({
        activeId: a.id,
        activeName: a.text,
        quickOptions: n[a.id] || [],
        btnText: a.btnText
      }, (function() {
        e.keywordExpose()
      })), "tailor" !== a.id && "usecar" !== a.id || o || !d || this.onQuick({
        type: "autoTap",
        currentTarget: {
          dataset: {
            item: {
              name: d
            }
          }
        }
      }), h({
        label: "tab切",
        value: {
          tab: a.text
        }
      }), h({
        action: "view",
        label: "搜索框",
        value: {
          tab: a.text
        }
      }), h({
        action: "view",
        label: "跳转按钮",
        value: {
          tab: a.text
        }
      }))
    },
    onGotoDep: function(t) {
      var e = this.data,
        a = e.locationCity,
        i = e.activeId,
        r = a || {},
        n = r.cname,
        o = r.cid,
        d = t.currentTarget.dataset.type;
      this.setData({
        cityType: d
      }), wx.navigateTo({
        url: "/page/pubBusiness/views/dep/dep?page=mhome&formCity=" + encodeURIComponent(n) + "&fromCityId=" + o + "&biz=" + i
      })
    },
    onGotoDest: function() {
      var t = this.data,
        e = t.activeId,
        a = t.activeName;
      return h({
        label: "搜索框",
        value: {
          tab: a
        }
      }), "groupTour" === e ? void(0, u.openUrl)("/tourism/dest?category=CXY") : void wx.navigateTo({
        url: "/page/pubBusiness/views/destsearch/destsearch?refer=" + ("usecar" === e ? "charterTab" : "tailorTab")
      })
    },
    onQuick: function(t) {
      var e = t.currentTarget.dataset.item,
        a = this.data,
        i = a.activeId,
        r = a.activeName,
        n = a.destName;
      if ("autoTap" === t.type || e.name !== n) {
        var o = "";
        "autoTap" === t.type && (o = (this.data.quickOptions.find((function(t) {
          return t.name === e.name
        })) || {}).id || ""), this.setData({
          destId: e.id || o,
          destName: e.name,
          entityName: ""
        }), ("tailor" === i || "usecar" === i) && !e.id && !o && this.getTailorInfo(e.name), h({
          label: "推荐词",
          value: {
            tab: r,
            content: e.name
          }
        })
      }
    },
    getTailorInfo: function(a) {
      var i = this;
      return e(t().mark((function e() {
        var r, n, o;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return i.setData({
                disabled: !0
              }), t.next = 3, (0, u.djRequest)({
                method: "POST",
                url: s.baseURL + "/vacation/webapp/list/initTailor",
                data: {
                  keyword: a,
                  belong: 1 === Number(i.data.destBelong) ? 2 : 1
                }
              });
            case 3:
              r = t.sent, n = (r || {}).destination, o = (n || {}).keywordCityId, i.setData({
                disabled: !1,
                keywordId: o
              });
            case 7:
            case "end":
              return t.stop()
          }
        }), e, i)
      })))()
    },
    onInput: function(t) {
      this.setData({
        mobile: t.detail.value
      })
    },
    onClear: function() {
      this.setData({
        mobile: ""
      })
    },
    onExchange: function() {
      var t = this;
      if (this.data.dpDestId) {
        this.animation.opacity(0).translate(48).step(), this.animation2.opacity(0).translate(-48).step(), this.setData({
          animationData: this.animation.export(),
          animationData2: this.animation2.export(),
          rotate: this.data.rotate - 180
        }), clearTimeout(e);
        var e = setTimeout((function() {
          t.animation.opacity(1).translate(0).step(), t.animation2.opacity(1).translate(0).step();
          var a = t.data,
            i = a.dpDepId,
            r = a.dpDepName,
            n = a.dpDestId,
            o = a.dpDestName,
            d = t.data,
            s = d.depPortCode,
            c = d.depPortName,
            u = d.destPortCode,
            p = d.destPortName;
          t.setData({
            animationData: t.animation.export(),
            animationData2: t.animation2.export(),
            dpDepId: n,
            dpDepName: o,
            depPortCode: u,
            depPortName: p,
            dpDestId: i,
            dpDestName: r,
            destPortCode: s,
            destPortName: c
          }), clearTimeout(e)
        }), 300)
      }
    },
    onSwitch: function(t) {
      var e = t.currentTarget.dataset.item;
      this.data.tripType !== e && this.setData({
        tripType: e,
        maxDate: "",
        maxDateDisplay: ""
      })
    },
    onDateClick: function() {
      var t = this,
        e = this.data,
        a = e.tripType,
        i = e.minDate,
        n = e.maxDate,
        o = Date.now() + (wx.tcfw.getStorageSync("serverTimeDiff") || 0),
        s = wx.tcDate(o).format(),
        c = wx.tcDate(s).add(179, "d").format();
      d.default.show({
        today: new Date(o),
        startDate: new Date(o),
        endDate: c,
        selectDate: "cometo" === a ? i : "",
        range: "comeback" === a,
        rangeTips: [],
        currentDate: "comeback" === a && i && n ? [i, n] : [],
        soursePath: "pubBusiness",
        callback: function(e) {
          if (Array.isArray(e)) {
            var a = r(e, 2),
              i = a[0],
              n = a[1];
            t.setData({
              minDate: i.date,
              maxDate: n.date,
              minDateDisplay: wx.tcDate(i.date).format("M月D日"),
              maxDateDisplay: wx.tcDate(n.date).format("M月D日")
            })
          } else t.setData({
            minDate: e.date,
            minDateDisplay: wx.tcDate(e.date).format("M月D日")
          })
        }
      })
    },
    onSearch: function() {
      var t = this.data,
        e = t.activeId,
        a = t.activeName;
      if ("dp" !== e) {
        var i = this.data,
          n = i.depId,
          o = i.depName,
          d = i.destName;
        if (d)
          if ("groupTour" !== this.data.activeId) this.submit();
          else {
            h({
              label: "跳转按钮",
              value: {
                tab: a,
                content: d
              }
            });
            var s = v.vacation,
              c = s.modid,
              p = s.refid;
            (0, u.openUrl)("/tourism/list?category=CXY&modid=" + c + "&refid=" + p + "&srcid=" + n + "&src=" + o + "&dest=" + d)
          }
        else wx.showToast({
          title: "请选择目的地",
          icon: "none"
        })
      } else {
        var m = v.vacation,
          l = m.modid,
          f = m.refid,
          b = this.data,
          D = b.dpDepId,
          y = b.dpDepName,
          g = b.dpDestId,
          w = b.dpDestName,
          x = b.tripType,
          I = b.minDate,
          N = b.maxDate,
          T = this.data,
          C = T.depPortCode,
          k = T.depPortName,
          P = T.destPortCode,
          S = T.destPortName;
        if (!w) return void wx.showToast({
          title: "请选择目的地",
          icon: "none"
        });
        var O = {
          depCityId: D,
          depCityName: y,
          depPortCode: C,
          depPortName: k,
          destCityId: g,
          destCityName: w,
          destPortCode: P,
          destPortName: S,
          tripType: x,
          startDate: I || wx.tcDate().add(1, "d").format(),
          endDate: "comeback" === x ? N : void 0,
          modid: l,
          refid: f
        };
        h({
          label: "跳转按钮",
          value: {
            tab: a,
            content: w
          }
        });
        var q = Object.entries(O).filter((function(t) {
          var e = r(t, 2),
            a = (e[0], e[1]);
          return null != a
        })).map((function(t) {
          var e = r(t, 2);
          return e[0] + "=" + e[1]
        })).join("&");
        (0, u.openUrl)("/tourism/th/resource?" + q)
      }
    },
    submit: function() {
      var a = this;
      return e(t().mark((function e() {
        var i, r, n, o, d, c, p, m, b, D, y, g, w, x, I, N;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (i = a.data, r = i.pageName, n = i.activeId, o = i.activeName, d = i.depId, c = i.depName, p = i.destId, m = i.destName, b = i.keywordId, D = a.data.mobile.trim()) {
                t.next = 5;
                break
              }
              return wx.showToast({
                title: "请输入您的联系方式方便定制师联系",
                icon: "none"
              }), t.abrupt("return");
            case 5:
              if (l.test(D)) {
                t.next = 8;
                break
              }
              return wx.showToast({
                title: "请输入正确的手机号",
                icon: "none"
              }), t.abrupt("return");
            case 8:
              return h({
                label: "跳转按钮",
                value: {
                  tab: o,
                  content: m
                }
              }), a.setData({
                visible: !0,
                succeed: !1,
                orderNo: ""
              }), t.next = 12, (0, u.djRequest)({
                method: "POST",
                url: s.baseURL + "/vacation/webapp/list/createOrder",
                data: {
                  srcId: d,
                  src: c,
                  destId: p || b,
                  destName: m,
                  phone: D,
                  businessType: "usecar" === n ? 1 : 0,
                  RefId: v[n].refid,
                  fromPage: f[r][n]
                }
              });
            case 12:
              if (y = t.sent, w = (g = y || {}).IsSuccess, x = g.Code, I = g.Message, w) {
                t.next = 19;
                break
              }
              return N = "出了点问题，稍后请重试", "4000" === x ? N = "您已提交了同样目的地的定制需求单，我们正在处理了哦，请勿重复提交~" : "4001" === x && (N = I), a.setData({
                visible: !1
              }, (function() {
                wx.showToast({
                  title: N,
                  icon: "none"
                })
              })), t.abrupt("return");
            case 19:
              if ("6001" !== x && "6002" !== x) {
                t.next = 22;
                break
              }
              return a.setData({
                visible: !1
              }, (function() {
                (0, u.openUrl)(I)
              })), t.abrupt("return");
            case 22:
              a.setData({
                succeed: !0,
                orderNo: I
              });
            case 23:
            case "end":
              return t.stop()
          }
        }), e, a)
      })))()
    },
    getInfo: function(t) {
      var e = t.detail || {},
        a = e.isAdded,
        i = e.userId,
        r = !(!a || !i);
      this.setData({
        privateInfo: {
          isAdd: r
        }
      }), h({
        action: "view",
        label: "私域按钮",
        value: {
          add: r ? 2 : 1
        },
        observer: {
          dom: ".inquire-btn"
        }
      }, this)
    },
    sendInfo: function() {
      var t = this.data.privateInfo.isAdd;
      h({
        label: "私域按钮",
        value: {
          add: t ? 2 : 1
        }
      })
    }
  }
}));