export const mockOrders = [
  {
    id: "FJB48213",
    date: "2026-06-18",
    status: "Delivered",
    total: 548,
    items: 2,
  },
  {
    id: "FJB47950",
    date: "2026-05-02",
    status: "Delivered",
    total: 298,
    items: 1,
  },
  {
    id: "FJB47610",
    date: "2026-03-27",
    status: "Processing",
    total: 828,
    items: 3,
  },
];

export const mockAddresses = [
  {
    id: "addr-1",
    label: "Home",
    name: "Jordan Ellis",
    line1: "482 Ocean Breeze Way",
    city: "Boca Raton",
    state: "FL",
    zip: "33432",
    isDefault: true,
  },
  {
    id: "addr-2",
    label: "Office",
    name: "Jordan Ellis",
    line1: "1200 Corporate Pkwy, Suite 400",
    city: "Boca Raton",
    state: "FL",
    zip: "33431",
    isDefault: false,
  },
];

export const mockPaymentMethods = [
  { id: "pm-1", brand: "Visa", last4: "4242", expiry: "08/28", isDefault: true },
  { id: "pm-2", brand: "Mastercard", last4: "8890", expiry: "11/27", isDefault: false },
];

export const mockNotifications = [
  { id: "n1", title: "Your order FJB48213 has shipped", date: "2026-06-19", read: true },
  { id: "n2", title: "New Summer 2026 Collection just landed", date: "2026-06-10", read: true },
  { id: "n3", title: "Your saved item is back in stock", date: "2026-06-02", read: false },
];
