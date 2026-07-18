var e, t = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var i = arguments[t];
      for (var s in i) Object.prototype.hasOwnProperty.call(i, s) && (e[s] = i[s])
    }
    return e
  },
  i = require("../../../../../utils/proxy"),
  s = require("../../../../../stores/index"),
  a = require("../../../../../utils/System"),
  r = (e = a) && e.__esModule ? e : {
    default: e
  };
(0, i.$Component)({
  options: {
    pureDataPattern: /^_/
  },
  properties: {
    list: {
      type: null,
      value: []
    },
    tabIndex: {
      type: Number,
      value: -1
    },
    showKey: {
      type: Number,
      value: 0,
      observer: function(e) {
        e && this.data.active && this.schedulePlay()
      }
    },
    active: {
      type: Boolean,
      value: !1,
      observer: function(e) {
        e && !this.data.isRendered && this.setData({
          isRendered: !0
        }), this._activeId && (e ? this.schedulePlay() : this.pauseTarget(this._activeId))
      }
    },
    _videoAutoPlay: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    isRendered: !1
  },
  _observer: null,
  _visibleIds: [],
  _activeId: "",
  _dataKey: 0,
  _windowHeight: 500,
  _timer: null,
  observers: {
    "tabData.loading": function(e) {
      var t = this;
      e ? (this.stopObserver(), this._visibleIds.length > 0 && (this.pauseTarget(this._activeId), this._visibleIds = [], this._activeId = "")) : wx.nextTick((function() {
        t._timer = setTimeout((function() {
          t.setupObserver()
        }), 500)
      }))
    }
  },
  lifetimes: {
    attached: function() {
      var e = (0, s.getListStore)();
      this._visibleIds = [], this.storeBindings = (0, s.createStoreBindings)(this, {
        store: e,
        fields: {
          backListFlag: "backListFlag",
          keyword: "keyword",
          locationInfo: "locationInfo",
          tabData: function() {
            var i = t({}, e.tabDataList[this.data.tabIndex]);
            return i.dataKey !== this._dataKey && (this._dataKey && this._visibleIds.length > 0 && (this.pauseTarget(this._activeId), this._visibleIds = [], this._activeId = ""), this._dataKey = i.dataKey), i
          }
        }
      });
      var i = r.default.getInfo();
      i && (this._windowHeight = i.windowHeight)
    },
    detached: function() {
      this.stopObserver(), this.storeBindings && (this.storeBindings.destroyStoreBindings(), this.storeBindings = null), this._timer && (clearTimeout(this._timer), this._timer = null)
    }
  },
  methods: {
    stopObserver: function() {
      this._observer && (this._observer.disconnect(), this._observer = null)
    },
    setupObserver: function() {
      var e = this,
        t = this.data,
        i = t._videoAutoPlay,
        s = t.tabData;
      if (i && s) {
        1 === s.page && (this._visibleIds = []), this.stopObserver(), this._observer = wx.createIntersectionObserver(this, {
          observeAll: !0,
          thresholds: [0, .5, .9, 1],
          nativeMode: !0
        });
        var a = this._windowHeight / 4;
        this._observer.relativeToViewport({
          top: -a,
          bottom: -a
        }).observe(".list-card-video", (function(t) {
          e.data.active && (t.intersectionRatio > .9 ? e.handleEnter(t.id) : e.handleLeave(t.id))
        }))
      }
    },
    handleEnter: function(e) {
      this._visibleIds.includes(e) || (this._visibleIds.push(e), this.schedulePlay())
    },
    handleLeave: function(e) {
      var t = this._visibleIds.indexOf(e);
      t > -1 && (this._visibleIds.splice(t, 1), e === this._activeId && (this._activeId = "", this.pauseTarget(e), this.schedulePlay()))
    },
    pauseTarget: function(e) {
      if (e) {
        var t = this.selectComponent("#" + e);
        t && t.pause()
      }
    },
    playTarget: function(e) {
      if (e) {
        var t = this.selectComponent("#" + e);
        t && t.play()
      }
    },
    refreshTabData: function() {
      (0, s.getListStore)().search({
        page: 1,
        tabIndex: this.data.tabIndex,
        clearTabData: !0
      })
    },
    schedulePlay: wx.tcUtil.debounce((function() {
      0 !== this._visibleIds.length && (this._activeId = this._visibleIds[0], this.playTarget(this._activeId))
    }), 500)
  }
});