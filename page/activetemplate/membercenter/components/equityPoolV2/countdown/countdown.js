Component({
  options: {
    pureDataPattern: /^_/
  },
  externalClasses: ["my-countdown"],
  properties: {
    countdown: {
      type: Number,
      value: 0
    },
    startTime: {
      type: Number,
      value: 0
    }
  },
  observers: {
    countdown: function(t, a) {
      console.log("countdown changed:", t, a), this.data._cacheTime = Date.now(), this.startCountdown()
    }
  },
  data: {
    countdownStr: "",
    _timer: null,
    _cacheTime: Date.now()
  },
  pageLifetimes: {
    show: function() {
      console.log("countdown-show"), this.startCountdown()
    }
  },
  lifetimes: {
    attached: function() {
      this.data._cacheTime = Date.now(), console.log("countdown-attached", this.data.countdown, this.data._cacheTime), this.startCountdown()
    },
    ready: function() {
      console.log("countdown-ready")
    },
    detached: function() {
      console.log("countdown-detached", this.data.countdown, this.data._timer), this.data._timer && clearInterval(this.data._timer)
    }
  },
  methods: {
    startCountdown: function() {
      var t = this;
      t.data._timer && clearInterval(t.data._timer);
      var a = function() {
        var a = Math.floor((t.data.countdown - (Date.now() - (t.data.startTime || t.data._cacheTime))) / 1e3);
        a > 0 ? t.setData({
          countdownStr: t.getCountdownStr(a)
        }) : (clearInterval(t.data._timer), t.data._timer = null, t.setData({
          countdownStr: ""
        }), t.triggerEvent("countdownFinish", {
          type: 1,
          msg: "countdown finished"
        }, {
          bubbles: !0,
          composed: !0
        }))
      };
      t.data._timer = setInterval(a, 1e3), a()
    },
    getCountdownStr: function(t) {
      return t >= 86400 ? Math.floor(t / 86400) + "天后过期" : "".concat(String(Math.floor(t / 3600)).padStart(2, "0"), ":").concat(String(Math.floor(t % 3600 / 60)).padStart(2, "0"), ":").concat(String(t % 60).padStart(2, "0"), " 过期")
    }
  }
});