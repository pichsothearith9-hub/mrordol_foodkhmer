"use strict";
const $ = (id) => document.getElementById(id);

const KEY = {
  menu: "pos_menu",
  orders: "pos_orders",
  settings: "pos_settings",
  cart: "pos_cart",
  seq: "pos_seq",
  lang: "pos_lang",
  theme: "pos_theme",
};

const CATS = ["rice", "noodle", "soup", "grill", "snack", "drink", "dessert"];

const DEFAULT_SETTINGS = {
  shop: "Food POS",
  tax: 0,
  rate: 4100,
  phone: "",
};
const DEFAULT_MENU = [
  {
    id: 1,
    name: "បាយឆា",
    en: "Fried Rice",
    img: "https://i.pinimg.com/1200x/d5/31/ee/d531ee7e4b3db1f9578e9fa939a5f479.jpg",
    cat: "rice",
    price: 2.5,
    active: true,
  },
  {
    id: 2,
    name: "បាយសាច់ជ្រូកអាំង",
    en: "Grilled Pork Rice",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUT-T46Blyfdsjfn88hGP_5dxetFs0n9uDsWbsL-cc7_HmsddjwCbKmWKU&s=10",
    cat: "rice",
    price: 3,
    active: true,
  },
  {
    id: 3,
    name: "មីសាច់គោ",
    en: "Beef Noodle",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1B8ag_0SgTECOd0B7TVGtolOJTaw5ctmljhXK3ODc_IcgcN22EyhIAxDp&s=10",
    cat: "noodle",
    price: 3.5,
    active: true,
  },
  {
    id: 4,
    name: "បាយឆាគ្រឿងសមុទ្រ",
    en: "rice",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVrcYXr-SQl8u5X4lmxAUl6lB4Xrk1qnL6JxAhAx9jd4Kxf3NHlVLyetHG&s=10",
    cat: "drink",
    price: 1.5,
    active: true,
  },

  // Rice
  {
    id: 5,
    name: "បាយសាច់មាន់អាំង",
    en: "Grilled Chicken Rice",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5BKuABPIhMoYC0kpyEv2zmnR1QXdHLLMxIBh0egj3G3LAqN3CzSXXcsk5&s=10",
    cat: "rice",
    price: 3,
    active: true,
  },
  {
    id: 6,
    name: "បាយលក់ឡាក់",
    en: "Lok Lak Rice",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQge5X7QxTj40Ey80yDzmjCfkbvOTt8DR3k7U8B3Cx6F4kFxucViePj49Tt&s=10",
    cat: "rice",
    price: 4.5,
    active: true,
  },
  {
    id: 7,
    name: "ត្រីងៀត",
    en: "Dried Fish ",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbLg_cduL3KZfrzEuR5d_v_2XAKZGvIa6sbs9X0-k_DedslJvyZBFDpgm4&s=10",
    cat: "rice",
    price: 3,
    active: true,
  },
  {
    id: 8,
    name: "បបរសាច់ជ្រូក",
    en: "Pork Rice Porridge (Bobor)",
    img: "https://i.ytimg.com/vi/0lNzwthYjS0/maxresdefault.jpg",
    cat: "rice",
    price: 2,
    active: true,
  },

  // Noodles
  {
    id: 9,
    name: "គុយទាវសាច់ជ្រូក",
    en: "Kuy Teav (Pork Noodle Soup)",
    img: "https://images.deliveryhero.io/image/global-menu-service/FP_KH/vendor/eqlf/product/0730e5ba-2282-4873-b010-a4c10069c375.jpg?width=393.75&height=393.75",
    cat: "noodle",
    price: 2.5,
    active: true,
  },
  {
    id: 10,
    name: "នំបញ្ចុកសម្លខ្មែរ",
    en: "Num Banh Chok (Khmer Noodles)",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkgxP5uwlQ5LQvQoYP2DkaKJYS1JqwqEmSiFPbk6BbdwIstl9yhNBkxVc&s=10",
    cat: "noodle",
    price: 2,
    active: true,
  },
  {
    id: 11,
    name: "មីឆាសាច់គោ",
    en: "Stir-fried Beef Noodle",
    img: "https://i.ytimg.com/vi/u2GyVxo8dn4/maxresdefault.jpg",
    cat: "noodle",
    price: 3.5,
    active: true,
  },
  {
    id: 12,
    name: "មីកាកាវ",
    en: "Lort Cha (Short Rice Noodles)",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSk36orAUY362SLIbOLCH7A2-DNX_Ou5Q6kvLs13IJze63LJbBvGMoCKwk&s=10",
    cat: "noodle",
    price: 3,
    active: true,
  },

  // Soups & curries
  {
    id: 13,
    name: "អាម៉ុកត្រី",
    en: "Fish Amok",
    img: "https://i.ytimg.com/vi/yu9ysgkiKR0/maxresdefault.jpg",
    cat: "soup",
    price: 5,
    active: true,
  },
  {
    id: 14,
    name: "សម្លម្ជូរគ្រឿង",
    en: "Sour Soup (Samlor Machu)",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTlwJPN8pbO3z9RZ-WtU4H23Gn3fZAknzgSPXLt0VTKA&s=10",
    cat: "soup",
    price: 4,
    active: true,
  },
  {
    id: 15,
    name: "សម្លការីសាច់មាន់",
    en: "Khmer Chicken Curry",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrgl7_GiFVYU9Oqe3Q4s2-3Cb2OOa8-BKU_LJVRKWKxBfy-CeXIEjduFw&s=10",
    cat: "soup",
    price: 4.5,
    active: true,
  },
  {
    id: 16,
    name: "សម្លកកូរ",
    en: "Samlor Korko",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6BL5IjAMs0wEVXy-QNwnLnOp3ZFQds3YEt1ZQF6MP56aJfvoVKSQPl74&s=10",
    cat: "soup",
    price: 4,
    active: true,
  },

  // Salads & grilled
  {
    id: 17,
    name: "ញាំស្វាយ",
    en: "Green Mango Salad",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyGCUQn5rRRd9CSwdaOoTYpdDr-UCYc0wltOnPwelfReqnjrzEdJqyEt0&s=10",
    cat: "salad",
    price: 3,
    active: true,
  },
  {
    id: 18,
    name: "ត្រីអាំង",
    en: "Grilled Fish",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjZI22qNwUKUcWQUKXZMj_xopogV9Dv5MEaGKbffm9EAlHMHBXyjYMc16T&s=10",
    cat: "salad",
    price: 6,
    active: true,
  },
  {
    id: 19,
    name: "ក្តាមឆាម្រេចកំពត",
    en: "Kampot Pepper Crab",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHe_ljaoAhYltFhMZ3enVYjifsfl_mc_LmaXLFvs9QvPjNen5nFRkqBYM&s=10",
    cat: "salad",
    price: 9,
    active: true,
  },

  // Snacks
  {
    id: 20,
    name: "នំបុ័ងសាច់",
    en: "Num Pang (Khmer Sandwich)",
    img: "https://i.ytimg.com/vi/jSKht00-OYk/maxresdefault.jpg",
    cat: "snack",
    price: 1.5,
    active: true,
  },
  {
    id: 21,
    name: "នំគ្រក់",
    en: "Num Krok (Coconut Rice Cakes)",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMpJbGf9CB-CSvILDDtSzzCelbVJcHknWdEOY6U5o9qwJWHpikrzwhCQVr&s=10",
    cat: "snack",
    price: 1,
    active: true,
  },

  // Desserts
  {
    id: 22,
    name: "សង្ខ្យាល្ពៅ",
    en: "Pumpkin Custard",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCO1qzkaD4IS4H-mwwGEJg0VEpcGHVQo9JRDKhVZ92Wk-MWUIoXPg7MU4&s=10",
    cat: "dessert",
    price: 2,
    active: true,
  },
  {
    id: 23,
    name: "បបរចេកទឹកដូង",
    en: "Banana Coconut Pudding",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcgwF0eAKFXP6U2aQfdD9vV5yi1DdGGEjdJDGvP_nJPRWWeaK-RumoWsA&s=10",
    cat: "dessert",
    price: 1.5,
    active: true,
  },

  // Drinks
  {
    id: 24,
    name: "ទឹកដូងស្រស់",
    en: "Fresh Coconut",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScuAN6IPXU_a816F_iPDatFZmmHClzpSn-wTVsw7kNDRzOv7nWPNzAh3ps&s=10",
    cat: "drink",
    price: 1.5,
    active: true,
  },
  {
    id: 25,
    name: "ទឹកអំពៅ",
    en: "Sugarcane Juice",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9a9e9KjbzdW9yqqLus9ksRvGqdvC200u62L0nrrsMK2nTkIxuPiRUWxVK&s=10",
    cat: "drink",
    price: 1,
    active: true,
  },
  {
    id: 26,
    name: "ទឹកអាឡុក",
    en: "Tuk-a-loc (Fruit Smoothie)",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEorPL8qGW03uQ0qZ4yzYUZO88Rsc8_BxUgtqw5McqMzbezDwVfOMFQB8&s=10",
    cat: "drink",
    price: 2,
    active: true,
  },
  {
    id: 27,
    name: "តែទឹកដោះគោទឹកកក",
    en: "Iced Milk Tea",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXABlJ0XIXO_eqIui7vm4tOBhedgBTRIB4j7S8ZRCC8gpsbDCYvmjbTWOE&s=10",
    cat: "drink",
    price: 1.5,
    active: true,
  },
];
const I18N = {
  km: {
    tabPos: "លក់",
    tabOrders: "ប្រវត្តិ",
    tabMenu: "ម៉ឺនុយ",
    tabReport: "របាយការណ៍",
    searchMenu: "ស្វែងរកម៉ឺនុយ...",
    currentOrder: "ការបញ្ជាទិញបច្ចុប្បន្ន",
    clear: "សម្អាត",
    orderType: "ប្រភេទបញ្ជា",
    dineIn: "ញ៉ាំនៅហាង",
    takeaway: "យកទៅ",
    delivery: "ដឹកជូន",
    tableNo: "តុ / ឈ្មោះ",
    subtotal: "សរុបរង",
    discount: "បញ្ចុះតម្លៃ",
    tax: "ពន្ធ",
    total: "សរុប",
    pay: "ទូទាត់",
    orderHistory: "ប្រវត្តិការលក់",
    searchOrder: "ស្វែងរកលេខ, តុ...",
    allDates: "គ្រប់ថ្ងៃ",
    time: "ម៉ោង",
    items: "ទំនិញ",
    payment: "ការទូទាត់",
    addItem: "បន្ថែមម៉ឺនុយ",
    editItem: "កែប្រែម៉ឺនុយ",
    themeDark: "ងងឹត",
    themeLight: "ភ្លឺ",
    image: "រូបភាព",
    chooseImage: "ជ្រើសរូបភាព",
    removeImage: "លុបរូបភាព",
    imageUrl: "ឬបិទភ្ជាប់តំណរូបភាព (https://...)",
    imgBad: "មិនអាចបើករូបភាពនេះបាន",
    nameKm: "ឈ្មោះ (ខ្មែរ)",
    nameEn: "ឈ្មោះ (អង់គ្លេស)",
    category: "ប្រភេទ",
    price: "តម្លៃ ($)",
    available: "មានលក់",
    save: "រក្សាទុក",
    update: "ធ្វើបច្ចុប្បន្នភាព",
    cancel: "បោះបង់",
    menuList: "បញ្ជីម៉ឺនុយ",
    status: "ស្ថានភាព",
    todayOrders: "ការលក់ថ្ងៃនេះ",
    todaySales: "ចំណូលថ្ងៃនេះ",
    itemsSold: "ទំនិញលក់បាន",
    avgOrder: "មធ្យមក្នុងមួយបញ្ជា",
    cashSales: "សាច់ប្រាក់",
    otherSales: "កាត / QR",
    last7: "៧ ថ្ងៃចុងក្រោយ",
    topSellers: "លក់ដាច់ជាងគេថ្ងៃនេះ",
    settings: "ការកំណត់",
    shopName: "ឈ្មោះហាង",
    taxRate: "អត្រាពន្ធ (%)",
    khrRate: "អត្រាប្តូរប្រាក់ (៛ ក្នុង $1)",
    shopPhone: "លេខទូរស័ព្ទ",
    exportCsv: "ទាញចេញ CSV",
    backup: "បម្រុងទុក",
    restore: "ស្តារទិន្នន័យ",
    resetAll: "លុបទិន្នន័យទាំងអស់",
    cash: "សាច់ប្រាក់",
    card: "កាត",
    received: "ប្រាក់ទទួលបាន ($)",
    change: "ប្រាក់អាប់",
    confirmPay: "បញ្ជាក់ការទូទាត់",
    print: "បោះពុម្ព",
    close: "បិទ",
    all: "ទាំងអស់",
    cartEmpty: "សូមជ្រើសរើសម៉ឺនុយ",
    noOrders: "មិនទាន់មានការលក់",
    noMenu: "មិនមានម៉ឺនុយ",
    view: "មើល",
    edit: "កែ",
    del: "លុប",
    off: "ឈប់លក់",
    exact: "ត្រឹមត្រូវ",
    confirmDelOrder: "លុបការលក់នេះមែនទេ?",
    confirmDelItem: "លុបម៉ឺនុយនេះមែនទេ?",
    confirmReset: "លុបទិន្នន័យទាំងអស់មែនទេ?",
    confirmRestore: "ទិន្នន័យបច្ចុប្បន្ននឹងត្រូវជំនួស។ បន្តទេ?",
    badFile: "ឯកសារមិនត្រឹមត្រូវ",
    saved: "បានរក្សាទុក",
    paid: "ទូទាត់រួចរាល់",
    noSales: "មិនទាន់មានការលក់",
    receipt: "បង្កាន់ដៃ",
    receiptNo: "លេខ",
    date: "កាលបរិច្ឆេទ",
    thanks: "អរគុណ! សូមអញ្ជើញមកម្តងទៀត",
    ordersCount: "ការលក់",
    sales: "ចំណូល",
    pcs: "ចំនួន",
    unavailable: "ម៉ឺនុយនេះឈប់លក់",
    cat_rice: "បាយ",
    cat_noodle: "មី / គុយទាវ",
    cat_soup: "សម្ល",
    cat_grill: "អាំង / ចៀន",
    cat_snack: "អាហារសម្រន់",
    cat_drink: "ភេសជ្ជៈ",
    cat_dessert: "បង្អែម",
    m_cash: "សាច់ប្រាក់",
    m_card: "កាត",
    m_qr: "KHQR",
  },

  en: {
    tabPos: "POS",
    tabOrders: "Orders",
    tabMenu: "Menu",
    tabReport: "Report",
    searchMenu: "Search menu...",
    currentOrder: "Current order",
    clear: "Clear",
    orderType: "Order type",
    dineIn: "Dine in",
    takeaway: "Takeaway",
    delivery: "Delivery",
    tableNo: "Table / Name",
    subtotal: "Subtotal",
    discount: "Discount",
    tax: "Tax",
    total: "Total",
    pay: "Pay",
    orderHistory: "Order history",
    searchOrder: "Search order #, table...",
    allDates: "All dates",
    time: "Time",
    items: "Items",
    payment: "Payment",
    addItem: "Add menu item",
    editItem: "Edit menu item",
    themeDark: "Dark",
    themeLight: "Light",
    image: "Image",
    chooseImage: "Choose image",
    removeImage: "Remove image",
    imageUrl: "Or paste an image link (https://...)",
    imgBad: "Could not open this image",
    nameKm: "Name (Khmer)",
    nameEn: "Name (English)",
    category: "Category",
    price: "Price ($)",
    available: "Available",
    save: "Save",
    update: "Update",
    cancel: "Cancel",
    menuList: "Menu list",
    status: "Status",
    todayOrders: "Orders today",
    todaySales: "Sales today",
    itemsSold: "Items sold",
    avgOrder: "Average order",
    cashSales: "Cash",
    otherSales: "Card / QR",
    last7: "Last 7 days",
    topSellers: "Top sellers today",
    settings: "Settings",
    shopName: "Shop name",
    taxRate: "Tax rate (%)",
    khrRate: "Exchange rate (៛ per $1)",
    shopPhone: "Phone",
    exportCsv: "Export CSV",
    backup: "Backup",
    restore: "Restore",
    resetAll: "Reset all data",
    cash: "Cash",
    card: "Card",
    received: "Cash received ($)",
    change: "Change",
    confirmPay: "Confirm payment",
    print: "Print",
    close: "Close",
    all: "All",
    cartEmpty: "Tap a menu item to add it",
    noOrders: "No orders yet",
    noMenu: "No menu items",
    view: "View",
    edit: "Edit",
    del: "Delete",
    off: "Unavailable",
    exact: "Exact",
    confirmDelOrder: "Delete this order?",
    confirmDelItem: "Delete this menu item?",
    confirmReset: "Delete ALL data? This cannot be undone.",
    confirmRestore: "Current data will be replaced. Continue?",
    badFile: "Invalid file",
    saved: "Saved",
    paid: "Payment complete",
    noSales: "No sales yet",
    receipt: "Receipt",
    receiptNo: "No.",
    date: "Date",
    thanks: "Thank you! Please come again",
    ordersCount: "Orders",
    sales: "Sales",
    pcs: "pcs",
    unavailable: "This item is unavailable",
    cat_rice: "Rice",
    cat_noodle: "Noodles",
    cat_soup: "Soup",
    cat_grill: "Grill / Fried",
    cat_snack: "Snacks",
    cat_drink: "Drinks",
    cat_dessert: "Desserts",
    m_cash: "Cash",
    m_card: "Card",
    m_qr: "KHQR",
  },
};

/* =========================================================
   STORAGE HELPERS
========================================================= */

function load(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value == null ? fallback : value;
  } catch {
    return fallback;
  }
}

function store(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    toast("Storage full / មិនអាចរក្សាទុកបាន");
  }
}

/* =========================================================
   UTILITIES
========================================================= */

const num = (v, d = 0) => (Number.isFinite(Number(v)) ? Number(v) : d);

const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[c],
  );

const money = (n) => "$" + num(n).toFixed(2);

let lang = load(KEY.lang, "km");

const t = (key) => (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;

const pname = (p) => (lang === "en" && p.en ? p.en : p.name || p.en || "");

function dateStr(date = new Date()) {
  const d = new Date(date);
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
}

function fmtTime(iso) {
  return new Date(iso).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function fmtDateTime(iso) {
  return dateStr(iso) + " " + fmtTime(iso);
}

function pad(n, length = 4) {
  return String(n).padStart(length, "0");
}

function khr(n) {
  return Math.round((n * num(settings.rate, 4100)) / 100) * 100;
}

function khrText(n) {
  return khr(n).toLocaleString("en-US") + " ៛";
}

let toastTimer;

function toast(message) {
  const el = $("toast");
  if (!el) {
    console.log(message);
    return;
  }

  el.textContent = message;
  el.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    el.classList.remove("show");
  }, 2200);
}

/* =========================================================
   IMAGE SUPPORT
========================================================= */

// Accept base64 uploaded images and safe local ./images paths.
const IMG_RE =
  /^(?:data:image\/(?:jpeg|jpg|png|webp|gif);base64,[A-Za-z0-9+/=]+|https:\/\/[^\s"'<>\\]+|(?!.*\.\.)(?:\.\/|\/)?images\/[a-zA-Z0-9_\-./]+\.(?:jpg|jpeg|png|webp|gif|svg))$/i;

function normMenu(p, i = 0) {
  // Compatibility with older image/category property names
  const imageValue = p.img || p.image || "";
  const categoryValue = p.cat || p.category || "rice";

  return {
    id: num(p.id) || Date.now() + i,
    img:
      typeof imageValue === "string" && IMG_RE.test(imageValue)
        ? imageValue
        : "",
    name: String(p.name || "").slice(0, 60),
    en: String(p.en || "").slice(0, 60),
    cat: CATS.includes(categoryValue) ? categoryValue : "rice",
    price: Math.max(0, num(p.price)),
    active: p.active !== false,
  };
}

function initial(p) {
  return Array.from((pname(p) || "?").trim())[0] || "?";
}

// Built-in illustration for each food category (./images/cat-*.svg)
const catImg = (cat) => `./images/cat-${CATS.includes(cat) ? cat : "rice"}.svg`;

// Picture order: the item's own photo, then its category illustration,
// then a colored letter tile if nothing can be loaded.
function pic(p, cls) {
  const letter = esc(initial(p));
  const hue = (num(p.id) * 47) % 360;
  const own = p.img && IMG_RE.test(p.img) ? p.img : "";
  const src = own || catImg(p.cat);
  const next = own ? catImg(p.cat) : "";

  return `<img class="${cls}" src="${esc(src)}" alt="" loading="lazy" decoding="async" draggable="false" data-ph="${letter}" data-hue="${hue}" data-next="${esc(next)}">`;
}

// error events don't bubble, so listen in the capture phase
document.addEventListener(
  "error",
  (event) => {
    const img = event.target;
    if (!(img instanceof HTMLImageElement) || !img.dataset.ph) return;

    // first try the category illustration
    if (img.dataset.next && img.getAttribute("src") !== img.dataset.next) {
      img.src = img.dataset.next;
      return;
    }

    // last resort: letter tile
    const tile = document.createElement("span");
    tile.className = img.className + " ph";
    tile.style.background = `hsl(${img.dataset.hue} 45% 45%)`;
    tile.textContent = img.dataset.ph;
    img.replaceWith(tile);
  },
  true,
);

// Resize uploaded pictures before storing to localStorage
function fileToDataUrl(file, size = 320) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) {
      reject(new Error("Not an image"));
      return;
    }

    const reader = new FileReader();

    reader.onerror = reject;

    reader.onload = () => {
      const image = new Image();

      image.onerror = reject;

      image.onload = () => {
        const side = Math.min(image.width, image.height);
        const sx = (image.width - side) / 2;
        const sy = (image.height - side) / 2;

        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = size;

        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#fff";
        ctx.fillRect(0, 0, size, size);

        ctx.drawImage(image, sx, sy, side, side, 0, 0, size, size);

        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };

      image.src = reader.result;
    };

    reader.readAsDataURL(file);
  });
}

/* =========================================================
   APPLICATION STATE
========================================================= */

let menu = load(KEY.menu, DEFAULT_MENU);

if (!Array.isArray(menu)) menu = DEFAULT_MENU;

menu = menu.map(normMenu);

let orders = load(KEY.orders, []);
if (!Array.isArray(orders)) orders = [];

let settings = {
  ...DEFAULT_SETTINGS,
  ...load(KEY.settings, {}),
};

let cart = load(KEY.cart, []);
if (!Array.isArray(cart)) cart = [];

let seq =
  num(load(KEY.seq, 0)) ||
  orders.reduce((max, order) => Math.max(max, num(order.no)), 0);

let activeCat = "all";
let editId = null;
let payMethod = "cash";
let lastCalc = null;
let pendingImg = "";

/* =========================================================
   LABELS
========================================================= */

const typeLabel = (value) =>
  ({
    dinein: t("dineIn"),
    takeaway: t("takeaway"),
    delivery: t("delivery"),
  })[value] || value;

const methodLabel = (value) => t("m_" + value);

/* =========================================================
   IMAGE FIELD
========================================================= */

function renderImgPreview() {
  const box = $("mImgPreview");
  if (!box) return;

  box.innerHTML = pendingImg
    ? `<img src="${esc(pendingImg)}" alt="Preview">`
    : "+";

  if ($("mImgClear")) {
    $("mImgClear").hidden = !pendingImg;
  }

  // show the link in the text box only for linked images (not uploaded ones)
  if ($("mImgUrl")) {
    $("mImgUrl").value = pendingImg.startsWith("data:") ? "" : pendingImg;
  }
}

function setupImageField() {
  const form = $("menuForm");
  if (!form || $("mImgFile")) return;

  const wrap = document.createElement("div");
  wrap.className = "img-field";

  wrap.innerHTML = `
    <span class="img-label" data-i18n="image"></span>
    <div class="img-row">
      <div class="img-preview" id="mImgPreview">+</div>
      <div class="img-btns">
        <label class="btn-sm img-pick">
          <span data-i18n="chooseImage"></span>
          <input type="file" id="mImgFile" accept="image/*" hidden>
        </label>
        <button type="button" class="btn-sm btn-del"
          id="mImgClear" data-i18n="removeImage"></button>
      </div>
    </div>
    <input type="url" id="mImgUrl" data-i18n-ph="imageUrl"
      placeholder="https://..." aria-label="Image link">
  `;

  form.prepend(wrap);

  $("mImgFile").addEventListener("change", async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) return;

    try {
      pendingImg = await fileToDataUrl(file);
      renderImgPreview();
    } catch {
      toast(t("imgBad"));
    }
  });

  $("mImgClear").addEventListener("click", () => {
    pendingImg = "";
    renderImgPreview();
  });

  $("mImgUrl").addEventListener("change", (event) => {
    const url = event.target.value.trim();
    if (!url) return;

    if (IMG_RE.test(url)) {
      pendingImg = url;
      renderImgPreview();
    } else {
      toast(t("imgBad"));
    }
  });

  renderImgPreview();
}

/* =========================================================
   INTERNATIONALIZATION
========================================================= */

function applyI18n() {
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPh);
  });

  if ($("langBtn")) {
    $("langBtn").textContent = lang === "km" ? "EN" : "KM";
  }

  applyTheme();

  if ($("menuFormTitle")) {
    $("menuFormTitle").textContent = editId ? t("editItem") : t("addItem");
  }

  if ($("mSave")) {
    $("mSave").textContent = editId ? t("update") : t("save");
  }

  renderAll();
}

/* =========================================================
   PRODUCTS
========================================================= */

function renderChips() {
  const container = $("categoryChips");
  if (!container) return;

  container.innerHTML = ["all", ...CATS]
    .map(
      (cat) => `
    <button type="button"
      class="chip ${cat === activeCat ? "active" : ""}"
      data-cat="${cat}">
      ${cat === "all" ? t("all") : t("cat_" + cat)}
    </button>
  `,
    )
    .join("");
}

function renderProducts() {
  const grid = $("productGrid");
  if (!grid) return;

  const term = ($("posSearch")?.value || "").trim().toLowerCase();

  const list = menu
    .filter((p) => activeCat === "all" || p.cat === activeCat)
    .filter((p) => (p.name + " " + p.en).toLowerCase().includes(term));

  grid.innerHTML =
    list
      .map((p) => {
        const inCart = cart.find((item) => item.id === p.id);

        return `
      <button type="button"
        class="product ${p.active ? "" : "off"}"
        data-id="${p.id}">
        ${inCart ? `<span class="qty-badge">${inCart.qty}</span>` : ""}
        ${pic(p, "pimg")}
        <span class="pname">${esc(pname(p))}</span>
        <span class="pprice">
          ${p.active ? money(p.price) : t("off")}
        </span>
      </button>
    `;
      })
      .join("") ||
    `
    <p class="empty" style="grid-column:1/-1">${t("noMenu")}</p>
  `;
}

$("categoryChips")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-cat]");
  if (!button) return;

  activeCat = button.dataset.cat;
  renderChips();
  renderProducts();
});

$("posSearch")?.addEventListener("input", renderProducts);

$("productGrid")?.addEventListener("click", (event) => {
  const button = event.target.closest(".product");
  if (!button) return;

  const product = menu.find((item) => item.id === Number(button.dataset.id));

  if (!product) return;
  if (!product.active) return toast(t("unavailable"));

  const line = cart.find((item) => item.id === product.id);

  if (line) {
    line.qty++;
  } else {
    cart.push({ id: product.id, qty: 1 });
  }

  saveCart();
  renderCart();
  renderProducts();
});

/* =========================================================
   CART
========================================================= */

function saveCart() {
  store(KEY.cart, cart);
}

function calc() {
  const lines = cart
    .map((item) => ({
      ...item,
      p: menu.find((product) => product.id === item.id),
    }))
    .filter((line) => line.p);

  const sub = round2(
    lines.reduce((sum, line) => sum + line.p.price * line.qty, 0),
  );

  const pct = Math.min(100, Math.max(0, num($("discPct")?.value)));

  const disc = round2((sub * pct) / 100);
  const taxable = sub - disc;
  const taxPct = Math.max(0, num(settings.tax));
  const tax = round2((taxable * taxPct) / 100);
  const total = round2(taxable + tax);

  return { lines, sub, pct, disc, taxPct, tax, total };
}

function renderCart() {
  const list = $("cartItems");
  if (!list) return;

  cart = cart.filter((item) => menu.some((product) => product.id === item.id));

  const calculation = calc();
  lastCalc = calculation;

  list.innerHTML =
    calculation.lines
      .map(
        (line) => `
    <li class="cart-item">
      <div class="ci-name">
        ${pic(line.p, "ci-img")}
        ${esc(pname(line.p))}
        <small>${money(line.p.price)}</small>
      </div>

      <div class="ci-total">
        ${money(line.p.price * line.qty)}
      </div>

      <div class="qty-ctrl">
        <button type="button" data-act="dec" data-id="${line.id}">−</button>
        <span>${line.qty}</span>
        <button type="button" data-act="inc" data-id="${line.id}">+</button>
      </div>

      <button type="button" class="ci-del"
        data-act="del" data-id="${line.id}">×</button>
    </li>
  `,
      )
      .join("") || `<li class="empty">${t("cartEmpty")}</li>`;

  $("tSub").textContent = money(calculation.sub);
  $("tDisc").textContent = "-" + money(calculation.disc);
  $("taxLabel").textContent = calculation.taxPct
    ? `(${calculation.taxPct}%)`
    : "";
  $("tTax").textContent = money(calculation.tax);
  $("tTotal").textContent = money(calculation.total);
  $("tKhr").textContent = khrText(calculation.total);

  $("payBtn").disabled = calculation.lines.length === 0;

  saveCart();
}

$("cartItems")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-act]");
  if (!button) return;

  const id = Number(button.dataset.id);
  const line = cart.find((item) => item.id === id);
  if (!line) return;

  if (button.dataset.act === "inc") line.qty++;
  if (button.dataset.act === "dec") line.qty--;
  if (button.dataset.act === "del") line.qty = 0;

  cart = cart.filter((item) => item.qty > 0);

  saveCart();
  renderCart();
  renderProducts();
});

$("discPct")?.addEventListener("input", renderCart);

if ($("clearCartBtn")) {
  $("clearCartBtn").onclick = () => {
    cart = [];
    if ($("discPct")) $("discPct").value = 0;
    saveCart();
    renderCart();
    renderProducts();
  };
}

/* =========================================================
   PAYMENT
========================================================= */

function openPay() {
  const calculation = calc();
  if (!calculation.lines.length) return;

  lastCalc = calculation;
  payMethod = "cash";

  $("pmTotal").textContent = money(calculation.total);
  $("pmKhr").textContent = khrText(calculation.total);
  $("pmReceived").value = "";

  setMethod("cash");

  const quickAmounts = [1, 5, 10, 20, 50, 100];

  $("quickCash").innerHTML = `
    <button type="button" data-cash="${calculation.total}">
      ${t("exact")}
    </button>
    ${quickAmounts
      .map(
        (amount) => `
      <button type="button" data-cash="${amount}">
        $${amount}
      </button>
    `,
      )
      .join("")}
  `;

  updateChange();
  $("payModal").hidden = false;
  $("pmReceived").focus();
}

function setMethod(method) {
  payMethod = method;

  document.querySelectorAll(".method").forEach((button) => {
    button.classList.toggle("active", button.dataset.method === method);
  });

  $("cashBox").hidden = method !== "cash";
  updateChange();
}

function updateChange() {
  const total = lastCalc ? lastCalc.total : 0;
  const received = num($("pmReceived")?.value);
  const change = round2(received - total);

  $("pmChange").textContent = money(Math.max(0, change));

  $("pmConfirm").disabled = payMethod === "cash" && received < total;
}

$("payBtn")?.addEventListener("click", openPay);

$("methods")?.addEventListener("click", (event) => {
  const button = event.target.closest(".method");
  if (button) setMethod(button.dataset.method);
});

$("quickCash")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-cash]");
  if (!button) return;

  $("pmReceived").value = num(button.dataset.cash).toFixed(2);
  updateChange();
});

$("pmReceived")?.addEventListener("input", updateChange);

if ($("pmCancel")) {
  $("pmCancel").onclick = () => {
    $("payModal").hidden = true;
  };
}

$("pmConfirm")?.addEventListener("click", () => {
  const calculation = calc();
  if (!calculation.lines.length) return;

  const received =
    payMethod === "cash" ? num($("pmReceived").value) : calculation.total;

  if (payMethod === "cash" && received < calculation.total) {
    return;
  }

  seq++;

  const now = new Date();

  const order = {
    id: Date.now(),
    no: seq,
    time: now.toISOString(),
    date: dateStr(now),
    type: $("orderType").value,
    table: $("tableNo").value.trim(),

    items: calculation.lines.map((line) => ({
      id: line.id,
      name: line.p.name,
      en: line.p.en,
      price: line.p.price,
      qty: line.qty,
    })),

    subtotal: calculation.sub,
    discPct: calculation.pct,
    discount: calculation.disc,
    taxPct: calculation.taxPct,
    tax: calculation.tax,
    total: calculation.total,
    method: payMethod,
    received,
    change: round2(Math.max(0, received - calculation.total)),
  };

  orders.unshift(order);

  store(KEY.orders, orders);
  store(KEY.seq, seq);

  cart = [];
  saveCart();

  $("discPct").value = 0;
  $("tableNo").value = "";
  $("payModal").hidden = true;

  renderCart();
  renderProducts();
  renderOrders();
  renderReport();

  showReceipt(order);
  toast(t("paid"));
});

/* =========================================================
   RECEIPT
========================================================= */

function receiptHtml(order) {
  const itemName = (item) =>
    lang === "en" && item.en ? item.en : item.name || item.en;

  return `
    <h4>${esc(settings.shop)}</h4>

    ${settings.phone ? `<div class="c">${esc(settings.phone)}</div>` : ""}

    <hr>

    <div class="r">
      <span>${t("receiptNo")} #${pad(order.no)}</span>
      <span>${esc(fmtDateTime(order.time))}</span>
    </div>

    <div class="r">
      <span>${esc(typeLabel(order.type))}</span>
      <span>${esc(order.table || "")}</span>
    </div>

    <hr>

    ${order.items
      .map(
        (item) => `
      <div class="it">${esc(itemName(item))}</div>
      <div class="r">
        <span>${item.qty} × ${money(item.price)}</span>
        <span>${money(item.qty * item.price)}</span>
      </div>
    `,
      )
      .join("")}

    <hr>

    <div class="r">
      <span>${t("subtotal")}</span>
      <span>${money(order.subtotal)}</span>
    </div>

    ${
      order.discount
        ? `
      <div class="r">
        <span>${t("discount")} (${order.discPct}%)</span>
        <span>-${money(order.discount)}</span>
      </div>
    `
        : ""
    }

    ${
      order.tax
        ? `
      <div class="r">
        <span>${t("tax")} (${order.taxPct}%)</span>
        <span>${money(order.tax)}</span>
      </div>
    `
        : ""
    }

    <div class="r b">
      <span>${t("total")}</span>
      <span>${money(order.total)}</span>
    </div>

    <div class="r">
      <span></span>
      <span>${khrText(order.total)}</span>
    </div>

    <hr>

    <div class="r">
      <span>${t("payment")}</span>
      <span>${esc(methodLabel(order.method))}</span>
    </div>

    ${
      order.method === "cash"
        ? `
      <div class="r">
        <span>${t("received")}</span>
        <span>${money(order.received)}</span>
      </div>
      <div class="r">
        <span>${t("change")}</span>
        <span>${money(order.change)}</span>
      </div>
    `
        : ""
    }

    <hr>

    <div class="c">${t("thanks")}</div>
  `;
}

function showReceipt(order) {
  $("receipt").innerHTML = receiptHtml(order);
  $("receiptModal").hidden = false;
}

if ($("rcClose")) {
  $("rcClose").onclick = () => {
    $("receiptModal").hidden = true;
  };
}

if ($("rcPrint")) {
  $("rcPrint").onclick = () => window.print();
}

/* =========================================================
   ORDER HISTORY
========================================================= */

function renderOrders() {
  const date = $("ordDate")?.value || "";
  const term = ($("ordSearch")?.value || "").trim().toLowerCase();

  const list = orders
    .filter((order) => !date || order.date === date)
    .filter(
      (order) =>
        !term ||
        `${pad(order.no)} ${order.no} ${order.table || ""}`
          .toLowerCase()
          .includes(term),
    );

  $("orderRows").innerHTML =
    list
      .map(
        (order) => `
    <tr>
      <td>#${pad(order.no)}</td>
      <td>${esc(order.date)} ${esc(fmtTime(order.time))}</td>
      <td>
        ${esc(typeLabel(order.type))}
        ${order.table ? " · " + esc(order.table) : ""}
      </td>
      <td>${order.items.reduce((sum, item) => sum + item.qty, 0)}</td>
      <td><b>${money(order.total)}</b></td>
      <td>${esc(methodLabel(order.method))}</td>
      <td>
        <button class="btn-sm"
          data-act="view" data-id="${order.id}">
          ${t("view")}
        </button>
        <button class="btn-sm btn-del"
          data-act="del" data-id="${order.id}">
          ${t("del")}
        </button>
      </td>
    </tr>
  `,
      )
      .join("") ||
    `
    <tr><td colspan="7" class="empty">${t("noOrders")}</td></tr>
  `;

  const sum = list.reduce((total, order) => total + order.total, 0);

  $("ordSummary").textContent =
    `${t("ordersCount")}: ${list.length} · ${t("sales")}: ${money(sum)}`;
}

$("orderRows")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-act]");
  if (!button) return;

  const order = orders.find((item) => item.id === Number(button.dataset.id));

  if (!order) return;

  if (button.dataset.act === "view") {
    return showReceipt(order);
  }

  if (!confirm(t("confirmDelOrder"))) return;

  orders = orders.filter((item) => item.id !== order.id);

  store(KEY.orders, orders);
  renderOrders();
  renderReport();
});

$("ordDate")?.addEventListener("input", renderOrders);
$("ordSearch")?.addEventListener("input", renderOrders);

if ($("ordAllBtn")) {
  $("ordAllBtn").onclick = () => {
    $("ordDate").value = "";
    renderOrders();
  };
}

/* =========================================================
   MENU MANAGEMENT
========================================================= */

function renderMenuForm() {
  if (!$("mCat")) return;

  const current = $("mCat").value;

  $("mCat").innerHTML = CATS.map(
    (cat) => `
    <option value="${cat}">${t("cat_" + cat)}</option>
  `,
  ).join("");

  if (current) $("mCat").value = current;
}

function renderMenuRows() {
  $("menuRows").innerHTML =
    menu
      .map(
        (product) => `
    <tr>
      <td class="emoji-cell">${pic(product, "m-thumb")}</td>

      <td>
        ${esc(product.name)}
        <small style="display:block;color:var(--muted)">
          ${esc(product.en)}
        </small>
      </td>

      <td>${t("cat_" + product.cat)}</td>
      <td>${money(product.price)}</td>

      <td>
        <span class="badge ${product.active ? "ok" : "off"}">
          ${product.active ? t("available") : t("off")}
        </span>
      </td>

      <td>
        <button class="btn-sm btn-gray"
          data-act="toggle" data-id="${product.id}">
          ${product.active ? t("off") : t("available")}
        </button>

        <button class="btn-sm"
          data-act="edit" data-id="${product.id}">
          ${t("edit")}
        </button>

        <button class="btn-sm btn-del"
          data-act="del" data-id="${product.id}">
          ${t("del")}
        </button>
      </td>
    </tr>
  `,
      )
      .join("") ||
    `
    <tr><td colspan="6" class="empty">${t("noMenu")}</td></tr>
  `;
}

$("menuForm")?.addEventListener("submit", (event) => {
  event.preventDefault();

  const item = normMenu({
    id: editId || Date.now(),
    img: pendingImg,
    name: $("mName").value.trim(),
    en: $("mEn").value.trim(),
    cat: $("mCat").value,
    price: $("mPrice").value,
    active: $("mActive").checked,
  });

  if (!item.name && !item.en) return;

  if (editId) {
    menu = menu.map((product) => (product.id === editId ? item : product));
  } else {
    menu.push(item);
  }

  store(KEY.menu, menu);

  editId = null;
  pendingImg = "";

  $("menuForm").reset();
  renderImgPreview();
  renderAll();

  toast(t("saved"));
});

$("menuForm")?.addEventListener("reset", () => {
  editId = null;
  pendingImg = "";

  setTimeout(() => {
    renderImgPreview();

    if ($("menuFormTitle")) {
      $("menuFormTitle").textContent = t("addItem");
    }

    if ($("mSave")) {
      $("mSave").textContent = t("save");
    }
  }, 0);
});

$("menuRows")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-act]");
  if (!button) return;

  const product = menu.find((item) => item.id === Number(button.dataset.id));

  if (!product) return;

  if (button.dataset.act === "toggle") {
    product.active = !product.active;
  } else if (button.dataset.act === "edit") {
    editId = product.id;
    pendingImg = product.img || "";

    $("mName").value = product.name;
    $("mEn").value = product.en;
    $("mCat").value = product.cat;
    $("mPrice").value = product.price;
    $("mActive").checked = product.active;

    renderImgPreview();

    $("menuFormTitle").textContent = t("editItem");
    $("mSave").textContent = t("update");

    $("menuFormPanel").scrollIntoView({
      behavior: "smooth",
    });

    return;
  } else if (button.dataset.act === "del") {
    if (!confirm(t("confirmDelItem"))) return;

    menu = menu.filter((item) => item.id !== product.id);
    cart = cart.filter((item) => item.id !== product.id);
    saveCart();
  }

  store(KEY.menu, menu);
  renderAll();
});

/* =========================================================
   REPORTS
========================================================= */

function renderReport() {
  if (!$("rOrders")) return;

  const today = dateStr();
  const todayOrders = orders.filter((order) => order.date === today);

  const sales = todayOrders.reduce((sum, order) => sum + order.total, 0);

  const itemsSold = todayOrders.reduce(
    (sum, order) => sum + order.items.reduce((a, item) => a + item.qty, 0),
    0,
  );

  const cashSales = todayOrders
    .filter((order) => order.method === "cash")
    .reduce((sum, order) => sum + order.total, 0);

  $("rOrders").textContent = todayOrders.length;
  $("rSales").textContent = money(sales);
  $("rItems").textContent = itemsSold;
  $("rAvg").textContent = money(
    todayOrders.length ? sales / todayOrders.length : 0,
  );
  $("rCash").textContent = money(cashSales);
  $("rOther").textContent = money(sales - cashSales);

  const days = [];

  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);

    const ds = dateStr(d);

    days.push({
      ds,
      label: ds.slice(5),
      total: orders
        .filter((order) => order.date === ds)
        .reduce((sum, order) => sum + order.total, 0),
    });
  }

  const max = Math.max(1, ...days.map((day) => day.total));

  $("weekBars").innerHTML = days
    .map(
      (day) => `
    <div class="bar-col" title="${day.ds}: ${money(day.total)}">
      <span class="bv">${day.total ? "$" + Math.round(day.total) : ""}</span>
      <div class="bar"
        style="height:${Math.max(2, (day.total / max) * 140)}px">
      </div>
      <small>${day.label}</small>
    </div>
  `,
    )
    .join("");

  const map = new Map();

  todayOrders.forEach((order) => {
    order.items.forEach((item) => {
      const current = map.get(item.id) || {
        name: lang === "en" && item.en ? item.en : item.name || item.en,
        qty: 0,
        sum: 0,
      };

      current.qty += item.qty;
      current.sum += item.qty * item.price;

      map.set(item.id, current);
    });
  });

  const top = [...map.values()].sort((a, b) => b.qty - a.qty).slice(0, 5);

  $("topList").innerHTML =
    top
      .map(
        (item) => `
    <li>
      <div class="tl">
        <span>${esc(item.name)}</span>
        <b>${item.qty} ${t("pcs")} · ${money(item.sum)}</b>
      </div>
    </li>
  `,
      )
      .join("") ||
    `
    <li class="muted" style="list-style:none;margin-left:-22px">
      ${t("noSales")}
    </li>
  `;
}

/* =========================================================
   SETTINGS
========================================================= */

function fillSettings() {
  if (!$("sName")) return;

  $("sName").value = settings.shop;
  $("sTax").value = settings.tax;
  $("sRate").value = settings.rate;
  $("sPhone").value = settings.phone;

  if ($("shopTitle")) {
    $("shopTitle").textContent = settings.shop;
  }

  document.title = settings.shop;
}

$("settingsForm")?.addEventListener("submit", (event) => {
  event.preventDefault();

  settings = {
    shop: $("sName").value.trim() || DEFAULT_SETTINGS.shop,
    tax: Math.min(100, Math.max(0, num($("sTax").value))),
    rate: Math.max(1, num($("sRate").value, 4100)),
    phone: $("sPhone").value.trim(),
  };

  store(KEY.settings, settings);

  fillSettings();
  renderCart();
  renderReport();

  toast(t("saved"));
});

/* =========================================================
   DOWNLOAD HELPERS
========================================================= */

function download(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);

  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;

  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* CSV EXPORT */

if ($("csvBtn")) {
  $("csvBtn").onclick = () => {
    const cell = (value) => {
      let text = String(value ?? "");

      if (/^[=+\-@\t\r]/.test(text)) {
        text = "'" + text;
      }

      return `"${text.replace(/"/g, '""')}"`;
    };

    const headers = [
      "no",
      "date",
      "time",
      "type",
      "table",
      "items",
      "subtotal",
      "discount",
      "tax",
      "total",
      "method",
    ];

    const rows = orders.map((order) => [
      pad(order.no),
      order.date,
      fmtTime(order.time),
      order.type,
      order.table,
      order.items
        .map((item) => `${item.name || item.en} x${item.qty}`)
        .join("; "),
      order.subtotal,
      order.discount,
      order.tax,
      order.total,
      order.method,
    ]);

    download(
      `orders-${dateStr()}.csv`,
      "\uFEFF" +
        [headers, ...rows].map((row) => row.map(cell).join(",")).join("\r\n"),
      "text/csv;charset=utf-8",
    );
  };
}

/* BACKUP */

if ($("backupBtn")) {
  $("backupBtn").onclick = () => {
    download(
      `pos-backup-${dateStr()}.json`,
      JSON.stringify({ menu, orders, settings, seq }, null, 2),
      "application/json",
    );
  };
}

/* RESTORE */

if ($("restoreBtn")) {
  $("restoreBtn").onclick = () => $("restoreFile").click();
}

$("restoreFile")?.addEventListener("change", async (event) => {
  const file = event.target.files?.[0];
  if (!file) return;

  try {
    const data = JSON.parse(await file.text());

    if (!Array.isArray(data.menu) || !Array.isArray(data.orders)) {
      throw new Error("Invalid backup");
    }

    if (!confirm(t("confirmRestore"))) return;

    menu = data.menu.map(normMenu);
    orders = data.orders;

    settings = {
      ...DEFAULT_SETTINGS,
      ...(data.settings || {}),
    };

    seq =
      num(data.seq) ||
      orders.reduce((max, order) => Math.max(max, num(order.no)), 0);

    cart = [];

    store(KEY.menu, menu);
    store(KEY.orders, orders);
    store(KEY.settings, settings);
    store(KEY.seq, seq);

    saveCart();
    fillSettings();
    renderAll();

    toast(t("saved"));
  } catch {
    alert(t("badFile"));
  } finally {
    event.target.value = "";
  }
});

/* RESET */

if ($("resetBtn")) {
  $("resetBtn").onclick = () => {
    if (!confirm(t("confirmReset"))) return;

    Object.values(KEY).forEach((key) => {
      if (key !== KEY.lang && key !== KEY.theme) {
        localStorage.removeItem(key);
      }
    });

    menu = DEFAULT_MENU.map(normMenu);
    orders = [];
    settings = { ...DEFAULT_SETTINGS };
    cart = [];
    seq = 0;

    store(KEY.menu, menu);
    store(KEY.settings, settings);
    saveCart();

    fillSettings();
    renderAll();
  };
}

/* =========================================================
   TABS
========================================================= */

$("tabs")?.addEventListener("click", (event) => {
  const button = event.target.closest(".tab");
  if (!button) return;

  document.querySelectorAll(".tab").forEach((tab) => {
    tab.classList.toggle("active", tab === button);
  });

  document.querySelectorAll(".tab-pane").forEach((pane) => {
    pane.classList.toggle("active", pane.id === "tab-" + button.dataset.tab);
  });

  if (button.dataset.tab === "report") renderReport();
  if (button.dataset.tab === "orders") renderOrders();

  window.scrollTo({ top: 0 });
});

/* =========================================================
   LANGUAGE
========================================================= */

if ($("langBtn")) {
  $("langBtn").onclick = () => {
    lang = lang === "km" ? "en" : "km";

    store(KEY.lang, lang);
    applyI18n();
  };
}

/* =========================================================
   THEME
========================================================= */

function applyTheme() {
  const dark = load(KEY.theme, "light") === "dark";

  document.body.classList.toggle("dark", dark);

  if ($("themeBtn")) {
    $("themeBtn").textContent = dark ? t("themeLight") : t("themeDark");
  }
}

if ($("themeBtn")) {
  $("themeBtn").onclick = () => {
    const nextTheme = document.body.classList.contains("dark")
      ? "light"
      : "dark";

    store(KEY.theme, nextTheme);
    applyTheme();
  };
}

/* =========================================================
   CLOCK
========================================================= */

function tick() {
  if (!$("clock")) return;

  $("clock").textContent = new Date().toLocaleString("en-GB", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/* =========================================================
   KEYBOARD + MODALS
========================================================= */

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if ($("payModal")) $("payModal").hidden = true;
    if ($("receiptModal")) $("receiptModal").hidden = true;
  }

  if (
    event.key === "Enter" &&
    $("payModal") &&
    !$("payModal").hidden &&
    $("pmConfirm") &&
    !$("pmConfirm").disabled &&
    event.target.id === "pmReceived"
  ) {
    $("pmConfirm").click();
  }
});

[$("payModal"), $("receiptModal")].filter(Boolean).forEach((modal) => {
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.hidden = true;
  });
});

/* =========================================================
   RENDER ALL
========================================================= */

function renderAll() {
  renderChips();
  renderProducts();
  renderCart();
  renderMenuForm();
  renderMenuRows();
  renderOrders();
  renderReport();
}

/* =========================================================
   INITIALIZE
========================================================= */

function initializePOS() {
  if (!$("productGrid") || !$("menuForm")) {
    console.error(
      "POS initialization failed: required HTML elements are missing.",
    );
    return;
  }

  if ($("ordDate")) {
    $("ordDate").value = dateStr();
  }

  setupImageField();
  fillSettings();
  applyTheme();
  tick();
  applyI18n();

  setInterval(tick, 30000);

  console.log("Food POS initialized successfully.");
}

initializePOS();
