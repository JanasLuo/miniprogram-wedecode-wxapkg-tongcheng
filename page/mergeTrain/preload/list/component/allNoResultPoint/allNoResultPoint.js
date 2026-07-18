Component({
  ready: function() {
    var t = this;
    this.timer = setTimeout((function() {
      t.timer = 0, t.triggerEvent("onAllNoResultPoint")
    }), 500)
  },
  detached: function() {
    this.timer && clearTimeout(this.timer)
  }
});