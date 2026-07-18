var t = require("../../../../../../util/tool"),
  e = require("../../../../../../util/wrapConfig"),
  i = require("../../../util");
Component((0, e.wrapComponentConfig)({
  properties: {
    info: {
      type: Object,
      value: {}
    },
    jumpQuery: {
      type: Object,
      value: {}
    }
  },
  data: {},
  lifetimes: {
    attached: function() {
      this.doTrack("view")
    }
  },
  methods: {
    doTrack: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "click",
        e = this.data.info,
        o = e.resId,
        r = e.note_title,
        a = e.rank,
        n = e.productType,
        u = {
          action: t,
          label: "笔记卡片",
          value: {
            noteid: o,
            title: r,
            cardtype: n,
            rank: a
          }
        };
      "view" == t && (u.observer = {
        dom: ".note-item",
        ratio: .2
      }), (0, i.track)(u, this)
    },
    onClick: function() {
      this.doTrack();
      var e = this.data,
        i = e.info,
        o = e.jumpQuery,
        r = i.resId,
        a = i.uuid,
        n = (0, t.setUrlParams)("/tourism/note", Object.assign(o, {
          noteId: r,
          uuid: a
        }));
      (0, t.openUrl)(n)
    }
  }
}));