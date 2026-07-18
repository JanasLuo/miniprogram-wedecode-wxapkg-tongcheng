module.exports = {
  getPromotionTypes: function(e) {
    var t = {
        LQ: "lq",
        LJ: "newGuest",
        ZL: "newGuestBack",
        LC: "newGuestMileage",
        MZ: "mz",
        STU: "studentAct",
        BOX: "BOX",
        QUP: "upgrade",
        DL: "dl"
      },
      o = [];
    return e.forEach((function(e) {
      var n = -1,
        r = t[e.componentCode];
      o.forEach((function(e, t) {
        r == e.type && (n = t)
      })), -1 == n ? o.push({
        type: r || e.componentCode,
        targetPromotion: [e.activiteCode]
      }) : "newGuestBack" != r && o[n].targetPromotion.push(e.activiteCode)
    })), o
  }
};