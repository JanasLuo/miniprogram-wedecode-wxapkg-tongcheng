getApp();
var e = require("../../../../mergeTraincommon/script/tUtil");
e.getMiniAppTipsData(), Component({
  properties: {
    hx: {
      type: Object,
      value: {}
    },
    showChild: {
      type: Boolean,
      value: !1
    },
    showStudent: {
      type: Boolean,
      value: !1
    },
    isGrab: {
      type: Boolean,
      value: !1
    },
    showCj: {
      type: Boolean,
      value: !1
    },
    childNewPolicy: {
      type: Boolean,
      value: !1
    },
    loveCare: {
      type: Boolean,
      value: !1
    },
    crossCountryType: {
      type: Number,
      value: 0
    }
  },
  data: {
    currChildType: "train",
    childTabs: []
  },
  methods: {
    toggleChildType: function(e) {
      this.setData({
        currChildType: e.currentTarget.dataset.type
      })
    }
  },
  ready: function() {
    var t = [],
      a = this.data,
      i = a.hx,
      p = a.currChildType;
    i.isTrainPlane && (p = "plane", t.push({
      type: p,
      text: "飞机婴/童票说明"
    })), t.push({
      type: "train",
      text: "火车儿童票说明"
    }), this.setData({
      childTabs: t,
      currChildType: p,
      delayTime: e.miniAppTipsData.passenger.delayTime
    })
  }
});