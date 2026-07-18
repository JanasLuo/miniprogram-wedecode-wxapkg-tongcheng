Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var t = require("../store/index");

function e() {
  var e = [];
  try {
    e = wx.elong_api.batchGetEStorage(["ADULT_NUMBER", "CHILDREN_OBJ", "ADULT_NUMBER_DOMESTIC", "CHILDREN_OBJ_DOMESTIC", "ADULT_NUMBER_MINSU", "CHILDREN_OBJ_MINSU"]) || []
  } catch (e) {}
  if (!e[0]) {
    var a = t.hotelVm.getAdultCache();
    e[0] = a.ab ? a.num : e[0]
  }
  return {
    adultIsDef: !e[0],
    adult: e[0] || 2,
    child: e[1] || [],
    adult2: e[2] || 1,
    child2: e[3] || [],
    adult3: e[4] || 2,
    child3: e[5] || []
  }
}
var a = e(),
  i = a.adult,
  l = a.child,
  o = a.adultIsDef,
  s = a.adult2,
  h = a.child2,
  d = {
    data: {
      ihotelDateObj: null,
      ihotelPeopleObj: {
        adult3: a.adult3,
        child3: a.child3,
        adult2: s,
        child2: h,
        visible: !1,
        adult: i,
        child: l,
        adultIsDef: o,
        adultNumber: 1,
        childrenObj: []
      },
      iHotelSugList: [],
      ihotelPeopleTip: "",
      ihotelPeopleTip2: "",
      hasHotelGpsTips: !1
    },
    methods: {
      ihotelPeopleUpdate: function() {
        var t = this.data.ihotelPeopleObj,
          a = e(),
          i = a.adult,
          l = a.child,
          o = a.adultIsDef,
          s = a.adult2,
          h = a.child2,
          d = a.adult3,
          n = a.child3;
        Object.assign(t, {
          adult: i,
          child: l,
          adultIsDef: o,
          adult2: s,
          child2: h,
          adult3: d,
          child3: n
        }), this.setState({
          ihotelPeopleObj: t
        })
      },
      ihotelPeopleOpen: function() {
        var e = this.data,
          a = e.hotelActive,
          i = e.hcity,
          l = e.mhcity,
          o = e.ihotelPeopleObj;
        o.visible = !0;
        var s = "adult",
          h = "child";
        0 == a ? t.hotelVm.isgat(i) ? o.isOutLand = 1 : (o.isOutLand = 0, s += "2", h += "2") : 1 == a ? o.isOutLand = 2 : 3 == a && (o.isOutLand = t.hotelVm.isgat(l) ? 1 : 2, s += "3", h += "3"), o.adultNumber = o[s], o.childrenObj = o[h], this.setState({
          ihotelPeopleObj: o
        }), !this.data.hotelLoadCom && this.setState({
          hotelLoadCom: !0
        });
        var d = 3 != a && o.isOutLand;
        t.hotelVm.ubtEvent({
          label: "成人儿童入口点击",
          value: {},
          leadlabel: "筛选项",
          isOutLand: d
        })
      },
      ihotelPeopleOk: function(e) {
        var a = this.data,
          i = a.hotelActive,
          l = a.hcity,
          o = "adult",
          s = "child",
          h = "ADULT_NUMBER",
          d = "CHILDREN_OBJ";
        0 != i || t.hotelVm.isgat(l) ? 3 == i && (o += "3", s += "3", h += "_MINSU", d += "_MINSU") : (o += "2", s += "2", h += "_DOMESTIC", d += "_DOMESTIC");
        var n = this.data.ihotelPeopleObj;
        n.visible = !1, n[o] = wx.tcUtil.get(e, "detail.adultNumber") || 1, n[s] = wx.tcUtil.get(e, "detail.childrenObj") || [], this.setState({
          ihotelPeopleObj: n
        });
        var r = 3 != i && n.isOutLand;
        t.hotelVm.ubtEvent({
          action: "info",
          label: "成人儿童选择",
          leadlabel: "筛选项",
          isOutLand: r,
          value: {
            adult: n[o],
            children: n[s].length
          }
        });
        var c = wx.tn.getShadowInstance();
        c.$api.setEStorage(h, n[o]), c.$api.setEStorage(d, n[s]), this.hotelPreload(), this.getMinsuPreload()
      },
      ihotelPeopleCancel: function(t) {
        var e = this.data.ihotelPeopleObj;
        e.visible = !1, this.setState({
          ihotelPeopleObj: e
        })
      },
      getIhotelAdultAB: function() {
        var e = this,
          a = this.data,
          i = a.hotelActive,
          l = a.hcity,
          o = a.ihotelPeopleObj;
        (0 == i && t.hotelVm.isgat(l) || 1 == i) && o.adultIsDef && t.hotelVm.getAdult((function() {
          var a = e.data.ihotelPeopleObj;
          a.adultIsDef && (a.adult = t.hotelVm.getAdultCache().num, delete a.adultIsDef, e.setState({
            ihotelPeopleObj: a
          }))
        }))
      },
      ihotelCityCB: function() {
        var t = this,
          e = this.selfData.ihDate || "",
          a = this.selfData.ihBackDate || "";
        this.getTimezone().then((function() {
          t.setIHotelDate(e, a, 2)
        }))
      },
      getTimezone: function(e) {
        var a = this,
          i = (e = e || this.data.ihcity).id,
          l = e.name,
          o = this.getiHotelLocalTime(6e4, e);
        if (o) return Promise.resolve(o);
        var s = t.hotelVm.iHotelTimeAjaxObj;
        return (o = this.selfData.iHotelLocalTime || {}).createTime && (s.p = ""), s.p && s.id && s.id === i || (s.id = i, s.p = new Promise((function(e, o) {
          a.selfData.iHotelLocalTime = null, t.commonVm.getUnionid((function() {
            t.commonVm.ajax4({
              alone: !0,
              data: {
                method: "hotel_itimezone",
                eCityId: i
              },
              success: function(t) {
                var o = wx.tcUtil.get(t, "data.Data.hotel_itimezone");
                o && o.regionId && o.localTimeStr && wx.tcDate(o.localTimeStr).isValid() ? (o.createTime = Date.now(), a.selfData.iHotelLocalTime = o, e(o), console.log("getTimezone-------", i, l, o.localTimeStr)) : e(null)
              },
              fail: function() {
                e(null)
              }
            })
          }))
        }))), s.p
      },
      getiHotelLocalTime: function(t, e) {
        var a = (e = e || this.data.ihcity).id,
          i = this.selfData.iHotelLocalTime || {},
          l = t || 3e5,
          o = i.regionId && i.regionId == a,
          s = i.createTime && Math.abs(Date.now() - i.createTime) < l,
          h = i.localTimeStr && wx.tcDate(i.localTimeStr).isValid();
        return o && s && h ? i : ""
      },
      getINow: function(t) {
        var e = this.getiHotelLocalTime(0, t),
          a = "";
        return e && e.localTimeStr && (a = wx.tcDate(e.localTimeStr)), a && a.isValid() ? a : this.getNow()
      },
      getNow: function() {
        var e = t.hotelVm.getServerTimeDiff(),
          a = wx.tcDate(Date.now() + e);
        return a.isValid() || (a = wx.tcDate()), a
      },
      setDateObj: function(e, a, i, l) {
        var o = 1 == i ? this.getINow() : this.getNow(),
          s = wx.tcDate(o.format()),
          h = s.add(-1, "d"),
          d = s.add(1, "d");
        e = wx.tcDate(wx.tcDate(e).format()), a = wx.tcDate(wx.tcDate(a).format());
        var n = o.hour() <= 5;
        2 == i && (n = !1);
        var r = n ? h : s;
        e.isValid() && (e.isSame(r) || e.isAfter(r)) || (e = r), a.isValid() && a.isAfter(e) || (a = e.add(1, "d"));
        var c = this.data.ihcity.id || "",
          u = t.hotelVm.storage.changeIDate[c] != s.format(),
          m = 1 == i && n && e.isSame(s) && a.isSame(d),
          f = !1;
        2 == l && u && m && (console.log("changeIDate", c), e = h, a = s, f = !0, t.hotelVm.storage.changeIDate[c] = s.format());
        var D = {
          indate: {
            tag: this.dateDiff(e.format(), s.format()) || e.format("ddd") || "",
            title: e.format("MM月DD日"),
            value: e.format()
          },
          outdate: {
            tag: this.dateDiff(a.format(), s.format()) || a.format("ddd") || "",
            title: a.format("MM月DD日"),
            value: a.format()
          },
          days: a.diff(e, "d"),
          tips: "",
          nowIsNight: n,
          changeDate: f
        };
        return n && (e.isSame(h) ? (D.indate = {
          tag: "今天凌晨",
          title: s.format("MM月DD日"),
          value: e.format()
        }, D.tips = "如果您不是今天凌晨入住，请更改") : e.isSame(s) && (D.indate.tag = "今天中午"), a.isSame(s) && (D.outdate.tag = "今天中午", D.tips = "如果您不是今天中午离店，请更改")), D
      },
      setIHotelDate: function(t, e, a) {
        var i = this.setDateObj(t, e, 1, a);
        this.setState({
          ihotelDateObj: i
        }), this.selfData.ihDate = i.indate.value, this.selfData.ihBackDate = i.outdate.value, i.changeDate && this.setIHotelDateStorage()
      },
      setIHotelDateStorage: function() {
        t.hotelVm.setStorage({
          ihDate: this.selfData.ihDate,
          ihBackDate: this.selfData.ihBackDate
        })
      },
      getIhotelPeopleTip2: function() {
        var e = this;
        t.hotelVm.storage.hasClosePeopleTip2 || t.commonVm.getConfigData().then((function(a) {
          var i, l = (null == a || null === (i = a.hotel) || void 0 === i ? void 0 : i.iHotelPeopleTip) || "";
          l && !t.hotelVm.storage.hasClosePeopleTip2 && e.data.ihotelPeopleTip2 != l && e.setState({
            ihotelPeopleTip2: l
          })
        }))
      },
      closeIHotelPeopleTip2: function() {
        this.setState({
          ihotelPeopleTip2: ""
        }), t.hotelVm.setStorage({
          hasClosePeopleTip2: !0
        }), t.hotelVm.ubtEvent({
          label: "成人儿童提示关闭"
        })
      },
      setHotelGpsTips: function() {
        var e = this,
          a = this.data,
          i = a.hcity,
          l = a.ihcity,
          o = a.hotelLocationType,
          s = a.hotelActive,
          h = a.ihotelPeopleTip,
          d = (a.ihotelPeopleObj, a.hdatecheck),
          n = a.ihotelDateObj,
          r = {
            0: i,
            1: l
          } [s],
          c = !1;
        if (!o && r && r.address) {
          if (0 == s) {
            var u;
            if (null != d && null !== (u = d.bannerShow) && void 0 !== u && u.txt) return;
            if (h) return !1;
            c = !0
          }
          if (1 == s) {
            if (n.tips) return !1;
            if (h) return !1;
            c = !0
          }
          if (c) {
            var m = wx.tn.getShadowInstance(),
              f = m.$api.getCache("gps-weak-status");
            f && f.isTips && (this.setState({
              hasHotelGpsTips: !0
            }), setTimeout((function() {
              e.setState({
                hasHotelGpsTips: !1
              })
            }), 3e3), m.$api.setCache("gps-weak-status", null), t.hotelVm.ubtEvent({
              action: "info",
              label: "定位不准",
              value: {
                GPSproblem: f.type
              }
            }))
          }
        }
      }
    }
  };
exports.default = d;