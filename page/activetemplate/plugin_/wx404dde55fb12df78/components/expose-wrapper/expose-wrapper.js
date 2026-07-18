var _miniprogramChainingApiPolyfill = require("miniprogram-chaining-api-polyfill");
(0, _miniprogramChainingApiPolyfill.Component)().property('bottom', {
  type: Number,
  value: 0
}).property('needValidExpose', {
  type: Boolean,
  value: false
}).init(function(_ref) {
  var self = _ref.self,
    data = _ref.data,
    lifetime = _ref.lifetime;
  var validTimer = 0;
  var hasExposed = false;
  var observer = self.createIntersectionObserver({
    thresholds: [0, 0.5, 1],
    initialRatio: 0
  });
  lifetime('attached', function() {
    observer.relativeToViewport({
      left: 0,
      top: 0,
      right: 0,
      bottom: data.bottom || 0
    }).observe('.expose-item', function(res) {
      if (res.intersectionRatio > 0) {
        if (!hasExposed) {
          hasExposed = true;
          self.triggerEvent('expose', {}, {});
          if (!data.needValidExpose) observer.disconnect();
        }
        if (data.needValidExpose) {
          if (validTimer) validTimer = clearTimeout(validTimer);
          validTimer = setTimeout(function() {
            // 有效曝光，即需要在视窗内停留 > 3s
            self.triggerEvent('validExpose', {
              isValid: true
            }, {});
            observer.disconnect();
          }, 3000);
        }
      } else {
        if (validTimer) validTimer = clearTimeout(validTimer);
      }
    });
  });
  lifetime('detached', function() {
    if (validTimer) validTimer = clearTimeout(validTimer);
    observer.disconnect();
  });
}).register();