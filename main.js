"use strict";

// ─── CONSTANTS ────────────────────────────────────────────────
const API_BASE = "https://fakestoreapi.com";

const STORAGE_KEYS = {
  CART: "luxe_cart",
  USER: "luxe_user",
  WISHLIST: "luxe_wishlist",
  ORDERS: "luxe_orders",
  PREFS: "luxe_prefs",
};

// Safe wrapper around localStorage — handles JSON parse errors
// and quota exceeded failures gracefully.
const Storage = {
  get(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  },

  remove(key) {
    localStorage.removeItem(key);
  },

  clear(...keys) {
    keys.forEach((k) => localStorage.removeItem(k));
  },
};
