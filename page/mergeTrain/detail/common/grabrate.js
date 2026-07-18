Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = {
  ishot: !1,
  getBaseRate: function() {
    var t, e = (new Date).getHours();
    t = this.ishot ? [
      [14511, .4847],
      [15702, .4759],
      [22458, .472],
      [25327, .482],
      [26064, .4856],
      [28674, .4857],
      [72814, .4402],
      [82702, .4392],
      [85870, .4381],
      [88210, .4371],
      [89942, .4364],
      [90612, .4353],
      [96604, .4342],
      [98262, .4331],
      [121124, .4309],
      [135862, .4298],
      [172005, .4276],
      [173459, .4265],
      [175642, .4254],
      [175941, .4243],
      [176700, .4232],
      [181253, .4221],
      [185363, .421],
      [189844, .4199],
      [191030, .4188],
      [200510, .4177],
      [200706, .4166],
      [203039, .4155],
      [204438, .4144],
      [204494, .4122],
      [204578, .4111]
    ] : [
      [14511, .5347],
      [15702, .5259],
      [22458, .522],
      [25327, .532],
      [26064, .5356],
      [28674, .5357],
      [72814, .4502],
      [82702, .4493],
      [85870, .4483],
      [88210, .4474],
      [89942, .4467],
      [90612, .4457],
      [96604, .4447],
      [98262, .4437],
      [121124, .4417],
      [135862, .4407],
      [172005, .4387],
      [173459, .4377],
      [175642, .4367],
      [175941, .4357],
      [176700, .4347],
      [181253, .4337],
      [185363, .4327],
      [189844, .4317],
      [191030, .4307],
      [200510, .4297],
      [200706, .4287],
      [203039, .4277],
      [204438, .4267],
      [204494, .4247],
      [204578, .4237]
    ];
    for (var a = 0, n = 1 / 0, r = 0, i = [66748, 34246, 20429, 14258, 12132, 14217, 27838, 135862, 175642, 200510, 204438, 200706, 203039, 189844, 176700, 173459, 172005, 175941, 181253, 185363, 191030, 204578, 204494, 128214][e], s = t.length, o = 0; s > o; o++) a = t[o][0] - i, Math.abs(a) < Math.abs(n) && (n = a, r = o);
    return t[r][1]
  },
  getTrainRate: function(t) {
    switch (t = t > 3 ? 3 : t) {
      case 1:
        return .01;
      case 2:
        return .015;
      case 3:
        return .016;
      default:
        return 0
    }
  },
  getSeatRate: function(t) {
    if (t) {
      var e = .01 + .005 * (t - 1);
      return e > .02 ? .02 : e
    }
    return 0
  },
  getDateRate: function(t) {
    var e = .002 * t;
    return e > .01 ? .01 : e
  },
  getIntervalRate: function(t) {
    var e = .03 * t * this.getBaseRate();
    return e > .0321 ? .0321 : e
  },
  getConcatRate: function(t) {
    if (2 > t) return 0;
    var e = .01 + .02 * (t - 2);
    return -(e > .03 ? .03 : e)
  },
  getComboRate: function(t) {
    return t >= 50 ? .35 : t >= 40 ? .3 : t >= 30 ? .25 : t >= 20 ? .2 : t >= 10 ? .15 : 0
  },
  getRate: function(t) {
    t.isHotLine && (this.ishot = !0);
    var e = {
      concatLen: 0,
      trainLen: 0,
      seatLen: 0,
      dateLen: 0,
      intervalLen: 0,
      comboPrice: 0
    };
    if (e = Object.assign(e, t), t.enableAlternative || (e = Object.assign(e, {
        trainLen: 0,
        seatLen: 0,
        dateLen: 0
      })), e.comboPrice && e.comboPrice >= 66) return 95 + .05 * (e.trainLen + e.seatLen);
    var a = (100 * (this.getBaseRate() + this.getConcatRate(e.concatLen) + this.getTrainRate(e.trainLen) + this.getSeatRate(e.seatLen) + this.getDateRate(e.dateLen) + this.getIntervalRate(e.intervalLen) + this.getComboRate(e.comboPrice))).toFixed(2);
    return Math.min(95, a)
  }
};