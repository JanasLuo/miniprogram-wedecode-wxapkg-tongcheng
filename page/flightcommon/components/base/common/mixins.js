Object.defineProperty(exports, "__esModule", {
  value: !0
});
exports.mixins = Behavior({
  methods: {
    $emit: function() {
      this.triggerEvent.apply(this, arguments)
    }
  }
});