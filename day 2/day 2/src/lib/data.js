// Sample data only. Notes contain hostile-looking strings on purpose:
// React escapes them, so they show up as plain text (see Orders page).
export const orders = [
  { id: "ZR-10482", customer: "Aanya Mehta", city: "Mumbai", total: 12980, status: "Shipped", date: "24 Nov", note: "Leave with the building concierge." },
  { id: "ZR-10481", customer: "Rohan Iyer", city: "Bengaluru", total: 5990, status: "Processing", date: "24 Nov", note: "<img src=x onerror=alert('xss')> Gift wrap please" },
  { id: "ZR-10480", customer: "Meera Kapoor", city: "New Delhi", total: 21470, status: "Delivered", date: "23 Nov", note: "" },
  { id: "ZR-10479", customer: "Kabir Singh", city: "Pune", total: 3490, status: "Returned", date: "23 Nov", note: "<script>alert(1)</script>" },
  { id: "ZR-10478", customer: "Ishita Rao", city: "Hyderabad", total: 8990, status: "Processing", date: "22 Nov", note: "Call before delivery." },
  { id: "ZR-10477", customer: "Dev Malhotra", city: "Chennai", total: 15990, status: "Delivered", date: "22 Nov", note: "" },
  { id: "ZR-10476", customer: "Sara Khan", city: "Kolkata", total: 4590, status: "Shipped", date: "21 Nov", note: "Size swap if M is out." },
];

export const products = [
  { sku: "ZR-BL-201", name: "Textured Blazer", category: "Women", price: 7990, stock: 142, color: "#2b2b2b" },
  { sku: "ZR-TR-118", name: "Pleated Wool Trousers", category: "Men", price: 4990, stock: 9, color: "#8a7f72" },
  { sku: "ZR-DR-330", name: "Satin Slip Dress", category: "Women", price: 5990, stock: 64, color: "#b9a99a" },
  { sku: "ZR-SH-077", name: "Oversized Poplin Shirt", category: "Men", price: 2990, stock: 211, color: "#e9e6df" },
  { sku: "ZR-CT-044", name: "Double-Breasted Coat", category: "Women", price: 12990, stock: 6, color: "#4a4038" },
  { sku: "ZR-KN-902", name: "Ribbed Knit Polo", category: "Men", price: 3490, stock: 87, color: "#6b6f6a" },
];

export const weekly = [
  { day: "Mon", revenue: 182000 },
  { day: "Tue", revenue: 156000 },
  { day: "Wed", revenue: 204000 },
  { day: "Thu", revenue: 231000 },
  { day: "Fri", revenue: 289000 },
  { day: "Sat", revenue: 342000 },
  { day: "Sun", revenue: 298000 },
];
