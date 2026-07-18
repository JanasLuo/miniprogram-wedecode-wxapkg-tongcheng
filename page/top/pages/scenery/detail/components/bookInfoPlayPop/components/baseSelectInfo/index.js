var e = require("../../../../../../../track/eventTrack");
Component({
  properties: {
    title: {
      type: String,
      value: ""
    },
    actionId: {
      type: Object,
      value: null
    },
    itemId: {
      type: String,
      value: ""
    },
    playIncludeTab: {
      type: Boolean,
      value: !1
    }
  },
  data: {},
  methods: {
    setIncludeTab: function() {
      var t = this,
        a = this.properties,
        i = a.itemId,
        n = a.playIncludeTab,
        c = a.actionId;
      e.EventTrack.track(c && c.clickId, {
        clickType: n ? "" : "show"
      }), setTimeout((function() {
        t.triggerEvent("toggleTab", {
          id: i,
          includeTab: !n
        })
      }), 320)
    }
  }
});