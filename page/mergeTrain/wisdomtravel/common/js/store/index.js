module.exports = {
  trafficInfos: {
    type: Object,
    value: {
      fromCity: "",
      toCity: "",
      fromStation: "",
      toStation: "",
      waitTime: 0,
      fromDateTime: "",
      transferType: "",
      trafficInfos: []
    },
    mode: "Storage"
  },
  tempOrderSerialNo1: {
    type: String,
    value: "",
    mode: "Storage"
  },
  tempOrderSerialNo2: {
    type: String,
    value: "",
    mode: "Storage"
  },
  passengers: {
    type: Array,
    value: [],
    mode: "Storage"
  },
  isNightOrder: {
    type: Boolean,
    value: !1,
    mode: "Storage"
  },
  passengerPhonenNmber: {
    type: String,
    value: "",
    mode: "Storage"
  },
  combinationSeats: {
    type: Array,
    value: [],
    mode: "Storage"
  },
  book1_5: {
    type: Object,
    value: {},
    mode: "Storage"
  },
  bookParams: {
    type: Object,
    value: {},
    mode: "Storage"
  }
};