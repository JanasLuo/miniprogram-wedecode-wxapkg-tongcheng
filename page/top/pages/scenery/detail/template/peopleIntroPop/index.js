var e = require("../../../../../track/eventTrack").EventTrack;
module.exports = {
  closePeopleIntroPop: function(t) {
    if (this.data.peopleIntroTrackConsumers) {
      var r = t.currentTarget.dataset.btn,
        o = "close" === r ? "关闭" : "back" === r ? "返回预订" : "点击蒙层";
      e.track(100994, {
        consumers: this.data.peopleIntroTrackConsumers,
        type: o
      })
    }
    this.setData({
      peopleIntroData: [],
      peopleIntroVisible: !1,
      peopleIntroTitle: "",
      peopleIntroTrackConsumers: ""
    })
  }
};