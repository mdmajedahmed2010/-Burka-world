/**
 * BURKA WORLD — Application Constants
 * Finlay Square, Chittagong, Bangladesh — Exclusive Dubai Abayas & Modest Luxury Fashion
 */

// Delivery Charges (BDT)
export const DELIVERY_CHARGE = {
  DHAKA_INSIDE: 80,
  CHITTAGONG_INSIDE: 80,
  OUTSIDE_DHAKA: 150,
  OUTSIDE_CHITTAGONG: 150,
} as const;

// Order Number Prefix
export const ORDER_PREFIX = "BW";

// Product Status
export const PRODUCT_STATUS = {
  DRAFT: "DRAFT",
  ACTIVE: "ACTIVE",
  OUT_OF_STOCK: "OUT_OF_STOCK",
  ARCHIVED: "ARCHIVED",
} as const;

// Order Status
export const ORDER_STATUS = {
  PENDING: "PENDING",
  CONFIRMED: "CONFIRMED",
  PROCESSING: "PROCESSING",
  SHIPPED: "SHIPPED",
  DELIVERED: "DELIVERED",
  CANCELLED: "CANCELLED",
  RETURNED: "RETURNED",
  REFUNDED: "REFUNDED",
} as const;

// Payment Methods
export const PAYMENT_METHOD = {
  COD: "COD",
  BKASH: "BKASH",
  NAGAD: "NAGAD",
  SSLCOMMERZ: "SSLCOMMERZ",
} as const;

// Rate Limiting
export const RATE_LIMITS = {
  LOGIN: { requests: 5, window: "15m" },
  REGISTER: { requests: 3, window: "1h" },
  PASSWORD_RESET: { requests: 3, window: "1h" },
  CHECKOUT: { requests: 10, window: "1m" },
  API: { requests: 100, window: "1m" },
  ADMIN: { requests: 50, window: "1m" },
} as const;

// Image Upload Limits
export const UPLOAD_LIMITS = {
  MAX_SIZE_MB: 10,
  MAX_SIZE_BYTES: 10 * 1024 * 1024,
  ALLOWED_TYPES: ["image/jpeg", "image/png", "image/webp", "image/gif"],
  ALLOWED_EXTENSIONS: [".jpg", ".jpeg", ".png", ".webp", ".gif"],
  MAX_DIMENSION: 4000,
} as const;

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 12,
  MAX_PAGE_SIZE: 48,
} as const;

// Session & Auth
export const AUTH = {
  ACCESS_TOKEN_EXPIRY: 15 * 60,
  REFRESH_TOKEN_EXPIRY: 7 * 24 * 60 * 60,
  ADMIN_SESSION_TIMEOUT: 30 * 60,
  BCRYPT_SALT_ROUNDS: 12,
  PASSWORD_RESET_EXPIRY: 60 * 60,
} as const;

// Business Info — BURKA WORLD Finlay Square
export const BUSINESS = {
  NAME: "BURKA WORLD",
  NAME_FULL: "BURKA WORLD Finlay Square",
  NAME_BN: "বোরকা ওয়ার্ল্ড (ফিনলে স্কয়ার)",
  TAGLINE: "Exclusive Dubai Abayas, Koti Sets & Modest Luxury Fashion",
  PHONE: "+880 1835-202156",
  PHONE_SECONDARY: "+880 1835-202156",
  EMAIL: "info@burkaworld.com",
  ADDRESS: "Shop No: 120, 1st Floor, Finlay Square Shopping Mall, 2 No. Gate, Nasirabad, Chattogram, Bangladesh",
  ADDRESS_BN: "দোকান নং: ১২০, ১ম তলা, ফিনলে স্কয়ার শপিং মল, ২ নং গেট, নাসিরাবাদ, চট্টগ্রাম",
  FACEBOOK: "https://www.facebook.com/Amanullah199/",
  INSTAGRAM: "https://www.instagram.com/burkaworld_official",
  YOUTUBE: "",
  WEBSITE: "https://burkaworld.com",
  ESTABLISHED: "Chattogram, Bangladesh",
  FOLLOWERS: "150K+",
  RECOMMEND_RATE: "100%",
} as const;

// Currency
export const CURRENCY = {
  CODE: "BDT",
  SYMBOL: "৳",
  LOCALE: "en-BD",
} as const;

// Coupon Codes
export const COUPON_CODES: Record<
  string,
  { type: "percent" | "flat"; value: number; label: string }
> = {
  BW10: { type: "percent", value: 10, label: "10% off your order" },
  DUBAI15: { type: "percent", value: 15, label: "15% off Dubai Abaya Collection" },
  EID2026: { type: "percent", value: 15, label: "15% Eid Special Discount" },
  WELCOME5: { type: "percent", value: 5, label: "5% Welcome Discount" },
  FLAT500: { type: "flat", value: 500, label: "৳500 flat discount" },
} as const;

