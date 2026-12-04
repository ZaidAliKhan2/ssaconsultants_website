import "./components.js";
import { initNavigation } from "./navigation.js";
import { initHeroAtmosphere } from "./interactions.js";
import { initAnimations } from "./animations.js";
import { initWhyTimsyPay } from "./why-timsypay.js";

function boot() {
  initNavigation();
  initHeroAtmosphere();
  initWhyTimsyPay();
  initAnimations();
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();
