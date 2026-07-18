var t = require("../../../mergeTraincommon/new/script/config"),
  e = (require("../../../../util/regenerator-runtime.js"), {}),
  a = {
    getTmpKey: function(t, e) {
      return t + "_" + e
    },
    setTmpData: function(t, a) {
      e[t] = a
    },
    getTmpData: function(t) {
      return e[t]
    },
    cleanTmpData: function(t) {
      delete e[t]
    },
    saveHxPlanData: function(t, a) {
      e["hx_" + t] = a
    },
    cleanHxPlanData: function(t) {
      delete e["hx_" + t]
    },
    getHxPlanData: function(t, a) {
      return (e["hx_" + t] || {})[a] || null
    },
    getNormalList: function(t) {
      var a = (e[t] || {}).normalList || [];
      return a.length ? JSON.parse(JSON.stringify(a)) : []
    },
    getOffLineList: function(t) {
      return (e[t] || {}).offlineList || []
    },
    getItemData: function(t, a, n) {
      var r = "",
        i = e[t];
      return i && ("normalList" == a ? r = i.normalList[n] : "offlineList" == a && (r = i.offlineList[n])), r
    },
    saveData: function(t, a, n) {
      e[t] = {
        normalList: a || [],
        offlineList: n || []
      }
    },
    cleanData: function(t) {
      delete e[t]
    },
    getPreloadList: function() {
      return new Array(20).fill(null)
    },
    getRenderList: function(t) {
      if (!t || !t.length) return [];
      for (var e = [], a = 0, n = t.length; n > a; a++) {
        var r = t[a];
        e.push({
          tIndex: r.tIndex,
          uniqueId: r.uniqueId,
          fmcity: r.fmcity,
          fmtime: r.fmtime,
          totime: r.totime,
          CrossDay: r.CrossDay,
          tocity: r.tocity,
          trainno: r.trainno,
          ToDateTime: r.ToDateTime,
          StartDateTime: r.StartDateTime,
          accbyidcard: r.accbyidcard,
          SeatFlag: r.SeatFlag,
          IsFuXin: r.IsFuXin,
          SaleFlag: r.SaleFlag,
          HouBuTrainFlag: r.HouBuTrainFlag,
          PayByPoint: r.PayByPoint,
          containSelectableBerth: r.containSelectableBerth,
          ticketstatus: r.ticketstatus,
          _tagInfo: r._tagInfo || {},
          startMark: r.startMark,
          endMark: r.endMark
        })
      }
      return e
    },
    chunk: function(t, e) {
      e = Math.max(e, 0);
      var a = null == t ? 0 : t.length;
      if (!a || 1 > e) return [];
      for (var n = 0, r = 0, i = new Array(Math.ceil(a / e)); a > n;) i[r++] = this.getRenderList(this.slice(t, n, n += e));
      return i
    },
    slice: function(t, e, a) {
      var n = null == t ? 0 : t.length;
      if (!n) return [];
      0 > (e = null == e ? 0 : e) && (e = -e > n ? 0 : n + e), 0 > (a = (a = void 0 === a ? n : a) > n ? n : a) && (a += n), n = e > a ? 0 : a - e >>> 0, e >>>= 0;
      for (var r = -1, i = new Array(n); ++r < n;) i[r] = t[r + e];
      return i
    },
    fitItem: function(e) {
      var a = [],
        n = !1;
      return e.trainAvs.map((function(e) {
        a.push(e.price), e.cn = t.seatClassEnum[e.seatClassCode], e.houBuSeatFlag = e.candidate, e.candidate && (n = e.candidate)
      })), a.sort((function(t, e) {
        return t - e
      })), {
        tType: e.type,
        depDate: e.depDate,
        trainno: e.trainCode,
        fmtime: e.depTime,
        totime: e.arrTime,
        tocity: e.arrStationName,
        fmcity: e.depStationName,
        depStationCode: e.depStationCode,
        arrStationCode: e.arrStationCode,
        SaleFlag: e.limiter.saleState,
        SaleFlags: e.limiter.saleFlags,
        note: e.limiter.note,
        accbyidcard: e.feature.checkInByIdCard,
        IsFuXin: e.feature.trainFlag.indexOf("1") > -1,
        CrossDay: e.arrivalDays,
        ticketstatus: e.trainAvs,
        isbook: "Y" == e.limiter.canByNow ? 1 : 0,
        CanSale: "Y" == e.limiter.canByNow ? 1 : 0,
        HouBuTrainFlag: n,
        SeatFlag: (e.feature.trainFlag || "0").split(","),
        usedtimeps: e.runTimeMin,
        TrainLongNo: e.trainNo,
        SaleDatetime: e.limiter.limitDate,
        ToDateTime: e.arrDate + " " + e.arrTime,
        StartDateTime: e.depDate + " " + e.depTime,
        price: a[0] || 0,
        fmtimeps: 1 * e.depTime.replace(/:/g, ""),
        totimeps: 1 * e.arrTime.replace(/:/g, ""),
        uniqueId: e.id,
        PayByPoint: e.feature.payByPoint,
        depCountryCode: e.depCountryCode,
        depCountryName: e.depCountryName,
        arrCountryCode: e.arrCountryCode,
        arrCountryName: e.arrCountryName,
        containSelectableBerth: e.feature.containSelectableBerth,
        startMark: e.depStationName == e.startStationName,
        endMark: e.arrStationName == e.endStationName
      }
    },
    setMarketingData: function(t, a) {
      a && (e["marketing_" + t] = a)
    },
    getMarketingData: function(t, a) {
      var n = e["marketing_" + t];
      if (n) return n[a]
    },
    cleanMarketingData: function(t) {
      delete e["marketing_" + t]
    }
  };
module.exports = a;