Component({
  options: {
    virtualHost: !0,
    addGlobalClass: !0,
    styleIsolation: "apply-shared"
  },
  properties: {
    nodes: {
      type: Object,
      value: {},
      observer: function(e) {
        "skyline" == this.renderer && e.children.forEach((function(e) {
          var t = e.children && e.children.some((function(e) {
            return "text" == e.tag
          }));
          e.childrenAddSpan = t && e.children.length > 1
        })), this.setData({
          showNodes: e
        })
      }
    }
  },
  data: {
    showNodes: {
      children: []
    }
  },
  methods: {
    jump: function(e) {
      var t = e;
      "jump" == e.type && (t = e.detail), this.triggerEvent("jump", t)
    }
  }
});