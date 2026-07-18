Component({
  properties: {
    loadIcon: {
      type: Number,
      value: 0
    },
    text: {
      type: String,
      value: "正在加载中..."
    },
    position: String,
    skeletonLen: {
      type: Number,
      value: 10
    },
    loadProgress: {
      type: Boolean,
      value: !0
    }
  }
});