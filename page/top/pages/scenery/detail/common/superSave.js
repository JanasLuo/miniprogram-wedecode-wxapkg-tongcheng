module.exports = {
  setSuperSaveActiveTabIndex: function(e) {
    var t = this,
      i = this.data,
      s = i.priceList,
      r = i.superSaveActiveTabIndex,
      a = e.currentTarget.dataset,
      c = a.index,
      n = a.lindex;
    if (c !== r) {
      var d = s[n].productList[r].product;
      d.__MIN_SHOW_LENGTH && (d.showLength = d.__MIN_SHOW_LENGTH), this.setData({
        priceList: s,
        superSaveActiveTabIndex: c
      }, (function() {
        t.observerPriceListExpose()
      }))
    }
  }
};