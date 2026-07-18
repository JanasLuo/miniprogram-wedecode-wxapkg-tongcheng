module.exports = function() {
  var t = 0,
    e = [];

  function o(o) {
    var i = o.extendData;
    return o.cardNo = t++, e.push(o.journeyCardUniqueKey), i.companyCode && (i.companyCode = i.companyCode.toLowerCase()), i.airCompanyCode && (i.airCompanyCode = i.airCompanyCode.toLowerCase()), o.cdType = function(t) {
      for (var e = {
          train: ["huoche", "huochetongxing", "japoitrain", "huochepeisong"],
          flight: ["guoneijipiao", "japoiflight", "guojijipiao", "japoiinterflight"],
          hotel: ["hotel", "japoihotel", "internationalhotel", "jiudian", "minsu"],
          joint: ["huixing", "jiaotonghuoche", "jiaotongguoneijipiao", "jiaotongguojijipiao", "jihuajipiao"],
          car: ["yongche", "qiche", "guojiyongche", "guoneizuche", "chuanpiao", "xianluche", "chengjiyongche", "zuche", "jiaotongzuche", "jiaotongyongche", "jiaotongbaoche"]
        }, o = Object.keys(e), n = 0; n < o.length; n++) {
        var i = o[n];
        if (-1 !== e[i].indexOf(t)) return i
      }
      return ""
    }(o.projectTag), i.commonContextList ? ("minsu" == o.projectTag && (2 == i.commonContextList.length && (i.commonContextList[1].contextText += "  ".concat(i.countNightDes)), i.roomName && i.commonContextList.splice(0, 0, {
      titleText: "入住房型：",
      contextText: i.roomName
    })), "eljiudian" == o.actureProjectTag && i.commonContextList.length && i.commonContextList[0].titleText && i.commonContextList[0].titleText.indexOf("入住房型") > -1 && (i.commonContextList[0].isTaoCan = 1 == i.packageType)) : (i.commonContextList = [], i.peroid && i.commonContextList.push({
      titleText: "行程时间：",
      contextText: i.peroid
    }), i.perCount && i.commonContextList.push({
      titleText: "出行人数：",
      contextText: i.perCount
    })), i.carUseTime && (i._RexstartTime = n(i.carUseTime)), i.dptDateTime && (i._RexstartTime = n(i.dptDateTime)), i.carUnTimed && (i._RexstartTime = n(i.carUnTimed)), /chengjiyongche/.test(o.projectTag) && (i._RexstartTime = [i.carUseTime, ""]), /zuche/.test(o.projectTag) && (i.departure = "取车", i.destination = "还车", i.dptStation = i.pickupDateTime, i.arrStation = i.returnDateTime), o.isCanAddCalendar = !(!i.systemCalendarParams || !i.systemCalendarParams.eventTitle), o
  }

  function n(t) {
    var e = t.match(/([\d+|:|-]+)|(\W+)$/g) || [];
    return e[1] = e[1] ? e[1] : [">"], [e[0], e[1].slice(1)]
  }
  return {
    getKey2CardNo: function(t) {
      var o = e.indexOf(t);
      return -1 !== o ? o : 999
    },
    progressOrders: function(n) {
      return e = [], t = 0, n.reduce((function(t, e) {
        var n = e.cardList;
        return e.extendData && e.extendData.communityEntrance && n.length > 0 && (n[0].communityEntrance = e.extendData.communityEntrance), e.cardList = n.reduce((function(t, e) {
          return t.concat(o(e))
        }), []), t.concat(e)
      }), [])
    }
  }
}();