function e(e) {
  for (var t = {}, r = e.split(","), a = 0; a < r.length; a++) t[r[a]] = !0;
  return t
}
var t = /^<([-A-Za-z0-9_]+)((?:\s+[a-zA-Z_:][-a-zA-Z0-9_:.]*(?:\s*=\s*(?:(?:"[^"]*")|(?:'[^']*')|[^>\s]+))?)*)\s*(\/?)>/,
  r = /^<\/([-A-Za-z0-9_]+)[^>]*>/,
  a = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*(?:(?:"((?:\\.|[^"])*)")|(?:'((?:\\.|[^'])*)')|([^>\s]+)))?/g,
  s = e("area,base,basefont,br,col,frame,hr,img,input,link,meta,param,embed,command,keygen,source,track,wbr"),
  n = e("a,address,code,article,applet,aside,audio,blockquote,button,canvas,center,dd,del,dir,div,dl,dt,fieldset,figcaption,figure,footer,form,frameset,h1,h2,h3,h4,h5,h6,header,hgroup,hr,iframe,ins,isindex,li,map,menu,noframes,noscript,object,ol,output,p,pre,section,script,table,tbody,td,tfoot,th,thead,tr,ul,video"),
  o = e("abbr,acronym,applet,b,basefont,bdo,big,br,button,cite,del,dfn,em,font,i,iframe,img,input,ins,kbd,label,map,object,q,s,samp,script,select,small,span,strike,strong,sub,sup,textarea,tt,u,var"),
  i = e("colgroup,dd,dt,li,options,p,td,tfoot,th,thead,tr"),
  l = e("checked,compact,declare,defer,disabled,ismap,multiple,nohref,noresize,noshade,nowrap,readonly,selected"),
  c = e("wxxxcode-style,script,style,view,scroll-view,block");
module.exports = function(e, d) {
  function f(e, t, r, c) {
    if (t = t.toLowerCase(), n[t])
      for (; m.last() && o[m.last()];) p("", m.last());
    if (i[t] && m.last() == t && p("", t), (c = s[t] || !!c) || m.push(t), d.start) {
      var f = [];
      r.replace(a, (function(e, t) {
        var r = arguments[2] ? arguments[2] : arguments[3] ? arguments[3] : arguments[4] ? arguments[4] : l[t] ? t : "";
        f.push({
          name: t,
          value: r,
          escaped: r.replace(/(^|[^\\])"/g, '$1\\"')
        })
      })), d.start && d.start(t, f, c)
    }
  }

  function p(e, t) {
    if (t) {
      t = t.toLowerCase();
      for (var r = m.length - 1; r >= 0 && m[r] != t; r--);
    } else r = 0;
    if (r >= 0) {
      for (var a = m.length - 1; a >= r; a--) d.end && d.end(m[a]);
      m.length = r
    }
  }
  e = e.replace(/<o:p><\/o:p>/g, "");
  var u, h, b, m = [],
    g = e;
  for (m.last = function() {
      return this[this.length - 1]
    }; e;) {
    if (h = !0, m.last() && c[m.last()]) e = e.replace(new RegExp("([\\s\\S]*?)</" + m.last() + "[^>]*>"), (function(e, t) {
      return t = t.replace(/<!--([\s\S]*?)-->|<!\[CDATA\[([\s\S]*?)]]>/g, "$1$2"), d.chars && d.chars(t), ""
    })), p(0, m.last());
    else if (0 == e.indexOf("\x3c!--") ? (u = e.indexOf("--\x3e")) >= 0 && (d.comment && d.comment(e.substring(4, u)), e = e.substring(u + 3), h = !1) : 0 == e.indexOf("</") ? (b = e.match(r)) && (e = e.substring(b[0].length), b[0].replace(r, p), h = !1) : 0 == e.indexOf("<") && ((b = e.match(t)) && (e = e.substring(b[0].length), b[0].replace(t, f), h = !1)), h) {
      u = e.indexOf("<");
      for (var v = ""; 0 === u;) v += "<", u = (e = e.substring(1)).indexOf("<");
      v += 0 > u ? e : e.substring(0, u), e = 0 > u ? "" : e.substring(u), d.chars && d.chars(v)
    }
    if (e == g) throw "Parse Error: " + e;
    g = e
  }
  p()
};