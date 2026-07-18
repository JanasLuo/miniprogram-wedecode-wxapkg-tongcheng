var e = require("../../../../@babel/runtime/helpers/interopRequireDefault").default;
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var t = require("../../../../@babel/runtime/helpers/objectSpread2"),
  a = require("../store/index"),
  o = e(require("../../../../util/util")),
  i = wx.tcUtil,
  n = {
    data: {
      hasZhotelFeeds: !0,
      zhotelFeedsTab: [],
      zhotelFeedsData: {
        loading: !1,
        list: [],
        index: 0
      },
      zhotelFixedObj: {}
    },
    methods: {
      isZhotelTab: function(e) {
        var t = e || this.data,
          a = t.active,
          o = t.hotelActive;
        return 3 == a && 2 == o
      },
      selectZHotelCity: function() {
        var e = this.data.zhcity,
          t = this.selfData.zhDate,
          o = encodeURIComponent,
          n = i.getUser(),
          r = n.openId,
          s = n.unionId,
          c = "https://x.elong.com/clockhotel/sugsearch",
          l = {
            activeTab: "city",
            city: e.id || "",
            cityname: o(e.name),
            inDate: t || "",
            outDate: wx.tcDate(t).add(1, "day").format(),
            if: wx.tcUtil.get(this, "options.if", ""),
            of: wx.tcUtil.get(this, "options.of", ""),
            ch: "wxcitysug-clock",
            ref: "wxqbh5",
            wxxcxOpenId: r || "",
            wxxcxUnionId: s || ""
          };
        this.setZhotelNear(l), c = a.commonVm.urlAddParams(c, l), console.log(c, l), c = a.hotelVm.getZWebview(c), a.commonVm.navigateTo({
          url: c
        })
      },
      zKeywordsHandler: function() {
        var e = this,
          t = this.data.zhcity,
          o = this.selfData.zhDate,
          i = encodeURIComponent;
        t.validType ? this.toSelectHotelCity() : function() {
          var t = e.data.zhcity,
            n = "https://x.elong.com/clockhotel/keyword",
            r = {
              city: t.id || "",
              cityname: i(t.name),
              inDate: o || "",
              outDate: wx.tcDate(o).add(1, "day").format(),
              if: wx.tcUtil.get(e, "options.if", ""),
              of: wx.tcUtil.get(e, "options.of", ""),
              ch: "wxkeywords-clock",
              ref: "wxqbh5"
            };
          e.setZhotelNear(r), n = a.commonVm.urlAddParams(n, r), console.log(n, r), n = a.hotelVm.getZWebview(n), a.commonVm.navigateTo({
            url: n
          })
        }()
      },
      setZhotelDate: function(e) {
        var t = a.hotelVm.getServerTimeDiff(),
          i = wx.tcDate(Date.now() + t).format();
        e = wx.tcDate(e).format(), wx.tcDate(e).diff(i, "day") < 0 && (e = i), this.selfData.zhDate = e, this.setState({
          zhTime: o.default.format(e, "MM月dd日"),
          zhDiff: this.dateDiff(e, i),
          zhDay: o.default.format(e, "ww")
        }), a.hotelVm.setStorage({
          zhDate: e
        })
      },
      getZhotelSubmitObj: function() {
        var e = encodeURIComponent,
          t = this.data,
          a = t.zhcity,
          o = (t.keywords, this.selfData.zhDate),
          i = {
            city: a.id || "",
            cityname: e(a.name),
            inDate: o || "",
            ref: "wxqbh5"
          };
        return this.setZhotelNear(i), i
      },
      setZhotelNear: function(e) {
        var t = this.data,
          o = t.zhcity,
          i = t.keywords[2] || {},
          n = encodeURIComponent;
        o.lat && o.lng && Object.assign(e, {
          isNear: 1,
          lat: o.lat,
          lng: o.lng,
          gpsType: a.hotelVm.getGpsType(o),
          locationname: n(o.address || "")
        });
        var r = i.placename || i.keywords || i.name || "";
        return i.areatype && i.areaid ? (e.filterList = "".concat(i.areatype, "_").concat(i.areaid), [4, 5, 6].indexOf(+i.areatype) >= 0 && delete e.isNear) : r && (e.keywords = n(r)), e
      },
      getZhotelPreload: function() {
        if (this.isZhotelTab()) {
          var e = this.getZhotelSubmitObj(),
            o = i.getUser(),
            n = o.openId,
            r = o.unionId;
          Object.assign(e, {
            wxxcxOpenId: n || "",
            wxxcxUnionId: r || ""
          }), a.commonVm.interceptFn("getZhotelPreload", e) || (a.hotelVm.zholtePreLoadToken = "", a.commonVm.ajax4({
            alone: !0,
            data: t({
              method: "hotel_hourroom_preload"
            }, e),
            success: function(e) {
              a.hotelVm.zholtePreLoadToken = i.get(e, "data.Data.hotel_hourroom_preload", "")
            }
          }))
        }
      },
      setZHotelCallBack: function(e) {
        if (e && ("clockhotel" == e.from || "clocksearchtab" == e.from)) {
          var t = e.opt || e.data || {},
            a = this.data,
            o = a.zhcity,
            i = a.keywords;
          if (t.city && t.cityname) {
            var n = 1 == t.isGAT ? 1 : 0,
              r = 1 != t.isInternational || n ? 0 : 1,
              s = 1 == r && t.countryname || "",
              c = 1 == r ? t.countryCode || "" : "CN",
              l = 1 == r ? 2 : n;
            o = {
              id: t.city,
              name: t.cityname,
              fromType: 2,
              attachment: {
                countryCode: c,
                isOutLand: l,
                isgat: n
              },
              isOutLand: l,
              isgat: n,
              type: r,
              countryName: s,
              countryCode: c
            };
            var d = {
              name: t.keywords || t.placename || "",
              keywords: t.keywords || "",
              placename: t.placename || ""
            };
            i[2] = d.name ? d : "", this.setState({
              zhcity: o,
              keywords: i
            })
          }
          t.inDate && (this.setZhotelDate(t.inDate), this.setHotelSyncDate(), this.getZhotelPreload())
        }
      },
      getZhotelFixedObj: function() {},
      noZhotelFeedsFn: function() {
        this.setState({
          hasZhotelFeeds: !1
        });
        var e = {
          active: 3,
          hotelActive: 2
        };
        a.commonVm.execSubFn("getHotelNewGuest", e), this.getHotelIcon(e)
      }
    }
  };
exports.default = n;