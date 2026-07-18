require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var t, e = require("../../../../../mergeTraincommon/script/tUtil");
(t = e) && t.__esModule;
Component({
  properties: {
    transferType: {
      type: String,
      value: ""
    },
    fs: {
      type: Array,
      value: []
    },
    si: {
      type: Number,
      value: 0
    },
    s: {
      type: Object,
      value: {},
      observer: function(t) {
        if (t.airCraftInfo) {
          var e = [];
          e.push({
            tagCode: "airCraftInfo",
            tagDisplay: t.airCraftInfo
          }), t.serviceTags.map((function(t) {
            ("ArrivalRate" === t.tagCode || "Food" === t.tagCode) && e.push(t)
          })), this.setData({
            serviceTags: e
          })
        } else this.setData({
          serviceTags: []
        });
        this.initFlightInfo()
      }
    },
    logoV: {
      type: String,
      value: ""
    },
    flightInfoStyle0: {
      type: Boolean,
      value: !1
    },
    flightInfoStyle1: {
      type: Boolean,
      value: !1
    },
    fromSource: {
      type: Number,
      value: "1"
    },
    day1: {
      type: String,
      value: ""
    },
    ffInfoAb: Boolean
  },
  data: {
    fs: [],
    serviceTags: [],
    isTI: !1
  },
  attached: function() {
    this.init()
  },
  ready: function() {
    this.initFlightInfo()
  },
  methods: {
    initFlightInfo: function() {
      var t = this,
        e = wx.getSystemInfoSync().screenWidth,
        i = wx.createSelectorQuery().in(this);
      i.select("#flightAirInfo0").boundingClientRect(), i.select("#flightServiceInfo0").boundingClientRect(), i.select("#flightAirInfo1").boundingClientRect(), i.select("#flightServiceInfo1").boundingClientRect(), i.exec((function(i) {
        var a, r, n = 0,
          s = 0,
          o = 0,
          c = 0;
        i && i[0] && i[0].width && (n = i[0].width * (750 / e) || 0), i && i[1] && i[1].width && (s = i[1].width * (750 / e) || 0), i && i[2] && i[2].width && (o = i[2].width * (750 / e) || 0), i && i[3] && i[3].width && (c = i[3].width * (750 / e) || 0), a = n + s > 630, r = o + c > 630, t.setData({
          flightInfoStyle0: a,
          flightInfoStyle1: r
        })
      }))
    },
    init: function() {
      this.setData({
        isTI: ["TI", "IT"].includes(this.data.transferType)
      })
    },
    stopClick: function(t) {
      if (!this.data.isTI) {
        var e = t.currentTarget.dataset.ss;
        this.triggerEvent("stop-click-fun", {
          ss: e
        })
      }
    },
    serviceClick: function(t) {
      if ("2" != this.data.fromSource) {
        var e = t.currentTarget.dataset.seg,
          i = this.data.isTI ? "iflight" : "";
        !0 !== e.isOver90Day && this.triggerEvent("service-click-fun", {
          dac: e.fromStationCode,
          aac: e.toStationCode,
          fn: e.trafficNo,
          dt: e.fromDateTime.split(" ")[0],
          casac: e.carriageSubAirline && e.carriageSubAirline.airlineCode,
          cascsa: e.carriageSubAirline && e.carriageSubAirline.carriageSubAirline,
          meal: e.meal,
          type: i,
          operateFlight: e.operateFlight
        })
      }
    },
    jumpAirportBrief: function(t) {
      var e = t.currentTarget.dataset.airport;
      e && e.ps && e.ps.length && e.ps.indexOf("guide") > -1 && this.triggerEvent("jump-airport-brief", {
        apc: e.ac
      })
    }
  }
});