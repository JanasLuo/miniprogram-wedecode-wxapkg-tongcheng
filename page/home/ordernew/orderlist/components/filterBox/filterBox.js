var t = require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  a = require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),
  r = require("../../../../../../@babel/runtime/helpers/slicedToArray"),
  s = require("../../../../../../@babel/runtime/helpers/defineProperty"),
  i = t(require("../../../commonLibs/model/order")),
  n = t(require("../../../commonLibs/utils/dayjs/index")),
  c = require("../../../commonLibs/utils/utils"),
  o = (0, n.default)().year(),
  l = (0, n.default)().month() + 1,
  d = (0, n.default)().date(),
  u = "".concat(o - 1, "-").concat(l, "-").concat(d),
  h = "".concat(o, "-").concat(l, "-").concat(d);

function f(t, e) {
  var a = [],
    r = (0, n.default)("".concat(t, "/").concat(e, "/1")).daysInMonth();
  if (e == l)
    if (t == o)
      for (var s = 1; s <= d; s++) a.push(s);
    else
      for (var i = d; i <= r; i++) a.push(i);
  else
    for (var c = 1; c <= r; c++) a.push(c);
  return a
}

function m(t, e, a) {
  var r = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
    s = [];
  if (t == o)
    for (var i = 1; i <= l; i++) s.push(i);
  else
    for (var n = l; n <= 12; n++) s.push(n);
  return [s, f(t, r ? e : s[0])]
}
Component({
  properties: {
    show: {
      type: Boolean,
      default: !1
    },
    disabled: {
      type: Boolean,
      default: !1
    }
  },
  data: {
    selectDateType: "",
    years: [o - 1, o],
    startMonths: [],
    startDays: [],
    endMonths: [],
    endDays: [],
    startDateValue: [0, 0, 0],
    endDateValue: [1, l - 1, d - 1],
    startDateStr: u,
    endDateStr: h,
    filterProjectList: [],
    timePickertoggle: !1,
    filterParams: {
      startDate: (0, c.convertIntlTimeStamp)(u),
      endDate: (0, c.convertIntlTimeStamp)(h),
      projects: []
    },
    pickAnimate: !1
  },
  lifetimes: {
    created: function() {
      this.getParams()
    }
  },
  methods: {
    confirm: function() {
      var t;
      this.triggerEvent("confirm", this.data.filterParams), t = 0 !== this.data.filterParams.projects.length || this.data.startDateStr !== u || this.data.endDateStr !== h, this.triggerEvent("handleUseFilter", t)
    },
    clearFilter: function() {
      this.data.filterProjectList.forEach((function(t) {
        t.selected = !1
      })), this.setData({
        startDateStr: u,
        endDateStr: h,
        "filterParams.projects": [],
        filterProjectList: this.data.filterProjectList,
        startDateValue: [0, 0, 0],
        endDateValue: [1, l - 1, d - 1]
      })
    },
    onSelectProject: function(t) {
      var e = t.currentTarget.dataset.id,
        a = t.currentTarget.dataset.index,
        r = t.currentTarget.dataset.selected;
      if (r) {
        var i = this.data.filterParams.projects.indexOf(e);
        i > -1 && this.data.filterParams.projects.splice(i, 1)
      } else this.data.filterParams.projects.push(e);
      this.setData(s({}, "filterProjectList[".concat(a, "].selected"), !r))
    },
    onConfirmDate: function() {
      this.data.pickAnimate || this.closeTimepicker()
    },
    handleChangeDate: function(t) {
      var e = this.data.selectDateType,
        a = t.detail.value,
        i = this.data["".concat(e, "DateValue")];
      if (console.log("new", a), i) {
        var n = a[0],
          c = a[1],
          o = a[2],
          l = i[0],
          d = i[1],
          u = i[2],
          h = this.data.years[n],
          D = this.data["".concat(e, "Months")][c],
          p = this.data["".concat(e, "Days")][o];
        if (n !== l) {
          var g, v = m(h, D, p, !1),
            P = r(v, 2),
            y = P[0],
            T = P[1];
          this.setData((s(g = {}, "".concat(e, "DateValue"), [n, 0, 0]), s(g, "".concat(e, "Months"), y), s(g, "".concat(e, "Days"), T), g))
        } else if (c !== d) {
          var k, S = f(h, D);
          this.setData((s(k = {}, "".concat(e, "DateValue"), [n, c, 0]), s(k, "".concat(e, "Days"), S), k))
        } else o !== u && this.setData(s({}, "".concat(e, "DateValue[2]"), o));
        var b = this.data.years,
          j = this.data["".concat(e, "Months")],
          V = this.data["".concat(e, "Days")],
          q = r(this.data["".concat(e, "DateValue")], 3),
          L = q[0],
          A = q[1],
          M = q[2],
          x = "".concat(b[L], "-").concat(j[A] ? j[A] : j[j.length - 1], "-").concat(V[M] ? V[M] : V[V.length - 1]);
        this.setData(s({}, "".concat(e, "DateStr"), x))
      }
    },
    openTimePicker: function(t) {
      var e, a = t.currentTarget.dataset.type;
      console.log("type 日期选择种类", a);
      var i = this.data["".concat(a, "DateStr")].split("-"),
        n = r(i, 3),
        c = m(n[0], n[1], n[2]),
        o = r(c, 2),
        l = o[0],
        d = o[1];
      this.setData((s(e = {
        selectDateType: a
      }, "".concat(a, "Months"), l), s(e, "".concat(a, "Days"), d), e)), this.data.timePickertoggle || this.setData({
        timePickertoggle: !0
      })
    },
    closeTimepicker: function() {
      this.setData({
        timePickertoggle: !1,
        selectDateType: !1
      })
    },
    getParams: function() {
      var t = this;
      return a(e().mark((function a() {
        var r;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, i.default.getFilterParams();
            case 2:
              r = e.sent, console.log("getParams", r), t.setData({
                filterProjectList: r.Products
              });
            case 4:
            case "end":
              return e.stop()
          }
        }), a)
      })))()
    },
    close: function() {
      this.triggerEvent("close"), this.data.timePickertoggle && this.setData({
        timePickertoggle: !1
      })
    },
    handleAnimate: function(t) {
      console.log("handleAnimate", t);
      var e = t.type;
      "pickstart" === e ? this.setData({
        pickAnimate: !0
      }) : "pickend" === e && this.setData({
        pickAnimate: !1
      })
    },
    noop: function() {}
  },
  observers: {
    startDateStr: function(t) {
      console.log("startDateValue", t), this.data.filterParams.startDate = (0, c.convertIntlTimeStamp)(t)
    },
    endDateStr: function(t) {
      console.log("endDateStr", t), this.data.filterParams.endDate = (0, c.convertIntlTimeStamp)(t)
    }
  }
});