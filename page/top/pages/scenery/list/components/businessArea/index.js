var e, t = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var i = arguments[t];
      for (var s in i) Object.prototype.hasOwnProperty.call(i, s) && (e[s] = i[s])
    }
    return e
  },
  i = require("../../../../../utils/proxy"),
  s = require("../../../../../utils/navigation"),
  r = (e = s) && e.__esModule ? e : {
    default: e
  },
  n = require("../../../../../utils/index");
(0, i.$Component)({
  options: {
    pureDataPattern: /^_/
  },
  properties: {
    _hotelBusinessList: {
      type: Array,
      value: []
    },
    listIndex: {
      type: Number,
      value: 0
    },
    listType: {
      type: String,
      value: "list"
    }
  },
  data: {
    list: [],
    itemClass: "banner-img-" + Math.random().toString().replace(".", "")
  },
  lifetimes: {
    attached: function() {
      this.handelHotelBusinessList()
    }
  },
  methods: {
    optiEllipsis: function(e, t) {
      return e.length > t ? e.slice(0, t) + "..." : e
    },
    handelHotelBusinessList: function() {
      var e = this,
        i = this.properties._hotelBusinessList.map((function(i) {
          return t({}, i, {
            imageUrl: (0, n.newSetImageSize)(i.imageUrl, "460x220"),
            hotelBusinessName: e.optiEllipsis(i.hotelBusinessName, 7)
          })
        }));
      this.setData({
        list: i
      })
    },
    handleToHotelList: function(e) {
      var t = e.currentTarget.dataset.url;
      r.default.go({
        url: t
      })
    }
  }
});