var e = require("../../../../@babel/runtime/helpers/interopRequireDefault").default;
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0, require("../../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  i = require("../../../../@babel/runtime/helpers/asyncToGenerator"),
  a = require("../../../../@babel/runtime/helpers/objectSpread2"),
  n = (e(require("../../../../util/userInfo")), require("../store/index")),
  s = wx.tcUtil,
  o = n.hotelVm.storage,
  u = n.commonVm.createABTest("20260515_WX_jiageshiyan"),
  r = {
    data: {
      minsuMessage: {
        num: 0
      },
      minsuFilter: o.minsuFilter,
      showMinsuFilterTips: !0,
      minsuActive: 0,
      minsuSugLists: [
        [],
        []
      ],
      isDuanzuAB: !1,
      duanzuCitys: {},
      minsuTabIndex: 0
    },
    methods: {
      hasDuanzuTab: function(e) {
        var t = this.data,
          i = t.hcity,
          a = t.mhcity,
          n = t.zhcity,
          s = t.hotelActive,
          o = t.duanzuCitys,
          u = null;
        return !!t.isDuanzuAB && (e ? u = e : 0 == s || 1 == s ? u = i : 2 == s ? u = n : 3 == s && (u = a), !(!u || !u.id || u.validType) && o["" + u.id])
      },
      isDuanzuTab: function(e) {
        var t = (e || this.data).hotelActive,
          i = 3 == this.data.active && 3 == t && 0 == this.data.minsuTabIndex && this.hasDuanzuTab();
        return i && u.get(), i
      },
      duanzuViewEvent: function() {
        this.duanzuShowEvent(), !n.hotelVm.dz_view_lock && this.hasDuanzuTab() && (n.hotelVm.dz_view_lock = 1, n.hotelVm.ubtEvent({
          category: "微信首页",
          action: "view",
          label: "短租入口曝光",
          productCode: 181
        }))
      },
      duanzuShowEvent: function() {
        !n.hotelVm.dz_show_lock && this.isDuanzuTab() && (n.hotelVm.dz_show_lock = 1, n.hotelVm.pageEvent(3, this.getMinsuCategory().category))
      },
      getMinsuCategory: function() {
        return this.isDuanzuTab() ? {
          category: "短租频道-首页"
        } : {}
      },
      isNewMinsuTab: function(e) {
        var t = e || this.data,
          i = t.active,
          a = t.hotelActive;
        return 3 == i && 3 == a
      },
      isIminsu: function() {
        var e = this.data.mhcity;
        return n.hotelVm.isgat(e) || n.hotelVm.isOut(e)
      },
      clickMinsuTab: function(e) {
        var t = e.currentTarget.dataset.index;
        t !== this.data.minsuTabIndex && (this.setState({
          minsuTabIndex: t
        }), this.getMinsuPreload(), 0 === t && n.hotelVm.ubtEvent({
          category: "微信首页",
          label: "短租tab点击",
          productCode: 181
        }), this.duanzuShowEvent(), this.checkDuanzuPriceMode())
      },
      getMinsuFilterAB: function() {
        var e = o.minsuFilter;
        this.setState({
          minsuFilter: e
        })
      },
      selectMinsuCityNew: function() {
        var e = this.data.mhcity,
          t = "https://x.elong.com/minsu/minsusugsearch",
          i = {
            city: e.id || "",
            inDate: this.selfData.minsuDate || "",
            outDate: this.selfData.minsuBackDate || "",
            ch: "wxcitysug-minsu",
            if: "",
            ref: "wxqbh5",
            of: "",
            minsufrom: "wxminsutab"
          };
        this.setMinsuNear(i), Object.assign(i, {
          activeTab: n.hotelVm.isOut(e) ? "international" : "city",
          cityName: encodeURIComponent(e.name || "")
        }), this.isDuanzuTab() && Object.assign(i, {
          longRent: 1,
          ch: "wxcity-sug-zhouyuezu"
        }), t = t = "".concat(t, "?").concat(wx.tcUtil.JsonToQuery(i)), console.log(t), t = n.hotelVm.getZWebview(t), n.commonVm.navigateTo({
          url: t
        }), n.commonVm.ubtEvent("", "酒店", "城市选择", "^tab选中:民宿^"), n.hotelVm.ubtEvent(a(a({}, this.getMinsuCategory()), {}, {
          label: "目的地城市",
          value: {}
        }))
      },
      mKeywordsHandler: function() {
        var e = this,
          t = this.data.mhcity;
        t.validType ? this.toSelectHotelCity() : function() {
          var i = "https://x.elong.com/minsu/minsusugsearch",
            a = {
              city: t.id || "",
              inDate: e.selfData.minsuDate || "",
              outDate: e.selfData.minsuBackDate || "",
              ch: "wxkeywordsug-minsu",
              if: "",
              ref: "wxqbh5",
              of: "",
              minsufrom: "wxminsutab"
            };
          e.setMinsuNear(a), Object.assign(a, {
            activeTab: "keywords",
            cityName: encodeURIComponent(t.name || "")
          }), e.isDuanzuTab() && Object.assign(a, {
            longRent: 1,
            ch: "wxkeywordsug-zhouyuezu"
          }), i = "".concat(i, "?").concat(wx.tcUtil.JsonToQuery(a)), i = i, console.log(i), i = n.hotelVm.getZWebview(i), n.commonVm.navigateTo({
            url: i
          })
        }(), n.commonVm.ubtEvent("", "酒店", "关键词", "^tab选中:民宿^"), n.hotelVm.ubtEvent(a(a({}, this.getMinsuCategory()), {}, {
          label: "搜索关键字",
          value: {}
        }))
      },
      showMinsuFilter: function() {
        this.data.hotelActive;
        var e = this.selectComponent("#minsu-person-bed" + (this.isDuanzuTab() ? "-longrent" : ""));
        e && e.show && e.show(), n.commonVm.ubtEvent("民宿公寓-首页", "点击", "民宿人床筛选组件", "-"), this.isDuanzuTab() ? n.hotelVm.ubtEvent(a(a({}, this.getMinsuCategory()), {}, {
          label: "户型预算点击",
          value: {
            text: this.data.minsuFilter.obj.text2 || ""
          }
        })) : n.hotelVm.ubtEvent({
          label: "民宿人床筛选组件",
          value: {
            text: this.data.minsuFilter.obj.text || ""
          }
        }), !this.data.hotelLoadCom && this.setState({
          hotelLoadCom: !0
        }), this.data.showMinsuFilterTips && this.setState({
          showMinsuFilterTips: !1
        })
      },
      minsuFilterChange: function(e) {
        console.log(e);
        var t = this.data.minsuFilter,
          i = e.detail || {},
          s = i.filters,
          o = i.text,
          u = i.lowPrice,
          r = i.highPrice;
        t.createTime = Date.now(), this.isDuanzuTab() ? Object.assign(t.obj, {
          filters2: s || [],
          text2: o || "",
          lowPrice: u || "",
          highPrice: r || "",
          priceMode: this.getDuanzuPriceMode()
        }) : Object.assign(t.obj, {
          filters: s || [],
          text: o || ""
        }), this.setState({
          minsuFilter: t
        }), n.hotelVm.setStorage({
          minsuFilter: t
        }), this.getMinsuPreload(), n.commonVm.ubtEvent("民宿公寓-首页", "选择", "民宿人床筛选组件", o || ""), this.isDuanzuTab() ? n.hotelVm.ubtEvent(a(a({}, this.getMinsuCategory()), {}, {
          label: "户型预算确认",
          value: {
            text: o || ""
          }
        })) : n.hotelVm.ubtEvent({
          label: "民宿人床筛选组件确认",
          value: {
            text: o || ""
          }
        })
      },
      minsuFilterClose: function(e) {
        console.log(e)
      },
      minsuSubmitNew: function(e, t) {
        var i = this,
          s = this.data.mhcity;
        (function() {
          var e = n.hotelVm.mhotelUrl || "https://x.elong.com/minsu/houselist",
            a = i.getMinsuSubmitObj(t);
          Object.assign(a, {
            ch: 41 == t ? "wxsearchnearby-minsu" : "wxsearch-minsu",
            preLoadToken: n.hotelVm.minsuPreLoadToken || ""
          }), i.isDuanzuTab() && Object.assign(a, {
            preLoadToken: n.hotelVm.duanzuPreLoadToken || "",
            longRent: 1,
            ch: 41 == t ? "wxsearchnearby-zhouyuezu" : "wxsearch-zhouyuezu"
          }), 104 == t && (a.ch = "wxtuijian-minsu", delete a.preLoadToken), console.log("minsuSubmitNew", a), e = e = n.commonVm.urlAddParams(e, a), console.log(e), e = n.hotelVm.getZWebview(e), n.commonVm.navigateTo({
            url: e
          })
        })(), e && this.xlog.send("home_tab_hotel_searchbtn", {
          type: "tujia_diy"
        }), e && n.hotelVm.ubtEvent(a(a({}, this.getMinsuCategory()), {}, {
          label: this.isDuanzuTab() ? "短租频道查询" : "民宿公寓查询",
          value: {
            checkin: this.selfData.minsuDate || "",
            checkout: this.selfData.minsuBackDate || "",
            city: s.name || ""
          },
          ch: "minsuhotel_general",
          rcity: s.name
        })), n.commonVm.ubtEvent({
          action: "酒店",
          label: "查询",
          value: "^tab选中:民宿^是否有经纬度进行周边搜索:".concat(s.lat && s.lng ? "是" : "否", "^街道地址:").concat(s.address || "", "^当前城市:").concat(s.name, "^当前城市id:").concat(s.id, "^商圈id:^商圈类型id:^入店日期:").concat(this.selfData.minsuDate, "^离店日期:").concat(this.selfData.minsuBackDate, "^关键词:").concat(this.data.minsuKeyword.name || "", "^价格:^星级:^ELopenid:^"),
          immediately: !0
        })
      },
      getMinsuSubmitObj: function(e) {
        var t = this.data,
          i = t.mhcity,
          a = t.minsuKeyword,
          s = t.minsuFilter,
          o = {
            city: i.id || "",
            inDate: this.selfData.minsuDate || "",
            outDate: this.selfData.minsuBackDate || "",
            if: "",
            ref: "wxqbh5",
            of: "",
            minsufrom: "wxminsutab"
          };
        this.setMinsuNear(o);
        var u = s.obj,
          r = u.filters;
        this.isDuanzuTab() && (r = u.filters2, Object.assign(o, {
          lowPrice: u.lowPrice || "",
          highPrice: u.highPrice || ""
        }));
        var l = this.isIminsu() ? [] : r || [],
          c = [].concat(a.filterList || [], l);
        104 == e && c.push("1013_12347"), c.length && (o.filterList = encodeURIComponent(c.join(","))), a.keywords && (o.keywords = encodeURIComponent(a.keywords)), a.placename && (o.placename = encodeURIComponent(a.placename)), a.hotelIds && (o.hotelIds = a.hotelIds);
        var m = n.hotelVm.locInfo || {};
        return m.lat && m.lng && Object.assign(o, {
          uCityId: m.id,
          userLat: m.lat,
          userLng: m.lng,
          userGpsType: n.hotelVm.getGpsType(m)
        }), n.hotelVm.delEmpty(o), o
      },
      getMinsuPreload: function() {
        if (this.isNewMinsuTab())
          if (this.isDuanzuTab()) this.getDuanduPreload();
          else {
            var e = this.getMinsuSubmitObj(),
              t = s.getUser(),
              i = t.openId,
              o = t.unionId;
            Object.assign(e, {
              wxxcxOpenId: i || "",
              wxxcxUnionId: o || ""
            }), n.commonVm.interceptFn("getMinsuPreload", e) || (e.childrenAges && (e.childrenAges = decodeURIComponent(e.childrenAges)), n.hotelVm.minsuPreLoadToken = "", n.commonVm.ajax4({
              alone: !0,
              data: a({
                method: "hotel_mingsu_preload"
              }, e),
              success: function(e) {
                n.hotelVm.minsuPreLoadToken = s.get(e, "data.Data.hotel_mingsu_preload", "")
              }
            }))
          }
      },
      getDuanduPreload: function() {
        var e = this;
        return i(t().mark((function i() {
          var o, r, l, c;
          return t().wrap((function(t) {
            for (;;) switch (t.prev = t.next) {
              case 0:
                return o = e.getMinsuSubmitObj(), r = s.getUser(), l = r.openId, c = r.unionId, t.next = 3, u.get();
              case 3:
                Object.assign(o, {
                  wxxcxOpenId: l || "",
                  wxxcxUnionId: c || "",
                  priceMode: e.getDuanzuPriceMode()
                }), n.commonVm.interceptFn("getDuanduPreload", o) || (o.childrenAges && (o.childrenAges = decodeURIComponent(o.childrenAges)), n.hotelVm.duanzuPreLoadToken = "", n.commonVm.ajax4({
                  alone: !0,
                  data: a({
                    method: "hotel_minsurent_preload"
                  }, o),
                  success: function(e) {
                    n.hotelVm.duanzuPreLoadToken = s.get(e, "data.Data.hotel_minsurent_preload", "")
                  }
                }));
              case 5:
              case "end":
                return t.stop()
            }
          }), i)
        })))()
      },
      getDuanzuPriceMode: function(e) {
        var t = this.selfData.minsuDate,
          i = this.selfData.minsuBackDate;
        "prev" == e && (t = n.hotelVm.prevMinsuDate, i = n.hotelVm.prevMinsuBackDate);
        var a = wx.tcDate(i).diff(t, "day"),
          s = a < 5 ? 0 : a < 28 ? 1 : 2,
          o = u.ab || "",
          r = "";
        return ["A", "E"].includes(o) ? r = 0 : ["B", "F"].includes(o) ? r = {
          0: 0,
          1: 0,
          2: 2
        } [s] : ["C", "G"].includes(o) ? r = {
          0: 0,
          1: 1,
          2: 1
        } [s] : ["D", "H"].includes(o) && (r = s), r
      },
      setPrevMinsuDate: function(e) {
        ("init" == e || this.isDuanzuTab()) && (n.hotelVm.prevMinsuDate = this.selfData.minsuDate, n.hotelVm.prevMinsuBackDate = this.selfData.minsuBackDate)
      },
      checkDuanzuPriceMode: function() {
        var e = this.data.minsuFilter;
        if (this.isDuanzuTab()) {
          var t = this.getDuanzuPriceMode() !== this.getDuanzuPriceMode("prev");
          if (t) {
            var i = e.obj.text2 || "",
              a = i.split(",").filter((function(e) {
                return e && 0 !== e.indexOf("¥")
              })).join(",");
            i !== a && (Object.assign(e.obj, {
              text2: a,
              lowPrice: "",
              highPrice: ""
            }), this.setState({
              minsuFilter: e
            }))
          }
          return this.setPrevMinsuDate(), t
        }
      },
      setMinsuNear: function(e) {
        var t = this.data.mhcity;
        t.lat && t.lng && Object.assign(e, {
          isNear: 1,
          lat: t.lat,
          lng: t.lng,
          gpsType: n.hotelVm.getGpsType(t),
          locationname: encodeURIComponent(t.address || "")
        });
        var i = n.hotelVm.isOut(t);
        if (Object.assign(e, {
            isOutland: this.isIminsu() ? 1 : 0,
            isGAT: n.hotelVm.isgat(t) ? 1 : 0,
            isInternational: i ? 1 : 0,
            countryCode: i && t.countryCode || "",
            countryname: i ? encodeURIComponent(t.countryName || "") : ""
          }), this.isIminsu()) {
          var a = this.data.ihotelPeopleObj;
          e.adultsNumber = a.adult3, e.childrenAges = encodeURIComponent((a.child3 || []).map((function(e) {
            return e.age
          })).join(","))
        }
        return e
      },
      setMinsuCallBack: function(e) {
        if (e && "minsusearchtab" == e.from) {
          var t = e.opt || e.data || {},
            i = {},
            a = this.data,
            s = a.mhcity,
            o = a.minsuFilter,
            u = s.id,
            r = !1,
            l = !1;
          if (t.city && t.cityname) {
            var c = 1 == t.isGAT ? 1 : 0,
              m = 1 != t.isInternational || c ? 0 : 1,
              h = 1 == m && t.countryname || "",
              d = 1 == m ? t.countryCode || "" : "CN",
              g = 1 == m ? 2 : c;
            l = s.id != t.city, s = {
              id: t.city,
              name: t.cityname,
              fromType: 2,
              attachment: {
                countryCode: d,
                isOutLand: g,
                isgat: c
              },
              isOutLand: g,
              isgat: c,
              type: m,
              countryName: h,
              countryCode: d
            }, t.gpsType && t.lat && t.lng && t.placename && (r = !0, Object.assign(s, {
              gpsType: t.gpsType,
              lat: t.lat,
              lng: t.lng,
              address: t.placename
            })), i.mhcity = s
          }
          var b = t.personBedParams || {},
            f = b.filters,
            v = b.text;
          if (o.createTime = Date.now(), v && s.id && +s.id != +u && Object.assign(o.obj, {
              filters: [],
              text: "",
              filters2: [],
              text2: "",
              lowPrice: "",
              highPrice: ""
            }), t.isShortRent ? this.hasDuanzuTab(s) && (i.minsuTabIndex = 0, Object.assign(o.obj, {
              filters2: f || [],
              text2: v || "",
              lowPrice: t.lowPrice || "",
              highPrice: t.highPrice || ""
            })) : (i.minsuTabIndex = 1, Object.assign(o.obj, {
              filters: f || [],
              text: v || ""
            })), i.minsuFilter = o, n.hotelVm.setStorage({
              minsuFilter: o
            }), i.minsuKeyword = r ? {
              filterList: t.filterList || ""
            } : {
              name: t.keywords || t.placename || "",
              filterList: t.filterList || "",
              hotelIds: t.hotelIds || "",
              keywords: t.keywords || "",
              placename: t.placename || ""
            }, i.minsuKeyword.name && s.lat && s.lng && (delete s.lat, delete s.lng, delete s.address, i.mhcity = s), t.adultsNumber || t.childrenAges) {
            var p = (t.childrenAges || "").split(",").filter((function(e) {
                return !!e
              })).map((function(e, t) {
                var i = +e || 0;
                return {
                  age: i,
                  name: "儿童".concat(t + 1),
                  desc: i ? "".concat(i, "岁") : "小于1岁",
                  on: !0
                }
              })),
              D = this.data.ihotelPeopleObj;
            D.visible = !1, D.adult3 = +t.adultsNumber || 2, D.child3 = p || [], i.ihotelPeopleObj = D;
            var y = wx.tn.getShadowInstance();
            y.$api.setEStorage("ADULT_NUMBER_MINSU", D.adult3), y.$api.setEStorage("CHILDREN_OBJ_MINSU", D.child3)
          }
          if (this.setState(i), t.inDate && t.outDate) {
            var w = t.inDate,
              x = t.outDate;
            this.setMinsuDate2(w, x, 1), this.setHotelSyncDate(w, x), this.setPrevMinsuDate()
          } else if (l) {
            var T = this.selfData.minsuDate,
              M = this.selfData.minsuBackDate;
            this.setMinsuDate2(T, M)
          }
          this.getMinsuPreload()
        }
      },
      getMinsuMessage: function() {
        var e = this;
        if (!this.isIminsu()) {
          var t = this.data.hotelOperationList[3] || [],
            i = wx.tcUtil.get(t, "[".concat(t.length - 1, "].Id"), "");
          n.commonVm.ajax4({
            data: {
              method: "minsu_unreadcount",
              data: {
                iconId: i
              }
            },
            complete: function(t) {
              var a = t.data,
                n = wx.tcUtil.get(a, "Data.minsu_unreadcount", 0),
                s = n < 100 ? n : "99+";
              e.setState({
                minsuMessage: {
                  num: n,
                  numStr: s,
                  iconId: i
                }
              })
            }
          })
        }
      },
      getMHotelUrlSwitch: function() {
        if (this.isNewMinsuTab()) {
          var e = "hotel_h5minsuswitch";
          n.commonVm.ajax4({
            data: {
              method: e
            },
            complete: function(t) {
              var i = wx.tcUtil.get(t, "data.Data.".concat(e));
              i && (n.hotelVm.mhotelUrl = i.IsOpen && i.DomainUrl ? i.DomainUrl : "")
            }
          })
        }
      }
    }
  };
exports.default = r;