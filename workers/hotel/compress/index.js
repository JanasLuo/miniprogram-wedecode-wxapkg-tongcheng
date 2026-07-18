var e, o = require("./lz-string"),
  s = (e = o) && e.__esModule ? e : {
    default: e
  };
worker.onMessage((function(e) {
  switch (e.api || "LZString") {
    case "LZString":
      ! function(e) {
        var o = e || {},
          t = o.data,
          a = void 0 === t ? {} : t,
          r = o.debug,
          n = void 0 !== r && r;
        n && console.log("[worker] 字符串压缩开始执行..."), n && console.log("[worker] 待压缩数据", a);
        var i = JSON.stringify(a),
          d = +new Date,
          l = i.length,
          g = s.default.compressToBase64(i),
          c = g.length,
          u = parseFloat((c / l).toFixed(2)),
          w = +new Date,
          h = w - d;
        worker.postMessage({
          data: g,
          key: e.key || "",
          hash: e.hash || "",
          stat: {
            dataLen: l,
            compressedDataLen: c,
            compressRatio: u,
            time: h,
            end: w
          }
        }), n && console.log("[worker] 字符串压缩执行完毕, 耗时：" + h + "ms，压缩前：" + l + "，压缩后：" + c + "，压缩比：" + u.toFixed(2))
      }(e)
  }
}));