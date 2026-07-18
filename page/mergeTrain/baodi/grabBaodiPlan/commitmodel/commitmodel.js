Component({
  properties: {
    isShow: {
      type: Boolean,
      value: !1,
      observer: function(o) {
        o ? (this.commitModel || (this.commitModel = this.selectComponent("#commitModel")), this.commitModel && this.commitModel.show()) : this.commitModel && this.commitModel.hide()
      }
    },
    grabInfo: Object,
    guaranteeInfo: Object,
    grabSeatInfo: Object,
    isGrabing: Boolean
  },
  data: {
    progress: new Array(99)
  },
  attached: function() {
    this.commitModel = this.selectComponent("#commitModel")
  },
  methods: {}
});