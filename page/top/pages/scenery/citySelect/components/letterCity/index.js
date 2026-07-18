var t = require("../../../../../utils/proxy"),
  e = require("../../../../../track/eventTrack");
(0, t.$Component)({
  properties: {
    cityList: {
      type: Array,
      value: [],
      observer: function(t) {
        this.setLetterName(t)
      }
    },
    letterName: {
      type: String,
      value: ""
    },
    tabIndex: {
      type: Number,
      value: 0
    },
    cityId: {
      type: String,
      value: ""
    },
    tabs: {
      type: Array,
      value: []
    },
    locationCity: {
      type: Object,
      value: {}
    }
  },
  data: {
    letterCityList: []
  },
  lifetimes: {
    attached: function() {},
    ready: function() {}
  },
  methods: {
    setLetterName: function(t) {
      var e = this.data.tabIndex,
        a = t.map((function(t) {
          var a = t.shortName,
            r = t.provinceName,
            i = t.countryName,
            n = 0 === e ? r : i;
          return t.showName = a === n ? a : a + (n ? "，" + n : ""), t
        }));
      this.setData({
        letterCityList: a
      })
    },
    selectCity: function(t) {
      var a = t.currentTarget.dataset.item;
      this.triggerEvent("selectCity", {
        cityInfo: a
      });
      var r = this.data,
        i = r.letterName,
        n = r.tabIndex,
        c = r.tabs,
        y = r.cityId,
        o = r.locationCity;
      e.EventTrack.track(100807, {
        name: c[n] || "",
        letterCityOne: i,
        letterCityTwo: a.shortName + "，" + (0 === n ? a.provinceName : a.countryName),
        selectCityId: y,
        leaveCityId: a.cityId,
        locationCityId: o.cityId || 0
      })
    }
  }
});