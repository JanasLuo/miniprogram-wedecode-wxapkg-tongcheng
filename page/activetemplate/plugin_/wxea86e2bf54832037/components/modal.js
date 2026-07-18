const tool = require('../utils/tool.js');
Component({
  properties: {
    visible: {
      type: Boolean,
      value: false
    },
    title: {
      type: String,
      value: ''
    },
    content: {
      type: String,
      value: ''
    },
    hasCancelBtn: {
      type: Boolean,
      value: true
    },
    cancelText: {
      type: String,
      value: '取消'
    },
    hasConfirmBtn: {
      type: Boolean,
      value: true
    },
    confirmText: {
      type: String,
      value: '确认'
    },
    hideCloseIcon: {
      type: Boolean,
      value: false
    },
    maskClosable: {
      type: Boolean,
      value: false
    }, // 点击遮罩是否可关闭
    contentAlign: {
      type: String,
      value: 'left'
    }, // 内容对齐方式，可选值：left, center, right
    titleIcon: {
      type: String,
      value: ''
    },
    titleIconStyle: {
      type: Object,
      value: () => ({})
    }
  },
  methods: {
    onConfirm: tool.debounce(function() {
      this.triggerEvent('confirm');
    }),

    onCancel() {
      this.triggerEvent('cancel');
    },

    titleIconClick() {
      this.triggerEvent('titleiconclick');
    }
  }
});