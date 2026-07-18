Component({
  methods: {
    getTxToken: function(t) {
      this.triggerEvent("getTxToken", t.detail)
    }
  }
});