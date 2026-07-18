require("../../../../../@babel/runtime/helpers/Objectvalues"), Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getOptionSortTrainList = exports.getMinSeatPrice = exports.getMaxSeatPrice = exports.getOptionTrainList = void 0;
var e = require("./trainUtil");
exports.getOptionTrainList = function(e) {
  var a = e.trainSchemaList,
    r = e.trainMap,
    t = e.type,
    i = [];
  return a && a.length && a.forEach((function(e) {
    var a = r[e.relatedTrainId],
      n = {
        id: a.id,
        sign: a.sign,
        arrDate: a.arrDate,
        arrStationCode: a.arrStationCode,
        arrStationName: a.arrStationName,
        arrTime: a.arrTime,
        arrivalDays: a.arrivalDays,
        depDate: a.depDate,
        depStationCode: a.depStationCode,
        depStationName: a.depStationName,
        depTime: a.depTime,
        runTime: a.runTime,
        runTimeMin: a.runTimeMin,
        trainCode: a.trainCode,
        trainAvs: a.trainAvs.map((function(e) {
          return Object.assign({}, e)
        }))
      };
    if ("normal" == t) {
      n._level = e.level;
      var s = n.depTime.replace(":", "");
      0 == s.indexOf("0") && (s = s.slice(1)), n.depTimeVal = Number(s)
    } else "guarantee" == t && (n._date = e.date, n._recommendSeatClass = e.recommendSeatClass, n.trainAvs.forEach((function(e) {
      e.seatClassCode == n._recommendSeatClass && (n._recommendPrice = e.price, Object.values(e.seatPrices || {}).forEach((function(e) {
        e.price > n._recommendPrice && (n._recommendPrice = e.price)
      })))
    })));
    var c = n.depDate.replace(/-/g, "/"),
      o = n.arrDate.replace(/-/g, "/");
    n.crossDay = (new Date(c).getTime() - new Date(o).getTime()) / 864e5, i.push(n)
  })), i
}, exports.getMaxSeatPrice = function(e) {
  var a = e.maxSeatClass,
    r = e.trainInfoList,
    t = e.trainList,
    i = {
      price: 0,
      trainNo: "",
      seatCode: "",
      trainIdx: -1
    };
  return r && r.length && (r.forEach((function(e, r) {
    e && e.trainAvs && e.trainAvs.forEach((function(t) {
      if (a.indexOf(t.seatClassCode) > -1) {
        var n = t.price;
        t.seatPrices && Object.values(t.seatPrices).forEach((function(e) {
          e && e.price > n && (n = e.price)
        })), n > i.price && (i.price = n, i.trainNo = e.trainCode, i.seatCode = t.seatClassCode, i.trainIdx = r)
      }
    }))
  })), i.mainPrice = i.price, i.mainPrice || (i.isIllegal = !0)), t && t.length && t.forEach((function(e) {
    e.checked && e.trainAvs.forEach((function(r) {
      if (a.indexOf(r.seatClassCode) > -1) {
        var t = r.price;
        r.seatPrices && Object.values(r.seatPrices).forEach((function(e) {
          e && e.price > t && (t = e.price)
        })), t > i.price && (i.price = t, i.trainNo = e.trainCode, i.seatCode = r.seatClassCode, i.trainIdx = -1)
      }
    }))
  })), i
}, exports.getMinSeatPrice = function(e) {
  var a = e.maxSeatClass,
    r = e.trainInfoList,
    t = e.trainList,
    i = {
      price: 0,
      trainNo: "",
      seatCode: "",
      trainIdx: -1
    };
  return r && r.length && r.forEach((function(e, r) {
    e && e.trainAvs && e.trainAvs.forEach((function(t) {
      if (a.indexOf(t.seatClassCode) > -1) {
        var n = t.price;
        t.seatPrices && Object.values(t.seatPrices).forEach((function(e) {
          e && e.price < n && (n = e.price)
        })), (n < i.price || !i.price) && (i.price = n, i.trainNo = e.trainCode, i.seatCode = t.seatClassCode, i.trainIdx = r)
      }
    }))
  })), t.forEach((function(e) {
    e.checked && e.trainAvs.forEach((function(r) {
      if (a.indexOf(r.seatClassCode) > -1) {
        var t = r.price;
        r.seatPrices && Object.values(r.seatPrices).forEach((function(e) {
          e && e.price < t && (t = e.price)
        })), t < i.price && (i.price = t, i.trainNo = e.trainCode, i.seatCode = r.seatClassCode, i.trainIdx = -1)
      }
    }))
  })), i
}, exports.getOptionSortTrainList = function(a) {
  var r = a.trainList,
    t = {};
  (void 0 === r ? [] : r).forEach((function(a) {
    a._date && (t[a._date] || (t[a._date] = []), a.seatClassName = a._recommendSeatClass && e.SEAT_CLASS_CODES[a._recommendSeatClass] || "", t[a._date].push(a))
  }));
  var i = Object.keys(t);
  return i.sort((function(e, a) {
    return e - a
  })), i.map((function(e) {
    var a = e.split("-");
    return {
      key: e,
      dateInfo: a[1] + "月" + a[2] + "日",
      data: t[e]
    }
  }))
};