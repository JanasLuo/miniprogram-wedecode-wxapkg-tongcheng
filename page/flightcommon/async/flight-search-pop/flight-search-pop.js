require("../../../../@babel/runtime/helpers/Arrayincludes");
var e = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var a = arguments[t];
      for (var i in a) Object.prototype.hasOwnProperty.call(a, i) && (e[i] = a[i])
    }
    return e
  },
  t = require("./enum"),
  a = require("./utils"),
  i = require("../../util/utils"),
  n = require("../../tq/tq"),
  o = require("../../../home/index/store/index.js"),
  r = "",
  s = require("../../wk/index").WuKongJS,
  d = require("../../../../util/calendar.js");
Component({
  properties: {
    zIndex: {
      type: Number,
      value: 1e4
    },
    needShow: {
      type: Boolean,
      value: !1
    },
    flightData: {
      type: Object,
      value: {}
    },
    iflightData: {
      type: Object,
      value: {}
    },
    extends: {
      type: Object,
      value: {}
    },
    tripType: {
      type: Number,
      value: 0
    },
    pageType: {
      type: Number,
      value: 1
    }
  },
  options: {
    pureDataPattern: /^_/,
    virtualHost: !0
  },
  data: {
    showOd: !1,
    otherData: {
      totalTopHeight: "",
      cabinOptions: [{
        label: "经济舱",
        value: "economy",
        className: "c_economy"
      }, {
        label: "公务/头等舱",
        value: "business",
        className: "c_business"
      }],
      TIP_KEY: "od_tip_bubble_shown",
      showTip: !1,
      tabOption: {
        0: "OW",
        1: "RT"
      },
      TypeOption: {
        "0-1": "OW_IN",
        "0-2": "OW_OUT",
        "1-1": "RT_IN",
        "1-2": "RT_OUT"
      },
      TypeRealOption: {
        L_OW_IN: {
          hx: "国内",
          xc: "单程"
        },
        L_OW_OUT: {
          hx: "国际",
          xc: "单程"
        },
        L_RT_IN: {
          hx: "国内",
          xc: "往返"
        },
        L_RT_OUT: {
          hx: "国际",
          xc: "往返"
        }
      },
      cabinOpion: {
        0: "economy",
        1: "business",
        "Y|S": "economy",
        "C|F": "business",
        C: "business",
        F: "business"
      },
      odC: "od_IN",
      odCabin: "",
      beforeForm: {}
    },
    site: {
      cityType: "dep",
      isCitySwitching: !1,
      rotate: 0
    },
    calendar: {
      startDate: (0, a.getFormatDate)("START", "")
    },
    passenger: {
      show: !1,
      list: [1, 0, 0],
      isIFlight: !1
    },
    tabActIndex: 0,
    tabs: [{
      label: "单程",
      hasTip: !1
    }, {
      label: "往返",
      hasTip: !0
    }],
    form: {
      dep: {},
      arr: {},
      calStart: "",
      calEnd: "",
      cabinVal: "economy",
      an: 1,
      cn: 0,
      baby: 0
    },
    jsRealHomeTab: 0,
    jsRealSuffix: "IN",
    jsRealT: "",
    jsForm: {},
    jsCabin: {}
  },
  observers: {
    needShow: function(e) {
      var t = this;
      this.setData({
        "passenger.show": !1
      }), e ? (this.setData({
        showOd: e
      }), this.init()) : setTimeout((function() {
        t.setData({
          showOd: !1
        })
      }), 50)
    },
    "tabActIndex, pageType": function() {
      this.updateJsRealT()
    },
    "form.dep, form.arr": function() {
      this.updateJsRealT(), this.updateJsForm()
    },
    "form.calStart, form.calEnd": function(e, t) {
      this.updateJsForm()
    }
  },
  lifetimes: {
    attached: function() {
      var e = this;
      wx.getSystemInfo({
        success: function(t) {
          var a = !!(((t = t || {}).system || "").toLowerCase().search("ios") + 1);
          e.setData({
            "otherData.totalTopHeight": "padding-top: " + ((a ? 44 : 48) + (t.statusBarHeight - 2 || 0)) + "px"
          })
        }
      })
    }
  },
  methods: {
    handlePopVisible: function(e) {
      var t = this;
      e && this.setData({
        showOd: !1
      }, (function() {
        t.close()
      }))
    },
    updateJsLoadT: function() {
      var e = this.properties,
        t = e.tripType,
        a = e.pageType;
      return this.data.otherData.TypeOption[t + "-" + a]
    },
    updateScopeType: function() {
      var e = this.data.form,
        t = e.dep,
        a = e.arr;
      return t.isInter || a.isInter ? "OUT" : "IN"
    },
    updateJsForm: function() {
      var e = this.data.form,
        t = e.dep,
        i = e.arr,
        n = e.calStart,
        o = e.calEnd,
        r = this.updateScopeType();
      this.setData({
        jsForm: {
          dep: (0, a.getTruncate)(t.ShowName, 6) || "出发城市",
          arr: (0, a.getTruncate)(i.ShowName, 6) || "到达城市",
          calStart_date: (0, a.getFormatDate)("DATE", n),
          calStart_week: "IN" === r ? (0, a.getFormatDate)("NEAR_WEEK", n) : (0, a.getFormatDate)("WEEK", n),
          calEnd_date: (0, a.getFormatDate)("DATE", o),
          calEnd_week: "IN" === r ? (0, a.getFormatDate)("NEAR_WEEK", o) : (0, a.getFormatDate)("WEEK", o),
          calCenter: (0, a.getDiffDate)(o, n),
          passenger: (this.data.form.an || 1) + "-" + (this.data.form.cn || 0) + "-" + (this.data.form.baby || 0)
        }
      })
    },
    updateJsRealT: function() {
      var e, t = this.data.form,
        a = t.dep,
        i = t.arr,
        n = !(a.isInter || i.isInter) ? "IN" : "OUT",
        r = this.data.otherData.tabOption[+this.data.tabActIndex],
        s = r ? "L_" + r + "_" + n : "",
        d = "od_" + r;
      e = "OUT" == n ? [a, i].filter((function(e) {
        return o.flightVm.isGAT(e)
      })).length ? 0 : 1 : 0, this.setData({
        jsRealSuffix: n,
        jsRealT: s,
        "otherData.odC": d,
        jsRealHomeTab: e
      })
    },
    init: function() {
      var e = this;
      this.setData({
        tabActIndex: Number(this.properties.tripType)
      }), this.setFormData(), wx.nextTick((function() {
        e.checkFirstVisit(0)
      }))
    },
    setFormData: function() {
      var e = this.properties,
        i = e.flightData,
        n = e.iflightData,
        o = this.updateJsLoadT(),
        r = {};
      switch (o) {
        case "OW_IN":
          Object.assign(i, {
            tt: 0
          }), r = (0, t.transformFlightParams)(i, o);
          break;
        case "OW_OUT":
          Object.assign(n, {
            tt: 0
          }), r = (0, t.transformFlightParams)(n, o);
          break;
        case "RT_IN":
          Object.assign(i, {
            tt: 1
          }), r = (0, t.transformFlightParams)(i, o);
          break;
        case "RT_OUT":
          Object.assign(n, {
            tt: 1
          }), r = (0, t.transformFlightParams)(n, o)
      }
      console.log("od-初始行程类型" + o + "：", r), this.bindSendEvent("web_test_open", {
        od_type: o || "",
        od_loadData: r,
        od_ins: i || {},
        od_outs: n || {}
      });
      var s = (0, a.tranNameType)(r._nametype),
        d = (0, a.tranHasAirPort)(r.hasAirPort || 0, r._nametype),
        c = this.data.otherData.cabinOpion[r._cabin] || "economy",
        _ = {
          dep: {
            ShowName: [2, 3].includes(s[0]) ? r._dcpn : r._dcn,
            CityCode: r._dcp || r._dc || "",
            CityName: r._dcn || "",
            CityCodeReal: r._dc || "",
            PortName: r._dcpn || "",
            PortCode: r._dcp || "",
            nameType: s[0],
            countAirport: d[0],
            isInter: [1, 3].includes(s[0])
          },
          arr: {
            ShowName: [2, 3].includes(s[1]) ? r._acpn : r._acn,
            CityCode: r._acp || r._ac || "",
            CityName: r._acn || "",
            CityCodeReal: r._ac || "",
            PortName: r._acpn || "",
            PortCode: r._acp || "",
            nameType: s[1],
            countAirport: d[1],
            isInter: [1, 3].includes(s[1])
          },
          calStart: (0, a.getFormatDate)("BZ", r._dt),
          calEnd: r._tt ? (0, a.getFormatDate)("BZ", r._rt) : (0, a.getFormatDate)("BZ3", r._dt),
          cabinVal: c,
          an: r._an || 1,
          cn: r._cn || 0,
          baby: r._baby || 0
        };
      switch (this.setData({
          form: _
        }), this.setData({
          "otherData.odCabin": "od_" + c
        }), this.handleLocaldate(_.dep.CityCodeReal || "", ""), this.setData({
          "otherData.beforeForm": JSON.parse(JSON.stringify(_))
        }), o) {
        case "OW_IN":
          this.bindSendEvent("1_67_7", {}), this.bindSendEvent("1_67_8", {});
          break;
        case "RT_IN":
          this.bindSendEvent("1_26_3", {}), this.bindSendEvent("1_26_4", {});
          break;
        case "OW_OUT":
          this.bindSendEvent("1_48_1", {}), this.bindSendEvent("1_48_2", {});
          break;
        case "RT_OUT":
          this.bindSendEvent("1_50_1", {}), this.bindSendEvent("1_50_2", {})
      }
    },
    handleTabClick: function(e) {
      var t = e.currentTarget.dataset.index;
      if (this.data.tabActIndex !== t) switch (this.setData({
          tabActIndex: t
        }), this.updateJsLoadT()) {
        case "OW_IN":
          this.bindSendEvent("1_67_3", {
            xc: 1 == t ? "往返" : "单程"
          });
          break;
        case "RT_IN":
          this.bindSendEvent("1_26_5", {
            xc: 1 == t ? "往返" : "单程"
          });
          break;
        case "OW_OUT":
          this.bindSendEvent("1_48_7", {
            traceid: (0, i.getTraceId)(),
            xc: 1 == t ? "往返" : "单程"
          });
          break;
        case "RT_OUT":
          this.bindSendEvent("1_50_5", {
            traceid: (0, i.getTraceId)(),
            xc: 1 == t ? "往返" : "单程"
          })
      }
      this.checkFirstVisit(1)
    },
    checkFirstVisit: function(e) {
      if (1 !== this.properties.tripType)
        if (0 === e) {
          var t = wx.getStorageSync(this.data.otherData.TIP_KEY);
          this.setData({
            "otherData.showTip": !t
          })
        } else this.setData({
          "otherData.showTip": !1
        }), wx.setStorageSync(this.data.otherData.TIP_KEY, "true")
    },
    close: function() {
      this.checkFirstVisit(1), this.triggerEvent("close")
    },
    citySelect: function(t) {
      var a = this,
        i = t.currentTarget.dataset.type;
      switch (this.updateJsLoadT()) {
        case "OW_IN":
          this.bindSendEvent("1_67_2", {
            djwz: "arr" === i ? "到达城市" : "出发城市"
          });
          break;
        case "RT_IN":
          this.bindSendEvent("1_26_2", {
            djwz: "arr" === i ? "到达城市" : "出发城市"
          });
          break;
        case "OW_OUT":
          this.bindSendEvent("1_48_3", {
            djwz: "arr" === i ? "到达城市" : "出发城市"
          });
          break;
        case "RT_OUT":
          this.bindSendEvent("1_50_3", {
            djwz: "arr" === i ? "到达城市" : "出发城市"
          })
      }
      var n = this.data.form,
        r = n.dep,
        s = n.arr;
      this.setData({
        "site.cityType": i
      }), o.flightVm.toSelectCity({
        options: {
          from: 5,
          type: "dep" == i ? 1 : 2,
          start: r,
          end: s
        },
        success: function(t) {
          var n = e({}, t.start, {
              isInter: [1, 3].includes(+(t.start && t.start.nameType))
            }),
            o = e({}, t.end, {
              isInter: [1, 3].includes(+(t.end && t.end.nameType))
            });
          a.setData({
            form: e({}, a.data.form, {
              dep: n,
              arr: o
            })
          }), "dep" == i && a.handleLocaldate(n.CityCodeReal || "", "city"), a.bindSendEvent("web_test_flight_select", t || {})
        }
      })
    },
    handleLocaldate: function(t) {
      var i = this,
        o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
        r = this.data.form,
        s = r.calStart,
        d = r.calEnd;
      (0, n.request)({
        url: "https://wx.17u.cn/wxiflightapi/ts/localdate",
        method: "GET",
        data: {
          QueryType: 0,
          DepartureCityCode: t
        },
        success: function(t) {
          var n = t && t.data && t.data.data ? t.data.data : {};
          if ("city" == o) {
            var r = n && n.RemoteTime ? n.RemoteTime.substring(0, 10) : "",
              c = n && n.BeijingTime ? n.BeijingTime.substring(0, 10) : "",
              _ = new Date(s).getTime(),
              h = new Date(r).getTime(),
              m = new Date(c).getTime();
            (_ == m || h == m) && h > _ && i.setData({
              form: e({}, i.data.form, {
                calStart: (0, a.getFormatDate)("BZ1", s),
                calEnd: (0, a.getDiffBool)((0, a.getFormatDate)("BZ1", s), d) ? d : (0, a.getFormatDate)("BZ1", (0, a.getFormatDate)("BZ1", s))
              })
            })
          }
          i.setData({
            "calendar.startDate": (0, a.getFormatDate)("BZ", n.RemoteTime)
          })
        }
      })
    },
    cityEv: function() {
      var e = this;
      switch (this.updateJsLoadT()) {
        case "OW_IN":
        case "RT_IN":
          break;
        case "OW_OUT":
          this.bindSendEvent("1_48_3", {
            djwz: "互换"
          });
          break;
        case "RT_OUT":
          this.bindSendEvent("1_50_3", {
            djwz: "互换"
          })
      }
      this.data.site.isCitySwitching || (this.setData({
        "site.isCitySwitching": !0,
        "site.rotate": this.data.site.rotate - 180
      }), setTimeout((function() {
        var t = (0, a.swapDepAndArr)(e.data.form);
        e.handleLocaldate(t.dep.CityCodeReal || "", "city"), e.setData({
          form: t,
          "site.isCitySwitching": !1
        })
      }), 500))
    },
    openCalendar: function(t) {
      var i = t.currentTarget.dataset.type;
      switch (this.updateJsLoadT()) {
        case "OW_IN":
          this.bindSendEvent("1_67_4", {
            wz: "start" == i ? "出发日期" : "到达日期"
          });
          break;
        case "RT_IN":
          this.bindSendEvent("1_26_6", {
            wz: "start" == i ? "出发日期" : "到达日期"
          })
      }
      var n = this.data.form,
        o = n.dep,
        r = n.arr,
        s = n.calStart,
        c = n.calEnd,
        _ = this.data.otherData.tabOption[this.data.tabActIndex],
        h = this;
      switch (_) {
        case "OW":
          var m = "",
            l = "",
            b = {
              currentDate: [s, ""],
              rangeTipsOne: ""
            },
            p = e({
              soursePath: 0 == this.data.jsRealHomeTab ? "flight" : "iflight",
              startDate: this.data.calendar.startDate,
              endDate: (0, a.getFormatDate)("END", ""),
              hidePrice: !1,
              startport: o.CityCode,
              endport: r.CityCode,
              isSearchFlightMoreCity: !0
            }, b);
          d.show(e({}, p, {
            callback: function(t) {
              if (m = t.date, l = h.data.form.calEnd, (0, a.getDiffBool)(m, h.data.form.calEnd)) {
                var i = (0, a.getDiffDate)(h.data.form.calEnd, m);
                parseInt(i + "") > 3 && (l = (0, a.getFormatDate)("BZ3", m))
              } else l = (0, a.getFormatDate)("BZ3", m);
              h.setData({
                form: e({}, h.data.form, {
                  calStart: m,
                  calEnd: l
                })
              })
            }
          }));
          break;
        case "RT":
          var C = {
            flightActive: this.data.jsRealHomeTab,
            calendarType: "start" == i ? 1 : 2,
            departure: s,
            arrival: c,
            gostartDate: this.data.calendar.startDate,
            golastDate: (0, a.getFormatDate)("END", ""),
            startport: o.CityCode,
            endport: r.CityCode
          };
          getApp().globalData.flight.calendarInfo = e({}, C), wx.navigateTo({
            url: "/page/common/flightcalendar/calendar"
          }), getApp().globalData.flight.methods.setCalendar = function() {
            var t = getApp().globalData.flight.calendarInfo,
              i = t.departure,
              n = t.arrival;
            "L_RT_OUT" === h.data.jsRealT && i == n && ((0, a.getDiffBool)(null, n) || (n = (0, a.getFormatDate)("BZ1", i))), h.setData({
              form: e({}, h.data.form, {
                calStart: i,
                calEnd: n
              })
            })
          }
      }
    },
    selectCabin: function(e) {
      var t = e.currentTarget.dataset.value;
      switch (this.setData({
          "form.cabinVal": t
        }), this.updateJsLoadT()) {
        case "OW_IN":
          this.bindSendEvent("1_67_5", {
            djwz: "economy" == t ? "经济舱" : "公务/头等舱"
          });
          break;
        case "RT_IN":
          this.bindSendEvent("1_26_7", {
            djwz: "economy" == t ? "经济舱" : "公务/头等舱"
          });
          break;
        case "OW_OUT":
          this.bindSendEvent("1_48_3", {
            djwz: "舱等"
          });
          break;
        case "RT_OUT":
          this.bindSendEvent("1_50_3", {
            djwz: "舱等"
          })
      }
    },
    openPassenger: function() {
      var e = this.data.form,
        t = e.an,
        a = e.cn,
        i = e.baby;
      switch (this.setData({
          passenger: {
            show: !0,
            list: [t || 1, a || 0, i || 0],
            isIFlight: "IN" != this.data.jsRealSuffix
          }
        }), this.updateJsLoadT()) {
        case "OW_IN":
          this.bindSendEvent("1_67_6", {});
          break;
        case "RT_IN":
          this.bindSendEvent("1_26_8", {});
          break;
        case "OW_OUT":
          this.bindSendEvent("1_48_3", {
            djwz: "乘机人"
          });
          break;
        case "RT_OUT":
          this.bindSendEvent("1_50_3", {
            djwz: "乘机人"
          })
      }
    },
    confirmPeopleNum: function(t) {
      var a = this,
        i = t.detail || {},
        n = i.list,
        o = void 0 === n ? [] : n;
      return i.isCancel ? void this.setData({
        "passenger.show": !1
      }) : void(o.length && this.setData({
        form: e({}, this.data.form, {
          an: o[0],
          cn: o[1],
          baby: o[2]
        })
      }, (function() {
        a.setData({
          "passenger.show": !1
        })
      })))
    },
    applyTeamTicket: function(e) {
      var t = this.data.form,
        i = t.dep,
        n = t.arr,
        o = t.calEnd,
        r = t.cabinVal,
        s = this.data.jsRealT,
        d = e.detail.arr,
        c = {
          travelType: "0",
          departureCity: i.ShowName,
          arrivalCity: n.ShowName,
          departureDate: o,
          cabin: (0, a.getCabinStr)(s, r),
          adult: d[0],
          child: d[1],
          baby: d[2],
          position: "首页"
        },
        _ = "https://wx.17u.cn/wxiflight/groupTicket.html?" + Object.keys(c).map((function(e) {
          return e + "=" + c[e]
        })).join("&");
      wx.navigateTo({
        url: "/page/home/webview/webview?src=" + encodeURIComponent(_) + "&needwrap=1"
      })
    },
    submitEv: function() {
      var e = this.updateJsLoadT(),
        t = this.data.otherData.TypeRealOption[this.data.jsRealT] || {};
      switch (e) {
        case "OW_IN":
          this.bindSendEvent("1_67_1", {
            hx: t && t.hx || "",
            xc: t && t.xc || ""
          });
          break;
        case "RT_IN":
          this.bindSendEvent("1_26_1", {
            hx: t && t.hx || "",
            xc: t && t.xc || ""
          });
          break;
        case "OW_OUT":
          this.bindSendEvent("1_48_4", {
            traceid: (0, i.getTraceId)(),
            hx: t && t.hx || "",
            xc: t && t.xc || ""
          });
          break;
        case "RT_OUT":
          this.bindSendEvent("1_50_4", {
            traceid: (0, i.getTraceId)(),
            hx: t && t.hx || "",
            xc: t && t.xc || ""
          })
      }
      this.checkDepAndArr() && this.goBook(this.data.jsRealT)
    },
    checkDepAndArr: function() {
      var e = this.data.form,
        t = e.dep,
        a = e.arr;
      return !(t.CityCodeReal == a.CityCodeReal || t.PortCode && a.PortCode && t.PortCode == a.PortCode) || (wx.showToast({
        title: "出发与到达不能是相同城市哦",
        icon: "none",
        duration: 2e3
      }), !1)
    },
    setHomeData: function(e) {
      var t = this.data.form,
        a = t.dep,
        i = t.arr,
        n = {
          flightActive: this.data.jsRealHomeTab,
          goCity: a,
          backCity: i
        };
      ["L_OW_IN", "L_OW_OUT"].includes(e) && o.flightVm.setFlightHomeData(n)
    },
    goBook: function(e) {
      var t = this.data.form,
        i = t.dep,
        n = t.arr,
        o = t.calStart,
        r = t.calEnd,
        s = t.cabinVal,
        d = t.an,
        c = t.cn,
        _ = t.baby,
        h = [i.nameType, n.nameType].join(","),
        m = +this.data.tabActIndex,
        l = this.properties,
        b = l.flightData,
        p = l.iflightData,
        C = b && (b.innerRefid || b.RefId || b.refid || 0),
        y = p && (p.refId || 0),
        u = void 0,
        g = void 0;
      switch (e) {
        case "L_OW_IN":
          u = {
            tt: m,
            fromcitycode: i.CityCodeReal || "",
            dcn: i.CityName || "",
            tocitycode: n.CityCodeReal || "",
            acn: n.CityName || "",
            fromCode: i.PortCode || i.CityCodeReal || "",
            fromCity: i.PortName || i.CityName || "",
            toCode: n.PortCode || n.CityCodeReal || "",
            toCity: n.PortName || n.CityName || "",
            an: d,
            cn: c,
            baby: _,
            cabin: (0, a.getCabinStr)(e, s),
            date: o,
            backDate: "",
            fromNameType: i.nameType,
            toNameType: n.nameType,
            nametype: h,
            channel: "852",
            childticket: (c > 0 ? 1 : 0) + "," + (_ > 0 ? 1 : 0),
            RefId: C
          }, g = (0, a.getParamsLink)(u, e);
          break;
        case "L_OW_OUT":
          u = {
            tt: m,
            dc: i.CityCodeReal || "",
            dcn: i.CityName || "",
            ac: n.CityCodeReal || "",
            acn: n.CityName || "",
            dcp: [2, 3].includes(i.nameType) && i.PortCode || "",
            dcpn: [2, 3].includes(i.nameType) && i.PortName || "",
            acp: [2, 3].includes(n.nameType) && n.PortCode || "",
            acpn: [2, 3].includes(n.nameType) && n.PortName || "",
            an: d,
            cn: c,
            baby: _,
            cabin: (0, a.getCabinStr)(e, s),
            dt: o,
            at: "",
            fromNameType: i.nameType,
            toNameType: n.nameType,
            nametype: h,
            channel: "852",
            refId: y
          }, g = (0, a.getParamsLink)(u, e);
          break;
        case "L_RT_IN":
          u = {
            tt: m,
            fromcitycode: i.CityCodeReal || "",
            dcn: i.CityName || "",
            tocitycode: n.CityCodeReal || "",
            acn: n.CityName || "",
            fromCode: i.PortCode || i.CityCodeReal || "",
            fromCity: i.PortName || i.CityName || "",
            toCode: n.PortCode || n.CityCodeReal || "",
            toCity: n.PortName || n.CityName || "",
            an: d,
            cn: c,
            baby: _,
            cabin: (0, a.getCabinStr)(e, s),
            date: o,
            backDate: r,
            fromNameType: i.nameType,
            toNameType: n.nameType,
            nametype: h,
            channel: "852",
            childticket: (c > 0 ? 1 : 0) + "," + (_ > 0 ? 1 : 0),
            RefId: C
          }, g = (0, a.getParamsLink)(u, e);
          break;
        case "L_RT_OUT":
          u = {
            tt: m,
            dc: i.CityCodeReal || "",
            dcn: i.CityName || "",
            ac: n.CityCodeReal || "",
            acn: n.CityName || "",
            dcp: [2, 3].includes(i.nameType) && i.PortCode || "",
            dcpn: [2, 3].includes(i.nameType) && i.PortName || "",
            acp: [2, 3].includes(n.nameType) && n.PortCode || "",
            acpn: [2, 3].includes(n.nameType) && n.PortName || "",
            an: d,
            cn: c,
            baby: _,
            cabin: (0, a.getCabinStr)(e, s),
            dt: o,
            at: r,
            fromNameType: i.nameType,
            toNameType: n.nameType,
            nametype: h,
            channel: "852",
            refId: y
          }, g = (0, a.getParamsLink)(u, e)
      }
      console.log("od-跳转信息" + e, u, g), this.bindSendEvent("web_test_jump", {
        od_type: e || "",
        od_form: this.data.form || {},
        od_params: u || {},
        od_url: g || ""
      }), wx.redirectTo({
        url: g
      })
    },
    wuKongEvent: function(t) {
      var i = this.updateJsLoadT(),
        n = a.wkOptions[i] || {},
        o = Object.assign({}, n, t);
      s && s.sendEvent2(e({}, o))
    },
    bindSendEvent: function(e, t) {
      try {
        var n = this.data.otherData.beforeForm,
          o = n.dep,
          s = n.arr,
          d = n.cabinVal,
          c = this.data.form,
          _ = c.dep,
          h = c.arr,
          m = this.updateJsLoadT(),
          l = ["OW_IN", "RT_IN"].includes(m) ? "国内" : "国际",
          b = ["OW_IN", "OW_OUT"].includes(m) ? "单程" : "往返",
          p = "economy" == d ? "经济舱" : "公务/头等舱",
          C = (0, a.getFormatDate)("WKDATE", null),
          y = "";
        switch (e) {
          case "web_test_open":
            y = JSON.stringify(t, null, 2), r = (0, i.getTraceId)(), this.wuKongEvent({
              projectName: "机票",
              projectId: 1,
              rootPageName: "组件od切换",
              rootPageCode: "zjodqh",
              subPageName: "OD切换组件",
              subPageCode: "qhzj_open",
              actionName: "od展开",
              actionCode: "web_test_open",
              extra: "数据:" + y + "^时间:" + C + "^唯一标识:" + r
            });
            break;
          case "web_test_jump":
            y = JSON.stringify(t, null, 2), this.wuKongEvent({
              projectName: "机票",
              projectId: 1,
              rootPageName: "组件od切换",
              rootPageCode: "zjodqh",
              subPageName: "OD切换组件",
              subPageCode: "qhzj_jump",
              actionName: "od跳转",
              actionCode: "web_test_jump",
              extra: "数据:" + y + "^时间:" + C + "^唯一标识:" + r
            });
            break;
          case "web_test_flight_select":
            y = JSON.stringify(t, null, 2), this.wuKongEvent({
              projectName: "机票",
              projectId: 1,
              rootPageName: "组件od切换",
              rootPageCode: "zjodqh",
              subPageName: "OD切换组件",
              subPageCode: "qhzj_xzcs",
              actionName: "od选择城市回传",
              actionCode: "web_test_flight_select",
              extra: "数据:" + y + "^时间:" + C
            });
            break;
          case "1_67_1":
            this.wuKongEvent({
              actionName: "od弹框搜索按钮点击",
              actionCode: "1_67_1",
              extra: '"切换前起抵城市":"' + o.CityName + "-" + s.CityName + '"^"起抵三字码":"' + o.CityCodeReal + "-" + s.CityCodeReal + '"^"航线类型":"' + l + '"\n              ^"切换后起抵城市":"' + _.CityName + "-" + h.CityName + '"^"起抵三字码":"' + _.CityCodeReal + "-" + h.CityCodeReal + '"^"航线类型":"' + t.hx + '"'
            });
            break;
          case "1_67_2":
            this.wuKongEvent({
              actionName: "od弹框城市点击",
              actionCode: "1_67_2",
              extra: '"点击位":"' + t.djwz + '"'
            });
            break;
          case "1_67_7":
            this.wuKongEvent({
              actionName: "od栏点击",
              actionCode: "1_67_7",
              extra: '"点击位":"展开"^"标识id":"05f8911e-3f6b-6123-8151-b1c7eb46c61b"'
            });
            break;
          case "1_67_8":
            this.wuKongEvent({
              actionName: "od栏加载",
              actionCode: "1_67_8",
              extra: '"加载"^"标识id":"43fd0172-f7f4-2f70-8d75-af21279c33ca"'
            });
            break;
          case "1_67_3":
            this.wuKongEvent({
              actionName: "od弹框tab栏切换",
              actionCode: "1_67_3",
              extra: '"切换前tab":"' + b + '"^"切换后tab":"' + t.xc + '"'
            });
            break;
          case "1_67_4":
            this.wuKongEvent({
              actionName: "od弹框日期点击",
              actionCode: "1_67_4",
              extra: ""
            });
            break;
          case "1_67_5":
            this.wuKongEvent({
              actionName: "od弹框舱等切换",
              actionCode: "1_67_5",
              extra: '"切换前":"' + p + '"^"切换后":"' + t.djwz + '"'
            });
            break;
          case "1_67_6":
            this.wuKongEvent({
              actionName: "od弹框乘机人点击",
              actionCode: "1_67_6",
              extra: ""
            });
            break;
          case "1_26_1":
            this.wuKongEvent({
              actionName: "od弹框搜索按钮点击",
              actionCode: "1_26_1",
              extra: '"切换前起抵城市":"' + o.CityName + "-" + s.CityName + '"^"起抵三字码":"' + o.CityCodeReal + "-" + s.CityCodeReal + '"^"航线类型":"' + l + '"\n          ^"切换后起抵城市":"' + _.CityName + "-" + h.CityName + '"^"起抵三字码":"' + _.CityCodeReal + "-" + h.CityCodeReal + '"^"航线类型":"' + t.hx + '"'
            });
            break;
          case "1_26_2":
            this.wuKongEvent({
              actionName: "od弹框城市点击",
              actionCode: "1_26_2",
              extra: '"点击位":"' + t.djwz + '"'
            });
            break;
          case "1_26_3":
            this.wuKongEvent({
              actionName: "od栏点击",
              actionCode: "1_26_3",
              extra: '"点击位":"展开"^"标识id":"05f8911e-3f6b-6123-8151-b1c7eb46c61b"'
            });
            break;
          case "1_26_4":
            this.wuKongEvent({
              actionName: "od栏加载",
              actionCode: "1_26_4",
              extra: '"加载"^"标识id":"43fd0172-f7f4-2f70-8d75-af21279c33ca"'
            });
            break;
          case "1_26_5":
            this.wuKongEvent({
              actionName: "od弹框tab栏切换",
              actionCode: "1_26_5",
              extra: '"切换前tab":"' + b + '"^"切换后tab":"' + t.xc + '"'
            });
            break;
          case "1_26_6":
            this.wuKongEvent({
              actionName: "od弹框日期点击",
              actionCode: "1_26_6",
              extra: '"点击位":"' + t.wz + '"'
            });
            break;
          case "1_26_7":
            this.wuKongEvent({
              actionName: "od弹框舱等切换",
              actionCode: "1_26_7",
              extra: '"切换前":"' + p + '"^"切换后":"' + t.djwz + '"'
            });
            break;
          case "1_26_8":
            this.wuKongEvent({
              actionName: "od弹框乘机人点击",
              actionCode: "1_26_8",
              extra: ""
            });
            break;
          case "1_48_1":
            this.wuKongEvent({
              actionName: "OD切换入口加载",
              actionCode: "1_48_1",
              extra: '"起抵城市":"' + _.CityName + "-" + h.CityName + '"^"起抵三字码":"' + _.CityCodeReal + "-" + h.CityCodeReal + '"'
            });
            break;
          case "1_48_2":
            this.wuKongEvent({
              actionName: "OD切换入口点击",
              actionCode: "1_48_2",
              extra: '"起抵城市":"' + _.CityName + "-" + h.CityName + '"^"起抵三字码":"' + _.CityCodeReal + "-" + h.CityCodeReal + '"'
            });
            break;
          case "1_48_3":
            this.wuKongEvent({
              actionName: "OD切换浮层城市点击",
              actionCode: "1_48_3",
              extra: '"点击位置":"' + t.djwz + '"'
            });
            break;
          case "1_48_4":
            this.wuKongEvent({
              actionName: "OD切换浮层查询按钮点击",
              actionCode: "1_48_4",
              extra: '"traceid":' + t.traceid + '\n              ^"切换前起抵城市":"' + o.CityName + "-" + s.CityName + '"^"切换前起抵三字码":"' + o.CityCodeReal + "-" + s.CityCodeReal + '"\n              ^"切换后起抵城市":"' + _.CityName + "-" + h.CityName + '"^"切换后起抵三字码":"' + _.CityCodeReal + "-" + h.CityCodeReal + '"\n              ^"航线类型":"' + t.hx + '"^"切换前行程类型":"' + b + '"^"切换后行程类型"^"' + t.xc + '"'
            });
            break;
          case "1_48_7":
            this.wuKongEvent({
              actionName: "OD切换浮层tab切换",
              actionCode: "1_48_7",
              extra: '"traceid":' + t.traceid + '^"切换后":"' + t.xc + '"'
            });
            break;
          case "1_50_1":
            this.wuKongEvent({
              actionName: "OD切换入口加载",
              actionCode: "1_50_1",
              extra: '"起抵城市":"' + _.CityName + "-" + h.CityName + '"^"起抵三字码":"' + _.CityCodeReal + "-" + h.CityCodeReal + '"'
            });
            break;
          case "1_50_2":
            this.wuKongEvent({
              actionName: "OD切换入口点击",
              actionCode: "1_50_2",
              extra: '"起抵城市":"' + _.CityName + "-" + h.CityName + '"^"起抵三字码":"' + _.CityCodeReal + "-" + h.CityCodeReal + '"'
            });
            break;
          case "1_50_3":
            this.wuKongEvent({
              actionName: "OD切换浮层城市点击",
              actionCode: "1_50_3",
              extra: '"点击位置":"' + t.djwz + '"'
            });
            break;
          case "1_50_4":
            this.wuKongEvent({
              actionName: "OD切换浮层查询按钮点击",
              actionCode: "1_50_4",
              extra: '"traceid":' + t.traceid + '\n          ^"切换前起抵城市":"' + o.CityName + "-" + s.CityName + '"^"切换前起抵三字码":"' + o.CityCodeReal + "-" + s.CityCodeReal + '"\n          ^"切换后起抵城市":"' + _.CityName + "-" + h.CityName + '"^"切换后起抵三字码":"' + _.CityCodeReal + "-" + h.CityCodeReal + '"\n          ^"航线类型":"' + t.hx + '"^"切换前行程类型":"' + b + '"^"切换后行程类型"^"' + t.xc + '"'
            });
            break;
          case "1_50_5":
            this.wuKongEvent({
              actionName: "OD切换浮层tab切换",
              actionCode: "1_50_5",
              extra: '"traceid":' + t.traceid + '^"切换后":"' + t.xc + '"'
            })
        }
      } catch (e) {}
    }
  }
});