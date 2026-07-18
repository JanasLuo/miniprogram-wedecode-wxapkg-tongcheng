module.exports = Behavior({
  methods: {
    getPredictTrack: function(e, t) {
      if (!e || !e.length) return {
        useChdPriceRequest: null
      };
      var r = e.filter((function(e) {
        return "2" === e.pType
      })).length;
      return {
        useChdPriceRequest: r ? r && t ? 1 : 0 : null
      }
    }
  }
});