var t = require("../../../../../utils/proxy"),
  e = require("../../../../../track/eventTrack");
(0, t.$Component)({
  properties: {
    locationCity: {
      type: Object,
      value: {}
    },
    regionName: {
      type: String,
      value: ""
    },
    sideBarName: {
      type: String,
      value: ""
    },
    cityList: {
      type: Array,
      value: [],
      observer: function(t) {
        this.setRegionCityList(t)
      }
    },
    showLocation: {
      type: Boolean,
      value: !1
    },
    showImageCity: {
      type: Boolean,
      value: !1
    },
    cityId: {
      type: String,
      value: ""
    },
    tabs: {
      type: Array,
      value: []
    },
    tabIndex: {
      type: Number,
      value: 0
    }
  },
  data: {
    regionCityList: [],
    imageCitys: []
  },
  lifetimes: {
    attached: function() {},
    ready: function() {}
  },
  methods: {
    selectCity: function(t) {
      var i = t.currentTarget.dataset,
        a = i.item,
        r = i.index;
      this.triggerEvent("selectCity", {
        cityInfo: a
      });
      var n = this.data,
        o = n.showLocation,
        y = n.showImageCity,
        c = n.regionName,
        s = n.sideBarName,
        l = n.tabIndex,
        d = n.tabs,
        I = n.cityId,
        C = n.locationCity;
      o ? e.EventTrack.track(100801, {
        name: d[l] || "",
        historyCity: a.shortName,
        index: (r || 0) + 1,
        selectCityId: I,
        leaveCityId: a.cityId,
        locationCityId: C.cityId || 0
      }) : y ? e.EventTrack.track(100803, {
        name: d[l] || "",
        popularCity: a.shortName,
        index: (r || 0) + 1,
        selectCityId: I,
        locationCityId: C.cityId || 0,
        leaveCityId: a.cityId,
        isLabel: a.isShowLabel && a.labelName
      }) : e.EventTrack.track(100805, {
        name: d[l] || "",
        popularCityOne: s,
        popularCityTwo: c,
        popularCityThree: a.shortName,
        selectCityId: I,
        leaveCityId: a.cityId,
        locationCityId: C.cityId || 0
      })
    },
    handleClickLocation: function() {
      var t = this.data,
        i = t.locationCity,
        a = t.tabs,
        r = t.tabIndex,
        n = t.cityId;
      if (i.cityId) {
        var o = {
          cityId: Number(i.cityId),
          shortName: i.cityName,
          cnName: i.cityName,
          countryId: Number(i.countryId) || 0
        };
        this.triggerEvent("selectCity", {
          cityInfo: o,
          isLocation: !0
        })
      } else this.triggerEvent("refreshLocation");
      e.EventTrack.track(100799, {
        name: a[r] || "",
        locationText: i.cityName || "",
        selectCityId: n,
        locationCityId: i.cityId || 0
      })
    },
    setRegionCityList: function(t) {
      var e = function(t) {
          return 1 === t.isCityImage && !!t.cityImage
        },
        i = this.data.showImageCity ? t.filter((function(t) {
          return !e(t)
        })) : t,
        a = t.filter(e);
      this.setData({
        regionCityList: i,
        imageCitys: a
      })
    }
  }
});