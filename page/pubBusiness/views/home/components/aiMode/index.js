var e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");
var t = require("../../../../config"),
  n = require("../../../../util/tool"),
  r = require("../../../../util/wrapConfig"),
  a = require("../util");
Component((0, r.wrapComponentConfig)({
  properties: {
    questionRows: {
      type: Array,
      value: []
    },
    activeItem: {
      type: Object,
      value: {}
    },
    activeTab: {
      type: Number,
      value: 0
    },
    locationCity: {
      type: Object,
      value: {}
    }
  },
  data: {
    inputValue: "",
    scrollLeft: 0,
    durationList: []
  },
  observers: {
    activeItem: function(e) {
      e && "ai" === e.tabType && this.calculateDuration()
    }
  },
  currentScrollLeft: 0,
  methods: {
    calculateDuration: function() {
      var e = this,
        t = this.createSelectorQuery();
      t.selectAll(".flow-row").boundingClientRect(), t.exec((function(t) {
        var n = (t[0] || []).map((function(e) {
          return e.width / 2 / 30
        }));
        e.setData({
          durationList: n
        })
      }))
    },
    onScroll: function(e) {
      this.currentScrollLeft = e.detail.scrollLeft
    },
    onTouchEnd: function() {
      var e = this;
      clearTimeout(this.scrollTimer), this.scrollTimer = setTimeout((function() {
        var t = e.currentScrollLeft || 0;
        t > 1200 && (t = 0), e.setData({
          scrollLeft: t
        })
      }), 300)
    },
    onInput: function(e) {
      this.setData({
        inputValue: e.detail.value
      })
    },
    handleWidthXssContent: function(e) {
      return e ? e = (e = (e = (e = (e = (e = e.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")).replace(/<iframe[\s\S]*?>[\s\S]*?<\/iframe>/gi, "")).replace(/\sstyle="[^"]*"/gi, "")).replace(/\son\w+=["'][^"']*["']/gi, "")).replace(/href=["']javascript:[^"']*["']/gi, "")).replace(/<(?!\/?(span|p|a)\b)[^>]+>/gi, "") : ""
    },
    sendMessage: function(r) {
      var i = this;
      return function(e) {
        return function() {
          var t = e.apply(this, arguments);
          return new Promise((function(e, n) {
            return function r(a, i) {
              try {
                var o = t[a](i),
                  s = o.value
              } catch (e) {
                return void n(e)
              }
              return o.done ? void e(s) : Promise.resolve(s).then((function(e) {
                r("next", e)
              }), (function(e) {
                r("throw", e)
              }))
            }("next")
          }))
        }
      }(e().mark((function o() {
        var s, u, c, l, p;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return s = i.handleWidthXssContent(String(r || "")).trim(), (0, a.track)({
                label: "对话模式tab",
                value: {
                  content: s
                }
              }), e.next = 4, (0, n.djRequest)({
                method: "POST",
                url: t.baseURL + "/vacation/webapp/agent/stash",
                data: {
                  entranceName: s ? "aiMode" : "welcome",
                  prompt: s
                }
              });
            case 4:
              u = e.sent, c = u.entranceName, l = u.shoptoken, p = (0, n.setUrlParams)("/tourism/agents", {
                entranceName: c,
                shoptoken: l,
                isNew: !s
              }), (0, n.openUrl)(p), setTimeout((function() {
                i.setData({
                  inputValue: ""
                })
              }), 300);
            case 10:
            case "end":
              return e.stop()
          }
        }), o, i)
      })))()
    },
    onQuestionTap: function(e) {
      var t = e.currentTarget.dataset.item;
      this.sendMessage(t.question)
    },
    onSend: function() {
      var e = this.data.inputValue;
      this.sendMessage(e)
    }
  }
}));