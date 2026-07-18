require("../../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../../../@babel/runtime/helpers/createForOfIteratorHelper"),
  e = require("../../../../@babel/runtime/helpers/toConsumableArray"),
  a = new Map;

function s(t, e) {
  for (var a = [], s = 0; s < t.length; s++) e.includes(t[s]) && a.push(t[s]);
  return a
}

function r(a, r) {
  for (var l = [], u = !0, n = [], i = 0; i < a.length; i++)
    if (r != i || 1 == a.length) {
      var V = a[i].selAttrValue && a[i].selAttrValue.skuList;
      if (V && r != i) u ? (u = !1, l = e(V)) : l = s(l, V);
      else
        for (var o = 0; o < a[i].attrValues.length; o++) {
          var f = a[i].attrValues[o].skuList;
          if (n.length) {
            var h, v = t(f);
            try {
              for (v.s(); !(h = v.n()).done;) {
                var g = h.value;
                n.includes(g) || n.push(g)
              }
            } catch (t) {
              v.e(t)
            } finally {
              v.f()
            }
          } else n.push.apply(n, e(f))
        }
    } return u ? n : l
}

function l(e) {
  for (var l = 0; l < e.length; l++)
    for (var u = r(e, l), n = 0; n < e[l].attrValues.length; n++) {
      var i = s(u, e[l].attrValues[n].skuList);
      if (!i.length && e.length > 1) e[l].attrValues[n].status = 2;
      else if (1 != e[l].attrValues[n].status) {
        var V, o = !1,
          f = t(i);
        try {
          for (f.s(); !(V = f.n()).done;) {
            var h = V.value;
            if ("1" == a.get(h)) {
              o = !0;
              break
            }
          }
        } catch (t) {
          f.e(t)
        } finally {
          f.f()
        }
        e[l].attrValues[n].status = o ? 0 : 3
      }
    }
}
exports.buildShowList = function(t, e) {
  for (var s = [], r = 0; r < t.length; r++) {
    var u = t[r];
    s[r] = {}, s[r].attrName = u.attrName, s[r].attrValues = [];
    for (var n = 0; n < u.attrValues.length; n++) {
      s[r].attrValues[n] = {}, s[r].attrValues[n].attrValue = u.attrValues[n].attrValue, s[r].attrValues[n].skuIds = u.attrValues[n].skuIds, s[r].attrValues[n].status = 0;
      for (var i = [], V = 0, o = u.attrValues[n].skuIds.split(","); V < o.length; V++) {
        var f = (g = o[V]).split("-");
        a.set(f[0], f[1]), i.push(f[0])
      }
      s[r].attrValues[n].skuList = i, s[r].attrValues[n].skuList.includes(e) && (s[r].attrValues[n].status = 1, s[r].selAttrValue = s[r].attrValues[n])
    }
  }
  if ("0" == a.get(e))
    for (var h = 0, v = s; h < v.length; h++) {
      var g;
      (g = v[h]).selAttrValue && (g.selAttrValue.status = 3, g.selAttrValue = null)
    }
  return l(s), s
}, exports.getSameSkuIds = s, exports.resetStatus = l, exports.onAttr = function(t, e, a, r) {
  if (!(e.status >= 2)) {
    1 == e.status ? (e.status = 0, t.selAttrValue = null) : (t.selAttrValue && 1 == t.selAttrValue.status && (t.selAttrValue.status = 0), e.status = 1, t.selAttrValue = e);
    for (var l = a[0].selAttrValue && a[0].selAttrValue.skuList || [], u = 1; u < a.length; u++) l = s(l, a[u].selAttrValue.skuList || []), console.log(l, a[u].selAttrValue.skuList);
    1 == l.length && r(l[0])
  }
};