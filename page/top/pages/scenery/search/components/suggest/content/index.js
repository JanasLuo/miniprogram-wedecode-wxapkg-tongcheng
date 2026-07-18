require("../../../../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../../../utils/proxy"),
  t = require("../../../../../../stores/index");
(0, e.$Component)({
  searchStore: null,
  properties: {
    resource: {
      type: Object,
      value: {}
    }
  },
  data: {},
  lifetimes: {
    attached: function() {
      var e = (0, t.getSearchStore)();
      this.searchStore = e, this.storeBindings = (0, t.createStoreBindings)(this, {
        store: this.searchStore,
        fields: {
          subTitleList: function() {
            if (this.searchStore.isCitySelect) {
              var e = this.data.resource,
                t = e.destShow,
                r = e.title,
                s = Number(this.data.resource.destLevel || 0),
                i = (t ? t.split(",").reverse() : [])[s - 1] || "";
              return i === r ? [] : [i]
            }
            return this.data.resource.subTitleList
          },
          showMore: function() {
            return ["destScenery", "destDayTour", "destCard", "destWifi", "noResult", "destSceneryPure", "destDayTourPure", "activity", "prohibitedWord"].includes(this.data.resource.viewType)
          }
        }
      })
    },
    ready: function() {}
  },
  methods: {
    categoryItemClick: function(e) {
      var t = e.currentTarget.dataset,
        r = t.index,
        s = t.resource;
      this.triggerEvent("useItemClick", {
        resource: s,
        index: r
      })
    }
  }
});