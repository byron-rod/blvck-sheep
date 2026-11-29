export const sharedRoutes = [
  { id: "gt-ant", from: "Guate", to: "Antigua", price: 135, privatePrice: 420, schedule: "6:00am, 10:30am, 1:30pm" },
  { id: "ant-gt", from: "Antigua", to: "Guate", price: 135, privatePrice: 420, schedule: "4:00am, 9:00am, 3:00pm" },
  { id: "gt-pana", from: "Guate", to: "Panajachel", price: 245, privatePrice: 975, schedule: "6:00am, 10:30am, 1:30pm" },
  { id: "pana-gt", from: "Panajachel", to: "Guate", price: 245, privatePrice: 975, schedule: "5:00am, 9:00am, 12:00pm, 4:00pm" },
  { id: "ant-pana", from: "Antigua", to: "Panajachel", price: 150, privatePrice: 840, schedule: "5:30am, 8:00am, 12:30pm, 4:00pm" },
  { id: "pana-ant", from: "Panajachel", to: "Antigua", price: 150, privatePrice: 840, schedule: "5:00am, 9:00am, 12:00pm, 4:00pm" },
  { id: "ant-paredon", from: "Antigua", to: "El Paredón", price: 165, privatePrice: 840, schedule: "9:00am, 2:00pm" },
  { id: "paredon-ant", from: "El Paredón", to: "Antigua", price: 165, privatePrice: 840, schedule: "9:00am, 3:00pm" },
  { id: "ant-lanq", from: "Antigua", to: "Lanquin", price: 315, privatePrice: 2150, schedule: "8:00am" },
  { id: "ant-lanqpm", from: "Antigua", to: "Lanquin", price: 350, privatePrice: 2450, schedule: "11:30pm" },
  { id: "sanp-lanq", from: "San Pedro La Laguna", to: "Lanquin", price: 380, privatePrice: 2750, schedule: "8:00am" },
  { id: "lanq-flores", from: "Lanquin", to: "Flores", price: 325, privatePrice: 0, schedule: "8:00am" },
  { id: "pana-chichi", from: "Panajachel", to: "Chichicastenango", price: 225, privatePrice: 0, schedule: "8:00am (Thu & Sun)" },
];

export const addOns = [
  { id: "sim", name: "Instant Connectivity (SIM Card)", descriptionEN: "Local SIM Card ready on boarding.", descriptionES: "Tarjeta SIM local lista al abordar." },
  { id: "detour", name: "The Express Detour", descriptionEN: "Modify your journey with strategic stops at Mayan ruins or local restaurants.", descriptionES: "Paradas estratégicas en ruinas Mayas o restaurantes locales." },
  { id: "cooler", name: "The Road Cooler", descriptionEN: "For long journeys, fill a cooler with ice-cold beverages and snacks during your transit.", descriptionES: "" }
];
