Component({
  properties: {
    trainVouchers: Array
  },
  data: {
    noUse: !1
  },
  created: function() {},
  methods: {
    checkNoUse: function() {
      var e = this;
      this.setData({
        noUse: !this.data.noUse
      }, (function() {
        var t = e.data,
          n = t.noUse,
          c = t.trainVouchers;
        n ? (c.forEach((function(e) {
          if (e.checked = !1, e.minTicketPrice) try {
            e.minTicketPrice = Number(e.minTicketPrice).toFixed(2)
          } catch (e) {
            console.log(e)
          }
        })), e.setData({
          trainVouchers: c
        }, (function() {
          e.triggerEvent("updateCoupon", {
            noUse: e.data.noUse,
            trainVouchers: c
          })
        }))) : e.triggerEvent("updateCoupon", {
          noUse: e.data.noUse,
          trainVouchers: c
        })
      }))
    },
    checkVoucherEv: function(e) {
      var t = this,
        n = e.currentTarget.dataset.id,
        c = this.data.trainVouchers;
      return !!c[n].canUse && (c.forEach((function(e, t) {
        if (e.checked = t == n && !e.checked, e.minTicketPrice) try {
          e.minTicketPrice = Number(e.minTicketPrice).toFixed(2)
        } catch (e) {
          console.log(e)
        }
      })), void this.setData({
        noUse: !1,
        trainVouchers: c
      }, (function() {
        t.triggerEvent("updateCoupon", {
          noUse: t.data.noUse,
          trainVouchers: c
        })
      })))
    }
  }
});