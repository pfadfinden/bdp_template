function Ie(t = "") {
  return t.trim().split(" ").filter((e) => !!e.trim());
}
function Le(t) {
  Object.keys(t).forEach((e) => {
    try {
      t[e] = null;
    } catch {
    }
    try {
      delete t[e];
    } catch {
    }
  });
}
function ve(t, e = 0) {
  return setTimeout(t, e);
}
function Z() {
  return Date.now();
}
function we(t) {
  return window.getComputedStyle(t, null);
}
function ze(t, e = "x") {
  const s = we(t), i = s.transform || s.webkitTransform;
  if (!i || i === "none")
    return 0;
  const n = new DOMMatrixReadOnly(i);
  return e === "x" ? n.m41 : n.m42;
}
function K(t) {
  return typeof t == "object" && t !== null && !!t.constructor && Object.prototype.toString.call(t).slice(8, -1) === "Object";
}
function Oe(t) {
  if (!t || typeof t != "object")
    return !1;
  const s = t.ownerDocument?.defaultView?.HTMLElement ?? (typeof HTMLElement < "u" ? HTMLElement : void 0);
  return !!s && t instanceof s;
}
function ke(t) {
  return typeof HTMLElement < "u" && t instanceof HTMLElement ? !0 : !!t && typeof t == "object" && (t.nodeType === 1 || t.nodeType === 11);
}
function _(t, ...e) {
  const s = Object(t);
  for (let i = 0; i < e.length; i += 1) {
    const n = e[i];
    if (n == null || ke(n))
      continue;
    const r = n, d = Object.keys(Object(r));
    for (let a = 0, l = d.length; a < l; a += 1) {
      const f = d[a];
      if (f === "__proto__" || f === "constructor" || f === "prototype")
        continue;
      const o = Object.getOwnPropertyDescriptor(r, f);
      if (!o || !o.enumerable)
        continue;
      const c = r[f];
      K(s[f]) && K(c) ? c.__swiper__ ? s[f] = c : _(s[f], c) : !K(s[f]) && K(c) ? (s[f] = {}, c.__swiper__ ? s[f] = c : _(s[f], c)) : s[f] = c;
    }
  }
  return s;
}
function X(t, e, s) {
  t.style.setProperty(e, s);
}
function N(t, e = "") {
  const s = [...t.children];
  return t instanceof HTMLSlotElement && s.push(...t.assignedElements()), e ? s.filter((i) => i.matches(e)) : s;
}
function Ae(t, e) {
  const s = [e];
  for (; s.length > 0; ) {
    const i = s.shift();
    if (t === i)
      return !0;
    s.push(...i.children, ...i.shadowRoot ? i.shadowRoot.children : [], ...i.assignedElements ? i.assignedElements() : []);
  }
  return !1;
}
function Ge(t, e) {
  let s = e.contains(t);
  return !s && e instanceof HTMLSlotElement && (s = [...e.assignedElements()].includes(t), s || (s = Ae(t, e))), s;
}
function J(t) {
  try {
    console.warn(t);
  } catch {
  }
}
function Q(t, e = []) {
  const s = document.createElement(t);
  return s.classList.add(...Array.isArray(e) ? e : Ie(e)), s;
}
function Ve(t, e) {
  const s = [];
  let i = t.previousElementSibling;
  for (; i; )
    (!e || i.matches(e)) && s.push(i), i = i.previousElementSibling;
  return s;
}
function _e(t, e) {
  const s = [];
  let i = t.nextElementSibling;
  for (; i; )
    (!e || i.matches(e)) && s.push(i), i = i.nextElementSibling;
  return s;
}
function R(t, e) {
  return window.getComputedStyle(t, null).getPropertyValue(e);
}
function ce(t) {
  if (!(!t || !t.parentNode))
    return [...t.parentNode.children].indexOf(t);
}
function De(t, e) {
  const s = [];
  let i = t.parentElement;
  for (; i; )
    (!e || i.matches(e)) && s.push(i), i = i.parentElement;
  return s;
}
function fe(t, e, s) {
  {
    const i = window.getComputedStyle(t, null);
    return t[e === "width" ? "offsetWidth" : "offsetHeight"] + parseFloat(i.getPropertyValue(e === "width" ? "margin-right" : "margin-top")) + parseFloat(i.getPropertyValue(e === "width" ? "margin-left" : "margin-bottom"));
  }
}
function H(t) {
  return (Array.isArray(t) ? t : [t]).filter((e) => !!e);
}
function Be(t, e = "") {
  const s = globalThis.trustedTypes;
  typeof s < "u" ? t.innerHTML = s.createPolicy("html", { createHTML: (i) => i }).createHTML(e) : t.innerHTML = e;
}
let ee;
function Fe() {
  return typeof window > "u" ? { touch: !1 } : {
    touch: "ontouchstart" in window || navigator.maxTouchPoints > 0
  };
}
function Se() {
  return ee || (ee = Fe()), ee;
}
let te;
function Ne({ userAgent: t } = {}) {
  if (typeof window > "u")
    return { ios: !1, android: !1 };
  const e = Se(), s = navigator.platform, i = t || navigator.userAgent, n = { ios: !1, android: !1 }, r = /(Android);?[\s/]+([\d.]+)?/.test(i), d = /(iPhone\sOS|iOS|iPod)/.test(i), a = /iPad/.test(i), l = s === "MacIntel" && e.touch && navigator.maxTouchPoints > 1, f = a || l;
  return r && !(s === "Win32") && (n.os = "android", n.android = !0), (f || d) && (n.os = "ios", n.ios = !0), n;
}
function Te(t = {}) {
  return te || (te = Ne(t)), te;
}
let se;
function He() {
  if (typeof window > "u")
    return { isSafari: !1, isWebView: !1, need3dFix: !1 };
  const t = Te(), e = navigator.userAgent, s = e.toLowerCase(), i = s.includes("safari") && !s.includes("chrome") && !s.includes("android"), n = /(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(e), r = i || n && t.ios;
  return { isSafari: i, isWebView: n, need3dFix: r };
}
function be() {
  return se || (se = He()), se;
}
const re = (t, e) => {
  if (!t || t.destroyed || !t.params || !t.params.lazyPreload)
    return;
  const s = () => t.isElement ? "swiper-slide" : `.${t.params.slideClass}`, i = e.closest(s());
  if (i) {
    let n = i.querySelector(`.${t.params.lazyPreloaderClass}`);
    !n && t.isElement && (i.shadowRoot ? n = i.shadowRoot.querySelector(`.${t.params.lazyPreloaderClass}`) : requestAnimationFrame(() => {
      if (i.shadowRoot) {
        const r = i.shadowRoot.querySelector(`.${t.params.lazyPreloaderClass}`);
        r && !r.lazyPreloaderManaged && r.remove();
      }
    })), n && !n.lazyPreloaderManaged && n.remove();
  }
}, ie = (t, e) => {
  if (!t.slides[e])
    return;
  const s = t.slides[e].querySelector('[loading="lazy"]');
  s && s.removeAttribute("loading");
}, ye = (t) => {
  if (!t || t.destroyed || !t.params || !t.params.lazyPreload)
    return;
  let e = t.params.lazyPreloadPrevNext;
  const s = t.slides.length;
  if (!s || !e || e < 0)
    return;
  e = Math.min(e, s);
  const i = t.params.slidesPerView === "auto" ? t.slidesPerViewDynamic() : Math.ceil(t.params.slidesPerView), n = t.activeIndex;
  if (t.params.grid && (t.params.grid.rows ?? 1) > 1) {
    const d = n, a = [d - e];
    a.push(...Array.from({ length: e }).map((l, f) => d + i + f)), t.slides.forEach((l, f) => {
      l.column !== void 0 && a.includes(l.column) && ie(t, f);
    });
    return;
  }
  const r = n + i - 1;
  if (t.params.rewind || t.params.loop)
    for (let d = n - e; d <= r + e; d += 1) {
      const a = (d % s + s) % s;
      (a < n || a > r) && ie(t, a);
    }
  else
    for (let d = Math.max(n - e, 0); d <= Math.min(r + e, s - 1); d += 1)
      d !== n && (d > r || d < n) && ie(t, d);
};
function Re(t, e = "window", s) {
  if (!t || e === "container" && !s)
    return;
  let i = !1;
  const n = e === "window" ? window.innerHeight : s.clientHeight, r = Object.keys(t).map((d) => {
    if (typeof d == "string" && d.indexOf("@") === 0) {
      const a = parseFloat(d.substr(1));
      return { value: n * a, point: d };
    }
    return { value: d, point: d };
  });
  r.sort((d, a) => parseInt(String(d.value), 10) - parseInt(String(a.value), 10));
  for (let d = 0; d < r.length; d += 1) {
    const { point: a, value: l } = r[d];
    e === "window" ? window.matchMedia(`(min-width: ${l}px)`).matches && (i = a) : l <= s.clientWidth && (i = a);
  }
  return i || "max";
}
const ue = (t, e) => !!(t.grid && e.grid && e.grid.rows > 1);
function $e() {
  const t = this, { realIndex: e, initialized: s, params: i, el: n } = t, r = i.breakpoints;
  if (!r || r && Object.keys(r).length === 0)
    return;
  const d = i.breakpointsBase === "window" || !i.breakpointsBase ? i.breakpointsBase : "container", a = ["window", "container"].includes(i.breakpointsBase) || !i.breakpointsBase ? t.el : document.querySelector(i.breakpointsBase), l = t.getBreakpoint(r, d, a);
  if (!l || t.currentBreakpoint === l)
    return;
  const f = r, c = (l in f ? f[l] : void 0) || t.originalParams, h = ue(t, i), g = ue(t, c), u = t.params.grabCursor, p = c.grabCursor, x = i.enabled;
  h && !g ? (n.classList.remove(`${i.containerModifierClass}grid`, `${i.containerModifierClass}grid-column`), t.emitContainerClasses()) : !h && g && (n.classList.add(`${i.containerModifierClass}grid`), (c.grid.fill && c.grid.fill === "column" || !c.grid.fill && i.grid.fill === "column") && n.classList.add(`${i.containerModifierClass}grid-column`), t.emitContainerClasses()), u && !p ? t.unsetGrabCursor() : !u && p && t.setGrabCursor();
  const w = (E, I) => E[I];
  ["navigation", "pagination", "scrollbar"].forEach((E) => {
    const I = w(c, E);
    if (typeof I > "u")
      return;
    const z = w(i, E), F = typeof z == "object" && z !== null && z.enabled, v = typeof I == "object" && I !== null && I.enabled, y = t[E];
    F && !v && y?.disable?.(), !F && v && y?.enable?.();
  });
  const S = c.direction && c.direction !== i.direction, b = i.loop && (c.slidesPerView !== i.slidesPerView || S), m = i.loop;
  S && s && t.changeDirection(), _(t.params, c);
  const T = t.params.enabled, P = t.params.loop;
  Object.assign(t, {
    allowTouchMove: t.params.allowTouchMove,
    allowSlideNext: t.params.allowSlideNext,
    allowSlidePrev: t.params.allowSlidePrev
  }), x && !T ? t.disable() : !x && T && t.enable(), t.currentBreakpoint = l, t.emit("_beforeBreakpoint", c), s && (b ? (t.loopDestroy(), t.updateSlides(), t.loopCreate(e)) : !m && P ? (t.updateSlides(), t.loopCreate(e)) : m && !P && t.loopDestroy()), t.emit("breakpoint", c);
}
var We = { setBreakpoint: $e, getBreakpoint: Re };
function je() {
  const t = this, { isLocked: e, params: s } = t, { slidesOffsetBefore: i } = s;
  if (i) {
    const n = t.slides.length - 1, r = t.slidesGrid[n] + t.slidesSizesGrid[n] + i * 2;
    t.isLocked = t.size > r;
  } else
    t.isLocked = t.snapGrid.length === 1;
  s.allowSlideNext === !0 && (t.allowSlideNext = !t.isLocked), s.allowSlidePrev === !0 && (t.allowSlidePrev = !t.isLocked), e && e !== t.isLocked && (t.isEnd = !1), e !== t.isLocked && t.emit(t.isLocked ? "lock" : "unlock");
}
var qe = { checkOverflow: je };
function Ye(t, e) {
  const s = [];
  return t.forEach((i) => {
    typeof i == "object" ? Object.keys(i).forEach((n) => {
      i[n] && s.push(e + n);
    }) : typeof i == "string" && s.push(e + i);
  }), s;
}
function Xe() {
  const t = this, { classNames: e, params: s, rtl: i, el: n, device: r } = t, d = Ye([
    "initialized",
    s.direction,
    { "free-mode": t.params.freeMode && s.freeMode.enabled },
    { autoheight: s.autoHeight },
    { rtl: i },
    { grid: s.grid && s.grid.rows > 1 },
    { "grid-column": s.grid && s.grid.rows > 1 && s.grid.fill === "column" },
    { android: r.android },
    { ios: r.ios },
    { "css-mode": s.cssMode },
    { centered: s.cssMode && s.centeredSlides },
    { "watch-progress": s.watchSlidesProgress }
  ], s.containerModifierClass);
  e.push(...d), n.classList.add(...e), t.emitContainerClasses();
}
function Ue() {
  const t = this, { el: e, classNames: s } = t;
  !e || typeof e == "string" || (e.classList.remove(...s), t.emitContainerClasses());
}
var Ke = { addClasses: Xe, removeClasses: Ue };
const xe = {
  init: !0,
  direction: "horizontal",
  oneWayMovement: !1,
  swiperElementNodeName: "SWIPER-CONTAINER",
  touchEventsTarget: "wrapper",
  initialSlide: 0,
  speed: 300,
  cssMode: !1,
  updateOnWindowResize: !0,
  resizeObserver: !0,
  nested: !1,
  createElements: !1,
  eventsPrefix: "swiper",
  enabled: !0,
  focusableElements: "input, select, option, textarea, button, video, label",
  // Overrides
  width: null,
  height: null,
  //
  preventInteractionOnTransition: !1,
  // ssr
  userAgent: null,
  url: null,
  // To support iOS's swipe-to-go-back gesture (when being used in-app).
  edgeSwipeDetection: !1,
  edgeSwipeThreshold: 20,
  // Autoheight
  autoHeight: !1,
  // Set wrapper width
  setWrapperSize: !1,
  // Virtual Translate
  virtualTranslate: !1,
  // Effects
  effect: "slide",
  // Breakpoints
  breakpoints: void 0,
  breakpointsBase: "window",
  // Slides grid
  spaceBetween: 0,
  slidesPerView: 1,
  slidesPerGroup: 1,
  slidesPerGroupSkip: 0,
  slidesPerGroupAuto: !1,
  centeredSlides: !1,
  centeredSlidesBounds: !1,
  slidesOffsetBefore: 0,
  slidesOffsetAfter: 0,
  normalizeSlideIndex: !0,
  centerInsufficientSlides: !1,
  snapToSlideEdge: !1,
  // Disable swiper and hide navigation when container not overflow
  watchOverflow: !0,
  // Round length
  roundLengths: !1,
  // Touches
  touchRatio: 1,
  touchAngle: 45,
  simulateTouch: !0,
  shortSwipes: !0,
  longSwipes: !0,
  longSwipesRatio: 0.5,
  longSwipesMs: 300,
  followFinger: !0,
  allowTouchMove: !0,
  threshold: 5,
  touchMoveStopPropagation: !1,
  touchStartPreventDefault: !0,
  touchStartForcePreventDefault: !1,
  touchReleaseOnEdges: !1,
  // Unique Navigation Elements
  uniqueNavElements: !0,
  // Resistance
  resistance: !0,
  resistanceRatio: 0.85,
  // Progress
  watchSlidesProgress: !1,
  // Cursor
  grabCursor: !1,
  // Clicks
  preventClicks: !0,
  preventClicksPropagation: !0,
  slideToClickedSlide: !1,
  // loop
  loop: !1,
  loopAddBlankSlides: !0,
  loopAdditionalSlides: 0,
  loopPreventsSliding: !0,
  // rewind
  rewind: !1,
  // Swiping/no swiping
  allowSlidePrev: !0,
  allowSlideNext: !0,
  swipeHandler: null,
  noSwiping: !0,
  noSwipingClass: "swiper-no-swiping",
  noSwipingSelector: null,
  // Passive Listeners
  passiveListeners: !0,
  maxBackfaceHiddenSlides: 10,
  // NS
  containerModifierClass: "swiper-",
  slideClass: "swiper-slide",
  slideBlankClass: "swiper-slide-blank",
  slideActiveClass: "swiper-slide-active",
  slideVisibleClass: "swiper-slide-visible",
  slideFullyVisibleClass: "swiper-slide-fully-visible",
  slideNextClass: "swiper-slide-next",
  slidePrevClass: "swiper-slide-prev",
  wrapperClass: "swiper-wrapper",
  lazyPreload: !0,
  lazyPreloaderClass: "swiper-lazy-preloader",
  lazyPreloadPrevNext: 0,
  // Callbacks
  runCallbacksOnInit: !0,
  // Internals
  _emitClasses: !1
};
var Ze = {
  on(t, e, s) {
    const i = this;
    if (!i.eventsListeners || i.destroyed || typeof e != "function")
      return i;
    const n = s ? "unshift" : "push";
    return t.split(" ").forEach((r) => {
      i.eventsListeners[r] || (i.eventsListeners[r] = []), i.eventsListeners[r][n](e);
    }), i;
  },
  once(t, e, s) {
    const i = this;
    if (!i.eventsListeners || i.destroyed || typeof e != "function")
      return i;
    const n = function(...d) {
      i.off(t, n), n.__emitterProxy && delete n.__emitterProxy, e.apply(i, d);
    };
    return n.__emitterProxy = e, i.on(t, n, s);
  },
  onAny(t, e) {
    const s = this;
    if (!s.eventsListeners || s.destroyed || typeof t != "function")
      return s;
    const i = e ? "unshift" : "push";
    return s.eventsAnyListeners.indexOf(t) < 0 && s.eventsAnyListeners[i](t), s;
  },
  offAny(t) {
    const e = this;
    if (!e.eventsListeners || e.destroyed || !e.eventsAnyListeners)
      return e;
    const s = e.eventsAnyListeners.indexOf(t);
    return s >= 0 && e.eventsAnyListeners.splice(s, 1), e;
  },
  off(t, e) {
    const s = this;
    return !s.eventsListeners || s.destroyed || !s.eventsListeners || t.split(" ").forEach((i) => {
      typeof e > "u" ? s.eventsListeners[i] = [] : s.eventsListeners[i] && s.eventsListeners[i].forEach((n, r) => {
        (n === e || n.__emitterProxy && n.__emitterProxy === e) && s.eventsListeners[i].splice(r, 1);
      });
    }), s;
  },
  emit(...t) {
    const e = this;
    if (!e.eventsListeners || e.destroyed || !e.eventsListeners)
      return e;
    let s, i, n;
    if (typeof t[0] == "string" || Array.isArray(t[0]))
      s = t[0], i = t.slice(1, t.length), n = e;
    else {
      const d = t[0];
      s = d.events, i = d.data ?? [], n = d.context || e;
    }
    return i.unshift(n), (Array.isArray(s) ? s : s.split(" ")).forEach((d) => {
      e.eventsAnyListeners && e.eventsAnyListeners.length && e.eventsAnyListeners.forEach((a) => {
        a.apply(n, [d, ...i]);
      }), e.eventsListeners && e.eventsListeners[d] && e.eventsListeners[d].forEach((a) => {
        a.apply(n, i);
      });
    }), e;
  }
};
function Je(t) {
  const e = this;
  e.destroyed || e.enabled && (e.allowClick || (e.params.preventClicks && t.preventDefault(), e.params.preventClicksPropagation && e.animating && (t.stopPropagation(), t.stopImmediatePropagation())));
}
function Qe() {
  const t = this;
  t.destroyed || t.documentTouchHandlerProceeded || (t.documentTouchHandlerProceeded = !0, t.params.touchReleaseOnEdges && (t.el.style.touchAction = "auto"));
}
function et(t) {
  const e = this;
  e.destroyed || (re(e, t.target), !(t.type === "error" || e.params.cssMode || e.params.slidesPerView !== "auto" && !e.params.autoHeight) && e.update());
}
function tt() {
  const t = this, { params: e, el: s } = t;
  if (s && s.offsetWidth === 0)
    return;
  const { wrapperEl: i } = t, n = e.cssMode && i ? i.style.scrollSnapType : "none";
  n !== "none" && (i.style.scrollSnapType = "none", requestAnimationFrame(() => {
    t.destroyed || (i.style.scrollSnapType = n);
  })), e.breakpoints && t.setBreakpoint();
  const { allowSlideNext: r, allowSlidePrev: d, snapGrid: a } = t, l = t.virtual && t.params.virtual?.enabled;
  t.allowSlideNext = !0, t.allowSlidePrev = !0, t.updateSize(), t.updateSlides(), t.updateSlidesClasses();
  const f = l && e.loop;
  if ((e.slidesPerView === "auto" || e.slidesPerView > 1) && t.isEnd && !t.isBeginning && !t.params.centeredSlides && !f) {
    const o = l ? t.virtual.slides.length : t.slides.length;
    t.slideTo(o - 1, 0, !1, !0);
  } else
    t.params.loop && !l ? t.slideToLoop(t.realIndex, 0, !1, !0) : t.slideTo(t.activeIndex, 0, !1, !0);
  if (e.cssMode && t.onScroll && t.onScroll(), t.autoplay && t.autoplay.running && t.autoplay.paused) {
    const o = t.autoplay;
    clearTimeout(o.resizeTimeout), o.resizeTimeout = setTimeout(() => {
      t.autoplay && t.autoplay.running && t.autoplay.paused && t.autoplay.resume();
    }, 500);
  }
  t.allowSlidePrev = d, t.allowSlideNext = r, t.params.watchOverflow && a !== t.snapGrid && t.checkOverflow();
}
function st(t) {
  let e, s;
  const i = t.el;
  return typeof t.params.width < "u" && t.params.width !== null ? e = t.params.width : e = i.clientWidth, typeof t.params.height < "u" && t.params.height !== null ? s = t.params.height : s = i.clientHeight, e === 0 && t.isHorizontal() || s === 0 && t.isVertical() ? null : (e = e - parseInt(R(i, "padding-left") || "0", 10) - parseInt(R(i, "padding-right") || "0", 10), s = s - parseInt(R(i, "padding-top") || "0", 10) - parseInt(R(i, "padding-bottom") || "0", 10), Number.isNaN(e) && (e = 0), Number.isNaN(s) && (s = 0), { width: e, height: s });
}
function Ee(t) {
  const e = we(t.el), [s, i, n] = t.isHorizontal() ? ["width", "left", "right"] : ["height", "top", "bottom"];
  let r = parseFloat(e.getPropertyValue(s));
  if (e.getPropertyValue("box-sizing") === "border-box")
    for (const d of [i, n])
      r -= parseFloat(e.getPropertyValue(`padding-${d}`) || "0") + parseFloat(e.getPropertyValue(`border-${d}-width`) || "0");
  return Number.isNaN(r) ? 0 : r;
}
function Pe(t) {
  const { params: e } = t;
  return !!e.updateOnWindowResize && !!e.resizeObserver && typeof window.ResizeObserver < "u" && !(Math.abs(Ee(t) - t._contentBoxSize) < 0.01);
}
function it() {
  const t = this, e = st(t);
  if (!e)
    return;
  const { width: s, height: i } = e;
  Object.assign(t, {
    width: s,
    height: i,
    size: t.isHorizontal() ? s : i,
    _contentBoxSize: Ee(t)
  });
}
function nt() {
  const t = this;
  if (t.destroyed)
    return;
  const { wrapperEl: e, rtlTranslate: s, enabled: i } = t;
  if (!i || Pe(t))
    return;
  t.previousTranslate = t.translate, t.isHorizontal() ? t.translate = -e.scrollLeft : t.translate = -e.scrollTop, t.translate === 0 && (t.translate = 0), t.updateActiveIndex(), t.updateSlidesClasses();
  let n;
  const r = t.maxTranslate() - t.minTranslate();
  r === 0 ? n = 0 : n = (t.translate - t.minTranslate()) / r, n !== t.progress && t.updateProgress(s ? -t.translate : t.translate), t.emit("setTranslate", t.translate, !1);
}
function rt(t) {
  const e = this;
  if (e.destroyed)
    return;
  const s = e.touchEventsData;
  let i = t.originalEvent ?? t;
  if (i.type === "touchend" || i.type === "touchcancel") {
    const T = [...i.changedTouches].find((P) => P.identifier === s.touchId);
    if (!T || T.identifier !== s.touchId)
      return;
  } else if (s.touchId !== null || i.pointerId !== s.pointerId)
    return;
  if (["pointercancel", "pointerout", "pointerleave", "contextmenu"].includes(i.type) && !(["pointercancel", "contextmenu"].includes(i.type) && (e.browser.isSafari || e.browser.isWebView)))
    return;
  s.pointerId = null, s.touchId = null, s.startEventPath = void 0, s.lastMoveEvent = void 0;
  const { params: r, touches: d, rtlTranslate: a, slidesGrid: l, enabled: f } = e;
  if (!f || !r.simulateTouch && i.pointerType === "mouse")
    return;
  if (s.allowTouchCallbacks && e.emit("touchEnd", i), s.allowTouchCallbacks = !1, !s.isTouched) {
    s.isMoved && r.grabCursor && e.setGrabCursor(!1), s.isMoved = !1, s.startMoving = !1;
    return;
  }
  r.grabCursor && s.isMoved && s.isTouched && (e.allowSlideNext === !0 || e.allowSlidePrev === !0) && e.setGrabCursor(!1);
  const o = Z(), c = o - s.touchStartTime;
  if (e.allowClick) {
    const m = i.path ?? (i.composedPath && i.composedPath());
    e.updateClickedSlide(m && m[0], m), e.emit("tap click", i), c < 300 && o - s.lastClickTime < 300 && e.emit("doubleTap doubleClick", i);
  }
  if (s.lastClickTime = Z(), ve(() => {
    e.destroyed || (e.allowClick = !0);
  }), !s.isTouched || !s.isMoved || !e.swipeDirection || d.diff === 0 && !s.loopSwapReset || s.currentTranslate === s.startTranslate && !s.loopSwapReset) {
    s.isTouched = !1, s.isMoved = !1, s.startMoving = !1;
    return;
  }
  s.isTouched = !1, s.isMoved = !1, s.startMoving = !1;
  let h;
  if (r.followFinger ? h = a ? e.translate : -e.translate : h = -(s.currentTranslate ?? 0), r.cssMode)
    return;
  if (r.freeMode && r.freeMode.enabled) {
    e.freeMode.onTouchEnd({ currentPos: h });
    return;
  }
  const g = h >= -e.maxTranslate() && !e.params.loop;
  let u = 0, p = e.slidesSizesGrid[0];
  for (let m = 0; m < l.length; m += m < r.slidesPerGroupSkip ? 1 : r.slidesPerGroup) {
    const T = m < r.slidesPerGroupSkip - 1 ? 1 : r.slidesPerGroup;
    typeof l[m + T] < "u" ? (g || h >= l[m] && h < l[m + T]) && (u = m, p = l[m + T] - l[m]) : (g || h >= l[m]) && (u = m, p = l[l.length - 1] - l[l.length - 2]);
  }
  let x = null, w = null;
  r.rewind && (e.isBeginning ? w = r.virtual?.enabled && e.virtual ? e.virtual.slides.length - 1 : e.slides.length - 1 : e.isEnd && (x = 0));
  const S = (h - l[u]) / p, b = u < r.slidesPerGroupSkip - 1 ? 1 : r.slidesPerGroup;
  if (c > r.longSwipesMs) {
    if (!r.longSwipes) {
      e.slideTo(e.activeIndex);
      return;
    }
    e.swipeDirection === "next" && (S >= r.longSwipesRatio ? e.slideTo(r.rewind && e.isEnd ? x : u + b) : e.slideTo(u)), e.swipeDirection === "prev" && (S > 1 - r.longSwipesRatio ? e.slideTo(u + b) : w !== null && S < 0 && Math.abs(S) > r.longSwipesRatio ? e.slideTo(w) : e.slideTo(u));
  } else {
    if (!r.shortSwipes) {
      e.slideTo(e.activeIndex);
      return;
    }
    e.navigation && (i.target === e.navigation.nextEl || i.target === e.navigation.prevEl) ? i.target === e.navigation.nextEl ? e.slideTo(u + b) : e.slideTo(u) : (e.swipeDirection === "next" && e.slideTo(x !== null ? x : u + b), e.swipeDirection === "prev" && e.slideTo(w !== null ? w : u));
  }
}
function at(t) {
  const e = this;
  if (e.destroyed)
    return;
  const s = e.touchEventsData, { params: i, touches: n, rtlTranslate: r, enabled: d } = e;
  if (!d || !i.simulateTouch && t.pointerType === "mouse")
    return;
  const a = t, l = a.originalEvent ?? a;
  if (l.type === "pointermove" && (s.touchId !== null || l.pointerId !== s.pointerId))
    return;
  let f;
  if (l.type === "touchmove") {
    const E = [...l.changedTouches].find((I) => I.identifier === s.touchId);
    if (!E || E.identifier !== s.touchId)
      return;
    f = E;
  } else
    f = l;
  if (!s.isTouched) {
    s.startMoving && s.isScrolling && e.emit("touchMoveOpposite", l);
    return;
  }
  if (s.lastMoveEvent === l)
    return;
  s.lastMoveEvent = l;
  for (const P of s.startEventPath ?? []) {
    if (P === e.el)
      break;
    const E = P.swiper;
    E && E !== e && !E.destroyed && E.params.nested && E.touchEventsData.isTouched && E.onTouchMove(t);
  }
  const o = f.pageX, c = f.pageY;
  if (l.preventedByNestedSwiper) {
    n.startX = o, n.startY = c;
    return;
  }
  if (!e.allowTouchMove) {
    l.target.matches(s.focusableElements) || (e.allowClick = !1), s.isTouched && (Object.assign(n, {
      startX: o,
      startY: c,
      currentX: o,
      currentY: c
    }), s.touchStartTime = Z());
    return;
  }
  if (i.touchReleaseOnEdges && !i.loop)
    if (e.isVertical()) {
      if (c < n.startY && e.translate <= e.maxTranslate() || c > n.startY && e.translate >= e.minTranslate()) {
        s.isTouched = !1, s.isMoved = !1;
        return;
      }
    } else {
      if (r && (o > n.startX && -e.translate <= e.maxTranslate() || o < n.startX && -e.translate >= e.minTranslate()))
        return;
      if (!r && (o < n.startX && e.translate <= e.maxTranslate() || o > n.startX && e.translate >= e.minTranslate()))
        return;
    }
  if (document.activeElement && document.activeElement.matches(s.focusableElements) && document.activeElement !== l.target && l.pointerType !== "mouse" && document.activeElement.blur(), document.activeElement && l.target === document.activeElement && l.target.matches(s.focusableElements)) {
    s.isMoved = !0, e.allowClick = !1;
    return;
  }
  s.allowTouchCallbacks && e.emit("touchMove", l), n.previousX = n.currentX, n.previousY = n.currentY, n.currentX = o, n.currentY = c;
  const h = n.currentX - n.startX, g = n.currentY - n.startY;
  if (e.params.threshold && Math.sqrt(h ** 2 + g ** 2) < e.params.threshold)
    return;
  if (typeof s.isScrolling > "u") {
    let P;
    e.isHorizontal() && n.currentY === n.startY || e.isVertical() && n.currentX === n.startX ? s.isScrolling = !1 : h * h + g * g >= 25 && (P = Math.atan2(Math.abs(g), Math.abs(h)) * 180 / Math.PI, s.isScrolling = e.isHorizontal() ? P > i.touchAngle : 90 - P > i.touchAngle);
  }
  if (s.isScrolling && e.emit("touchMoveOpposite", l), typeof s.startMoving > "u" && (n.currentX !== n.startX || n.currentY !== n.startY) && (s.startMoving = !0), s.isScrolling || l.type === "touchmove" && s.preventTouchMoveFromPointerMove) {
    s.isTouched = !1;
    return;
  }
  if (!s.startMoving)
    return;
  e.allowClick = !1, !i.cssMode && l.cancelable && l.preventDefault(), i.touchMoveStopPropagation && !i.nested && l.stopPropagation();
  let u = e.isHorizontal() ? h : g, p = e.isHorizontal() ? n.currentX - n.previousX : n.currentY - n.previousY;
  i.oneWayMovement && (u = Math.abs(u) * (r ? 1 : -1), p = Math.abs(p) * (r ? 1 : -1)), n.diff = u, u *= i.touchRatio, r && (u = -u, p = -p);
  const x = e.touchesDirection;
  e.swipeDirection = u > 0 ? "prev" : "next", e.touchesDirection = p > 0 ? "prev" : "next";
  const w = e.params.loop && !i.cssMode, S = e.touchesDirection === "next" && e.allowSlideNext || e.touchesDirection === "prev" && e.allowSlidePrev;
  if (!s.isMoved) {
    if (w && S && e.loopFix({ direction: e.swipeDirection }), s.startTranslate = e.getTranslate(), e.setTransition(0), e.animating) {
      const P = new window.CustomEvent("transitionend", {
        bubbles: !0,
        cancelable: !0,
        detail: {
          bySwiperTouchMove: !0
        }
      });
      e.wrapperEl.dispatchEvent(P);
    }
    s.allowMomentumBounce = !1, i.grabCursor && (e.allowSlideNext === !0 || e.allowSlidePrev === !0) && e.setGrabCursor(!0), e.emit("sliderFirstMove", l);
  }
  if ((/* @__PURE__ */ new Date()).getTime(), i._loopSwapReset !== !1 && s.isMoved && s.allowThresholdMove && x !== e.touchesDirection && w && S && Math.abs(u) >= 1) {
    Object.assign(n, {
      startX: o,
      startY: c,
      currentX: o,
      currentY: c,
      startTranslate: s.currentTranslate
    }), s.loopSwapReset = !0, s.startTranslate = s.currentTranslate;
    return;
  }
  e.emit("sliderMove", l), s.isMoved = !0;
  const b = s.startTranslate ?? 0;
  s.currentTranslate = u + b;
  let m = !0, T = i.resistanceRatio;
  if (i.touchReleaseOnEdges && (T = 0), u > 0 ? (w && S && s.allowThresholdMove && s.currentTranslate > (i.centeredSlides ? e.minTranslate() - e.slidesSizesGrid[e.activeIndex + 1] - (i.slidesPerView !== "auto" && e.slides.length - i.slidesPerView >= 2 ? e.slidesSizesGrid[e.activeIndex + 1] + e.params.spaceBetween : 0) - e.params.spaceBetween : e.minTranslate()) && e.loopFix({ direction: "prev", setTranslate: !0, activeSlideIndex: 0 }), s.currentTranslate > e.minTranslate() && (m = !1, i.resistance && (s.currentTranslate = e.minTranslate() - 1 + (-e.minTranslate() + b + u) ** T))) : u < 0 && (w && S && s.allowThresholdMove && s.currentTranslate < (i.centeredSlides ? e.maxTranslate() + e.slidesSizesGrid[e.slidesSizesGrid.length - 1] + e.params.spaceBetween + (i.slidesPerView !== "auto" && e.slides.length - i.slidesPerView >= 2 ? e.slidesSizesGrid[e.slidesSizesGrid.length - 1] + e.params.spaceBetween : 0) : e.maxTranslate()) && e.loopFix({
    direction: "next",
    setTranslate: !0,
    activeSlideIndex: e.slides.length - (i.slidesPerView === "auto" ? e.slidesPerViewDynamic() : Math.ceil(parseFloat(String(i.slidesPerView))))
  }), s.currentTranslate < e.maxTranslate() && (m = !1, i.resistance && (s.currentTranslate = e.maxTranslate() + 1 - (e.maxTranslate() - b - u) ** T))), m && (l.preventedByNestedSwiper = !0), !e.allowSlideNext && e.swipeDirection === "next" && (s.currentTranslate ?? 0) < b && (s.currentTranslate = b), !e.allowSlidePrev && e.swipeDirection === "prev" && (s.currentTranslate ?? 0) > b && (s.currentTranslate = b), !e.allowSlidePrev && !e.allowSlideNext && (s.currentTranslate = b), i.threshold > 0)
    if (Math.abs(u) > i.threshold || s.allowThresholdMove) {
      if (!s.allowThresholdMove) {
        s.allowThresholdMove = !0, n.startX = n.currentX, n.startY = n.currentY, s.currentTranslate = s.startTranslate, n.diff = e.isHorizontal() ? n.currentX - n.startX : n.currentY - n.startY;
        return;
      }
    } else {
      s.currentTranslate = s.startTranslate;
      return;
    }
  !i.followFinger || i.cssMode || ((i.freeMode && i.freeMode.enabled && e.freeMode || i.watchSlidesProgress) && (e.updateActiveIndex(), e.updateSlidesClasses()), i.freeMode && i.freeMode.enabled && e.freeMode && e.freeMode.onTouchMove(), e.updateProgress(s.currentTranslate), e.setTranslate(s.currentTranslate ?? 0));
}
function lt(t, e) {
  function s(i) {
    if (!i || i === document || i === window)
      return null;
    let n = i;
    n.assignedSlot && (n = n.assignedSlot);
    const r = n.closest(t);
    if (!r && !n.getRootNode)
      return null;
    const d = n.getRootNode();
    return r || s(d.host);
  }
  return s(e);
}
function pe(t, e, s) {
  const { params: i } = t, n = i.edgeSwipeDetection, r = i.edgeSwipeThreshold;
  return n && (s <= r || s >= window.innerWidth - r) ? n === "prevent" ? (e.preventDefault(), !0) : !1 : !0;
}
function ot(t) {
  const e = this;
  if (e.destroyed)
    return;
  const s = t.originalEvent ?? t, i = e.touchEventsData;
  if (s.type === "pointerdown") {
    const S = s;
    if (i.pointerId !== null && i.pointerId !== S.pointerId)
      return;
    i.pointerId = S.pointerId;
  } else s.type === "touchstart" && s.targetTouches.length === 1 && (i.touchId = s.targetTouches[0].identifier);
  if (s.type === "touchstart") {
    pe(e, s, s.targetTouches[0].pageX);
    return;
  }
  const { params: n, touches: r, enabled: d } = e;
  if (!d || !n.simulateTouch && s.pointerType === "mouse" || e.animating && n.preventInteractionOnTransition)
    return;
  !e.animating && n.cssMode && n.loop && e.loopFix();
  let a = s.target;
  if (n.touchEventsTarget === "wrapper" && !Ge(a, e.wrapperEl))
    return;
  const l = s;
  if (typeof l.which == "number" && l.which === 3 || typeof l.button == "number" && l.button > 0 || i.isTouched && i.isMoved)
    return;
  const f = !!n.noSwipingClass && n.noSwipingClass !== "", o = s.composedPath ? s.composedPath() : s.path;
  f && s.target && s.target.shadowRoot && o && (a = o[0]);
  const c = n.noSwipingSelector ? n.noSwipingSelector : `.${n.noSwipingClass}`, h = !!(s.target && s.target.shadowRoot);
  if (n.noSwiping && (h ? lt(c, a) : a.closest(c))) {
    e.allowClick = !0;
    return;
  }
  if (n.swipeHandler && typeof n.swipeHandler == "string" && !a.closest(n.swipeHandler))
    return;
  const g = s;
  r.currentX = g.pageX, r.currentY = g.pageY;
  const u = r.currentX, p = r.currentY;
  if (!pe(e, s, u))
    return;
  Object.assign(i, {
    isTouched: !0,
    isMoved: !1,
    allowTouchCallbacks: !0,
    isScrolling: void 0,
    startMoving: void 0
  }), r.startX = u, r.startY = p, i.touchStartTime = Z(), i.startEventPath = o, e.allowClick = !0, e.updateSize(), e.swipeDirection = void 0, n.threshold > 0 && (i.allowThresholdMove = !1);
  let x = !0;
  a.matches(i.focusableElements) && (x = !1, a.nodeName === "SELECT" && (i.isTouched = !1)), document.activeElement && document.activeElement.matches(i.focusableElements) && document.activeElement !== a && (g.pointerType === "mouse" || g.pointerType !== "mouse" && !a.matches(i.focusableElements)) && document.activeElement.blur();
  const w = x && e.allowTouchMove && n.touchStartPreventDefault;
  (n.touchStartForcePreventDefault || w) && !a.isContentEditable && s.preventDefault(), n.freeMode && n.freeMode.enabled && e.freeMode && e.animating && !n.cssMode && e.freeMode.onTouchStart(), e.emit("touchStart", s);
}
const Me = (t, e) => {
  const { params: s, el: i, wrapperEl: n, device: r } = t, d = !!s.nested, a = e === "on" ? "addEventListener" : "removeEventListener", l = e;
  if (!i || typeof i == "string")
    return;
  document[a]("touchstart", t.onDocumentTouchStart, {
    passive: !1,
    capture: d
  }), i[a]("touchstart", t.onTouchStart, { passive: !1 }), i[a]("pointerdown", t.onTouchStart, { passive: !1 }), document[a]("touchmove", t.onTouchMove, {
    passive: !1,
    capture: d
  }), document[a]("pointermove", t.onTouchMove, {
    passive: !1,
    capture: d
  }), document[a]("touchend", t.onTouchEnd, { passive: !0 }), document[a]("pointerup", t.onTouchEnd, { passive: !0 }), document[a]("pointercancel", t.onTouchEnd, { passive: !0 }), document[a]("touchcancel", t.onTouchEnd, { passive: !0 }), document[a]("pointerout", t.onTouchEnd, { passive: !0 }), document[a]("pointerleave", t.onTouchEnd, { passive: !0 }), document[a]("contextmenu", t.onTouchEnd, { passive: !0 }), (s.preventClicks || s.preventClicksPropagation) && i[a]("click", t.onClick, !0), s.cssMode && n[a]("scroll", t.onScroll);
  const f = (o) => {
    t[l](o, tt, !0);
  };
  s.updateOnWindowResize ? f(r.ios || r.android ? "resize orientationchange observerUpdate" : "resize observerUpdate") : f("observerUpdate"), s.lazyPreload && (i[a]("load", t.onLoad, { capture: !0 }), i[a]("error", t.onLoad, { capture: !0 }));
};
function dt() {
  const t = this, { params: e } = t;
  t.onTouchStart = ot.bind(t), t.onTouchMove = at.bind(t), t.onTouchEnd = rt.bind(t), t.onDocumentTouchStart = Qe.bind(t), e.cssMode && (t.onScroll = nt.bind(t)), t.onClick = Je.bind(t), t.onLoad = et.bind(t), Me(t, "on");
}
function ct() {
  Me(this, "off");
}
var ft = {
  attachEvents: dt,
  detachEvents: ct
};
function ut(t) {
  const e = this;
  if (!e.params.simulateTouch || e.params.watchOverflow && e.isLocked || e.params.cssMode)
    return;
  const s = e.params.touchEventsTarget === "container" ? e.el : e.wrapperEl;
  e.isElement && (e.__preventObserver__ = !0), s.style.cursor = "move", s.style.cursor = t ? "grabbing" : "grab", e.isElement && requestAnimationFrame(() => {
    e.__preventObserver__ = !1;
  });
}
function pt() {
  const t = this;
  t.params.watchOverflow && t.isLocked || t.params.cssMode || (t.isElement && (t.__preventObserver__ = !0), t[t.params.touchEventsTarget === "container" ? "el" : "wrapperEl"].style.cursor = "", t.isElement && requestAnimationFrame(() => {
    t.__preventObserver__ = !1;
  }));
}
var ht = {
  setGrabCursor: ut,
  unsetGrabCursor: pt
};
function mt(t, e) {
  const s = this, { params: i, slidesEl: n } = s;
  if (!i.loop || s.virtual && s.params.virtual?.enabled)
    return;
  const r = () => {
    N(n, `.${i.slideClass}, swiper-slide`).forEach((u, p) => {
      u.setAttribute("data-swiper-slide-index", String(p));
    });
  }, d = () => {
    const g = N(n, `.${i.slideBlankClass}`);
    g.forEach((u) => {
      u.remove();
    }), g.length > 0 && (s.recalcSlides(), s.updateSlides());
  }, a = s.grid && i.grid && i.grid.rows > 1;
  i.loopAddBlankSlides && (i.slidesPerGroup > 1 || a) && d();
  const l = i.slidesPerGroup * (a ? i.grid.rows : 1), f = s.slides.length % l !== 0, o = a && s.slides.length % i.grid.rows !== 0, c = (g) => {
    for (let u = 0; u < g; u += 1) {
      const p = s.isElement ? Q("swiper-slide", [i.slideBlankClass]) : Q("div", [i.slideClass, i.slideBlankClass]);
      s.slidesEl.append(p);
    }
  };
  if (f) {
    if (i.loopAddBlankSlides) {
      const g = l - s.slides.length % l;
      c(g), s.recalcSlides(), s.updateSlides();
    } else
      J("Swiper Loop Warning: The number of slides is not even to slidesPerGroup, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)");
    r();
  } else if (o) {
    if (i.loopAddBlankSlides) {
      const g = i.grid.rows - s.slides.length % i.grid.rows;
      c(g), s.recalcSlides(), s.updateSlides();
    } else
      J("Swiper Loop Warning: The number of slides is not even to grid.rows, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)");
    r();
  } else
    r();
  const h = i.centeredSlides || !!i.slidesOffsetBefore || !!i.slidesOffsetAfter;
  s.loopFix({
    slideRealIndex: t,
    direction: h ? void 0 : "next",
    initial: e
  });
}
function gt() {
  const t = this, { params: e, slidesEl: s } = t;
  if (!e.loop || !s || t.virtual && t.params.virtual?.enabled)
    return;
  t.recalcSlides();
  const i = [];
  t.slides.forEach((n) => {
    const r = n, d = typeof r.swiperSlideIndex > "u" ? Number(n.getAttribute("data-swiper-slide-index")) : r.swiperSlideIndex;
    i[d] = n;
  }), t.slides.forEach((n) => {
    n.removeAttribute("data-swiper-slide-index");
  }), i.forEach((n) => {
    s.append(n);
  }), t.recalcSlides(), t.slideTo(t.realIndex, 0);
}
function vt(t = {}) {
  const { slideRealIndex: e, slideTo: s = !0, direction: i, setTranslate: n, activeSlideIndex: r, initial: d, byController: a, byMousewheel: l } = t;
  let f = r;
  const o = this;
  if (!o.params.loop || o.params.watchOverflow && o.isLocked)
    return;
  o.emit("beforeLoopFix"), o.__loopFixInProgress__ = !0;
  const { slides: c, allowSlidePrev: h, allowSlideNext: g, slidesEl: u, params: p } = o, { centeredSlides: x, slidesOffsetBefore: w, slidesOffsetAfter: S, initialSlide: b } = p, m = x || !!w || !!S;
  if (o.allowSlidePrev = !0, o.allowSlideNext = !0, o.virtual && p.virtual?.enabled) {
    if (s) {
      const C = o.virtual.slides.length, k = o.virtual.slidesBefore ?? 0;
      !m && o.snapIndex === 0 ? o.slideTo(C, 0, !1, !0) : m && o.snapIndex < p.slidesPerView ? o.slideTo(C + o.snapIndex, 0, !1, !0) : o.snapIndex === o.snapGrid.length - 1 && o.slideTo(k, 0, !1, !0);
    }
    o.allowSlidePrev = h, o.allowSlideNext = g, o.__loopFixInProgress__ = !1, o.emit("loopFix");
    return;
  }
  let T = p.slidesPerView;
  T === "auto" ? T = o.slidesPerViewDynamic() : (T = Math.ceil(parseFloat(String(p.slidesPerView))), m && T % 2 === 0 && (T = T + 1));
  const P = p.slidesPerGroupAuto ? T : p.slidesPerGroup, E = (C) => (typeof C == "function" ? C.call(o) : C) || 0, I = o.slidesGrid.length > 1 ? (o.slidesGrid[o.slidesGrid.length - 1] - o.slidesGrid[0]) / (o.slidesGrid.length - 1) : o.size, z = I > 0 ? E(w) / I : 0, F = I > 0 ? E(S) / I : 0;
  let v = m ? Math.max(P, (x ? Math.ceil(T / 2) : 0) + Math.ceil(Math.max(z, F))) : P;
  v % P !== 0 && (v += P - v % P), v += p.loopAdditionalSlides, o.loopedSlides = v;
  const y = o.grid && p.grid && p.grid.rows > 1;
  c.length < T + v || o.params.effect === "cards" && c.length < T + v * 2 ? J("Swiper Loop Warning: The number of slides is not enough for loop mode, it will be disabled or not function properly. You need to add more slides (or make duplicates) or lower the values of slidesPerView and slidesPerGroup parameters") : y && p.grid.fill === "row" && J("Swiper Loop Warning: Loop mode is not compatible with grid.fill = `row`");
  const M = [], O = [], L = y ? Math.ceil(c.length / p.grid.rows) : c.length;
  v > (L - T) / 2 && (v = Math.max(P, Math.floor((L - T - 1) / 2 / P) * P), o.loopedSlides = v);
  const G = d && L - b < T && !m;
  let A = G ? b : o.activeIndex;
  typeof f > "u" ? f = o.getSlideIndex(c.find((C) => C.classList.contains(p.slideActiveClass))) : A = f;
  const U = i === "next" || !i, q = i === "prev" || !i;
  let $ = 0, D = 0;
  const W = (y ? c[f].column ?? 0 : f) + (m && typeof n > "u" ? (x ? -T / 2 + 0.5 : 0) - z : 0);
  if (W < v) {
    $ = Math.max(v - W, P);
    for (let C = 0; C < $; C += 1) {
      const k = C - Math.floor(C / L) * L;
      if (y) {
        const B = L - k - 1;
        for (let Y = c.length - 1; Y >= 0; Y -= 1)
          c[Y].column === B && M.push(Y);
      } else
        M.push(L - k - 1);
    }
  } else if (W + T > L - v) {
    D = Math.max(W - (L - v * 2), P), G && (D = Math.max(D, T - L + b + 1)), D = Math.max(D, Math.ceil(W + T - L));
    for (let C = 0; C < D; C += 1) {
      const k = C - Math.floor(C / L) * L;
      y ? c.forEach((B, Y) => {
        B.column === k && O.push(Y);
      }) : O.push(k);
    }
  }
  o.__preventObserver__ = !0, requestAnimationFrame(() => {
    o.__preventObserver__ = !1;
  });
  const oe = o.params.effect === "cards" && c.length < T + v * 2;
  oe && (O.includes(f) && O.splice(O.indexOf(f), 1), M.includes(f) && M.splice(M.indexOf(f), 1));
  const de = (C) => y || oe ? 0 : Math.floor(C.length / L) * L;
  if (q && M.slice(de(M)).forEach((C) => {
    const k = c[C];
    k.swiperLoopMoveDOM = !0, u.prepend(k), k.swiperLoopMoveDOM = !1;
  }), U && O.slice(de(O)).forEach((C) => {
    const k = c[C];
    k.swiperLoopMoveDOM = !0, u.append(k), k.swiperLoopMoveDOM = !1;
  }), o.recalcSlides(), p.slidesPerView === "auto" ? o.updateSlides() : y && (M.length > 0 && q || O.length > 0 && U) && o.slides.forEach((C, k) => {
    o.grid.updateSlide(k, C, o.slides);
  }), p.watchSlidesProgress && o.updateSlidesOffset(), s) {
    if (M.length > 0 && q) {
      if (typeof e > "u") {
        const C = o.slidesGrid[A], B = o.slidesGrid[A + $] - C;
        l ? o.setTranslate(o.translate - B) : (o.slideTo(A + Math.ceil($), 0, !1, !0), n && (o.touchEventsData.startTranslate = o.touchEventsData.startTranslate - B, o.touchEventsData.currentTranslate = o.touchEventsData.currentTranslate - B));
      } else if (n) {
        const C = y ? M.length / p.grid.rows : M.length;
        o.slideTo(o.activeIndex + C, 0, !1, !0), o.touchEventsData.currentTranslate = o.translate;
      }
    } else if (O.length > 0 && U)
      if (typeof e > "u") {
        const C = o.slidesGrid[A], B = o.slidesGrid[A - D] - C;
        l ? o.setTranslate(o.translate - B) : (o.slideTo(A - D, 0, !1, !0), n && (o.touchEventsData.startTranslate = o.touchEventsData.startTranslate - B, o.touchEventsData.currentTranslate = o.touchEventsData.currentTranslate - B));
      } else {
        const C = y ? O.length / p.grid.rows : O.length;
        o.slideTo(o.activeIndex - C, 0, !1, !0);
      }
  }
  o.allowSlidePrev = h, o.allowSlideNext = g;
  const j = o.controller?.control;
  if (j && !a) {
    const C = {
      slideRealIndex: e,
      direction: i,
      setTranslate: n,
      activeSlideIndex: f,
      byController: !0
    };
    Array.isArray(j) ? j.forEach((k) => {
      !k.destroyed && k.params.loop && k.loopFix({
        ...C,
        slideTo: k.params.slidesPerView === p.slidesPerView ? s : !1
      });
    }) : j instanceof o.constructor && j.params.loop && j.loopFix({
      ...C,
      slideTo: j.params.slidesPerView === p.slidesPerView ? s : !1
    });
  }
  o.__loopFixInProgress__ = !1, o.emit("loopFix");
}
var wt = {
  loopCreate: mt,
  loopFix: vt,
  loopDestroy: gt
};
function St(t, e) {
  return function(i = {}) {
    const n = Object.keys(i)[0], r = i[n];
    if (typeof r != "object" || r === null) {
      _(e, i);
      return;
    }
    if (t[n] === !0 && (t[n] = { enabled: !0 }), n === "navigation" && t[n] && t[n].enabled && !t[n].prevEl && !t[n].nextEl && (t[n].auto = !0), ["pagination", "scrollbar"].indexOf(n) >= 0 && t[n] && t[n].enabled && !t[n].el && (t[n].auto = !0), !(n in t && "enabled" in r)) {
      _(e, i);
      return;
    }
    typeof t[n] == "object" && !("enabled" in t[n]) && (t[n].enabled = !0), t[n] || (t[n] = { enabled: !1 }), _(e, i);
  };
}
const Tt = ({ swiper: t, extendParams: e, on: s }) => {
  const i = [], n = (a, l = {}) => {
    const f = window.MutationObserver || window.WebkitMutationObserver;
    if (!f)
      return;
    const o = new f((c) => {
      if (t.__preventObserver__)
        return;
      if (c.length === 1) {
        t.emit("observerUpdate", c[0]);
        return;
      }
      const h = function() {
        t.emit("observerUpdate", c[0]);
      };
      window.requestAnimationFrame ? window.requestAnimationFrame(h) : window.setTimeout(h, 0);
    });
    o.observe(a, {
      attributes: typeof l.attributes > "u" ? !0 : l.attributes,
      childList: t.isElement || (typeof l.childList > "u" ? !0 : l.childList),
      characterData: typeof l.characterData > "u" ? !0 : l.characterData
    }), i.push(o);
  }, r = () => {
    if (t.params.observer) {
      if (t.params.observeParents) {
        const a = De(t.hostEl);
        for (let l = 0; l < a.length; l += 1)
          n(a[l]);
      }
      n(t.hostEl, {
        childList: t.params.observeSlideChildren
      }), n(t.wrapperEl, { attributes: !1 });
    }
  }, d = () => {
    i.forEach((a) => {
      a.disconnect();
    }), i.splice(0, i.length);
  };
  e({
    observer: !1,
    observeParents: !1,
    observeSlideChildren: !1
  }), s("init", r), s("destroy", d);
}, bt = ({ swiper: t, on: e, emit: s }) => {
  let i = null, n = null;
  const r = () => {
    !t || t.destroyed || !t.initialized || (s("beforeResize"), s("resize"));
  }, d = () => {
    if (!t || t.destroyed || !t.initialized)
      return;
    let f = t.width, o = t.height;
    i = new ResizeObserver((c) => {
      n = window.requestAnimationFrame(() => {
        let h = f, g = o;
        c.forEach(({ contentBoxSize: u, contentRect: p, target: x }) => {
          if (x && x !== t.el)
            return;
          const w = Array.isArray(u) ? u[0] : u;
          h = p ? p.width : w.inlineSize, g = p ? p.height : w.blockSize;
        }), (h !== f || g !== o) && (f = h, o = g, r());
      });
    }), i.observe(t.el);
  }, a = () => {
    n && window.cancelAnimationFrame(n), i && i.unobserve && t.el && (i.unobserve(t.el), i = null);
  }, l = () => {
    !t || t.destroyed || !t.initialized || s("orientationchange");
  };
  e("init", () => {
    if (t.params.resizeObserver && typeof window.ResizeObserver < "u") {
      d();
      return;
    }
    window.addEventListener("resize", r), window.addEventListener("orientationchange", l);
  }), e("destroy", () => {
    a(), window.removeEventListener("resize", r), window.removeEventListener("orientationchange", l);
  });
};
function yt(t, e = !0, s) {
  const i = this, { enabled: n, params: r, animating: d } = i;
  if (!n || i.destroyed)
    return i;
  typeof t > "u" && (t = i.params.speed);
  let a = r.slidesPerGroup;
  r.slidesPerView === "auto" && r.slidesPerGroup === 1 && r.slidesPerGroupAuto && (a = Math.max(i.slidesPerViewDynamic("current", !0), 1));
  const l = i.activeIndex < r.slidesPerGroupSkip ? 1 : a, f = i.virtual && r.virtual?.enabled;
  if (r.loop) {
    if (d && !f && r.loopPreventsSliding)
      return !1;
    if (i.loopFix({ direction: "next" }), i._clientLeft = i.wrapperEl.clientLeft, i.activeIndex === i.slides.length - 1 && r.cssMode)
      return requestAnimationFrame(() => {
        i.slideTo(i.activeIndex + l, t, e, s);
      }), !0;
  }
  return r.rewind && i.isEnd ? i.slideTo(0, t, e, s) : i.slideTo(i.activeIndex + l, t, e, s);
}
function xt(t, e = !0, s) {
  const i = this, { params: n, snapGrid: r, slidesGrid: d, rtlTranslate: a, enabled: l, animating: f } = i;
  if (!l || i.destroyed)
    return i;
  typeof t > "u" && (t = i.params.speed);
  const o = i.virtual && n.virtual?.enabled;
  if (n.loop) {
    if (f && !o && n.loopPreventsSliding)
      return !1;
    i.loopFix({ direction: "prev" }), i._clientLeft = i.wrapperEl.clientLeft;
  }
  const c = a ? i.translate : -i.translate;
  function h(S) {
    return S < 0 ? -Math.floor(Math.abs(S)) : Math.floor(S);
  }
  const g = h(c), u = r.map((S) => h(S)), p = n.freeMode && n.freeMode.enabled;
  let x = r[u.indexOf(g) - 1];
  if (typeof x > "u" && (n.cssMode || p)) {
    let S;
    r.forEach((b, m) => {
      g >= b && (S = m);
    }), typeof S < "u" && (x = p ? r[S] : r[S > 0 ? S - 1 : S]);
  }
  let w = 0;
  if (typeof x < "u" && (w = d.indexOf(x), w < 0 && (w = i.activeIndex - 1), n.slidesPerView === "auto" && n.slidesPerGroup === 1 && n.slidesPerGroupAuto)) {
    const S = i.slidesPerViewDynamic("previous", !0) - 1;
    w = Math.max(i.activeIndex - Math.max(S, 1), 0);
  }
  if (n.rewind && i.isBeginning) {
    const S = i.params.virtual?.enabled && i.virtual ? i.virtual.slides.length - 1 : i.slides.length - 1;
    return i.slideTo(S, t, e, s);
  } else if (n.loop && i.activeIndex === 0 && n.cssMode)
    return requestAnimationFrame(() => {
      i.slideTo(w, t, e, s);
    }), !0;
  return i.slideTo(w, t, e, s);
}
function Et(t, e = !0, s) {
  const i = this;
  if (!i.destroyed)
    return typeof t > "u" && (t = i.params.speed), i.slideTo(i.activeIndex, t, e, s);
}
function Pt(t = 0, e, s = !0, i, n) {
  typeof t == "string" && (t = parseInt(t, 10));
  const r = this;
  let d = t;
  d < 0 && (d = 0);
  const { params: a, snapGrid: l, slidesGrid: f, previousIndex: o, activeIndex: c, rtlTranslate: h, wrapperEl: g, enabled: u } = r;
  if (!u && !i && !n || r.destroyed || r.animating && a.preventInteractionOnTransition)
    return !1;
  typeof e > "u" && (e = r.params.speed);
  const p = Math.min(r.params.slidesPerGroupSkip, d);
  let x = p + Math.floor((d - p) / r.params.slidesPerGroup);
  x >= l.length && (x = l.length - 1);
  const w = -l[x];
  if (a.normalizeSlideIndex)
    for (let E = 0; E < f.length; E += 1) {
      const I = -Math.floor(w * 100), z = Math.floor(f[E] * 100), F = Math.floor(f[E + 1] * 100);
      typeof f[E + 1] < "u" ? I >= z && I < F - (F - z) / 2 ? d = E : I >= z && I < F && (d = E + 1) : I >= z && (d = E);
    }
  if (r.initialized && d !== c && (!r.allowSlideNext && (h ? w > r.translate && w > r.minTranslate() : w < r.translate && w < r.minTranslate()) || !r.allowSlidePrev && w > r.translate && w > r.maxTranslate() && (c || 0) !== d))
    return !1;
  d !== (o || 0) && s && r.emit("beforeSlideChangeStart"), r.updateProgress(w);
  let S;
  d > c ? S = "next" : d < c ? S = "prev" : S = "reset";
  const b = r.virtual && r.params.virtual?.enabled;
  if (!(b && n) && (h && -w === r.translate || !h && w === r.translate))
    return r.updateActiveIndex(d), a.autoHeight && r.updateAutoHeight(), r.updateSlidesClasses(), a.effect !== "slide" && r.setTranslate(w), S !== "reset" && (r.transitionStart(s, S), r.transitionEnd(s, S)), !1;
  if (a.cssMode) {
    Pe(r) && r.updateActiveIndex(d);
    const E = r.isHorizontal(), I = h ? w : -w;
    return e === 0 ? (b && (r.wrapperEl.style.scrollSnapType = "none", r._immediateVirtual = !0), b && !r._cssModeVirtualInitialSet && (r.params.initialSlide ?? 0) > 0 ? (r._cssModeVirtualInitialSet = !0, requestAnimationFrame(() => {
      g[E ? "scrollLeft" : "scrollTop"] = I;
    })) : g[E ? "scrollLeft" : "scrollTop"] = I, b && requestAnimationFrame(() => {
      r.wrapperEl.style.scrollSnapType = "", r._immediateVirtual = !1;
    })) : g.scrollTo({
      [E ? "left" : "top"]: I,
      behavior: "smooth"
    }), !0;
  }
  const P = be().isSafari;
  return b && !n && P && r.isElement && r.virtual.update(!1, !1, d), r.setTransition(e), r.setTranslate(w), r.updateActiveIndex(d), r.updateSlidesClasses(), r.emit("beforeTransitionStart", e, i), r.transitionStart(s, S), e === 0 ? r.transitionEnd(s, S) : r.animating || (r.animating = !0, r.onSlideToWrapperTransitionEnd || (r.onSlideToWrapperTransitionEnd = function(I) {
    !r || r.destroyed || I.target === this && (r.wrapperEl.removeEventListener("transitionend", r.onSlideToWrapperTransitionEnd), r.onSlideToWrapperTransitionEnd = null, delete r.onSlideToWrapperTransitionEnd, r.transitionEnd(s, S));
  }), r.wrapperEl.addEventListener("transitionend", r.onSlideToWrapperTransitionEnd)), !0;
}
function Mt() {
  const t = this;
  if (t.destroyed)
    return;
  const { params: e, slidesEl: s, clickedSlide: i, clickedIndex: n } = t;
  if (i === void 0 || n === void 0)
    return;
  const r = e.slidesPerView === "auto" ? t.slidesPerViewDynamic() : e.slidesPerView;
  let d = t.getSlideIndexWhenGrid(n), a;
  const l = t.isElement ? "swiper-slide" : `.${e.slideClass}`, f = t.grid && t.params.grid && t.params.grid.rows > 1;
  if (e.loop) {
    if (t.animating)
      return;
    a = parseInt(i.getAttribute("data-swiper-slide-index"), 10), e.centeredSlides ? t.slideToLoop(a) : d > (f ? (t.slides.length - r) / 2 - (t.params.grid.rows - 1) : t.slides.length - r) ? (t.loopFix(), d = t.getSlideIndex(N(s, `${l}[data-swiper-slide-index="${a}"]`)[0]), ve(() => {
      t.slideTo(d);
    })) : t.slideTo(d);
  } else
    t.slideTo(d);
}
function Ct(t, e = !0, s, i = 0.5) {
  const n = this;
  if (n.destroyed)
    return;
  typeof t > "u" && (t = n.params.speed);
  let r = n.activeIndex;
  const d = Math.min(n.params.slidesPerGroupSkip, r), a = d + Math.floor((r - d) / n.params.slidesPerGroup), l = n.rtlTranslate ? n.translate : -n.translate;
  if (l >= n.snapGrid[a]) {
    const f = n.snapGrid[a], o = n.snapGrid[a + 1];
    l - f > (o - f) * i && (r += n.params.slidesPerGroup);
  } else {
    const f = n.snapGrid[a - 1], o = n.snapGrid[a];
    l - f <= (o - f) * i && (r -= n.params.slidesPerGroup);
  }
  return r = Math.max(r, 0), r = Math.min(r, n.slidesGrid.length - 1), n.slideTo(r, t, e, s);
}
function It(t = 0, e, s = !0, i) {
  typeof t == "string" && (t = parseInt(t, 10));
  const n = this;
  if (n.destroyed)
    return;
  typeof e > "u" && (e = n.params.speed);
  const r = n.grid && n.params.grid && n.params.grid.rows > 1;
  let d = t;
  if (n.params.loop)
    if (n.virtual && n.params.virtual?.enabled)
      d = d + (n.virtual.slidesBefore ?? 0);
    else {
      let a;
      if (r) {
        const p = d * n.params.grid.rows;
        a = n.slides.find((w) => Number(w.getAttribute("data-swiper-slide-index")) === p)?.column ?? 0;
      } else
        a = n.getSlideIndexByData(d);
      const l = r ? Math.ceil(n.slides.length / n.params.grid.rows) : n.slides.length, { centeredSlides: f, slidesOffsetBefore: o, slidesOffsetAfter: c } = n.params, h = f || !!o || !!c;
      let g;
      n.params.slidesPerView === "auto" ? g = n.slidesPerViewDynamic() : (g = Math.ceil(parseFloat(String(n.params.slidesPerView))), h && g % 2 === 0 && (g = g + 1));
      let u = l - a < g;
      if (f) {
        const p = Math.floor(g / 2);
        u = a < p || l - 1 - a < p;
      } else h && (u = u || a < Math.ceil(g / 2));
      if (i && h && n.params.slidesPerView !== "auto" && !r && (u = !1), u) {
        const p = h ? a < n.activeIndex ? "prev" : "next" : a - n.activeIndex - 1 < n.params.slidesPerView ? "next" : "prev";
        n.loopFix({
          direction: p,
          slideTo: !0,
          activeSlideIndex: p === "next" ? a + 1 : a - l + 1,
          slideRealIndex: p === "next" ? n.realIndex : void 0
        });
      }
      if (r) {
        const p = d * n.params.grid.rows;
        d = n.slides.find((w) => Number(w.getAttribute("data-swiper-slide-index")) === p)?.column ?? 0;
      } else
        d = n.getSlideIndexByData(d);
    }
  return requestAnimationFrame(() => {
    n.slideTo(d, e, s, i);
  }), n;
}
var Lt = {
  slideTo: Pt,
  slideToLoop: It,
  slideNext: yt,
  slidePrev: xt,
  slideReset: Et,
  slideToClosest: Ct,
  slideToClickedSlide: Mt
};
function zt(t, e) {
  const s = this;
  s.params.cssMode || (s.wrapperEl.style.transitionDuration = `${t}ms`, s.wrapperEl.style.transitionDelay = t === 0 ? "0ms" : ""), s.emit("setTransition", t, e);
}
function Ce({ swiper: t, runCallbacks: e, direction: s, step: i }) {
  const { activeIndex: n, previousIndex: r } = t;
  let d = s;
  d || (n > r ? d = "next" : n < r ? d = "prev" : d = "reset"), t.emit(`transition${i}`), e && d === "reset" ? t.emit(`slideResetTransition${i}`) : e && n !== r && (t.emit(`slideChangeTransition${i}`), d === "next" ? t.emit(`slideNextTransition${i}`) : t.emit(`slidePrevTransition${i}`));
}
function Ot(t = !0, e) {
  const s = this, { params: i } = s;
  s.animating = !1, !i.cssMode && (s.setTransition(0), Ce({ swiper: s, runCallbacks: t, direction: e, step: "End" }));
}
function kt(t = !0, e) {
  const s = this, { params: i } = s;
  i.cssMode || (i.autoHeight && s.updateAutoHeight(), Ce({ swiper: s, runCallbacks: t, direction: e, step: "Start" }));
}
var At = {
  setTransition: zt,
  transitionStart: kt,
  transitionEnd: Ot
};
function Gt(t = this.isHorizontal() ? "x" : "y") {
  const e = this, { params: s, rtlTranslate: i, translate: n, wrapperEl: r } = e;
  if (s.virtualTranslate)
    return i ? -n : n;
  if (s.cssMode)
    return n;
  let d = ze(r, t);
  return d += e.cssOverflowAdjustment(), i && (d = -d), d || 0;
}
function Vt() {
  return -this.snapGrid[this.snapGrid.length - 1];
}
function _t() {
  return -this.snapGrid[0];
}
function Dt(t, e) {
  const s = this, { rtlTranslate: i, params: n, wrapperEl: r, progress: d } = s;
  let a = 0, l = 0;
  const f = 0;
  s.isHorizontal() ? a = i ? -t : t : l = t, n.roundLengths && (a = Math.floor(a), l = Math.floor(l)), s.previousTranslate = s.translate, s.translate = s.isHorizontal() ? a : l, n.cssMode ? r[s.isHorizontal() ? "scrollLeft" : "scrollTop"] = s.isHorizontal() ? -a : -l : n.virtualTranslate || (s.isHorizontal() ? a -= s.cssOverflowAdjustment() : l -= s.cssOverflowAdjustment(), r.style.transform = `translate3d(${a}px, ${l}px, ${f}px)`);
  let o;
  const c = s.maxTranslate() - s.minTranslate();
  c === 0 ? o = 0 : o = (t - s.minTranslate()) / c, o !== d && s.updateProgress(t), s.emit("setTranslate", s.translate, e);
}
function Bt(t = 0, e = this.params.speed, s = !0, i = !0, n) {
  const r = this, { params: d, wrapperEl: a } = r;
  if (r.animating && d.preventInteractionOnTransition)
    return !1;
  const l = r.minTranslate(), f = r.maxTranslate();
  let o;
  if (i && t > l ? o = l : i && t < f ? o = f : o = t, r.updateProgress(o), d.cssMode) {
    const c = r.isHorizontal();
    return e === 0 ? a[c ? "scrollLeft" : "scrollTop"] = -o : a.scrollTo({
      [c ? "left" : "top"]: -o,
      behavior: "smooth"
    }), !0;
  }
  return e === 0 ? (r.setTransition(0), r.setTranslate(o), s && (r.emit("beforeTransitionStart", e, n), r.emit("transitionEnd"))) : (r.setTransition(e), r.setTranslate(o), s && (r.emit("beforeTransitionStart", e, n), r.emit("transitionStart")), r.animating || (r.animating = !0, r.onTranslateToWrapperTransitionEnd || (r.onTranslateToWrapperTransitionEnd = function(h) {
    !r || r.destroyed || h.target === this && (r.wrapperEl.removeEventListener("transitionend", r.onTranslateToWrapperTransitionEnd), r.onTranslateToWrapperTransitionEnd = null, delete r.onTranslateToWrapperTransitionEnd, r.animating = !1, s && r.emit("transitionEnd"));
  }), r.wrapperEl.addEventListener("transitionend", r.onTranslateToWrapperTransitionEnd))), !0;
}
var Ft = {
  getTranslate: Gt,
  setTranslate: Dt,
  minTranslate: _t,
  maxTranslate: Vt,
  translateTo: Bt
};
function Nt(t) {
  const { slidesGrid: e, params: s } = t, i = t.rtlTranslate ? t.translate : -t.translate;
  let n;
  for (let r = 0; r < e.length; r += 1)
    typeof e[r + 1] < "u" ? i >= e[r] && i < e[r + 1] - (e[r + 1] - e[r]) / 2 ? n = r : i >= e[r] && i < e[r + 1] && (n = r + 1) : i >= e[r] && (n = r);
  return s.normalizeSlideIndex && (n < 0 || typeof n > "u") && (n = 0), n;
}
function Ht(t) {
  const e = this, s = e.rtlTranslate ? e.translate : -e.translate, { snapGrid: i, params: n, activeIndex: r, realIndex: d, snapIndex: a } = e;
  let l = t, f;
  const o = (g) => {
    const u = e.virtual.slides;
    let p = g - (e.virtual.slidesBefore ?? 0);
    return p < 0 && (p = u.length + p), p >= u.length && (p -= u.length), p;
  };
  if (typeof l > "u" && (l = Nt(e)), i.indexOf(s) >= 0)
    f = i.indexOf(s);
  else {
    const g = Math.min(n.slidesPerGroupSkip, l);
    f = g + Math.floor((l - g) / n.slidesPerGroup);
  }
  if (f >= i.length && (f = i.length - 1), l === r && !e.params.loop) {
    f !== a && (e.snapIndex = f, e.emit("snapIndexChange"));
    return;
  }
  if (l === r && e.params.loop && e.virtual && e.params.virtual?.enabled) {
    e.realIndex = o(l);
    return;
  }
  const c = e.grid && n.grid && n.grid.rows > 1;
  let h;
  if (e.virtual && n.virtual?.enabled)
    n.loop ? h = o(l) : h = l;
  else if (c) {
    const g = e.slides.find((p) => p.column === l);
    let u = parseInt(g.getAttribute("data-swiper-slide-index"), 10);
    Number.isNaN(u) && (u = Math.max(e.slides.indexOf(g), 0)), h = Math.floor(u / n.grid.rows);
  } else if (e.slides[l]) {
    const g = e.slides[l].getAttribute("data-swiper-slide-index");
    g ? h = parseInt(g, 10) : h = l;
  } else
    h = l;
  Object.assign(e, {
    previousSnapIndex: a,
    snapIndex: f,
    previousRealIndex: d,
    realIndex: h,
    previousIndex: r,
    activeIndex: l
  }), e.initialized && ye(e), !e.__loopFixInProgress__ && (e.emit("activeIndexChange"), e.emit("snapIndexChange"), (e.initialized || e.params.runCallbacksOnInit) && ((e.__lastEmittedRealIndex__ ?? d) !== h && e.emit("realIndexChange"), e.emit("slideChange")), e.__lastEmittedRealIndex__ = h);
}
function Rt(t) {
  const e = this, s = [], i = e.virtual && e.params.virtual?.enabled;
  let n = 0, r;
  typeof t == "number" ? e.setTransition(t) : t === !0 && e.setTransition(e.params.speed);
  const d = (a) => i ? e.slides[e.getSlideIndexByData(a)] : e.slides[a];
  if (e.params.slidesPerView !== "auto" && e.params.slidesPerView > 1)
    if (e.params.centeredSlides)
      (e.visibleSlides || []).forEach((a) => {
        s.push(a);
      });
    else
      for (r = 0; r < Math.ceil(e.params.slidesPerView); r += 1) {
        const a = e.activeIndex + r;
        if (a > e.slides.length && !i)
          break;
        const l = d(a);
        l && s.push(l);
      }
  else {
    const a = d(e.activeIndex);
    a && s.push(a);
  }
  for (r = 0; r < s.length; r += 1)
    if (typeof s[r] < "u") {
      const a = s[r].offsetHeight;
      n = a > n ? a : n;
    }
  (n || n === 0) && (e.wrapperEl.style.height = `${n}px`);
}
function $t(t, e) {
  const s = this, i = s.params;
  let n = t.closest(`.${i.slideClass}, swiper-slide`);
  !n && s.isElement && e && e.length > 1 && e.includes(t) && [...e.slice(e.indexOf(t) + 1, e.length)].forEach((a) => {
    !n && a.matches && a.matches(`.${i.slideClass}, swiper-slide`) && (n = a);
  });
  let r = !1, d;
  if (n) {
    for (let a = 0; a < s.slides.length; a += 1)
      if (s.slides[a] === n) {
        r = !0, d = a;
        break;
      }
  }
  if (n && r)
    s.clickedSlide = n, s.virtual && s.params.virtual?.enabled ? s.clickedIndex = parseInt(n.getAttribute("data-swiper-slide-index"), 10) : s.clickedIndex = d;
  else {
    s.clickedSlide = void 0, s.clickedIndex = void 0;
    return;
  }
  i.slideToClickedSlide && s.clickedIndex !== void 0 && s.clickedIndex !== s.activeIndex && s.slideToClickedSlide();
}
function Wt(t) {
  const e = this;
  if (typeof t > "u") {
    const o = e.rtlTranslate ? -1 : 1;
    t = e && e.translate && e.translate * o || 0;
  }
  const s = e.params, i = e.maxTranslate() - e.minTranslate();
  let { progress: n, isBeginning: r, isEnd: d } = e, a = e.progressLoop;
  const l = r, f = d;
  if (i === 0)
    n = 0, r = !0, d = !0;
  else {
    n = (t - e.minTranslate()) / i;
    const o = Math.abs(t - e.minTranslate()) < 1, c = Math.abs(t - e.maxTranslate()) < 1;
    r = o || n <= 0, d = c || n >= 1, o && (n = 0), c && (n = 1);
  }
  if (s.loop) {
    const o = e.getSlideIndexByData(0), c = e.getSlideIndexByData(e.slides.length - 1), h = e.slidesGrid[o], g = e.slidesGrid[c], u = e.slidesGrid[e.slidesGrid.length - 1], p = Math.abs(t);
    p >= h ? a = (p - h) / u : a = (p + u - g) / u, a > 1 && (a -= 1);
  }
  Object.assign(e, {
    progress: n,
    progressLoop: a,
    isBeginning: r,
    isEnd: d
  }), (s.watchSlidesProgress || s.centeredSlides && s.autoHeight) && e.updateSlidesProgress(t), r && !l && e.emit("reachBeginning toEdge"), d && !f && e.emit("reachEnd toEdge"), (l && !r || f && !d) && e.emit("fromEdge"), e.emit("progress", n);
}
function jt() {
  const t = this;
  function e(v, y) {
    return parseFloat(v.getPropertyValue(t.getDirectionLabel(y)) || "0");
  }
  const s = t.params, { wrapperEl: i, slidesEl: n, rtlTranslate: r, wrongRTL: d } = t, a = !!(t.virtual && s.virtual?.enabled), l = a ? t.virtual.slides.length : t.slides.length, f = N(n, `.${t.params.slideClass}, swiper-slide`), o = a ? t.virtual.slides.length : f.length;
  let c = [];
  const h = [], g = [], u = (v) => typeof v == "function" ? v.call(t) : v, p = u(s.slidesOffsetBefore), x = u(s.slidesOffsetAfter), w = t.snapGrid.length, S = t.slidesGrid.length, b = t.size - p - x;
  let m = s.spaceBetween, T = -p, P = 0, E = 0;
  if (typeof b > "u")
    return;
  typeof m == "string" && m.indexOf("%") >= 0 ? m = parseFloat(m.replace("%", "")) / 100 * b : typeof m == "string" && (m = parseFloat(m)), t.virtualSize = -m - p - x, f.forEach((v) => {
    r ? v.style.marginLeft = "" : v.style.marginRight = "", v.style.marginBottom = "", v.style.marginTop = "";
  }), s.centeredSlides && s.cssMode && (X(i, "--swiper-centered-offset-before", ""), X(i, "--swiper-centered-offset-after", "")), s.cssMode && (X(i, "--swiper-slides-offset-before", `${p}px`), X(i, "--swiper-slides-offset-after", `${x}px`));
  const I = s.grid && s.grid.rows > 1 && t.grid;
  I ? t.grid.initSlides(f) : t.grid && t.grid.unsetSlides();
  let z = 0;
  const F = s.slidesPerView === "auto" && s.breakpoints && Object.keys(s.breakpoints).filter((v) => typeof s.breakpoints[v]?.slidesPerView < "u").length > 0;
  for (let v = 0; v < o; v += 1) {
    z = 0;
    const y = f[v];
    if (!(y && (I && t.grid.updateSlide(v, y, f), R(y, "display") === "none"))) {
      if (a && s.slidesPerView === "auto")
        s.virtual?.slidesPerViewAutoSlideSize && (z = s.virtual.slidesPerViewAutoSlideSize), z && y && (s.roundLengths && (z = Math.floor(z)), y.style[t.getDirectionLabel("width")] = `${z}px`);
      else if (s.slidesPerView === "auto") {
        F && (y.style[t.getDirectionLabel("width")] = "");
        const M = getComputedStyle(y), O = y.style.transform, L = y.style.webkitTransform;
        if (O && (y.style.transform = "none"), L && (y.style.webkitTransform = "none"), s.roundLengths)
          z = t.isHorizontal() ? fe(y, "width") : fe(y, "height");
        else {
          const G = e(M, "width"), A = e(M, "padding-left"), U = e(M, "padding-right"), q = e(M, "margin-left"), $ = e(M, "margin-right"), D = M.getPropertyValue("box-sizing");
          if (D && D === "border-box")
            z = G + q + $;
          else {
            const { clientWidth: le, offsetWidth: W } = y;
            z = G + A + U + q + $ + (W - le);
          }
        }
        O && (y.style.transform = O), L && (y.style.webkitTransform = L), s.roundLengths && (z = Math.floor(z));
      } else
        z = (b - (s.slidesPerView - 1) * m) / s.slidesPerView, s.roundLengths && (z = Math.floor(z)), y && (y.style[t.getDirectionLabel("width")] = `${z}px`);
      y && (y.swiperSlideSize = z), g.push(z), s.centeredSlides ? (T = T + z / 2 + P / 2 + m, P === 0 && v !== 0 && (T = T - b / 2 - m), v === 0 && (T = T - b / 2 - m), Math.abs(T) < 1 / 1e3 && (T = 0), s.roundLengths && (T = Math.floor(T)), E % s.slidesPerGroup === 0 && c.push(T), h.push(T)) : (s.roundLengths && (T = Math.floor(T)), (E - Math.min(t.params.slidesPerGroupSkip, E)) % t.params.slidesPerGroup === 0 && c.push(T), h.push(T), T = T + z + m), t.virtualSize += z + m, P = z, E += 1;
    }
  }
  if (t.virtualSize = Math.max(t.virtualSize, b) + x, r && d && (s.effect === "slide" || s.effect === "coverflow") && (i.style.width = `${t.virtualSize + m}px`), s.setWrapperSize && (i.style[t.getDirectionLabel("width")] = `${t.virtualSize + m}px`), I && t.grid.updateWrapperSize(z, c), !s.centeredSlides) {
    const v = s.slidesPerView !== "auto" && s.slidesPerView % 1 !== 0, y = s.snapToSlideEdge && !s.loop && (s.slidesPerView === "auto" || v);
    let M = c.length;
    if (y) {
      let L;
      if (s.slidesPerView === "auto") {
        L = 1;
        let G = 0;
        for (let A = g.length - 1; A >= 0 && (G += g[A] + (A < g.length - 1 ? m : 0), G <= b); A -= 1)
          L = g.length - A;
      } else
        L = Math.floor(s.slidesPerView);
      M = Math.max(o - L, 0);
    }
    const O = [];
    for (let L = 0; L < c.length; L += 1) {
      let G = c[L];
      s.roundLengths && (G = Math.floor(G)), y ? L <= M && O.push(G) : c[L] <= t.virtualSize - b && O.push(G);
    }
    c = O, Math.floor(t.virtualSize - b) - Math.floor(c[c.length - 1]) > 1 && (y || c.push(t.virtualSize - b));
  }
  if (a && s.loop) {
    const v = g[0] + m, y = t.virtual.slidesBefore ?? 0, M = t.virtual.slidesAfter ?? 0, O = y + M;
    if (s.slidesPerGroup > 1) {
      const L = Math.ceil(O / s.slidesPerGroup), G = v * s.slidesPerGroup;
      for (let A = 0; A < L; A += 1)
        c.push(c[c.length - 1] + G);
    }
    for (let L = 0; L < O; L += 1)
      s.slidesPerGroup === 1 && c.push(c[c.length - 1] + v), h.push(h[h.length - 1] + v), t.virtualSize += v;
  }
  if (c.length === 0 && (c = [0]), m !== 0) {
    const v = t.isHorizontal() && r ? "marginLeft" : t.getDirectionLabel("marginRight");
    f.filter((y, M) => !s.cssMode || s.loop ? !0 : M !== f.length - 1).forEach((y) => {
      y.style[v] = `${m}px`;
    });
  }
  if (s.centeredSlides && s.centeredSlidesBounds) {
    let v = 0;
    g.forEach((M) => {
      v += M + (m || 0);
    }), v -= m;
    const y = v > b ? v - b : 0;
    c = c.map((M) => M <= 0 ? -p : M > y ? y + x : M);
  }
  if (s.centerInsufficientSlides) {
    let v = 0;
    if (g.forEach((y) => {
      v += y + (m || 0);
    }), v -= m, v < b) {
      const y = (b - v) / 2;
      c.forEach((M, O) => {
        c[O] = M - y;
      }), h.forEach((M, O) => {
        h[O] = M + y;
      });
    }
  }
  if (Object.assign(t, {
    slides: f,
    snapGrid: c,
    slidesGrid: h,
    slidesSizesGrid: g
  }), s.centeredSlides && s.cssMode && !s.centeredSlidesBounds) {
    X(i, "--swiper-centered-offset-before", `${-c[0]}px`), X(i, "--swiper-centered-offset-after", `${t.size / 2 - g[g.length - 1] / 2}px`);
    const v = -t.snapGrid[0], y = -t.slidesGrid[0];
    t.snapGrid = t.snapGrid.map((M) => M + v), t.slidesGrid = t.slidesGrid.map((M) => M + y);
  }
  if (o !== l && t.emit("slidesLengthChange"), c.length !== w && (t.params.watchOverflow && t.checkOverflow(), t.emit("snapGridLengthChange")), h.length !== S && t.emit("slidesGridLengthChange"), s.watchSlidesProgress && t.updateSlidesOffset(), t.emit("slidesUpdated"), !a && !s.cssMode && (s.effect === "slide" || s.effect === "fade")) {
    const v = `${s.containerModifierClass}backface-hidden`, y = t.el.classList.contains(v);
    o <= s.maxBackfaceHiddenSlides ? y || t.el.classList.add(v) : y && t.el.classList.remove(v);
  }
}
const ne = (t, e, s) => {
  e && !t.classList.contains(s) ? t.classList.add(s) : !e && t.classList.contains(s) && t.classList.remove(s);
};
function qt() {
  const t = this, { slides: e, params: s, slidesEl: i, activeIndex: n } = t, r = !!(t.virtual && s.virtual?.enabled), d = t.grid && s.grid && s.grid.rows > 1, a = (c) => N(i, `.${s.slideClass}${c}, swiper-slide${c}`)[0];
  let l, f, o;
  if (r)
    if (s.loop) {
      const c = t.virtual.slides;
      let h = n - (t.virtual.slidesBefore ?? 0);
      h < 0 && (h = c.length + h), h >= c.length && (h -= c.length), l = a(`[data-swiper-slide-index="${h}"]`);
    } else
      l = a(`[data-swiper-slide-index="${n}"]`);
  else d ? (l = e.find((c) => c.column === n), o = e.find((c) => c.column === n + 1), f = e.find((c) => c.column === n - 1)) : l = e[n];
  l && (d || (o = _e(l, `.${s.slideClass}, swiper-slide`)[0], s.loop && !o && (o = e[0]), f = Ve(l, `.${s.slideClass}, swiper-slide`)[0], s.loop && !f === 0 && (f = e[e.length - 1]))), e.forEach((c) => {
    ne(c, c === l, s.slideActiveClass), ne(c, c === o, s.slideNextClass), ne(c, c === f, s.slidePrevClass);
  }), t.emitSlidesClasses();
}
function Yt() {
  const t = this, e = t.slides, s = t.isElement ? t.isHorizontal() ? t.wrapperEl.offsetLeft : t.wrapperEl.offsetTop : 0;
  for (let i = 0; i < e.length; i += 1)
    e[i].swiperSlideOffset = (t.isHorizontal() ? e[i].offsetLeft : e[i].offsetTop) - s - t.cssOverflowAdjustment();
}
const he = (t, e, s) => {
  e && !t.classList.contains(s) ? t.classList.add(s) : !e && t.classList.contains(s) && t.classList.remove(s);
};
function Xt(t = this && this.translate || 0) {
  const e = this, s = e.params, { slides: i, rtlTranslate: n, snapGrid: r } = e;
  if (i.length === 0)
    return;
  typeof i[0].swiperSlideOffset > "u" && e.updateSlidesOffset();
  let d = -t;
  n && (d = t), e.visibleSlidesIndexes = [], e.visibleSlides = [];
  let a = s.spaceBetween;
  typeof a == "string" && a.indexOf("%") >= 0 ? a = parseFloat(a.replace("%", "")) / 100 * e.size : typeof a == "string" && (a = parseFloat(a));
  for (let l = 0; l < i.length; l += 1) {
    const f = i[l];
    let o = f.swiperSlideOffset ?? 0;
    s.cssMode && s.centeredSlides && (o -= i[0].swiperSlideOffset ?? 0);
    const c = f.swiperSlideSize ?? 0, h = (d + (s.centeredSlides ? e.minTranslate() : 0) - o) / (c + a), g = (d - r[0] + (s.centeredSlides ? e.minTranslate() : 0) - o) / (c + a), u = -(d - o), p = u + e.slidesSizesGrid[l], x = u >= 0 && u <= e.size - e.slidesSizesGrid[l], w = u >= 0 && u < e.size - 1 || p > 1 && p <= e.size || u <= 0 && p >= e.size;
    w && (e.visibleSlides.push(f), e.visibleSlidesIndexes.push(l)), he(f, w, s.slideVisibleClass), he(f, x, s.slideFullyVisibleClass), f.progress = n ? -h : h, f.originalProgress = n ? -g : g;
  }
}
var Ut = {
  updateSize: it,
  updateSlides: jt,
  updateAutoHeight: Rt,
  updateSlidesOffset: Yt,
  updateSlidesProgress: Xt,
  updateProgress: Wt,
  updateSlidesClasses: qt,
  updateActiveIndex: Ht,
  updateClickedSlide: $t
};
const Kt = {
  eventsEmitter: Ze,
  update: Ut,
  translate: Ft,
  transition: At,
  slide: Lt,
  loop: wt,
  grabCursor: ht,
  events: ft,
  breakpoints: We,
  checkOverflow: qe,
  classes: Ke
}, ae = {};
class V {
  static extendedDefaults;
  static defaults;
  constructor(...e) {
    let s, i;
    if (e.length === 1 && e[0] !== null && typeof e[0] == "object" && Object.prototype.toString.call(e[0]).slice(8, -1) === "Object" ? i = e[0] : [s, i] = e, i || (i = {}), i = _({}, i), s && !i.el && (i.el = s), i.el && typeof i.el == "string" && typeof document < "u" && document.querySelectorAll(i.el).length > 1) {
      const a = [];
      return document.querySelectorAll(i.el).forEach((l) => {
        const f = _({}, i, { el: l });
        a.push(new V(f));
      }), a;
    }
    const n = this;
    n.__swiper__ = !0, n.support = Se(), n.device = Te({ userAgent: i.userAgent ?? void 0 }), n.browser = be(), n.eventsListeners = {}, n.eventsAnyListeners = [], n.modules = [...n.__modules__ || []], i.modules && Array.isArray(i.modules) && i.modules.forEach((a) => {
      const l = a;
      typeof l == "function" && n.modules.indexOf(l) < 0 && n.modules.push(l);
    });
    const r = {};
    n.modules.forEach((a) => {
      a({
        params: i,
        swiper: n,
        extendParams: St(i, r),
        on: n.on.bind(n),
        once: n.once.bind(n),
        off: n.off.bind(n),
        emit: n.emit.bind(n)
      });
    });
    const d = _({}, xe, r);
    if (n.params = _({}, d, ae, i), n.originalParams = _({}, n.params), n.passedParams = _({}, i), n.params && n.params.on) {
      const a = n.params.on;
      Object.keys(a).forEach((l) => {
        const f = a[l];
        f && n.on(l, f);
      });
    }
    return n.params && n.params.onAny && n.onAny(n.params.onAny), Object.assign(n, {
      enabled: n.params.enabled,
      el: s,
      // Classes
      classNames: [],
      // Slides
      slides: [],
      slidesGrid: [],
      snapGrid: [],
      slidesSizesGrid: [],
      // isDirection
      isHorizontal() {
        return n.params.direction === "horizontal";
      },
      isVertical() {
        return n.params.direction === "vertical";
      },
      // Indexes
      activeIndex: 0,
      realIndex: 0,
      //
      isBeginning: !0,
      isEnd: !1,
      // Props
      translate: 0,
      previousTranslate: 0,
      progress: 0,
      velocity: 0,
      animating: !1,
      cssOverflowAdjustment() {
        return Math.trunc(this.translate / 2 ** 23) * 2 ** 23;
      },
      // Locks
      allowSlideNext: n.params.allowSlideNext,
      allowSlidePrev: n.params.allowSlidePrev,
      // Touch Events
      touchEventsData: {
        isTouched: void 0,
        isMoved: void 0,
        allowTouchCallbacks: void 0,
        touchStartTime: void 0,
        isScrolling: void 0,
        currentTranslate: void 0,
        startTranslate: void 0,
        allowThresholdMove: void 0,
        // Form elements to match
        focusableElements: n.params.focusableElements,
        // Last click time
        lastClickTime: 0,
        clickTimeout: void 0,
        // Velocities
        velocities: [],
        allowMomentumBounce: void 0,
        startMoving: void 0,
        pointerId: null,
        touchId: null
      },
      // Clicks
      allowClick: !0,
      // Touches
      allowTouchMove: n.params.allowTouchMove,
      touches: {
        startX: 0,
        startY: 0,
        currentX: 0,
        currentY: 0,
        diff: 0
      },
      // Images
      imagesToLoad: [],
      imagesLoaded: 0
    }), n.emit("_swiper"), n.params.init && n.init(), n;
  }
  getDirectionLabel(e) {
    return this.isHorizontal() ? e : {
      width: "height",
      "margin-top": "margin-left",
      "margin-bottom ": "margin-right",
      "margin-left": "margin-top",
      "margin-right": "margin-bottom",
      "padding-left": "padding-top",
      "padding-right": "padding-bottom",
      marginRight: "marginBottom"
    }[e];
  }
  /**
   * !INTERNAL
   */
  isHorizontal() {
    return this.params.direction === "horizontal";
  }
  isVertical() {
    return this.params.direction === "vertical";
  }
  cssOverflowAdjustment() {
    return Math.trunc(this.translate / 2 ** 23) * 2 ** 23;
  }
  getSlideIndex(e) {
    const { slidesEl: s, params: i } = this, n = N(s, `.${i.slideClass}, swiper-slide`), r = ce(n[0]);
    return ce(e) - (r ?? 0);
  }
  getSlideIndexByData(e) {
    return this.getSlideIndex(this.slides.find((s) => Number(s.getAttribute("data-swiper-slide-index")) === e));
  }
  getSlideIndexWhenGrid(e) {
    return this.grid && this.params.grid && this.params.grid.rows > 1 && (this.params.grid.fill === "column" ? e = Math.floor(e / this.params.grid.rows) : this.params.grid.fill === "row" && (e = e % Math.ceil(this.slides.length / this.params.grid.rows))), e;
  }
  recalcSlides() {
    const { slidesEl: e, params: s } = this;
    this.slides = N(e, `.${s.slideClass}, swiper-slide`);
  }
  /**
   * Enable Swiper (if it was disabled)
   */
  enable() {
    this.enabled || (this.enabled = !0, this.params.grabCursor && this.setGrabCursor(), this.emit("enable"));
  }
  /**
   * Disable Swiper (if it was enabled). When Swiper is disabled, it will hide all navigation elements and won't respond to any events and interactions
   */
  disable() {
    this.enabled && (this.enabled = !1, this.params.grabCursor && this.unsetGrabCursor(), this.emit("disable"));
  }
  /**
   * Set Swiper translate progress (from 0 to 1). Where 0 - its initial position (offset) on first slide, and 1 - its maximum position (offset) on last slide
   *
   * @param progress Swiper translate progress (from 0 to 1).
   * @param speed Transition duration (in ms).
   */
  setProgress(e, s) {
    e = Math.min(Math.max(e, 0), 1);
    const i = this.minTranslate(), r = (this.maxTranslate() - i) * e + i;
    this.translateTo(r, typeof s > "u" ? 0 : s), this.updateActiveIndex(), this.updateSlidesClasses();
  }
  emitContainerClasses() {
    if (!this.params._emitClasses || !this.el)
      return;
    const e = this.el.className.split(" ").filter((s) => s.indexOf("swiper") === 0 || s.indexOf(this.params.containerModifierClass) === 0);
    this.emit("_containerClasses", e.join(" "));
  }
  getSlideClasses(e) {
    return this.destroyed ? "" : e.className.split(" ").filter((s) => s.indexOf("swiper-slide") === 0 || s.indexOf(this.params.slideClass) === 0).join(" ");
  }
  emitSlidesClasses() {
    if (!this.params._emitClasses || !this.el)
      return;
    const e = [];
    this.slides.forEach((s) => {
      const i = this.getSlideClasses(s);
      e.push({ slideEl: s, classNames: i }), this.emit("_slideClass", s, i);
    }), this.emit("_slideClasses", e);
  }
  /**
   * Get dynamically calculated amount of slides per view, useful only when slidesPerView set to `auto`
   */
  slidesPerViewDynamic(e = "current", s = !1) {
    const { params: i, slides: n, slidesGrid: r, slidesSizesGrid: d, size: a, activeIndex: l } = this;
    let f = 1;
    if (typeof i.slidesPerView == "number")
      return i.slidesPerView;
    if (!a)
      return f;
    if (i.centeredSlides) {
      let o = n[l] ? Math.ceil(n[l].swiperSlideSize ?? 0) : 0, c = !1;
      for (let h = l + 1; h < n.length; h += 1)
        n[h] && !c && (o += Math.ceil(n[h].swiperSlideSize ?? 0), f += 1, o > a && (c = !0));
      for (let h = l - 1; h >= 0; h -= 1)
        n[h] && !c && (o += n[h].swiperSlideSize ?? 0, f += 1, o > a && (c = !0));
    } else if (e === "current")
      for (let o = l + 1; o < n.length; o += 1)
        (s ? r[o] + d[o] - r[l] < a : r[o] - r[l] < a) && (f += 1);
    else
      for (let o = l - 1; o >= 0; o -= 1)
        r[l] - r[o] < a && (f += 1);
    return f;
  }
  /**
   * You should call it after you add/remove slides
   * manually, or after you hide/show it, or do any
   * custom DOM modifications with Swiper
   * This method also includes subcall of the following
   * methods which you can use separately:
   */
  update() {
    const e = this;
    if (!e || e.destroyed)
      return;
    const { snapGrid: s, params: i } = e;
    if (i.breakpoints && e.setBreakpoint(), i.lazyPreload && [...e.el.querySelectorAll('[loading="lazy"]')].forEach((d) => {
      d.complete && re(e, d);
    }), e.updateSize(), typeof e.size > "u") {
      e.emit("update");
      return;
    }
    e.updateSlides(), e.updateProgress(), e.updateSlidesClasses();
    function n() {
      const d = e.rtlTranslate ? e.translate * -1 : e.translate, a = Math.min(Math.max(d, e.maxTranslate()), e.minTranslate());
      e.setTranslate(a), e.updateActiveIndex(), e.updateSlidesClasses();
    }
    let r;
    if (i.freeMode?.enabled && !i.cssMode)
      n(), i.autoHeight && e.updateAutoHeight();
    else {
      if ((i.slidesPerView === "auto" || i.slidesPerView > 1) && e.isEnd && !i.centeredSlides) {
        const d = e.virtual && i.virtual?.enabled ? e.virtual.slides.length : e.slides.length;
        r = e.slideTo(d - 1, 0, !1, !0);
      } else
        r = e.slideTo(e.activeIndex, 0, !1, !0);
      r || n();
    }
    i.watchOverflow && s !== e.snapGrid && e.checkOverflow(), e.emit("update");
  }
  /**
   * Changes slider direction from horizontal to vertical and back.
   *
   * @param direction New direction. If not specified, then will automatically changed to opposite direction
   * @param needUpdate Will call swiper.update(). Default true
   */
  changeDirection(e, s = !0) {
    const i = this, n = i.params.direction;
    return e || (e = n === "horizontal" ? "vertical" : "horizontal"), e === n || e !== "horizontal" && e !== "vertical" || (i.el.classList.remove(`${i.params.containerModifierClass}${n}`), i.el.classList.add(`${i.params.containerModifierClass}${e}`), i.emitContainerClasses(), i.params.direction = e, i.rtlTranslate = e === "horizontal" && i.rtl, i.slides.forEach((r) => {
      e === "vertical" ? r.style.width = "" : r.style.height = "";
    }), i.emit("changeDirection"), s && i.update()), i;
  }
  /**
   * Changes slider language
   *
   * @param direction New direction. Should be `rtl` or `ltr`
   */
  changeLanguageDirection(e) {
    const s = this;
    s.rtl && e === "rtl" || !s.rtl && e === "ltr" || (s.rtl = e === "rtl", s.rtlTranslate = s.params.direction === "horizontal" && s.rtl, s.rtl ? (s.el.classList.add(`${s.params.containerModifierClass}rtl`), s.el.dir = "rtl") : (s.el.classList.remove(`${s.params.containerModifierClass}rtl`), s.el.dir = "ltr"), s.update());
  }
  mount(e) {
    const s = this;
    if (s.mounted)
      return !0;
    if (typeof document > "u")
      return !1;
    const i = e ?? s.params.el;
    let n = null;
    if (typeof i == "string" ? n = document.querySelector(i) : Oe(i) && (n = i), !n)
      return !1;
    n.swiper = s;
    const r = n.parentNode;
    r && r.host && r.host.nodeName === s.params.swiperElementNodeName.toUpperCase() && (s.isElement = !0);
    const d = () => `.${(s.params.wrapperClass || "").trim().split(" ").join(".")}`;
    let l = n && n.shadowRoot ? n.shadowRoot.querySelector(d()) : N(n, d())[0];
    !l && s.params.createElements && (l = Q("div", s.params.wrapperClass), n.append(l), N(n, `.${s.params.slideClass}`).forEach((o) => {
      l.append(o);
    }));
    const f = s.isElement ? n.parentNode.host : null;
    return Object.assign(s, {
      el: n,
      wrapperEl: l,
      slidesEl: s.isElement && !f.slideSlots ? f : l,
      hostEl: s.isElement ? f : n,
      mounted: !0,
      // RTL
      rtl: n.dir.toLowerCase() === "rtl" || R(n, "direction") === "rtl",
      rtlTranslate: s.params.direction === "horizontal" && (n.dir.toLowerCase() === "rtl" || R(n, "direction") === "rtl"),
      wrongRTL: R(l, "display") === "-webkit-box"
    }), !0;
  }
  /**
   * Initialize slider
   */
  init(e) {
    const s = this;
    if (s.initialized || s.mount(e) === !1)
      return s;
    if (s.emit("beforeInit"), s.params.breakpoints && s.setBreakpoint(), s.addClasses(), s.updateSize(), s.updateSlides(), s.params.watchOverflow && s.checkOverflow(), s.params.grabCursor && s.enabled && s.setGrabCursor(), s.params.loop && s.virtual && s.params.virtual?.enabled ? s.slideTo((s.params.initialSlide ?? 0) + (s.virtual.slidesBefore ?? 0), 0, s.params.runCallbacksOnInit, !1, !0) : s.slideTo(s.params.initialSlide, 0, s.params.runCallbacksOnInit, !1, !0), s.params.loop && s.loopCreate(void 0, !0), s.attachEvents(), s.params.lazyPreload) {
      const n = [
        ...s.el.querySelectorAll('[loading="lazy"]')
      ];
      s.isElement && n.push(...s.hostEl.querySelectorAll('[loading="lazy"]')), n.forEach((r) => {
        r.complete && re(s, r);
      });
    }
    return s.initialized = !0, ye(s), s.emit("init"), s.emit("afterInit"), s;
  }
  /**
   * Destroy slider instance and detach all events listeners
   *
   * @param deleteInstance Set it to false (by default it is true) to not to delete Swiper instance
   * @param cleanStyles Set it to true (by default it is true) and all custom styles will be removed from slides, wrapper and container.
   * Useful if you need to destroy Swiper and to init again with new options or in different direction
   */
  destroy(e = !0, s = !0) {
    const i = this, { params: n, el: r, wrapperEl: d, slides: a } = i;
    return typeof i.params > "u" || i.destroyed || (i.emit("beforeDestroy"), i.initialized = !1, i.detachEvents(), n.loop && i.loopDestroy(), s && (i.removeClasses(), r && typeof r != "string" && r.removeAttribute("style"), d && d.removeAttribute("style"), a && a.length && a.forEach((l) => {
      l.classList.remove(n.slideVisibleClass, n.slideFullyVisibleClass, n.slideActiveClass, n.slideNextClass, n.slidePrevClass), l.removeAttribute("style"), l.removeAttribute("data-swiper-slide-index");
    })), i.emit("destroy"), Object.keys(i.eventsListeners).forEach((l) => {
      i.off(l);
    }), e !== !1 && (i.el && typeof i.el != "string" && (i.el.swiper = null), Le(i)), i.destroyed = !0), null;
  }
  static extendDefaults(e) {
    _(ae, e);
  }
  static installModule(e) {
    V.prototype.__modules__ || (V.prototype.__modules__ = []);
    const s = V.prototype.__modules__;
    typeof e == "function" && s.indexOf(e) < 0 && s.push(e);
  }
  static use(e) {
    return Array.isArray(e) ? (e.forEach((s) => V.installModule(s)), V) : (V.installModule(e), V);
  }
}
Object.defineProperty(V, "extendedDefaults", {
  get() {
    return ae;
  }
});
Object.defineProperty(V, "defaults", {
  get() {
    return xe;
  }
});
const me = Kt, Zt = V.prototype;
Object.keys(me).forEach((t) => {
  const e = me[t];
  Object.keys(e).forEach((s) => {
    Zt[s] = e[s];
  });
});
V.use([bt, Tt]);
function Jt(t, e, s, i) {
  const n = s ?? {}, r = e ?? {};
  return t.params.createElements && Object.keys(i).forEach((d) => {
    if (!n[d] && n.auto === !0) {
      let a = N(t.el, `.${i[d]}`)[0];
      a || (a = Q("div", i[d]), a.className = i[d], t.el.append(a)), n[d] = a, r[d] = a;
    }
  }), n;
}
const ge = '<svg class="swiper-navigation-icon" width="11" height="20" viewBox="0 0.28 11 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0.38296 20.0762C0.111788 19.805 0.111788 19.3654 0.38296 19.0942L9.19758 10.2796L0.38296 1.46497C0.111788 1.19379 0.111788 0.754138 0.38296 0.482966C0.654131 0.211794 1.09379 0.211794 1.36496 0.482966L10.4341 9.55214C10.8359 9.9539 10.8359 10.6053 10.4341 11.007L1.36496 20.0762C1.09379 20.3474 0.654131 20.3474 0.38296 20.0762Z" fill="currentColor"/></svg>', Qt = ({ swiper: t, extendParams: e, on: s, emit: i }) => {
  e({
    navigation: {
      nextEl: null,
      prevEl: null,
      addIcons: !0,
      hideOnClick: !1,
      disabledClass: "swiper-button-disabled",
      hiddenClass: "swiper-button-hidden",
      lockClass: "swiper-button-lock",
      navigationDisabledClass: "swiper-navigation-disabled"
    }
  }), t.navigation = {
    nextEl: null,
    prevEl: null,
    arrowSvg: ge
  };
  function n() {
    return t.params.navigation;
  }
  function r(u) {
    let p;
    return u && typeof u == "string" && t.isElement && (p = t.el.querySelector(u) || t.hostEl.querySelector(u), p) ? p : (u && (typeof u == "string" && (p = [...document.querySelectorAll(u)]), t.params.uniqueNavElements && typeof u == "string" && p && p.length > 1 && t.el.querySelectorAll(u).length === 1 ? p = t.el.querySelector(u) : p && p.length === 1 && (p = p[0])), u && !p ? u : p);
  }
  function d(u, p) {
    const x = n();
    H(u).forEach((S) => {
      S && (S.classList[p ? "add" : "remove"](...x.disabledClass.split(" ")), S.tagName === "BUTTON" && (S.disabled = p), t.params.watchOverflow && t.enabled && S.classList[t.isLocked ? "add" : "remove"](x.lockClass));
    });
  }
  function a() {
    const { nextEl: u, prevEl: p } = t.navigation;
    if (t.params.loop) {
      d(p, !1), d(u, !1);
      return;
    }
    d(p, t.isBeginning && !t.params.rewind), d(u, t.isEnd && !t.params.rewind);
  }
  function l(u) {
    u.preventDefault(), !(t.isBeginning && !t.params.loop && !t.params.rewind) && (t.slidePrev(), i("navigationPrev"));
  }
  function f(u) {
    u.preventDefault(), !(t.isEnd && !t.params.loop && !t.params.rewind) && (t.slideNext(), i("navigationNext"));
  }
  function o() {
    t.params.navigation = Jt(t, t.originalParams.navigation, t.params.navigation, {
      nextEl: "swiper-button-next",
      prevEl: "swiper-button-prev"
    });
    const u = n();
    if (!(u.nextEl || u.prevEl))
      return;
    const p = r(u.nextEl), x = r(u.prevEl);
    Object.assign(t.navigation, {
      nextEl: p,
      prevEl: x
    });
    const w = H(p), S = H(x), b = (m, T) => {
      if (m) {
        if (u.addIcons && m.matches(".swiper-button-next,.swiper-button-prev") && !m.querySelector("svg")) {
          const P = document.createElement("div");
          Be(P, ge);
          const E = P.querySelector("svg");
          E && m.appendChild(E), P.remove();
        }
        m.addEventListener("click", T === "next" ? f : l);
      }
      !t.enabled && m && m.classList.add(...u.lockClass.split(" "));
    };
    w.forEach((m) => b(m, "next")), S.forEach((m) => b(m, "prev"));
  }
  function c() {
    const u = n(), { nextEl: p, prevEl: x } = t.navigation, w = H(p), S = H(x), b = (m, T) => {
      m.removeEventListener("click", T === "next" ? f : l), m.classList.remove(...u.disabledClass.split(" "));
    };
    w.forEach((m) => b(m, "next")), S.forEach((m) => b(m, "prev"));
  }
  s("init", () => {
    n().enabled === !1 ? g() : (o(), a());
  }), s("toEdge fromEdge lock unlock", () => {
    a();
  }), s("destroy", () => {
    c();
  }), s("enable disable", () => {
    const u = n(), { nextEl: p, prevEl: x } = t.navigation, w = H(p), S = H(x);
    if (t.enabled) {
      a();
      return;
    }
    [...w, ...S].filter((b) => !!b).forEach((b) => b.classList.add(u.lockClass));
  }), s("click", (u, p) => {
    const x = n(), { nextEl: w, prevEl: S } = t.navigation, b = H(w), m = H(S), T = p.target;
    let P = m.includes(T) || b.includes(T);
    if (t.isElement && !P) {
      const E = p.composedPath ? p.composedPath() : [];
      E.length && (P = E.find((I) => b.includes(I) || m.includes(I)));
    }
    if (x.hideOnClick && !P) {
      if (t.pagination && t.params.pagination && t.params.pagination.clickable && (t.pagination.el === T || t.pagination.el.contains(T)))
        return;
      let E;
      b.length ? E = b[0].classList.contains(x.hiddenClass) : m.length && (E = m[0].classList.contains(x.hiddenClass)), i(E === !0 ? "navigationShow" : "navigationHide"), [...b, ...m].filter((I) => !!I).forEach((I) => I.classList.toggle(x.hiddenClass));
    }
  });
  const h = () => {
    const u = n();
    t.el.classList.remove(...u.navigationDisabledClass.split(" ")), o(), a();
  }, g = () => {
    const u = n();
    t.el.classList.add(...u.navigationDisabledClass.split(" ")), c();
  };
  Object.assign(t.navigation, {
    enable: h,
    disable: g,
    update: a,
    init: o,
    destroy: c
  });
};
export {
  Qt as N,
  V as S,
  fe as a,
  ce as b,
  Jt as c,
  Q as d,
  De as e,
  H as m,
  Be as s
};
