function pp(i) {
  return i && i.__esModule && Object.prototype.hasOwnProperty.call(i, "default") ? i.default : i;
}
var ra = { exports: {} }, Dr = {}, la = { exports: {} }, te = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Sc;
function hp() {
  if (Sc) return te;
  Sc = 1;
  var i = Symbol.for("react.element"), s = Symbol.for("react.portal"), a = Symbol.for("react.fragment"), c = Symbol.for("react.strict_mode"), d = Symbol.for("react.profiler"), h = Symbol.for("react.provider"), v = Symbol.for("react.context"), E = Symbol.for("react.forward_ref"), g = Symbol.for("react.suspense"), _ = Symbol.for("react.memo"), N = Symbol.for("react.lazy"), R = Symbol.iterator;
  function P(w) {
    return w === null || typeof w != "object" ? null : (w = R && w[R] || w["@@iterator"], typeof w == "function" ? w : null);
  }
  var U = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, q = Object.assign, O = {};
  function M(w, L, ee) {
    this.props = w, this.context = L, this.refs = O, this.updater = ee || U;
  }
  M.prototype.isReactComponent = {}, M.prototype.setState = function(w, L) {
    if (typeof w != "object" && typeof w != "function" && w != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, w, L, "setState");
  }, M.prototype.forceUpdate = function(w) {
    this.updater.enqueueForceUpdate(this, w, "forceUpdate");
  };
  function F() {
  }
  F.prototype = M.prototype;
  function G(w, L, ee) {
    this.props = w, this.context = L, this.refs = O, this.updater = ee || U;
  }
  var Z = G.prototype = new F();
  Z.constructor = G, q(Z, M.prototype), Z.isPureReactComponent = !0;
  var le = Array.isArray, ae = Object.prototype.hasOwnProperty, pe = { current: null }, we = { key: !0, ref: !0, __self: !0, __source: !0 };
  function Le(w, L, ee) {
    var re, ue = {}, se = null, ve = null;
    if (L != null) for (re in L.ref !== void 0 && (ve = L.ref), L.key !== void 0 && (se = "" + L.key), L) ae.call(L, re) && !we.hasOwnProperty(re) && (ue[re] = L[re]);
    var de = arguments.length - 2;
    if (de === 1) ue.children = ee;
    else if (1 < de) {
      for (var Se = Array(de), et = 0; et < de; et++) Se[et] = arguments[et + 2];
      ue.children = Se;
    }
    if (w && w.defaultProps) for (re in de = w.defaultProps, de) ue[re] === void 0 && (ue[re] = de[re]);
    return { $$typeof: i, type: w, key: se, ref: ve, props: ue, _owner: pe.current };
  }
  function I(w, L) {
    return { $$typeof: i, type: w.type, key: L, ref: w.ref, props: w.props, _owner: w._owner };
  }
  function b(w) {
    return typeof w == "object" && w !== null && w.$$typeof === i;
  }
  function ne(w) {
    var L = { "=": "=0", ":": "=2" };
    return "$" + w.replace(/[=:]/g, function(ee) {
      return L[ee];
    });
  }
  var he = /\/+/g;
  function ye(w, L) {
    return typeof w == "object" && w !== null && w.key != null ? ne("" + w.key) : L.toString(36);
  }
  function oe(w, L, ee, re, ue) {
    var se = typeof w;
    (se === "undefined" || se === "boolean") && (w = null);
    var ve = !1;
    if (w === null) ve = !0;
    else switch (se) {
      case "string":
      case "number":
        ve = !0;
        break;
      case "object":
        switch (w.$$typeof) {
          case i:
          case s:
            ve = !0;
        }
    }
    if (ve) return ve = w, ue = ue(ve), w = re === "" ? "." + ye(ve, 0) : re, le(ue) ? (ee = "", w != null && (ee = w.replace(he, "$&/") + "/"), oe(ue, L, ee, "", function(et) {
      return et;
    })) : ue != null && (b(ue) && (ue = I(ue, ee + (!ue.key || ve && ve.key === ue.key ? "" : ("" + ue.key).replace(he, "$&/") + "/") + w)), L.push(ue)), 1;
    if (ve = 0, re = re === "" ? "." : re + ":", le(w)) for (var de = 0; de < w.length; de++) {
      se = w[de];
      var Se = re + ye(se, de);
      ve += oe(se, L, ee, Se, ue);
    }
    else if (Se = P(w), typeof Se == "function") for (w = Se.call(w), de = 0; !(se = w.next()).done; ) se = se.value, Se = re + ye(se, de++), ve += oe(se, L, ee, Se, ue);
    else if (se === "object") throw L = String(w), Error("Objects are not valid as a React child (found: " + (L === "[object Object]" ? "object with keys {" + Object.keys(w).join(", ") + "}" : L) + "). If you meant to render a collection of children, use an array instead.");
    return ve;
  }
  function me(w, L, ee) {
    if (w == null) return w;
    var re = [], ue = 0;
    return oe(w, re, "", "", function(se) {
      return L.call(ee, se, ue++);
    }), re;
  }
  function _e(w) {
    if (w._status === -1) {
      var L = w._result;
      L = L(), L.then(function(ee) {
        (w._status === 0 || w._status === -1) && (w._status = 1, w._result = ee);
      }, function(ee) {
        (w._status === 0 || w._status === -1) && (w._status = 2, w._result = ee);
      }), w._status === -1 && (w._status = 0, w._result = L);
    }
    if (w._status === 1) return w._result.default;
    throw w._result;
  }
  var je = { current: null }, A = { transition: null }, X = { ReactCurrentDispatcher: je, ReactCurrentBatchConfig: A, ReactCurrentOwner: pe };
  function B() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return te.Children = { map: me, forEach: function(w, L, ee) {
    me(w, function() {
      L.apply(this, arguments);
    }, ee);
  }, count: function(w) {
    var L = 0;
    return me(w, function() {
      L++;
    }), L;
  }, toArray: function(w) {
    return me(w, function(L) {
      return L;
    }) || [];
  }, only: function(w) {
    if (!b(w)) throw Error("React.Children.only expected to receive a single React element child.");
    return w;
  } }, te.Component = M, te.Fragment = a, te.Profiler = d, te.PureComponent = G, te.StrictMode = c, te.Suspense = g, te.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = X, te.act = B, te.cloneElement = function(w, L, ee) {
    if (w == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + w + ".");
    var re = q({}, w.props), ue = w.key, se = w.ref, ve = w._owner;
    if (L != null) {
      if (L.ref !== void 0 && (se = L.ref, ve = pe.current), L.key !== void 0 && (ue = "" + L.key), w.type && w.type.defaultProps) var de = w.type.defaultProps;
      for (Se in L) ae.call(L, Se) && !we.hasOwnProperty(Se) && (re[Se] = L[Se] === void 0 && de !== void 0 ? de[Se] : L[Se]);
    }
    var Se = arguments.length - 2;
    if (Se === 1) re.children = ee;
    else if (1 < Se) {
      de = Array(Se);
      for (var et = 0; et < Se; et++) de[et] = arguments[et + 2];
      re.children = de;
    }
    return { $$typeof: i, type: w.type, key: ue, ref: se, props: re, _owner: ve };
  }, te.createContext = function(w) {
    return w = { $$typeof: v, _currentValue: w, _currentValue2: w, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, w.Provider = { $$typeof: h, _context: w }, w.Consumer = w;
  }, te.createElement = Le, te.createFactory = function(w) {
    var L = Le.bind(null, w);
    return L.type = w, L;
  }, te.createRef = function() {
    return { current: null };
  }, te.forwardRef = function(w) {
    return { $$typeof: E, render: w };
  }, te.isValidElement = b, te.lazy = function(w) {
    return { $$typeof: N, _payload: { _status: -1, _result: w }, _init: _e };
  }, te.memo = function(w, L) {
    return { $$typeof: _, type: w, compare: L === void 0 ? null : L };
  }, te.startTransition = function(w) {
    var L = A.transition;
    A.transition = {};
    try {
      w();
    } finally {
      A.transition = L;
    }
  }, te.unstable_act = B, te.useCallback = function(w, L) {
    return je.current.useCallback(w, L);
  }, te.useContext = function(w) {
    return je.current.useContext(w);
  }, te.useDebugValue = function() {
  }, te.useDeferredValue = function(w) {
    return je.current.useDeferredValue(w);
  }, te.useEffect = function(w, L) {
    return je.current.useEffect(w, L);
  }, te.useId = function() {
    return je.current.useId();
  }, te.useImperativeHandle = function(w, L, ee) {
    return je.current.useImperativeHandle(w, L, ee);
  }, te.useInsertionEffect = function(w, L) {
    return je.current.useInsertionEffect(w, L);
  }, te.useLayoutEffect = function(w, L) {
    return je.current.useLayoutEffect(w, L);
  }, te.useMemo = function(w, L) {
    return je.current.useMemo(w, L);
  }, te.useReducer = function(w, L, ee) {
    return je.current.useReducer(w, L, ee);
  }, te.useRef = function(w) {
    return je.current.useRef(w);
  }, te.useState = function(w) {
    return je.current.useState(w);
  }, te.useSyncExternalStore = function(w, L, ee) {
    return je.current.useSyncExternalStore(w, L, ee);
  }, te.useTransition = function() {
    return je.current.useTransition();
  }, te.version = "18.3.1", te;
}
var Ec;
function va() {
  return Ec || (Ec = 1, la.exports = hp()), la.exports;
}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Cc;
function mp() {
  if (Cc) return Dr;
  Cc = 1;
  var i = va(), s = Symbol.for("react.element"), a = Symbol.for("react.fragment"), c = Object.prototype.hasOwnProperty, d = i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, h = { key: !0, ref: !0, __self: !0, __source: !0 };
  function v(E, g, _) {
    var N, R = {}, P = null, U = null;
    _ !== void 0 && (P = "" + _), g.key !== void 0 && (P = "" + g.key), g.ref !== void 0 && (U = g.ref);
    for (N in g) c.call(g, N) && !h.hasOwnProperty(N) && (R[N] = g[N]);
    if (E && E.defaultProps) for (N in g = E.defaultProps, g) R[N] === void 0 && (R[N] = g[N]);
    return { $$typeof: s, type: E, key: P, ref: U, props: R, _owner: d.current };
  }
  return Dr.Fragment = a, Dr.jsx = v, Dr.jsxs = v, Dr;
}
var _c;
function yp() {
  return _c || (_c = 1, ra.exports = mp()), ra.exports;
}
var f = yp(), k = va();
const vp = /* @__PURE__ */ pp(k);
var Xl = {}, oa = { exports: {} }, be = {}, ia = { exports: {} }, aa = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Nc;
function gp() {
  return Nc || (Nc = 1, (function(i) {
    function s(A, X) {
      var B = A.length;
      A.push(X);
      e: for (; 0 < B; ) {
        var w = B - 1 >>> 1, L = A[w];
        if (0 < d(L, X)) A[w] = X, A[B] = L, B = w;
        else break e;
      }
    }
    function a(A) {
      return A.length === 0 ? null : A[0];
    }
    function c(A) {
      if (A.length === 0) return null;
      var X = A[0], B = A.pop();
      if (B !== X) {
        A[0] = B;
        e: for (var w = 0, L = A.length, ee = L >>> 1; w < ee; ) {
          var re = 2 * (w + 1) - 1, ue = A[re], se = re + 1, ve = A[se];
          if (0 > d(ue, B)) se < L && 0 > d(ve, ue) ? (A[w] = ve, A[se] = B, w = se) : (A[w] = ue, A[re] = B, w = re);
          else if (se < L && 0 > d(ve, B)) A[w] = ve, A[se] = B, w = se;
          else break e;
        }
      }
      return X;
    }
    function d(A, X) {
      var B = A.sortIndex - X.sortIndex;
      return B !== 0 ? B : A.id - X.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var h = performance;
      i.unstable_now = function() {
        return h.now();
      };
    } else {
      var v = Date, E = v.now();
      i.unstable_now = function() {
        return v.now() - E;
      };
    }
    var g = [], _ = [], N = 1, R = null, P = 3, U = !1, q = !1, O = !1, M = typeof setTimeout == "function" ? setTimeout : null, F = typeof clearTimeout == "function" ? clearTimeout : null, G = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function Z(A) {
      for (var X = a(_); X !== null; ) {
        if (X.callback === null) c(_);
        else if (X.startTime <= A) c(_), X.sortIndex = X.expirationTime, s(g, X);
        else break;
        X = a(_);
      }
    }
    function le(A) {
      if (O = !1, Z(A), !q) if (a(g) !== null) q = !0, _e(ae);
      else {
        var X = a(_);
        X !== null && je(le, X.startTime - A);
      }
    }
    function ae(A, X) {
      q = !1, O && (O = !1, F(Le), Le = -1), U = !0;
      var B = P;
      try {
        for (Z(X), R = a(g); R !== null && (!(R.expirationTime > X) || A && !ne()); ) {
          var w = R.callback;
          if (typeof w == "function") {
            R.callback = null, P = R.priorityLevel;
            var L = w(R.expirationTime <= X);
            X = i.unstable_now(), typeof L == "function" ? R.callback = L : R === a(g) && c(g), Z(X);
          } else c(g);
          R = a(g);
        }
        if (R !== null) var ee = !0;
        else {
          var re = a(_);
          re !== null && je(le, re.startTime - X), ee = !1;
        }
        return ee;
      } finally {
        R = null, P = B, U = !1;
      }
    }
    var pe = !1, we = null, Le = -1, I = 5, b = -1;
    function ne() {
      return !(i.unstable_now() - b < I);
    }
    function he() {
      if (we !== null) {
        var A = i.unstable_now();
        b = A;
        var X = !0;
        try {
          X = we(!0, A);
        } finally {
          X ? ye() : (pe = !1, we = null);
        }
      } else pe = !1;
    }
    var ye;
    if (typeof G == "function") ye = function() {
      G(he);
    };
    else if (typeof MessageChannel < "u") {
      var oe = new MessageChannel(), me = oe.port2;
      oe.port1.onmessage = he, ye = function() {
        me.postMessage(null);
      };
    } else ye = function() {
      M(he, 0);
    };
    function _e(A) {
      we = A, pe || (pe = !0, ye());
    }
    function je(A, X) {
      Le = M(function() {
        A(i.unstable_now());
      }, X);
    }
    i.unstable_IdlePriority = 5, i.unstable_ImmediatePriority = 1, i.unstable_LowPriority = 4, i.unstable_NormalPriority = 3, i.unstable_Profiling = null, i.unstable_UserBlockingPriority = 2, i.unstable_cancelCallback = function(A) {
      A.callback = null;
    }, i.unstable_continueExecution = function() {
      q || U || (q = !0, _e(ae));
    }, i.unstable_forceFrameRate = function(A) {
      0 > A || 125 < A ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : I = 0 < A ? Math.floor(1e3 / A) : 5;
    }, i.unstable_getCurrentPriorityLevel = function() {
      return P;
    }, i.unstable_getFirstCallbackNode = function() {
      return a(g);
    }, i.unstable_next = function(A) {
      switch (P) {
        case 1:
        case 2:
        case 3:
          var X = 3;
          break;
        default:
          X = P;
      }
      var B = P;
      P = X;
      try {
        return A();
      } finally {
        P = B;
      }
    }, i.unstable_pauseExecution = function() {
    }, i.unstable_requestPaint = function() {
    }, i.unstable_runWithPriority = function(A, X) {
      switch (A) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          A = 3;
      }
      var B = P;
      P = A;
      try {
        return X();
      } finally {
        P = B;
      }
    }, i.unstable_scheduleCallback = function(A, X, B) {
      var w = i.unstable_now();
      switch (typeof B == "object" && B !== null ? (B = B.delay, B = typeof B == "number" && 0 < B ? w + B : w) : B = w, A) {
        case 1:
          var L = -1;
          break;
        case 2:
          L = 250;
          break;
        case 5:
          L = 1073741823;
          break;
        case 4:
          L = 1e4;
          break;
        default:
          L = 5e3;
      }
      return L = B + L, A = { id: N++, callback: X, priorityLevel: A, startTime: B, expirationTime: L, sortIndex: -1 }, B > w ? (A.sortIndex = B, s(_, A), a(g) === null && A === a(_) && (O ? (F(Le), Le = -1) : O = !0, je(le, B - w))) : (A.sortIndex = L, s(g, A), q || U || (q = !0, _e(ae))), A;
    }, i.unstable_shouldYield = ne, i.unstable_wrapCallback = function(A) {
      var X = P;
      return function() {
        var B = P;
        P = X;
        try {
          return A.apply(this, arguments);
        } finally {
          P = B;
        }
      };
    };
  })(aa)), aa;
}
var Rc;
function wp() {
  return Rc || (Rc = 1, ia.exports = gp()), ia.exports;
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var jc;
function xp() {
  if (jc) return be;
  jc = 1;
  var i = va(), s = wp();
  function a(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var c = /* @__PURE__ */ new Set(), d = {};
  function h(e, t) {
    v(e, t), v(e + "Capture", t);
  }
  function v(e, t) {
    for (d[e] = t, e = 0; e < t.length; e++) c.add(t[e]);
  }
  var E = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), g = Object.prototype.hasOwnProperty, _ = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, N = {}, R = {};
  function P(e) {
    return g.call(R, e) ? !0 : g.call(N, e) ? !1 : _.test(e) ? R[e] = !0 : (N[e] = !0, !1);
  }
  function U(e, t, n, r) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function q(e, t, n, r) {
    if (t === null || typeof t > "u" || U(e, t, n, r)) return !0;
    if (r) return !1;
    if (n !== null) switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
    return !1;
  }
  function O(e, t, n, r, l, o, u) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = o, this.removeEmptyString = u;
  }
  var M = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    M[e] = new O(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    M[t] = new O(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    M[e] = new O(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    M[e] = new O(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    M[e] = new O(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    M[e] = new O(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    M[e] = new O(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    M[e] = new O(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    M[e] = new O(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var F = /[\-:]([a-z])/g;
  function G(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      F,
      G
    );
    M[t] = new O(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(F, G);
    M[t] = new O(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(F, G);
    M[t] = new O(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    M[e] = new O(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), M.xlinkHref = new O("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    M[e] = new O(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function Z(e, t, n, r) {
    var l = M.hasOwnProperty(t) ? M[t] : null;
    (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (q(t, n, l, r) && (n = null), r || l === null ? P(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var le = i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, ae = Symbol.for("react.element"), pe = Symbol.for("react.portal"), we = Symbol.for("react.fragment"), Le = Symbol.for("react.strict_mode"), I = Symbol.for("react.profiler"), b = Symbol.for("react.provider"), ne = Symbol.for("react.context"), he = Symbol.for("react.forward_ref"), ye = Symbol.for("react.suspense"), oe = Symbol.for("react.suspense_list"), me = Symbol.for("react.memo"), _e = Symbol.for("react.lazy"), je = Symbol.for("react.offscreen"), A = Symbol.iterator;
  function X(e) {
    return e === null || typeof e != "object" ? null : (e = A && e[A] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var B = Object.assign, w;
  function L(e) {
    if (w === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      w = t && t[1] || "";
    }
    return `
` + w + e;
  }
  var ee = !1;
  function re(e, t) {
    if (!e || ee) return "";
    ee = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t) if (t = function() {
        throw Error();
      }, Object.defineProperty(t.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(t, []);
        } catch (C) {
          var r = C;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (C) {
          r = C;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (C) {
          r = C;
        }
        e();
      }
    } catch (C) {
      if (C && r && typeof C.stack == "string") {
        for (var l = C.stack.split(`
`), o = r.stack.split(`
`), u = l.length - 1, p = o.length - 1; 1 <= u && 0 <= p && l[u] !== o[p]; ) p--;
        for (; 1 <= u && 0 <= p; u--, p--) if (l[u] !== o[p]) {
          if (u !== 1 || p !== 1)
            do
              if (u--, p--, 0 > p || l[u] !== o[p]) {
                var m = `
` + l[u].replace(" at new ", " at ");
                return e.displayName && m.includes("<anonymous>") && (m = m.replace("<anonymous>", e.displayName)), m;
              }
            while (1 <= u && 0 <= p);
          break;
        }
      }
    } finally {
      ee = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? L(e) : "";
  }
  function ue(e) {
    switch (e.tag) {
      case 5:
        return L(e.type);
      case 16:
        return L("Lazy");
      case 13:
        return L("Suspense");
      case 19:
        return L("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = re(e.type, !1), e;
      case 11:
        return e = re(e.type.render, !1), e;
      case 1:
        return e = re(e.type, !0), e;
      default:
        return "";
    }
  }
  function se(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case we:
        return "Fragment";
      case pe:
        return "Portal";
      case I:
        return "Profiler";
      case Le:
        return "StrictMode";
      case ye:
        return "Suspense";
      case oe:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case ne:
        return (e.displayName || "Context") + ".Consumer";
      case b:
        return (e._context.displayName || "Context") + ".Provider";
      case he:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case me:
        return t = e.displayName || null, t !== null ? t : se(e.type) || "Memo";
      case _e:
        t = e._payload, e = e._init;
        try {
          return se(e(t));
        } catch {
        }
    }
    return null;
  }
  function ve(e) {
    var t = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (t.displayName || "Context") + ".Consumer";
      case 10:
        return (t._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return t;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return se(t);
      case 8:
        return t === Le ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof t == "function") return t.displayName || t.name || null;
        if (typeof t == "string") return t;
    }
    return null;
  }
  function de(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function Se(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function et(e) {
    var t = Se(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var l = n.get, o = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return l.call(this);
      }, set: function(u) {
        r = "" + u, o.call(this, u);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(u) {
        r = "" + u;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function Ur(e) {
    e._valueTracker || (e._valueTracker = et(e));
  }
  function ja(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = Se(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function $r(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function so(e, t) {
    var n = t.checked;
    return B({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function Pa(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = de(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function La(e, t) {
    t = t.checked, t != null && Z(e, "checked", t, !1);
  }
  function co(e, t) {
    La(e, t);
    var n = de(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? fo(e, t.type, n) : t.hasOwnProperty("defaultValue") && fo(e, t.type, de(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function Ta(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function fo(e, t, n) {
    (t !== "number" || $r(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var Xn = Array.isArray;
  function xn(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + de(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = !0, r && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function po(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(a(91));
    return B({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function za(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(a(92));
        if (Xn(n)) {
          if (1 < n.length) throw Error(a(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: de(n) };
  }
  function Ma(e, t) {
    var n = de(t.value), r = de(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function Da(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function Ia(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function ho(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Ia(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var Hr, Oa = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, l);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (Hr = Hr || document.createElement("div"), Hr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Hr.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function Gn(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Jn = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
  }, yd = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Jn).forEach(function(e) {
    yd.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Jn[t] = Jn[e];
    });
  });
  function Fa(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Jn.hasOwnProperty(e) && Jn[e] ? ("" + t).trim() : t + "px";
  }
  function Aa(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, l = Fa(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
    }
  }
  var vd = B({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function mo(e, t) {
    if (t) {
      if (vd[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(a(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(a(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(a(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(a(62));
    }
  }
  function yo(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
    switch (e) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return !1;
      default:
        return !0;
    }
  }
  var vo = null;
  function go(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var wo = null, kn = null, Sn = null;
  function Ua(e) {
    if (e = wr(e)) {
      if (typeof wo != "function") throw Error(a(280));
      var t = e.stateNode;
      t && (t = cl(t), wo(e.stateNode, e.type, t));
    }
  }
  function $a(e) {
    kn ? Sn ? Sn.push(e) : Sn = [e] : kn = e;
  }
  function Ha() {
    if (kn) {
      var e = kn, t = Sn;
      if (Sn = kn = null, Ua(e), t) for (e = 0; e < t.length; e++) Ua(t[e]);
    }
  }
  function Ba(e, t) {
    return e(t);
  }
  function Va() {
  }
  var xo = !1;
  function Wa(e, t, n) {
    if (xo) return e(t, n);
    xo = !0;
    try {
      return Ba(e, t, n);
    } finally {
      xo = !1, (kn !== null || Sn !== null) && (Va(), Ha());
    }
  }
  function Zn(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = cl(n);
    if (r === null) return null;
    n = r[t];
    e: switch (t) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(a(231, t, typeof n));
    return n;
  }
  var ko = !1;
  if (E) try {
    var bn = {};
    Object.defineProperty(bn, "passive", { get: function() {
      ko = !0;
    } }), window.addEventListener("test", bn, bn), window.removeEventListener("test", bn, bn);
  } catch {
    ko = !1;
  }
  function gd(e, t, n, r, l, o, u, p, m) {
    var C = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, C);
    } catch (T) {
      this.onError(T);
    }
  }
  var er = !1, Br = null, Vr = !1, So = null, wd = { onError: function(e) {
    er = !0, Br = e;
  } };
  function xd(e, t, n, r, l, o, u, p, m) {
    er = !1, Br = null, gd.apply(wd, arguments);
  }
  function kd(e, t, n, r, l, o, u, p, m) {
    if (xd.apply(this, arguments), er) {
      if (er) {
        var C = Br;
        er = !1, Br = null;
      } else throw Error(a(198));
      Vr || (Vr = !0, So = C);
    }
  }
  function on(e) {
    var t = e, n = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (n = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? n : null;
  }
  function Qa(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function qa(e) {
    if (on(e) !== e) throw Error(a(188));
  }
  function Sd(e) {
    var t = e.alternate;
    if (!t) {
      if (t = on(e), t === null) throw Error(a(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var l = n.return;
      if (l === null) break;
      var o = l.alternate;
      if (o === null) {
        if (r = l.return, r !== null) {
          n = r;
          continue;
        }
        break;
      }
      if (l.child === o.child) {
        for (o = l.child; o; ) {
          if (o === n) return qa(l), e;
          if (o === r) return qa(l), t;
          o = o.sibling;
        }
        throw Error(a(188));
      }
      if (n.return !== r.return) n = l, r = o;
      else {
        for (var u = !1, p = l.child; p; ) {
          if (p === n) {
            u = !0, n = l, r = o;
            break;
          }
          if (p === r) {
            u = !0, r = l, n = o;
            break;
          }
          p = p.sibling;
        }
        if (!u) {
          for (p = o.child; p; ) {
            if (p === n) {
              u = !0, n = o, r = l;
              break;
            }
            if (p === r) {
              u = !0, r = o, n = l;
              break;
            }
            p = p.sibling;
          }
          if (!u) throw Error(a(189));
        }
      }
      if (n.alternate !== r) throw Error(a(190));
    }
    if (n.tag !== 3) throw Error(a(188));
    return n.stateNode.current === n ? e : t;
  }
  function Ka(e) {
    return e = Sd(e), e !== null ? Ya(e) : null;
  }
  function Ya(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = Ya(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var Xa = s.unstable_scheduleCallback, Ga = s.unstable_cancelCallback, Ed = s.unstable_shouldYield, Cd = s.unstable_requestPaint, Te = s.unstable_now, _d = s.unstable_getCurrentPriorityLevel, Eo = s.unstable_ImmediatePriority, Ja = s.unstable_UserBlockingPriority, Wr = s.unstable_NormalPriority, Nd = s.unstable_LowPriority, Za = s.unstable_IdlePriority, Qr = null, Ct = null;
  function Rd(e) {
    if (Ct && typeof Ct.onCommitFiberRoot == "function") try {
      Ct.onCommitFiberRoot(Qr, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var ft = Math.clz32 ? Math.clz32 : Ld, jd = Math.log, Pd = Math.LN2;
  function Ld(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (jd(e) / Pd | 0) | 0;
  }
  var qr = 64, Kr = 4194304;
  function tr(e) {
    switch (e & -e) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e;
    }
  }
  function Yr(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, l = e.suspendedLanes, o = e.pingedLanes, u = n & 268435455;
    if (u !== 0) {
      var p = u & ~l;
      p !== 0 ? r = tr(p) : (o &= u, o !== 0 && (r = tr(o)));
    } else u = n & ~l, u !== 0 ? r = tr(u) : o !== 0 && (r = tr(o));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & l) === 0 && (l = r & -r, o = t & -t, l >= o || l === 16 && (o & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - ft(t), l = 1 << n, r |= e[n], t &= ~l;
    return r;
  }
  function Td(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return t + 250;
      case 8:
      case 16:
      case 32:
      case 64:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function zd(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
      var u = 31 - ft(o), p = 1 << u, m = l[u];
      m === -1 ? ((p & n) === 0 || (p & r) !== 0) && (l[u] = Td(p, t)) : m <= t && (e.expiredLanes |= p), o &= ~p;
    }
  }
  function Co(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function ba() {
    var e = qr;
    return qr <<= 1, (qr & 4194240) === 0 && (qr = 64), e;
  }
  function _o(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function nr(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - ft(t), e[t] = n;
  }
  function Md(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - ft(n), o = 1 << l;
      t[l] = 0, r[l] = -1, e[l] = -1, n &= ~o;
    }
  }
  function No(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - ft(n), l = 1 << r;
      l & t | e[r] & t && (e[r] |= t), n &= ~l;
    }
  }
  var fe = 0;
  function eu(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var tu, Ro, nu, ru, lu, jo = !1, Xr = [], Ut = null, $t = null, Ht = null, rr = /* @__PURE__ */ new Map(), lr = /* @__PURE__ */ new Map(), Bt = [], Dd = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function ou(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Ut = null;
        break;
      case "dragenter":
      case "dragleave":
        $t = null;
        break;
      case "mouseover":
      case "mouseout":
        Ht = null;
        break;
      case "pointerover":
      case "pointerout":
        rr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        lr.delete(t.pointerId);
    }
  }
  function or(e, t, n, r, l, o) {
    return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [l] }, t !== null && (t = wr(t), t !== null && Ro(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function Id(e, t, n, r, l) {
    switch (t) {
      case "focusin":
        return Ut = or(Ut, e, t, n, r, l), !0;
      case "dragenter":
        return $t = or($t, e, t, n, r, l), !0;
      case "mouseover":
        return Ht = or(Ht, e, t, n, r, l), !0;
      case "pointerover":
        var o = l.pointerId;
        return rr.set(o, or(rr.get(o) || null, e, t, n, r, l)), !0;
      case "gotpointercapture":
        return o = l.pointerId, lr.set(o, or(lr.get(o) || null, e, t, n, r, l)), !0;
    }
    return !1;
  }
  function iu(e) {
    var t = an(e.target);
    if (t !== null) {
      var n = on(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = Qa(n), t !== null) {
            e.blockedOn = t, lu(e.priority, function() {
              nu(n);
            });
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Gr(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Lo(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        vo = r, n.target.dispatchEvent(r), vo = null;
      } else return t = wr(n), t !== null && Ro(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function au(e, t, n) {
    Gr(e) && n.delete(t);
  }
  function Od() {
    jo = !1, Ut !== null && Gr(Ut) && (Ut = null), $t !== null && Gr($t) && ($t = null), Ht !== null && Gr(Ht) && (Ht = null), rr.forEach(au), lr.forEach(au);
  }
  function ir(e, t) {
    e.blockedOn === t && (e.blockedOn = null, jo || (jo = !0, s.unstable_scheduleCallback(s.unstable_NormalPriority, Od)));
  }
  function ar(e) {
    function t(l) {
      return ir(l, e);
    }
    if (0 < Xr.length) {
      ir(Xr[0], e);
      for (var n = 1; n < Xr.length; n++) {
        var r = Xr[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (Ut !== null && ir(Ut, e), $t !== null && ir($t, e), Ht !== null && ir(Ht, e), rr.forEach(t), lr.forEach(t), n = 0; n < Bt.length; n++) r = Bt[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Bt.length && (n = Bt[0], n.blockedOn === null); ) iu(n), n.blockedOn === null && Bt.shift();
  }
  var En = le.ReactCurrentBatchConfig, Jr = !0;
  function Fd(e, t, n, r) {
    var l = fe, o = En.transition;
    En.transition = null;
    try {
      fe = 1, Po(e, t, n, r);
    } finally {
      fe = l, En.transition = o;
    }
  }
  function Ad(e, t, n, r) {
    var l = fe, o = En.transition;
    En.transition = null;
    try {
      fe = 4, Po(e, t, n, r);
    } finally {
      fe = l, En.transition = o;
    }
  }
  function Po(e, t, n, r) {
    if (Jr) {
      var l = Lo(e, t, n, r);
      if (l === null) Ko(e, t, r, Zr, n), ou(e, r);
      else if (Id(l, e, t, n, r)) r.stopPropagation();
      else if (ou(e, r), t & 4 && -1 < Dd.indexOf(e)) {
        for (; l !== null; ) {
          var o = wr(l);
          if (o !== null && tu(o), o = Lo(e, t, n, r), o === null && Ko(e, t, r, Zr, n), o === l) break;
          l = o;
        }
        l !== null && r.stopPropagation();
      } else Ko(e, t, r, null, n);
    }
  }
  var Zr = null;
  function Lo(e, t, n, r) {
    if (Zr = null, e = go(r), e = an(e), e !== null) if (t = on(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = Qa(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Zr = e, null;
  }
  function uu(e) {
    switch (e) {
      case "cancel":
      case "click":
      case "close":
      case "contextmenu":
      case "copy":
      case "cut":
      case "auxclick":
      case "dblclick":
      case "dragend":
      case "dragstart":
      case "drop":
      case "focusin":
      case "focusout":
      case "input":
      case "invalid":
      case "keydown":
      case "keypress":
      case "keyup":
      case "mousedown":
      case "mouseup":
      case "paste":
      case "pause":
      case "play":
      case "pointercancel":
      case "pointerdown":
      case "pointerup":
      case "ratechange":
      case "reset":
      case "resize":
      case "seeked":
      case "submit":
      case "touchcancel":
      case "touchend":
      case "touchstart":
      case "volumechange":
      case "change":
      case "selectionchange":
      case "textInput":
      case "compositionstart":
      case "compositionend":
      case "compositionupdate":
      case "beforeblur":
      case "afterblur":
      case "beforeinput":
      case "blur":
      case "fullscreenchange":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
      case "drag":
      case "dragenter":
      case "dragexit":
      case "dragleave":
      case "dragover":
      case "mousemove":
      case "mouseout":
      case "mouseover":
      case "pointermove":
      case "pointerout":
      case "pointerover":
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (_d()) {
          case Eo:
            return 1;
          case Ja:
            return 4;
          case Wr:
          case Nd:
            return 16;
          case Za:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Vt = null, To = null, br = null;
  function su() {
    if (br) return br;
    var e, t = To, n = t.length, r, l = "value" in Vt ? Vt.value : Vt.textContent, o = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var u = n - e;
    for (r = 1; r <= u && t[n - r] === l[o - r]; r++) ;
    return br = l.slice(e, 1 < r ? 1 - r : void 0);
  }
  function el(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function tl() {
    return !0;
  }
  function cu() {
    return !1;
  }
  function tt(e) {
    function t(n, r, l, o, u) {
      this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = o, this.target = u, this.currentTarget = null;
      for (var p in e) e.hasOwnProperty(p) && (n = e[p], this[p] = n ? n(o) : o[p]);
      return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? tl : cu, this.isPropagationStopped = cu, this;
    }
    return B(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = tl);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = tl);
    }, persist: function() {
    }, isPersistent: tl }), t;
  }
  var Cn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, zo = tt(Cn), ur = B({}, Cn, { view: 0, detail: 0 }), Ud = tt(ur), Mo, Do, sr, nl = B({}, ur, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: Oo, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== sr && (sr && e.type === "mousemove" ? (Mo = e.screenX - sr.screenX, Do = e.screenY - sr.screenY) : Do = Mo = 0, sr = e), Mo);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : Do;
  } }), du = tt(nl), $d = B({}, nl, { dataTransfer: 0 }), Hd = tt($d), Bd = B({}, ur, { relatedTarget: 0 }), Io = tt(Bd), Vd = B({}, Cn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Wd = tt(Vd), Qd = B({}, Cn, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), qd = tt(Qd), Kd = B({}, Cn, { data: 0 }), fu = tt(Kd), Yd = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  }, Xd = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  }, Gd = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Jd(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Gd[e]) ? !!t[e] : !1;
  }
  function Oo() {
    return Jd;
  }
  var Zd = B({}, ur, { key: function(e) {
    if (e.key) {
      var t = Yd[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = el(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Xd[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: Oo, charCode: function(e) {
    return e.type === "keypress" ? el(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? el(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), bd = tt(Zd), ef = B({}, nl, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), pu = tt(ef), tf = B({}, ur, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: Oo }), nf = tt(tf), rf = B({}, Cn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), lf = tt(rf), of = B({}, nl, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), af = tt(of), uf = [9, 13, 27, 32], Fo = E && "CompositionEvent" in window, cr = null;
  E && "documentMode" in document && (cr = document.documentMode);
  var sf = E && "TextEvent" in window && !cr, hu = E && (!Fo || cr && 8 < cr && 11 >= cr), mu = " ", yu = !1;
  function vu(e, t) {
    switch (e) {
      case "keyup":
        return uf.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function gu(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var _n = !1;
  function cf(e, t) {
    switch (e) {
      case "compositionend":
        return gu(t);
      case "keypress":
        return t.which !== 32 ? null : (yu = !0, mu);
      case "textInput":
        return e = t.data, e === mu && yu ? null : e;
      default:
        return null;
    }
  }
  function df(e, t) {
    if (_n) return e === "compositionend" || !Fo && vu(e, t) ? (e = su(), br = To = Vt = null, _n = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return hu && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var ff = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function wu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!ff[e.type] : t === "textarea";
  }
  function xu(e, t, n, r) {
    $a(r), t = al(t, "onChange"), 0 < t.length && (n = new zo("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var dr = null, fr = null;
  function pf(e) {
    Au(e, 0);
  }
  function rl(e) {
    var t = Ln(e);
    if (ja(t)) return e;
  }
  function hf(e, t) {
    if (e === "change") return t;
  }
  var ku = !1;
  if (E) {
    var Ao;
    if (E) {
      var Uo = "oninput" in document;
      if (!Uo) {
        var Su = document.createElement("div");
        Su.setAttribute("oninput", "return;"), Uo = typeof Su.oninput == "function";
      }
      Ao = Uo;
    } else Ao = !1;
    ku = Ao && (!document.documentMode || 9 < document.documentMode);
  }
  function Eu() {
    dr && (dr.detachEvent("onpropertychange", Cu), fr = dr = null);
  }
  function Cu(e) {
    if (e.propertyName === "value" && rl(fr)) {
      var t = [];
      xu(t, fr, e, go(e)), Wa(pf, t);
    }
  }
  function mf(e, t, n) {
    e === "focusin" ? (Eu(), dr = t, fr = n, dr.attachEvent("onpropertychange", Cu)) : e === "focusout" && Eu();
  }
  function yf(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return rl(fr);
  }
  function vf(e, t) {
    if (e === "click") return rl(t);
  }
  function gf(e, t) {
    if (e === "input" || e === "change") return rl(t);
  }
  function wf(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var pt = typeof Object.is == "function" ? Object.is : wf;
  function pr(e, t) {
    if (pt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var l = n[r];
      if (!g.call(t, l) || !pt(e[l], t[l])) return !1;
    }
    return !0;
  }
  function _u(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Nu(e, t) {
    var n = _u(e);
    e = 0;
    for (var r; n; ) {
      if (n.nodeType === 3) {
        if (r = e + n.textContent.length, e <= t && r >= t) return { node: n, offset: t - e };
        e = r;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = _u(n);
    }
  }
  function Ru(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Ru(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function ju() {
    for (var e = window, t = $r(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = $r(e.document);
    }
    return t;
  }
  function $o(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function xf(e) {
    var t = ju(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Ru(n.ownerDocument.documentElement, n)) {
      if (r !== null && $o(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, o = Math.min(r.start, l);
          r = r.end === void 0 ? o : Math.min(r.end, l), !e.extend && o > r && (l = r, r = o, o = l), l = Nu(n, o);
          var u = Nu(
            n,
            r
          );
          l && u && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== u.node || e.focusOffset !== u.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), o > r ? (e.addRange(t), e.extend(u.node, u.offset)) : (t.setEnd(u.node, u.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var kf = E && "documentMode" in document && 11 >= document.documentMode, Nn = null, Ho = null, hr = null, Bo = !1;
  function Pu(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Bo || Nn == null || Nn !== $r(r) || (r = Nn, "selectionStart" in r && $o(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), hr && pr(hr, r) || (hr = r, r = al(Ho, "onSelect"), 0 < r.length && (t = new zo("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = Nn)));
  }
  function ll(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var Rn = { animationend: ll("Animation", "AnimationEnd"), animationiteration: ll("Animation", "AnimationIteration"), animationstart: ll("Animation", "AnimationStart"), transitionend: ll("Transition", "TransitionEnd") }, Vo = {}, Lu = {};
  E && (Lu = document.createElement("div").style, "AnimationEvent" in window || (delete Rn.animationend.animation, delete Rn.animationiteration.animation, delete Rn.animationstart.animation), "TransitionEvent" in window || delete Rn.transitionend.transition);
  function ol(e) {
    if (Vo[e]) return Vo[e];
    if (!Rn[e]) return e;
    var t = Rn[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in Lu) return Vo[e] = t[n];
    return e;
  }
  var Tu = ol("animationend"), zu = ol("animationiteration"), Mu = ol("animationstart"), Du = ol("transitionend"), Iu = /* @__PURE__ */ new Map(), Ou = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Wt(e, t) {
    Iu.set(e, t), h(t, [e]);
  }
  for (var Wo = 0; Wo < Ou.length; Wo++) {
    var Qo = Ou[Wo], Sf = Qo.toLowerCase(), Ef = Qo[0].toUpperCase() + Qo.slice(1);
    Wt(Sf, "on" + Ef);
  }
  Wt(Tu, "onAnimationEnd"), Wt(zu, "onAnimationIteration"), Wt(Mu, "onAnimationStart"), Wt("dblclick", "onDoubleClick"), Wt("focusin", "onFocus"), Wt("focusout", "onBlur"), Wt(Du, "onTransitionEnd"), v("onMouseEnter", ["mouseout", "mouseover"]), v("onMouseLeave", ["mouseout", "mouseover"]), v("onPointerEnter", ["pointerout", "pointerover"]), v("onPointerLeave", ["pointerout", "pointerover"]), h("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), h("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), h("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), h("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), h("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), h("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var mr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Cf = new Set("cancel close invalid load scroll toggle".split(" ").concat(mr));
  function Fu(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, kd(r, t, void 0, e), e.currentTarget = null;
  }
  function Au(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], l = r.event;
      r = r.listeners;
      e: {
        var o = void 0;
        if (t) for (var u = r.length - 1; 0 <= u; u--) {
          var p = r[u], m = p.instance, C = p.currentTarget;
          if (p = p.listener, m !== o && l.isPropagationStopped()) break e;
          Fu(l, p, C), o = m;
        }
        else for (u = 0; u < r.length; u++) {
          if (p = r[u], m = p.instance, C = p.currentTarget, p = p.listener, m !== o && l.isPropagationStopped()) break e;
          Fu(l, p, C), o = m;
        }
      }
    }
    if (Vr) throw e = So, Vr = !1, So = null, e;
  }
  function xe(e, t) {
    var n = t[bo];
    n === void 0 && (n = t[bo] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (Uu(t, e, 2, !1), n.add(r));
  }
  function qo(e, t, n) {
    var r = 0;
    t && (r |= 4), Uu(n, e, r, t);
  }
  var il = "_reactListening" + Math.random().toString(36).slice(2);
  function yr(e) {
    if (!e[il]) {
      e[il] = !0, c.forEach(function(n) {
        n !== "selectionchange" && (Cf.has(n) || qo(n, !1, e), qo(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[il] || (t[il] = !0, qo("selectionchange", !1, t));
    }
  }
  function Uu(e, t, n, r) {
    switch (uu(t)) {
      case 1:
        var l = Fd;
        break;
      case 4:
        l = Ad;
        break;
      default:
        l = Po;
    }
    n = l.bind(null, t, n, e), l = void 0, !ko || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function Ko(e, t, n, r, l) {
    var o = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var u = r.tag;
      if (u === 3 || u === 4) {
        var p = r.stateNode.containerInfo;
        if (p === l || p.nodeType === 8 && p.parentNode === l) break;
        if (u === 4) for (u = r.return; u !== null; ) {
          var m = u.tag;
          if ((m === 3 || m === 4) && (m = u.stateNode.containerInfo, m === l || m.nodeType === 8 && m.parentNode === l)) return;
          u = u.return;
        }
        for (; p !== null; ) {
          if (u = an(p), u === null) return;
          if (m = u.tag, m === 5 || m === 6) {
            r = o = u;
            continue e;
          }
          p = p.parentNode;
        }
      }
      r = r.return;
    }
    Wa(function() {
      var C = o, T = go(n), z = [];
      e: {
        var j = Iu.get(e);
        if (j !== void 0) {
          var $ = zo, V = e;
          switch (e) {
            case "keypress":
              if (el(n) === 0) break e;
            case "keydown":
            case "keyup":
              $ = bd;
              break;
            case "focusin":
              V = "focus", $ = Io;
              break;
            case "focusout":
              V = "blur", $ = Io;
              break;
            case "beforeblur":
            case "afterblur":
              $ = Io;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              $ = du;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              $ = Hd;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              $ = nf;
              break;
            case Tu:
            case zu:
            case Mu:
              $ = Wd;
              break;
            case Du:
              $ = lf;
              break;
            case "scroll":
              $ = Ud;
              break;
            case "wheel":
              $ = af;
              break;
            case "copy":
            case "cut":
            case "paste":
              $ = qd;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              $ = pu;
          }
          var W = (t & 4) !== 0, ze = !W && e === "scroll", x = W ? j !== null ? j + "Capture" : null : j;
          W = [];
          for (var y = C, S; y !== null; ) {
            S = y;
            var D = S.stateNode;
            if (S.tag === 5 && D !== null && (S = D, x !== null && (D = Zn(y, x), D != null && W.push(vr(y, D, S)))), ze) break;
            y = y.return;
          }
          0 < W.length && (j = new $(j, V, null, n, T), z.push({ event: j, listeners: W }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (j = e === "mouseover" || e === "pointerover", $ = e === "mouseout" || e === "pointerout", j && n !== vo && (V = n.relatedTarget || n.fromElement) && (an(V) || V[Pt])) break e;
          if (($ || j) && (j = T.window === T ? T : (j = T.ownerDocument) ? j.defaultView || j.parentWindow : window, $ ? (V = n.relatedTarget || n.toElement, $ = C, V = V ? an(V) : null, V !== null && (ze = on(V), V !== ze || V.tag !== 5 && V.tag !== 6) && (V = null)) : ($ = null, V = C), $ !== V)) {
            if (W = du, D = "onMouseLeave", x = "onMouseEnter", y = "mouse", (e === "pointerout" || e === "pointerover") && (W = pu, D = "onPointerLeave", x = "onPointerEnter", y = "pointer"), ze = $ == null ? j : Ln($), S = V == null ? j : Ln(V), j = new W(D, y + "leave", $, n, T), j.target = ze, j.relatedTarget = S, D = null, an(T) === C && (W = new W(x, y + "enter", V, n, T), W.target = S, W.relatedTarget = ze, D = W), ze = D, $ && V) t: {
              for (W = $, x = V, y = 0, S = W; S; S = jn(S)) y++;
              for (S = 0, D = x; D; D = jn(D)) S++;
              for (; 0 < y - S; ) W = jn(W), y--;
              for (; 0 < S - y; ) x = jn(x), S--;
              for (; y--; ) {
                if (W === x || x !== null && W === x.alternate) break t;
                W = jn(W), x = jn(x);
              }
              W = null;
            }
            else W = null;
            $ !== null && $u(z, j, $, W, !1), V !== null && ze !== null && $u(z, ze, V, W, !0);
          }
        }
        e: {
          if (j = C ? Ln(C) : window, $ = j.nodeName && j.nodeName.toLowerCase(), $ === "select" || $ === "input" && j.type === "file") var Q = hf;
          else if (wu(j)) if (ku) Q = gf;
          else {
            Q = yf;
            var K = mf;
          }
          else ($ = j.nodeName) && $.toLowerCase() === "input" && (j.type === "checkbox" || j.type === "radio") && (Q = vf);
          if (Q && (Q = Q(e, C))) {
            xu(z, Q, n, T);
            break e;
          }
          K && K(e, j, C), e === "focusout" && (K = j._wrapperState) && K.controlled && j.type === "number" && fo(j, "number", j.value);
        }
        switch (K = C ? Ln(C) : window, e) {
          case "focusin":
            (wu(K) || K.contentEditable === "true") && (Nn = K, Ho = C, hr = null);
            break;
          case "focusout":
            hr = Ho = Nn = null;
            break;
          case "mousedown":
            Bo = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Bo = !1, Pu(z, n, T);
            break;
          case "selectionchange":
            if (kf) break;
          case "keydown":
          case "keyup":
            Pu(z, n, T);
        }
        var Y;
        if (Fo) e: {
          switch (e) {
            case "compositionstart":
              var J = "onCompositionStart";
              break e;
            case "compositionend":
              J = "onCompositionEnd";
              break e;
            case "compositionupdate":
              J = "onCompositionUpdate";
              break e;
          }
          J = void 0;
        }
        else _n ? vu(e, n) && (J = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (J = "onCompositionStart");
        J && (hu && n.locale !== "ko" && (_n || J !== "onCompositionStart" ? J === "onCompositionEnd" && _n && (Y = su()) : (Vt = T, To = "value" in Vt ? Vt.value : Vt.textContent, _n = !0)), K = al(C, J), 0 < K.length && (J = new fu(J, e, null, n, T), z.push({ event: J, listeners: K }), Y ? J.data = Y : (Y = gu(n), Y !== null && (J.data = Y)))), (Y = sf ? cf(e, n) : df(e, n)) && (C = al(C, "onBeforeInput"), 0 < C.length && (T = new fu("onBeforeInput", "beforeinput", null, n, T), z.push({ event: T, listeners: C }), T.data = Y));
      }
      Au(z, t);
    });
  }
  function vr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function al(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var l = e, o = l.stateNode;
      l.tag === 5 && o !== null && (l = o, o = Zn(e, n), o != null && r.unshift(vr(e, o, l)), o = Zn(e, t), o != null && r.push(vr(e, o, l))), e = e.return;
    }
    return r;
  }
  function jn(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function $u(e, t, n, r, l) {
    for (var o = t._reactName, u = []; n !== null && n !== r; ) {
      var p = n, m = p.alternate, C = p.stateNode;
      if (m !== null && m === r) break;
      p.tag === 5 && C !== null && (p = C, l ? (m = Zn(n, o), m != null && u.unshift(vr(n, m, p))) : l || (m = Zn(n, o), m != null && u.push(vr(n, m, p)))), n = n.return;
    }
    u.length !== 0 && e.push({ event: t, listeners: u });
  }
  var _f = /\r\n?/g, Nf = /\u0000|\uFFFD/g;
  function Hu(e) {
    return (typeof e == "string" ? e : "" + e).replace(_f, `
`).replace(Nf, "");
  }
  function ul(e, t, n) {
    if (t = Hu(t), Hu(e) !== t && n) throw Error(a(425));
  }
  function sl() {
  }
  var Yo = null, Xo = null;
  function Go(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Jo = typeof setTimeout == "function" ? setTimeout : void 0, Rf = typeof clearTimeout == "function" ? clearTimeout : void 0, Bu = typeof Promise == "function" ? Promise : void 0, jf = typeof queueMicrotask == "function" ? queueMicrotask : typeof Bu < "u" ? function(e) {
    return Bu.resolve(null).then(e).catch(Pf);
  } : Jo;
  function Pf(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Zo(e, t) {
    var n = t, r = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
        if (r === 0) {
          e.removeChild(l), ar(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = l;
    } while (n);
    ar(t);
  }
  function Qt(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  function Vu(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?") {
          if (t === 0) return e;
          t--;
        } else n === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var Pn = Math.random().toString(36).slice(2), _t = "__reactFiber$" + Pn, gr = "__reactProps$" + Pn, Pt = "__reactContainer$" + Pn, bo = "__reactEvents$" + Pn, Lf = "__reactListeners$" + Pn, Tf = "__reactHandles$" + Pn;
  function an(e) {
    var t = e[_t];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[Pt] || n[_t]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Vu(e); e !== null; ) {
          if (n = e[_t]) return n;
          e = Vu(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function wr(e) {
    return e = e[_t] || e[Pt], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function Ln(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(a(33));
  }
  function cl(e) {
    return e[gr] || null;
  }
  var ei = [], Tn = -1;
  function qt(e) {
    return { current: e };
  }
  function ke(e) {
    0 > Tn || (e.current = ei[Tn], ei[Tn] = null, Tn--);
  }
  function ge(e, t) {
    Tn++, ei[Tn] = e.current, e.current = t;
  }
  var Kt = {}, Be = qt(Kt), Ye = qt(!1), un = Kt;
  function zn(e, t) {
    var n = e.type.contextTypes;
    if (!n) return Kt;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var l = {}, o;
    for (o in n) l[o] = t[o];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function Xe(e) {
    return e = e.childContextTypes, e != null;
  }
  function dl() {
    ke(Ye), ke(Be);
  }
  function Wu(e, t, n) {
    if (Be.current !== Kt) throw Error(a(168));
    ge(Be, t), ge(Ye, n);
  }
  function Qu(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(a(108, ve(e) || "Unknown", l));
    return B({}, n, r);
  }
  function fl(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Kt, un = Be.current, ge(Be, e), ge(Ye, Ye.current), !0;
  }
  function qu(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(a(169));
    n ? (e = Qu(e, t, un), r.__reactInternalMemoizedMergedChildContext = e, ke(Ye), ke(Be), ge(Be, e)) : ke(Ye), ge(Ye, n);
  }
  var Lt = null, pl = !1, ti = !1;
  function Ku(e) {
    Lt === null ? Lt = [e] : Lt.push(e);
  }
  function zf(e) {
    pl = !0, Ku(e);
  }
  function Yt() {
    if (!ti && Lt !== null) {
      ti = !0;
      var e = 0, t = fe;
      try {
        var n = Lt;
        for (fe = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        Lt = null, pl = !1;
      } catch (l) {
        throw Lt !== null && (Lt = Lt.slice(e + 1)), Xa(Eo, Yt), l;
      } finally {
        fe = t, ti = !1;
      }
    }
    return null;
  }
  var Mn = [], Dn = 0, hl = null, ml = 0, it = [], at = 0, sn = null, Tt = 1, zt = "";
  function cn(e, t) {
    Mn[Dn++] = ml, Mn[Dn++] = hl, hl = e, ml = t;
  }
  function Yu(e, t, n) {
    it[at++] = Tt, it[at++] = zt, it[at++] = sn, sn = e;
    var r = Tt;
    e = zt;
    var l = 32 - ft(r) - 1;
    r &= ~(1 << l), n += 1;
    var o = 32 - ft(t) + l;
    if (30 < o) {
      var u = l - l % 5;
      o = (r & (1 << u) - 1).toString(32), r >>= u, l -= u, Tt = 1 << 32 - ft(t) + l | n << l | r, zt = o + e;
    } else Tt = 1 << o | n << l | r, zt = e;
  }
  function ni(e) {
    e.return !== null && (cn(e, 1), Yu(e, 1, 0));
  }
  function ri(e) {
    for (; e === hl; ) hl = Mn[--Dn], Mn[Dn] = null, ml = Mn[--Dn], Mn[Dn] = null;
    for (; e === sn; ) sn = it[--at], it[at] = null, zt = it[--at], it[at] = null, Tt = it[--at], it[at] = null;
  }
  var nt = null, rt = null, Ee = !1, ht = null;
  function Xu(e, t) {
    var n = dt(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function Gu(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, nt = e, rt = Qt(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, nt = e, rt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = sn !== null ? { id: Tt, overflow: zt } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = dt(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, nt = e, rt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function li(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function oi(e) {
    if (Ee) {
      var t = rt;
      if (t) {
        var n = t;
        if (!Gu(e, t)) {
          if (li(e)) throw Error(a(418));
          t = Qt(n.nextSibling);
          var r = nt;
          t && Gu(e, t) ? Xu(r, n) : (e.flags = e.flags & -4097 | 2, Ee = !1, nt = e);
        }
      } else {
        if (li(e)) throw Error(a(418));
        e.flags = e.flags & -4097 | 2, Ee = !1, nt = e;
      }
    }
  }
  function Ju(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    nt = e;
  }
  function yl(e) {
    if (e !== nt) return !1;
    if (!Ee) return Ju(e), Ee = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !Go(e.type, e.memoizedProps)), t && (t = rt)) {
      if (li(e)) throw Zu(), Error(a(418));
      for (; t; ) Xu(e, t), t = Qt(t.nextSibling);
    }
    if (Ju(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(a(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                rt = Qt(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        rt = null;
      }
    } else rt = nt ? Qt(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Zu() {
    for (var e = rt; e; ) e = Qt(e.nextSibling);
  }
  function In() {
    rt = nt = null, Ee = !1;
  }
  function ii(e) {
    ht === null ? ht = [e] : ht.push(e);
  }
  var Mf = le.ReactCurrentBatchConfig;
  function xr(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(a(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(a(147, e));
        var l = r, o = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(u) {
          var p = l.refs;
          u === null ? delete p[o] : p[o] = u;
        }, t._stringRef = o, t);
      }
      if (typeof e != "string") throw Error(a(284));
      if (!n._owner) throw Error(a(290, e));
    }
    return e;
  }
  function vl(e, t) {
    throw e = Object.prototype.toString.call(t), Error(a(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function bu(e) {
    var t = e._init;
    return t(e._payload);
  }
  function es(e) {
    function t(x, y) {
      if (e) {
        var S = x.deletions;
        S === null ? (x.deletions = [y], x.flags |= 16) : S.push(y);
      }
    }
    function n(x, y) {
      if (!e) return null;
      for (; y !== null; ) t(x, y), y = y.sibling;
      return null;
    }
    function r(x, y) {
      for (x = /* @__PURE__ */ new Map(); y !== null; ) y.key !== null ? x.set(y.key, y) : x.set(y.index, y), y = y.sibling;
      return x;
    }
    function l(x, y) {
      return x = nn(x, y), x.index = 0, x.sibling = null, x;
    }
    function o(x, y, S) {
      return x.index = S, e ? (S = x.alternate, S !== null ? (S = S.index, S < y ? (x.flags |= 2, y) : S) : (x.flags |= 2, y)) : (x.flags |= 1048576, y);
    }
    function u(x) {
      return e && x.alternate === null && (x.flags |= 2), x;
    }
    function p(x, y, S, D) {
      return y === null || y.tag !== 6 ? (y = Ji(S, x.mode, D), y.return = x, y) : (y = l(y, S), y.return = x, y);
    }
    function m(x, y, S, D) {
      var Q = S.type;
      return Q === we ? T(x, y, S.props.children, D, S.key) : y !== null && (y.elementType === Q || typeof Q == "object" && Q !== null && Q.$$typeof === _e && bu(Q) === y.type) ? (D = l(y, S.props), D.ref = xr(x, y, S), D.return = x, D) : (D = Hl(S.type, S.key, S.props, null, x.mode, D), D.ref = xr(x, y, S), D.return = x, D);
    }
    function C(x, y, S, D) {
      return y === null || y.tag !== 4 || y.stateNode.containerInfo !== S.containerInfo || y.stateNode.implementation !== S.implementation ? (y = Zi(S, x.mode, D), y.return = x, y) : (y = l(y, S.children || []), y.return = x, y);
    }
    function T(x, y, S, D, Q) {
      return y === null || y.tag !== 7 ? (y = gn(S, x.mode, D, Q), y.return = x, y) : (y = l(y, S), y.return = x, y);
    }
    function z(x, y, S) {
      if (typeof y == "string" && y !== "" || typeof y == "number") return y = Ji("" + y, x.mode, S), y.return = x, y;
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case ae:
            return S = Hl(y.type, y.key, y.props, null, x.mode, S), S.ref = xr(x, null, y), S.return = x, S;
          case pe:
            return y = Zi(y, x.mode, S), y.return = x, y;
          case _e:
            var D = y._init;
            return z(x, D(y._payload), S);
        }
        if (Xn(y) || X(y)) return y = gn(y, x.mode, S, null), y.return = x, y;
        vl(x, y);
      }
      return null;
    }
    function j(x, y, S, D) {
      var Q = y !== null ? y.key : null;
      if (typeof S == "string" && S !== "" || typeof S == "number") return Q !== null ? null : p(x, y, "" + S, D);
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case ae:
            return S.key === Q ? m(x, y, S, D) : null;
          case pe:
            return S.key === Q ? C(x, y, S, D) : null;
          case _e:
            return Q = S._init, j(
              x,
              y,
              Q(S._payload),
              D
            );
        }
        if (Xn(S) || X(S)) return Q !== null ? null : T(x, y, S, D, null);
        vl(x, S);
      }
      return null;
    }
    function $(x, y, S, D, Q) {
      if (typeof D == "string" && D !== "" || typeof D == "number") return x = x.get(S) || null, p(y, x, "" + D, Q);
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case ae:
            return x = x.get(D.key === null ? S : D.key) || null, m(y, x, D, Q);
          case pe:
            return x = x.get(D.key === null ? S : D.key) || null, C(y, x, D, Q);
          case _e:
            var K = D._init;
            return $(x, y, S, K(D._payload), Q);
        }
        if (Xn(D) || X(D)) return x = x.get(S) || null, T(y, x, D, Q, null);
        vl(y, D);
      }
      return null;
    }
    function V(x, y, S, D) {
      for (var Q = null, K = null, Y = y, J = y = 0, Ue = null; Y !== null && J < S.length; J++) {
        Y.index > J ? (Ue = Y, Y = null) : Ue = Y.sibling;
        var ce = j(x, Y, S[J], D);
        if (ce === null) {
          Y === null && (Y = Ue);
          break;
        }
        e && Y && ce.alternate === null && t(x, Y), y = o(ce, y, J), K === null ? Q = ce : K.sibling = ce, K = ce, Y = Ue;
      }
      if (J === S.length) return n(x, Y), Ee && cn(x, J), Q;
      if (Y === null) {
        for (; J < S.length; J++) Y = z(x, S[J], D), Y !== null && (y = o(Y, y, J), K === null ? Q = Y : K.sibling = Y, K = Y);
        return Ee && cn(x, J), Q;
      }
      for (Y = r(x, Y); J < S.length; J++) Ue = $(Y, x, J, S[J], D), Ue !== null && (e && Ue.alternate !== null && Y.delete(Ue.key === null ? J : Ue.key), y = o(Ue, y, J), K === null ? Q = Ue : K.sibling = Ue, K = Ue);
      return e && Y.forEach(function(rn) {
        return t(x, rn);
      }), Ee && cn(x, J), Q;
    }
    function W(x, y, S, D) {
      var Q = X(S);
      if (typeof Q != "function") throw Error(a(150));
      if (S = Q.call(S), S == null) throw Error(a(151));
      for (var K = Q = null, Y = y, J = y = 0, Ue = null, ce = S.next(); Y !== null && !ce.done; J++, ce = S.next()) {
        Y.index > J ? (Ue = Y, Y = null) : Ue = Y.sibling;
        var rn = j(x, Y, ce.value, D);
        if (rn === null) {
          Y === null && (Y = Ue);
          break;
        }
        e && Y && rn.alternate === null && t(x, Y), y = o(rn, y, J), K === null ? Q = rn : K.sibling = rn, K = rn, Y = Ue;
      }
      if (ce.done) return n(
        x,
        Y
      ), Ee && cn(x, J), Q;
      if (Y === null) {
        for (; !ce.done; J++, ce = S.next()) ce = z(x, ce.value, D), ce !== null && (y = o(ce, y, J), K === null ? Q = ce : K.sibling = ce, K = ce);
        return Ee && cn(x, J), Q;
      }
      for (Y = r(x, Y); !ce.done; J++, ce = S.next()) ce = $(Y, x, J, ce.value, D), ce !== null && (e && ce.alternate !== null && Y.delete(ce.key === null ? J : ce.key), y = o(ce, y, J), K === null ? Q = ce : K.sibling = ce, K = ce);
      return e && Y.forEach(function(fp) {
        return t(x, fp);
      }), Ee && cn(x, J), Q;
    }
    function ze(x, y, S, D) {
      if (typeof S == "object" && S !== null && S.type === we && S.key === null && (S = S.props.children), typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case ae:
            e: {
              for (var Q = S.key, K = y; K !== null; ) {
                if (K.key === Q) {
                  if (Q = S.type, Q === we) {
                    if (K.tag === 7) {
                      n(x, K.sibling), y = l(K, S.props.children), y.return = x, x = y;
                      break e;
                    }
                  } else if (K.elementType === Q || typeof Q == "object" && Q !== null && Q.$$typeof === _e && bu(Q) === K.type) {
                    n(x, K.sibling), y = l(K, S.props), y.ref = xr(x, K, S), y.return = x, x = y;
                    break e;
                  }
                  n(x, K);
                  break;
                } else t(x, K);
                K = K.sibling;
              }
              S.type === we ? (y = gn(S.props.children, x.mode, D, S.key), y.return = x, x = y) : (D = Hl(S.type, S.key, S.props, null, x.mode, D), D.ref = xr(x, y, S), D.return = x, x = D);
            }
            return u(x);
          case pe:
            e: {
              for (K = S.key; y !== null; ) {
                if (y.key === K) if (y.tag === 4 && y.stateNode.containerInfo === S.containerInfo && y.stateNode.implementation === S.implementation) {
                  n(x, y.sibling), y = l(y, S.children || []), y.return = x, x = y;
                  break e;
                } else {
                  n(x, y);
                  break;
                }
                else t(x, y);
                y = y.sibling;
              }
              y = Zi(S, x.mode, D), y.return = x, x = y;
            }
            return u(x);
          case _e:
            return K = S._init, ze(x, y, K(S._payload), D);
        }
        if (Xn(S)) return V(x, y, S, D);
        if (X(S)) return W(x, y, S, D);
        vl(x, S);
      }
      return typeof S == "string" && S !== "" || typeof S == "number" ? (S = "" + S, y !== null && y.tag === 6 ? (n(x, y.sibling), y = l(y, S), y.return = x, x = y) : (n(x, y), y = Ji(S, x.mode, D), y.return = x, x = y), u(x)) : n(x, y);
    }
    return ze;
  }
  var On = es(!0), ts = es(!1), gl = qt(null), wl = null, Fn = null, ai = null;
  function ui() {
    ai = Fn = wl = null;
  }
  function si(e) {
    var t = gl.current;
    ke(gl), e._currentValue = t;
  }
  function ci(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function An(e, t) {
    wl = e, ai = Fn = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Ge = !0), e.firstContext = null);
  }
  function ut(e) {
    var t = e._currentValue;
    if (ai !== e) if (e = { context: e, memoizedValue: t, next: null }, Fn === null) {
      if (wl === null) throw Error(a(308));
      Fn = e, wl.dependencies = { lanes: 0, firstContext: e };
    } else Fn = Fn.next = e;
    return t;
  }
  var dn = null;
  function di(e) {
    dn === null ? dn = [e] : dn.push(e);
  }
  function ns(e, t, n, r) {
    var l = t.interleaved;
    return l === null ? (n.next = n, di(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Mt(e, r);
  }
  function Mt(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var Xt = !1;
  function fi(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function rs(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function Dt(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Gt(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (ie & 2) !== 0) {
      var l = r.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, Mt(e, n);
    }
    return l = r.interleaved, l === null ? (t.next = t, di(r)) : (t.next = l.next, l.next = t), r.interleaved = t, Mt(e, n);
  }
  function xl(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, No(e, n);
    }
  }
  function ls(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var l = null, o = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var u = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          o === null ? l = o = u : o = o.next = u, n = n.next;
        } while (n !== null);
        o === null ? l = o = t : o = o.next = t;
      } else l = o = t;
      n = { baseState: r.baseState, firstBaseUpdate: l, lastBaseUpdate: o, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function kl(e, t, n, r) {
    var l = e.updateQueue;
    Xt = !1;
    var o = l.firstBaseUpdate, u = l.lastBaseUpdate, p = l.shared.pending;
    if (p !== null) {
      l.shared.pending = null;
      var m = p, C = m.next;
      m.next = null, u === null ? o = C : u.next = C, u = m;
      var T = e.alternate;
      T !== null && (T = T.updateQueue, p = T.lastBaseUpdate, p !== u && (p === null ? T.firstBaseUpdate = C : p.next = C, T.lastBaseUpdate = m));
    }
    if (o !== null) {
      var z = l.baseState;
      u = 0, T = C = m = null, p = o;
      do {
        var j = p.lane, $ = p.eventTime;
        if ((r & j) === j) {
          T !== null && (T = T.next = {
            eventTime: $,
            lane: 0,
            tag: p.tag,
            payload: p.payload,
            callback: p.callback,
            next: null
          });
          e: {
            var V = e, W = p;
            switch (j = t, $ = n, W.tag) {
              case 1:
                if (V = W.payload, typeof V == "function") {
                  z = V.call($, z, j);
                  break e;
                }
                z = V;
                break e;
              case 3:
                V.flags = V.flags & -65537 | 128;
              case 0:
                if (V = W.payload, j = typeof V == "function" ? V.call($, z, j) : V, j == null) break e;
                z = B({}, z, j);
                break e;
              case 2:
                Xt = !0;
            }
          }
          p.callback !== null && p.lane !== 0 && (e.flags |= 64, j = l.effects, j === null ? l.effects = [p] : j.push(p));
        } else $ = { eventTime: $, lane: j, tag: p.tag, payload: p.payload, callback: p.callback, next: null }, T === null ? (C = T = $, m = z) : T = T.next = $, u |= j;
        if (p = p.next, p === null) {
          if (p = l.shared.pending, p === null) break;
          j = p, p = j.next, j.next = null, l.lastBaseUpdate = j, l.shared.pending = null;
        }
      } while (!0);
      if (T === null && (m = z), l.baseState = m, l.firstBaseUpdate = C, l.lastBaseUpdate = T, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          u |= l.lane, l = l.next;
        while (l !== t);
      } else o === null && (l.shared.lanes = 0);
      hn |= u, e.lanes = u, e.memoizedState = z;
    }
  }
  function os(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], l = r.callback;
      if (l !== null) {
        if (r.callback = null, r = n, typeof l != "function") throw Error(a(191, l));
        l.call(r);
      }
    }
  }
  var kr = {}, Nt = qt(kr), Sr = qt(kr), Er = qt(kr);
  function fn(e) {
    if (e === kr) throw Error(a(174));
    return e;
  }
  function pi(e, t) {
    switch (ge(Er, t), ge(Sr, e), ge(Nt, kr), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : ho(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = ho(t, e);
    }
    ke(Nt), ge(Nt, t);
  }
  function Un() {
    ke(Nt), ke(Sr), ke(Er);
  }
  function is(e) {
    fn(Er.current);
    var t = fn(Nt.current), n = ho(t, e.type);
    t !== n && (ge(Sr, e), ge(Nt, n));
  }
  function hi(e) {
    Sr.current === e && (ke(Nt), ke(Sr));
  }
  var Ne = qt(0);
  function Sl(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var mi = [];
  function yi() {
    for (var e = 0; e < mi.length; e++) mi[e]._workInProgressVersionPrimary = null;
    mi.length = 0;
  }
  var El = le.ReactCurrentDispatcher, vi = le.ReactCurrentBatchConfig, pn = 0, Re = null, De = null, Fe = null, Cl = !1, Cr = !1, _r = 0, Df = 0;
  function Ve() {
    throw Error(a(321));
  }
  function gi(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!pt(e[n], t[n])) return !1;
    return !0;
  }
  function wi(e, t, n, r, l, o) {
    if (pn = o, Re = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, El.current = e === null || e.memoizedState === null ? Af : Uf, e = n(r, l), Cr) {
      o = 0;
      do {
        if (Cr = !1, _r = 0, 25 <= o) throw Error(a(301));
        o += 1, Fe = De = null, t.updateQueue = null, El.current = $f, e = n(r, l);
      } while (Cr);
    }
    if (El.current = Rl, t = De !== null && De.next !== null, pn = 0, Fe = De = Re = null, Cl = !1, t) throw Error(a(300));
    return e;
  }
  function xi() {
    var e = _r !== 0;
    return _r = 0, e;
  }
  function Rt() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Fe === null ? Re.memoizedState = Fe = e : Fe = Fe.next = e, Fe;
  }
  function st() {
    if (De === null) {
      var e = Re.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = De.next;
    var t = Fe === null ? Re.memoizedState : Fe.next;
    if (t !== null) Fe = t, De = e;
    else {
      if (e === null) throw Error(a(310));
      De = e, e = { memoizedState: De.memoizedState, baseState: De.baseState, baseQueue: De.baseQueue, queue: De.queue, next: null }, Fe === null ? Re.memoizedState = Fe = e : Fe = Fe.next = e;
    }
    return Fe;
  }
  function Nr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function ki(e) {
    var t = st(), n = t.queue;
    if (n === null) throw Error(a(311));
    n.lastRenderedReducer = e;
    var r = De, l = r.baseQueue, o = n.pending;
    if (o !== null) {
      if (l !== null) {
        var u = l.next;
        l.next = o.next, o.next = u;
      }
      r.baseQueue = l = o, n.pending = null;
    }
    if (l !== null) {
      o = l.next, r = r.baseState;
      var p = u = null, m = null, C = o;
      do {
        var T = C.lane;
        if ((pn & T) === T) m !== null && (m = m.next = { lane: 0, action: C.action, hasEagerState: C.hasEagerState, eagerState: C.eagerState, next: null }), r = C.hasEagerState ? C.eagerState : e(r, C.action);
        else {
          var z = {
            lane: T,
            action: C.action,
            hasEagerState: C.hasEagerState,
            eagerState: C.eagerState,
            next: null
          };
          m === null ? (p = m = z, u = r) : m = m.next = z, Re.lanes |= T, hn |= T;
        }
        C = C.next;
      } while (C !== null && C !== o);
      m === null ? u = r : m.next = p, pt(r, t.memoizedState) || (Ge = !0), t.memoizedState = r, t.baseState = u, t.baseQueue = m, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        o = l.lane, Re.lanes |= o, hn |= o, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Si(e) {
    var t = st(), n = t.queue;
    if (n === null) throw Error(a(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, l = n.pending, o = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var u = l = l.next;
      do
        o = e(o, u.action), u = u.next;
      while (u !== l);
      pt(o, t.memoizedState) || (Ge = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
    }
    return [o, r];
  }
  function as() {
  }
  function us(e, t) {
    var n = Re, r = st(), l = t(), o = !pt(r.memoizedState, l);
    if (o && (r.memoizedState = l, Ge = !0), r = r.queue, Ei(ds.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || Fe !== null && Fe.memoizedState.tag & 1) {
      if (n.flags |= 2048, Rr(9, cs.bind(null, n, r, l, t), void 0, null), Ae === null) throw Error(a(349));
      (pn & 30) !== 0 || ss(n, t, l);
    }
    return l;
  }
  function ss(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = Re.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Re.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function cs(e, t, n, r) {
    t.value = n, t.getSnapshot = r, fs(t) && ps(e);
  }
  function ds(e, t, n) {
    return n(function() {
      fs(t) && ps(e);
    });
  }
  function fs(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !pt(e, n);
    } catch {
      return !0;
    }
  }
  function ps(e) {
    var t = Mt(e, 1);
    t !== null && gt(t, e, 1, -1);
  }
  function hs(e) {
    var t = Rt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Nr, lastRenderedState: e }, t.queue = e, e = e.dispatch = Ff.bind(null, Re, e), [t.memoizedState, e];
  }
  function Rr(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = Re.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, Re.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function ms() {
    return st().memoizedState;
  }
  function _l(e, t, n, r) {
    var l = Rt();
    Re.flags |= e, l.memoizedState = Rr(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function Nl(e, t, n, r) {
    var l = st();
    r = r === void 0 ? null : r;
    var o = void 0;
    if (De !== null) {
      var u = De.memoizedState;
      if (o = u.destroy, r !== null && gi(r, u.deps)) {
        l.memoizedState = Rr(t, n, o, r);
        return;
      }
    }
    Re.flags |= e, l.memoizedState = Rr(1 | t, n, o, r);
  }
  function ys(e, t) {
    return _l(8390656, 8, e, t);
  }
  function Ei(e, t) {
    return Nl(2048, 8, e, t);
  }
  function vs(e, t) {
    return Nl(4, 2, e, t);
  }
  function gs(e, t) {
    return Nl(4, 4, e, t);
  }
  function ws(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function xs(e, t, n) {
    return n = n != null ? n.concat([e]) : null, Nl(4, 4, ws.bind(null, t, e), n);
  }
  function Ci() {
  }
  function ks(e, t) {
    var n = st();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && gi(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function Ss(e, t) {
    var n = st();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && gi(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Es(e, t, n) {
    return (pn & 21) === 0 ? (e.baseState && (e.baseState = !1, Ge = !0), e.memoizedState = n) : (pt(n, t) || (n = ba(), Re.lanes |= n, hn |= n, e.baseState = !0), t);
  }
  function If(e, t) {
    var n = fe;
    fe = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = vi.transition;
    vi.transition = {};
    try {
      e(!1), t();
    } finally {
      fe = n, vi.transition = r;
    }
  }
  function Cs() {
    return st().memoizedState;
  }
  function Of(e, t, n) {
    var r = en(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, _s(e)) Ns(t, n);
    else if (n = ns(e, t, n, r), n !== null) {
      var l = Ke();
      gt(n, e, r, l), Rs(n, t, r);
    }
  }
  function Ff(e, t, n) {
    var r = en(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (_s(e)) Ns(t, l);
    else {
      var o = e.alternate;
      if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
        var u = t.lastRenderedState, p = o(u, n);
        if (l.hasEagerState = !0, l.eagerState = p, pt(p, u)) {
          var m = t.interleaved;
          m === null ? (l.next = l, di(t)) : (l.next = m.next, m.next = l), t.interleaved = l;
          return;
        }
      } catch {
      } finally {
      }
      n = ns(e, t, l, r), n !== null && (l = Ke(), gt(n, e, r, l), Rs(n, t, r));
    }
  }
  function _s(e) {
    var t = e.alternate;
    return e === Re || t !== null && t === Re;
  }
  function Ns(e, t) {
    Cr = Cl = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Rs(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, No(e, n);
    }
  }
  var Rl = { readContext: ut, useCallback: Ve, useContext: Ve, useEffect: Ve, useImperativeHandle: Ve, useInsertionEffect: Ve, useLayoutEffect: Ve, useMemo: Ve, useReducer: Ve, useRef: Ve, useState: Ve, useDebugValue: Ve, useDeferredValue: Ve, useTransition: Ve, useMutableSource: Ve, useSyncExternalStore: Ve, useId: Ve, unstable_isNewReconciler: !1 }, Af = { readContext: ut, useCallback: function(e, t) {
    return Rt().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: ut, useEffect: ys, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, _l(
      4194308,
      4,
      ws.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return _l(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return _l(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = Rt();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = Rt();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = Of.bind(null, Re, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = Rt();
    return e = { current: e }, t.memoizedState = e;
  }, useState: hs, useDebugValue: Ci, useDeferredValue: function(e) {
    return Rt().memoizedState = e;
  }, useTransition: function() {
    var e = hs(!1), t = e[0];
    return e = If.bind(null, e[1]), Rt().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = Re, l = Rt();
    if (Ee) {
      if (n === void 0) throw Error(a(407));
      n = n();
    } else {
      if (n = t(), Ae === null) throw Error(a(349));
      (pn & 30) !== 0 || ss(r, t, n);
    }
    l.memoizedState = n;
    var o = { value: n, getSnapshot: t };
    return l.queue = o, ys(ds.bind(
      null,
      r,
      o,
      e
    ), [e]), r.flags |= 2048, Rr(9, cs.bind(null, r, o, n, t), void 0, null), n;
  }, useId: function() {
    var e = Rt(), t = Ae.identifierPrefix;
    if (Ee) {
      var n = zt, r = Tt;
      n = (r & ~(1 << 32 - ft(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = _r++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = Df++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, Uf = {
    readContext: ut,
    useCallback: ks,
    useContext: ut,
    useEffect: Ei,
    useImperativeHandle: xs,
    useInsertionEffect: vs,
    useLayoutEffect: gs,
    useMemo: Ss,
    useReducer: ki,
    useRef: ms,
    useState: function() {
      return ki(Nr);
    },
    useDebugValue: Ci,
    useDeferredValue: function(e) {
      var t = st();
      return Es(t, De.memoizedState, e);
    },
    useTransition: function() {
      var e = ki(Nr)[0], t = st().memoizedState;
      return [e, t];
    },
    useMutableSource: as,
    useSyncExternalStore: us,
    useId: Cs,
    unstable_isNewReconciler: !1
  }, $f = { readContext: ut, useCallback: ks, useContext: ut, useEffect: Ei, useImperativeHandle: xs, useInsertionEffect: vs, useLayoutEffect: gs, useMemo: Ss, useReducer: Si, useRef: ms, useState: function() {
    return Si(Nr);
  }, useDebugValue: Ci, useDeferredValue: function(e) {
    var t = st();
    return De === null ? t.memoizedState = e : Es(t, De.memoizedState, e);
  }, useTransition: function() {
    var e = Si(Nr)[0], t = st().memoizedState;
    return [e, t];
  }, useMutableSource: as, useSyncExternalStore: us, useId: Cs, unstable_isNewReconciler: !1 };
  function mt(e, t) {
    if (e && e.defaultProps) {
      t = B({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function _i(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : B({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var jl = { isMounted: function(e) {
    return (e = e._reactInternals) ? on(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = Ke(), l = en(e), o = Dt(r, l);
    o.payload = t, n != null && (o.callback = n), t = Gt(e, o, l), t !== null && (gt(t, e, l, r), xl(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = Ke(), l = en(e), o = Dt(r, l);
    o.tag = 1, o.payload = t, n != null && (o.callback = n), t = Gt(e, o, l), t !== null && (gt(t, e, l, r), xl(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = Ke(), r = en(e), l = Dt(n, r);
    l.tag = 2, t != null && (l.callback = t), t = Gt(e, l, r), t !== null && (gt(t, e, r, n), xl(t, e, r));
  } };
  function js(e, t, n, r, l, o, u) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, u) : t.prototype && t.prototype.isPureReactComponent ? !pr(n, r) || !pr(l, o) : !0;
  }
  function Ps(e, t, n) {
    var r = !1, l = Kt, o = t.contextType;
    return typeof o == "object" && o !== null ? o = ut(o) : (l = Xe(t) ? un : Be.current, r = t.contextTypes, o = (r = r != null) ? zn(e, l) : Kt), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = jl, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = o), t;
  }
  function Ls(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && jl.enqueueReplaceState(t, t.state, null);
  }
  function Ni(e, t, n, r) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, fi(e);
    var o = t.contextType;
    typeof o == "object" && o !== null ? l.context = ut(o) : (o = Xe(t) ? un : Be.current, l.context = zn(e, o)), l.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (_i(e, t, o, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && jl.enqueueReplaceState(l, l.state, null), kl(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function $n(e, t) {
    try {
      var n = "", r = t;
      do
        n += ue(r), r = r.return;
      while (r);
      var l = n;
    } catch (o) {
      l = `
Error generating stack: ` + o.message + `
` + o.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function Ri(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function ji(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var Hf = typeof WeakMap == "function" ? WeakMap : Map;
  function Ts(e, t, n) {
    n = Dt(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      Il || (Il = !0, Vi = r), ji(e, t);
    }, n;
  }
  function zs(e, t, n) {
    n = Dt(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var l = t.value;
      n.payload = function() {
        return r(l);
      }, n.callback = function() {
        ji(e, t);
      };
    }
    var o = e.stateNode;
    return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
      ji(e, t), typeof r != "function" && (Zt === null ? Zt = /* @__PURE__ */ new Set([this]) : Zt.add(this));
      var u = t.stack;
      this.componentDidCatch(t.value, { componentStack: u !== null ? u : "" });
    }), n;
  }
  function Ms(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Hf();
      var l = /* @__PURE__ */ new Set();
      r.set(t, l);
    } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
    l.has(n) || (l.add(n), e = tp.bind(null, e, t, n), t.then(e, e));
  }
  function Ds(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Is(e, t, n, r, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Dt(-1, 1), t.tag = 2, Gt(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var Bf = le.ReactCurrentOwner, Ge = !1;
  function qe(e, t, n, r) {
    t.child = e === null ? ts(t, null, n, r) : On(t, e.child, n, r);
  }
  function Os(e, t, n, r, l) {
    n = n.render;
    var o = t.ref;
    return An(t, l), r = wi(e, t, n, r, o, l), n = xi(), e !== null && !Ge ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, It(e, t, l)) : (Ee && n && ni(t), t.flags |= 1, qe(e, t, r, l), t.child);
  }
  function Fs(e, t, n, r, l) {
    if (e === null) {
      var o = n.type;
      return typeof o == "function" && !Gi(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, As(e, t, o, r, l)) : (e = Hl(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (o = e.child, (e.lanes & l) === 0) {
      var u = o.memoizedProps;
      if (n = n.compare, n = n !== null ? n : pr, n(u, r) && e.ref === t.ref) return It(e, t, l);
    }
    return t.flags |= 1, e = nn(o, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function As(e, t, n, r, l) {
    if (e !== null) {
      var o = e.memoizedProps;
      if (pr(o, r) && e.ref === t.ref) if (Ge = !1, t.pendingProps = r = o, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (Ge = !0);
      else return t.lanes = e.lanes, It(e, t, l);
    }
    return Pi(e, t, n, r, l);
  }
  function Us(e, t, n) {
    var r = t.pendingProps, l = r.children, o = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, ge(Bn, lt), lt |= n;
    else {
      if ((n & 1073741824) === 0) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, ge(Bn, lt), lt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, ge(Bn, lt), lt |= r;
    }
    else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, ge(Bn, lt), lt |= r;
    return qe(e, t, l, n), t.child;
  }
  function $s(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function Pi(e, t, n, r, l) {
    var o = Xe(n) ? un : Be.current;
    return o = zn(t, o), An(t, l), n = wi(e, t, n, r, o, l), r = xi(), e !== null && !Ge ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, It(e, t, l)) : (Ee && r && ni(t), t.flags |= 1, qe(e, t, n, l), t.child);
  }
  function Hs(e, t, n, r, l) {
    if (Xe(n)) {
      var o = !0;
      fl(t);
    } else o = !1;
    if (An(t, l), t.stateNode === null) Ll(e, t), Ps(t, n, r), Ni(t, n, r, l), r = !0;
    else if (e === null) {
      var u = t.stateNode, p = t.memoizedProps;
      u.props = p;
      var m = u.context, C = n.contextType;
      typeof C == "object" && C !== null ? C = ut(C) : (C = Xe(n) ? un : Be.current, C = zn(t, C));
      var T = n.getDerivedStateFromProps, z = typeof T == "function" || typeof u.getSnapshotBeforeUpdate == "function";
      z || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (p !== r || m !== C) && Ls(t, u, r, C), Xt = !1;
      var j = t.memoizedState;
      u.state = j, kl(t, r, u, l), m = t.memoizedState, p !== r || j !== m || Ye.current || Xt ? (typeof T == "function" && (_i(t, n, T, r), m = t.memoizedState), (p = Xt || js(t, n, p, r, j, m, C)) ? (z || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = m), u.props = r, u.state = m, u.context = C, r = p) : (typeof u.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      u = t.stateNode, rs(e, t), p = t.memoizedProps, C = t.type === t.elementType ? p : mt(t.type, p), u.props = C, z = t.pendingProps, j = u.context, m = n.contextType, typeof m == "object" && m !== null ? m = ut(m) : (m = Xe(n) ? un : Be.current, m = zn(t, m));
      var $ = n.getDerivedStateFromProps;
      (T = typeof $ == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (p !== z || j !== m) && Ls(t, u, r, m), Xt = !1, j = t.memoizedState, u.state = j, kl(t, r, u, l);
      var V = t.memoizedState;
      p !== z || j !== V || Ye.current || Xt ? (typeof $ == "function" && (_i(t, n, $, r), V = t.memoizedState), (C = Xt || js(t, n, C, r, j, V, m) || !1) ? (T || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(r, V, m), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(r, V, m)), typeof u.componentDidUpdate == "function" && (t.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || p === e.memoizedProps && j === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || p === e.memoizedProps && j === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = V), u.props = r, u.state = V, u.context = m, r = C) : (typeof u.componentDidUpdate != "function" || p === e.memoizedProps && j === e.memoizedState || (t.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || p === e.memoizedProps && j === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return Li(e, t, n, r, o, l);
  }
  function Li(e, t, n, r, l, o) {
    $s(e, t);
    var u = (t.flags & 128) !== 0;
    if (!r && !u) return l && qu(t, n, !1), It(e, t, o);
    r = t.stateNode, Bf.current = t;
    var p = u && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && u ? (t.child = On(t, e.child, null, o), t.child = On(t, null, p, o)) : qe(e, t, p, o), t.memoizedState = r.state, l && qu(t, n, !0), t.child;
  }
  function Bs(e) {
    var t = e.stateNode;
    t.pendingContext ? Wu(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Wu(e, t.context, !1), pi(e, t.containerInfo);
  }
  function Vs(e, t, n, r, l) {
    return In(), ii(l), t.flags |= 256, qe(e, t, n, r), t.child;
  }
  var Ti = { dehydrated: null, treeContext: null, retryLane: 0 };
  function zi(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Ws(e, t, n) {
    var r = t.pendingProps, l = Ne.current, o = !1, u = (t.flags & 128) !== 0, p;
    if ((p = u) || (p = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), p ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), ge(Ne, l & 1), e === null)
      return oi(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (u = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, u = { mode: "hidden", children: u }, (r & 1) === 0 && o !== null ? (o.childLanes = 0, o.pendingProps = u) : o = Bl(u, r, 0, null), e = gn(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = zi(n), t.memoizedState = Ti, e) : Mi(t, u));
    if (l = e.memoizedState, l !== null && (p = l.dehydrated, p !== null)) return Vf(e, t, u, r, p, l, n);
    if (o) {
      o = r.fallback, u = t.mode, l = e.child, p = l.sibling;
      var m = { mode: "hidden", children: r.children };
      return (u & 1) === 0 && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = m, t.deletions = null) : (r = nn(l, m), r.subtreeFlags = l.subtreeFlags & 14680064), p !== null ? o = nn(p, o) : (o = gn(o, u, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, u = e.child.memoizedState, u = u === null ? zi(n) : { baseLanes: u.baseLanes | n, cachePool: null, transitions: u.transitions }, o.memoizedState = u, o.childLanes = e.childLanes & ~n, t.memoizedState = Ti, r;
    }
    return o = e.child, e = o.sibling, r = nn(o, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function Mi(e, t) {
    return t = Bl({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function Pl(e, t, n, r) {
    return r !== null && ii(r), On(t, e.child, null, n), e = Mi(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function Vf(e, t, n, r, l, o, u) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = Ri(Error(a(422))), Pl(e, t, u, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, l = t.mode, r = Bl({ mode: "visible", children: r.children }, l, 0, null), o = gn(o, l, u, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, (t.mode & 1) !== 0 && On(t, e.child, null, u), t.child.memoizedState = zi(u), t.memoizedState = Ti, o);
    if ((t.mode & 1) === 0) return Pl(e, t, u, null);
    if (l.data === "$!") {
      if (r = l.nextSibling && l.nextSibling.dataset, r) var p = r.dgst;
      return r = p, o = Error(a(419)), r = Ri(o, r, void 0), Pl(e, t, u, r);
    }
    if (p = (u & e.childLanes) !== 0, Ge || p) {
      if (r = Ae, r !== null) {
        switch (u & -u) {
          case 4:
            l = 2;
            break;
          case 16:
            l = 8;
            break;
          case 64:
          case 128:
          case 256:
          case 512:
          case 1024:
          case 2048:
          case 4096:
          case 8192:
          case 16384:
          case 32768:
          case 65536:
          case 131072:
          case 262144:
          case 524288:
          case 1048576:
          case 2097152:
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            l = 32;
            break;
          case 536870912:
            l = 268435456;
            break;
          default:
            l = 0;
        }
        l = (l & (r.suspendedLanes | u)) !== 0 ? 0 : l, l !== 0 && l !== o.retryLane && (o.retryLane = l, Mt(e, l), gt(r, e, l, -1));
      }
      return Xi(), r = Ri(Error(a(421))), Pl(e, t, u, r);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = np.bind(null, e), l._reactRetry = t, null) : (e = o.treeContext, rt = Qt(l.nextSibling), nt = t, Ee = !0, ht = null, e !== null && (it[at++] = Tt, it[at++] = zt, it[at++] = sn, Tt = e.id, zt = e.overflow, sn = t), t = Mi(t, r.children), t.flags |= 4096, t);
  }
  function Qs(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), ci(e.return, t, n);
  }
  function Di(e, t, n, r, l) {
    var o = e.memoizedState;
    o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = l);
  }
  function qs(e, t, n) {
    var r = t.pendingProps, l = r.revealOrder, o = r.tail;
    if (qe(e, t, r.children, n), r = Ne.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Qs(e, n, t);
        else if (e.tag === 19) Qs(e, n, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
      r &= 1;
    }
    if (ge(Ne, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && Sl(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), Di(t, !1, l, n, o);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && Sl(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        Di(t, !0, n, null, o);
        break;
      case "together":
        Di(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function Ll(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function It(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), hn |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(a(153));
    if (t.child !== null) {
      for (e = t.child, n = nn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = nn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Wf(e, t, n) {
    switch (t.tag) {
      case 3:
        Bs(t), In();
        break;
      case 5:
        is(t);
        break;
      case 1:
        Xe(t.type) && fl(t);
        break;
      case 4:
        pi(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, l = t.memoizedProps.value;
        ge(gl, r._currentValue), r._currentValue = l;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (ge(Ne, Ne.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Ws(e, t, n) : (ge(Ne, Ne.current & 1), e = It(e, t, n), e !== null ? e.sibling : null);
        ge(Ne, Ne.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return qs(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), ge(Ne, Ne.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Us(e, t, n);
    }
    return It(e, t, n);
  }
  var Ks, Ii, Ys, Xs;
  Ks = function(e, t) {
    for (var n = t.child; n !== null; ) {
      if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
      else if (n.tag !== 4 && n.child !== null) {
        n.child.return = n, n = n.child;
        continue;
      }
      if (n === t) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === t) return;
        n = n.return;
      }
      n.sibling.return = n.return, n = n.sibling;
    }
  }, Ii = function() {
  }, Ys = function(e, t, n, r) {
    var l = e.memoizedProps;
    if (l !== r) {
      e = t.stateNode, fn(Nt.current);
      var o = null;
      switch (n) {
        case "input":
          l = so(e, l), r = so(e, r), o = [];
          break;
        case "select":
          l = B({}, l, { value: void 0 }), r = B({}, r, { value: void 0 }), o = [];
          break;
        case "textarea":
          l = po(e, l), r = po(e, r), o = [];
          break;
        default:
          typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = sl);
      }
      mo(n, r);
      var u;
      n = null;
      for (C in l) if (!r.hasOwnProperty(C) && l.hasOwnProperty(C) && l[C] != null) if (C === "style") {
        var p = l[C];
        for (u in p) p.hasOwnProperty(u) && (n || (n = {}), n[u] = "");
      } else C !== "dangerouslySetInnerHTML" && C !== "children" && C !== "suppressContentEditableWarning" && C !== "suppressHydrationWarning" && C !== "autoFocus" && (d.hasOwnProperty(C) ? o || (o = []) : (o = o || []).push(C, null));
      for (C in r) {
        var m = r[C];
        if (p = l != null ? l[C] : void 0, r.hasOwnProperty(C) && m !== p && (m != null || p != null)) if (C === "style") if (p) {
          for (u in p) !p.hasOwnProperty(u) || m && m.hasOwnProperty(u) || (n || (n = {}), n[u] = "");
          for (u in m) m.hasOwnProperty(u) && p[u] !== m[u] && (n || (n = {}), n[u] = m[u]);
        } else n || (o || (o = []), o.push(
          C,
          n
        )), n = m;
        else C === "dangerouslySetInnerHTML" ? (m = m ? m.__html : void 0, p = p ? p.__html : void 0, m != null && p !== m && (o = o || []).push(C, m)) : C === "children" ? typeof m != "string" && typeof m != "number" || (o = o || []).push(C, "" + m) : C !== "suppressContentEditableWarning" && C !== "suppressHydrationWarning" && (d.hasOwnProperty(C) ? (m != null && C === "onScroll" && xe("scroll", e), o || p === m || (o = [])) : (o = o || []).push(C, m));
      }
      n && (o = o || []).push("style", n);
      var C = o;
      (t.updateQueue = C) && (t.flags |= 4);
    }
  }, Xs = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function jr(e, t) {
    if (!Ee) switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; ) t.alternate !== null && (n = t), t = t.sibling;
        n === null ? e.tail = null : n.sibling = null;
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null; ) n.alternate !== null && (r = n), n = n.sibling;
        r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
    }
  }
  function We(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
    if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function Qf(e, t, n) {
    var r = t.pendingProps;
    switch (ri(t), t.tag) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return We(t), null;
      case 1:
        return Xe(t.type) && dl(), We(t), null;
      case 3:
        return r = t.stateNode, Un(), ke(Ye), ke(Be), yi(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (yl(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, ht !== null && (qi(ht), ht = null))), Ii(e, t), We(t), null;
      case 5:
        hi(t);
        var l = fn(Er.current);
        if (n = t.type, e !== null && t.stateNode != null) Ys(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(a(166));
            return We(t), null;
          }
          if (e = fn(Nt.current), yl(t)) {
            r = t.stateNode, n = t.type;
            var o = t.memoizedProps;
            switch (r[_t] = t, r[gr] = o, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                xe("cancel", r), xe("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                xe("load", r);
                break;
              case "video":
              case "audio":
                for (l = 0; l < mr.length; l++) xe(mr[l], r);
                break;
              case "source":
                xe("error", r);
                break;
              case "img":
              case "image":
              case "link":
                xe(
                  "error",
                  r
                ), xe("load", r);
                break;
              case "details":
                xe("toggle", r);
                break;
              case "input":
                Pa(r, o), xe("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!o.multiple }, xe("invalid", r);
                break;
              case "textarea":
                za(r, o), xe("invalid", r);
            }
            mo(n, o), l = null;
            for (var u in o) if (o.hasOwnProperty(u)) {
              var p = o[u];
              u === "children" ? typeof p == "string" ? r.textContent !== p && (o.suppressHydrationWarning !== !0 && ul(r.textContent, p, e), l = ["children", p]) : typeof p == "number" && r.textContent !== "" + p && (o.suppressHydrationWarning !== !0 && ul(
                r.textContent,
                p,
                e
              ), l = ["children", "" + p]) : d.hasOwnProperty(u) && p != null && u === "onScroll" && xe("scroll", r);
            }
            switch (n) {
              case "input":
                Ur(r), Ta(r, o, !0);
                break;
              case "textarea":
                Ur(r), Da(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof o.onClick == "function" && (r.onclick = sl);
            }
            r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            u = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Ia(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = u.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = u.createElement(n, { is: r.is }) : (e = u.createElement(n), n === "select" && (u = e, r.multiple ? u.multiple = !0 : r.size && (u.size = r.size))) : e = u.createElementNS(e, n), e[_t] = t, e[gr] = r, Ks(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (u = yo(n, r), n) {
                case "dialog":
                  xe("cancel", e), xe("close", e), l = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  xe("load", e), l = r;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < mr.length; l++) xe(mr[l], e);
                  l = r;
                  break;
                case "source":
                  xe("error", e), l = r;
                  break;
                case "img":
                case "image":
                case "link":
                  xe(
                    "error",
                    e
                  ), xe("load", e), l = r;
                  break;
                case "details":
                  xe("toggle", e), l = r;
                  break;
                case "input":
                  Pa(e, r), l = so(e, r), xe("invalid", e);
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, l = B({}, r, { value: void 0 }), xe("invalid", e);
                  break;
                case "textarea":
                  za(e, r), l = po(e, r), xe("invalid", e);
                  break;
                default:
                  l = r;
              }
              mo(n, l), p = l;
              for (o in p) if (p.hasOwnProperty(o)) {
                var m = p[o];
                o === "style" ? Aa(e, m) : o === "dangerouslySetInnerHTML" ? (m = m ? m.__html : void 0, m != null && Oa(e, m)) : o === "children" ? typeof m == "string" ? (n !== "textarea" || m !== "") && Gn(e, m) : typeof m == "number" && Gn(e, "" + m) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (d.hasOwnProperty(o) ? m != null && o === "onScroll" && xe("scroll", e) : m != null && Z(e, o, m, u));
              }
              switch (n) {
                case "input":
                  Ur(e), Ta(e, r, !1);
                  break;
                case "textarea":
                  Ur(e), Da(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + de(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, o = r.value, o != null ? xn(e, !!r.multiple, o, !1) : r.defaultValue != null && xn(
                    e,
                    !!r.multiple,
                    r.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = sl);
              }
              switch (n) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  r = !!r.autoFocus;
                  break e;
                case "img":
                  r = !0;
                  break e;
                default:
                  r = !1;
              }
            }
            r && (t.flags |= 4);
          }
          t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
        }
        return We(t), null;
      case 6:
        if (e && t.stateNode != null) Xs(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(a(166));
          if (n = fn(Er.current), fn(Nt.current), yl(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[_t] = t, (o = r.nodeValue !== n) && (e = nt, e !== null)) switch (e.tag) {
              case 3:
                ul(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && ul(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            o && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[_t] = t, t.stateNode = r;
        }
        return We(t), null;
      case 13:
        if (ke(Ne), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (Ee && rt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) Zu(), In(), t.flags |= 98560, o = !1;
          else if (o = yl(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!o) throw Error(a(318));
              if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(a(317));
              o[_t] = t;
            } else In(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            We(t), o = !1;
          } else ht !== null && (qi(ht), ht = null), o = !0;
          if (!o) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (Ne.current & 1) !== 0 ? Ie === 0 && (Ie = 3) : Xi())), t.updateQueue !== null && (t.flags |= 4), We(t), null);
      case 4:
        return Un(), Ii(e, t), e === null && yr(t.stateNode.containerInfo), We(t), null;
      case 10:
        return si(t.type._context), We(t), null;
      case 17:
        return Xe(t.type) && dl(), We(t), null;
      case 19:
        if (ke(Ne), o = t.memoizedState, o === null) return We(t), null;
        if (r = (t.flags & 128) !== 0, u = o.rendering, u === null) if (r) jr(o, !1);
        else {
          if (Ie !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (u = Sl(e), u !== null) {
              for (t.flags |= 128, jr(o, !1), r = u.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) o = n, e = r, o.flags &= 14680066, u = o.alternate, u === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = u.childLanes, o.lanes = u.lanes, o.child = u.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = u.memoizedProps, o.memoizedState = u.memoizedState, o.updateQueue = u.updateQueue, o.type = u.type, e = u.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return ge(Ne, Ne.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          o.tail !== null && Te() > Vn && (t.flags |= 128, r = !0, jr(o, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = Sl(u), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), jr(o, !0), o.tail === null && o.tailMode === "hidden" && !u.alternate && !Ee) return We(t), null;
          } else 2 * Te() - o.renderingStartTime > Vn && n !== 1073741824 && (t.flags |= 128, r = !0, jr(o, !1), t.lanes = 4194304);
          o.isBackwards ? (u.sibling = t.child, t.child = u) : (n = o.last, n !== null ? n.sibling = u : t.child = u, o.last = u);
        }
        return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = Te(), t.sibling = null, n = Ne.current, ge(Ne, r ? n & 1 | 2 : n & 1), t) : (We(t), null);
      case 22:
      case 23:
        return Yi(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (lt & 1073741824) !== 0 && (We(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : We(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(a(156, t.tag));
  }
  function qf(e, t) {
    switch (ri(t), t.tag) {
      case 1:
        return Xe(t.type) && dl(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Un(), ke(Ye), ke(Be), yi(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return hi(t), null;
      case 13:
        if (ke(Ne), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(a(340));
          In();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return ke(Ne), null;
      case 4:
        return Un(), null;
      case 10:
        return si(t.type._context), null;
      case 22:
      case 23:
        return Yi(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Tl = !1, Qe = !1, Kf = typeof WeakSet == "function" ? WeakSet : Set, H = null;
  function Hn(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      Pe(e, t, r);
    }
    else n.current = null;
  }
  function Oi(e, t, n) {
    try {
      n();
    } catch (r) {
      Pe(e, t, r);
    }
  }
  var Gs = !1;
  function Yf(e, t) {
    if (Yo = Jr, e = ju(), $o(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var l = r.anchorOffset, o = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, o.nodeType;
          } catch {
            n = null;
            break e;
          }
          var u = 0, p = -1, m = -1, C = 0, T = 0, z = e, j = null;
          t: for (; ; ) {
            for (var $; z !== n || l !== 0 && z.nodeType !== 3 || (p = u + l), z !== o || r !== 0 && z.nodeType !== 3 || (m = u + r), z.nodeType === 3 && (u += z.nodeValue.length), ($ = z.firstChild) !== null; )
              j = z, z = $;
            for (; ; ) {
              if (z === e) break t;
              if (j === n && ++C === l && (p = u), j === o && ++T === r && (m = u), ($ = z.nextSibling) !== null) break;
              z = j, j = z.parentNode;
            }
            z = $;
          }
          n = p === -1 || m === -1 ? null : { start: p, end: m };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (Xo = { focusedElem: e, selectionRange: n }, Jr = !1, H = t; H !== null; ) if (t = H, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, H = e;
    else for (; H !== null; ) {
      t = H;
      try {
        var V = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (V !== null) {
              var W = V.memoizedProps, ze = V.memoizedState, x = t.stateNode, y = x.getSnapshotBeforeUpdate(t.elementType === t.type ? W : mt(t.type, W), ze);
              x.__reactInternalSnapshotBeforeUpdate = y;
            }
            break;
          case 3:
            var S = t.stateNode.containerInfo;
            S.nodeType === 1 ? S.textContent = "" : S.nodeType === 9 && S.documentElement && S.removeChild(S.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(a(163));
        }
      } catch (D) {
        Pe(t, t.return, D);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, H = e;
        break;
      }
      H = t.return;
    }
    return V = Gs, Gs = !1, V;
  }
  function Pr(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var l = r = r.next;
      do {
        if ((l.tag & e) === e) {
          var o = l.destroy;
          l.destroy = void 0, o !== void 0 && Oi(t, n, o);
        }
        l = l.next;
      } while (l !== r);
    }
  }
  function zl(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
      var n = t = t.next;
      do {
        if ((n.tag & e) === e) {
          var r = n.create;
          n.destroy = r();
        }
        n = n.next;
      } while (n !== t);
    }
  }
  function Fi(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      switch (e.tag) {
        case 5:
          e = n;
          break;
        default:
          e = n;
      }
      typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function Js(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Js(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[_t], delete t[gr], delete t[bo], delete t[Lf], delete t[Tf])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function Zs(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function bs(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Zs(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Ai(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = sl));
    else if (r !== 4 && (e = e.child, e !== null)) for (Ai(e, t, n), e = e.sibling; e !== null; ) Ai(e, t, n), e = e.sibling;
  }
  function Ui(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (Ui(e, t, n), e = e.sibling; e !== null; ) Ui(e, t, n), e = e.sibling;
  }
  var $e = null, yt = !1;
  function Jt(e, t, n) {
    for (n = n.child; n !== null; ) ec(e, t, n), n = n.sibling;
  }
  function ec(e, t, n) {
    if (Ct && typeof Ct.onCommitFiberUnmount == "function") try {
      Ct.onCommitFiberUnmount(Qr, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        Qe || Hn(n, t);
      case 6:
        var r = $e, l = yt;
        $e = null, Jt(e, t, n), $e = r, yt = l, $e !== null && (yt ? (e = $e, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : $e.removeChild(n.stateNode));
        break;
      case 18:
        $e !== null && (yt ? (e = $e, n = n.stateNode, e.nodeType === 8 ? Zo(e.parentNode, n) : e.nodeType === 1 && Zo(e, n), ar(e)) : Zo($e, n.stateNode));
        break;
      case 4:
        r = $e, l = yt, $e = n.stateNode.containerInfo, yt = !0, Jt(e, t, n), $e = r, yt = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Qe && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          l = r = r.next;
          do {
            var o = l, u = o.destroy;
            o = o.tag, u !== void 0 && ((o & 2) !== 0 || (o & 4) !== 0) && Oi(n, t, u), l = l.next;
          } while (l !== r);
        }
        Jt(e, t, n);
        break;
      case 1:
        if (!Qe && (Hn(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (p) {
          Pe(n, t, p);
        }
        Jt(e, t, n);
        break;
      case 21:
        Jt(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (Qe = (r = Qe) || n.memoizedState !== null, Jt(e, t, n), Qe = r) : Jt(e, t, n);
        break;
      default:
        Jt(e, t, n);
    }
  }
  function tc(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Kf()), t.forEach(function(r) {
        var l = rp.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(l, l));
      });
    }
  }
  function vt(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var l = n[r];
      try {
        var o = e, u = t, p = u;
        e: for (; p !== null; ) {
          switch (p.tag) {
            case 5:
              $e = p.stateNode, yt = !1;
              break e;
            case 3:
              $e = p.stateNode.containerInfo, yt = !0;
              break e;
            case 4:
              $e = p.stateNode.containerInfo, yt = !0;
              break e;
          }
          p = p.return;
        }
        if ($e === null) throw Error(a(160));
        ec(o, u, l), $e = null, yt = !1;
        var m = l.alternate;
        m !== null && (m.return = null), l.return = null;
      } catch (C) {
        Pe(l, t, C);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) nc(t, e), t = t.sibling;
  }
  function nc(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (vt(t, e), jt(e), r & 4) {
          try {
            Pr(3, e, e.return), zl(3, e);
          } catch (W) {
            Pe(e, e.return, W);
          }
          try {
            Pr(5, e, e.return);
          } catch (W) {
            Pe(e, e.return, W);
          }
        }
        break;
      case 1:
        vt(t, e), jt(e), r & 512 && n !== null && Hn(n, n.return);
        break;
      case 5:
        if (vt(t, e), jt(e), r & 512 && n !== null && Hn(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            Gn(l, "");
          } catch (W) {
            Pe(e, e.return, W);
          }
        }
        if (r & 4 && (l = e.stateNode, l != null)) {
          var o = e.memoizedProps, u = n !== null ? n.memoizedProps : o, p = e.type, m = e.updateQueue;
          if (e.updateQueue = null, m !== null) try {
            p === "input" && o.type === "radio" && o.name != null && La(l, o), yo(p, u);
            var C = yo(p, o);
            for (u = 0; u < m.length; u += 2) {
              var T = m[u], z = m[u + 1];
              T === "style" ? Aa(l, z) : T === "dangerouslySetInnerHTML" ? Oa(l, z) : T === "children" ? Gn(l, z) : Z(l, T, z, C);
            }
            switch (p) {
              case "input":
                co(l, o);
                break;
              case "textarea":
                Ma(l, o);
                break;
              case "select":
                var j = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!o.multiple;
                var $ = o.value;
                $ != null ? xn(l, !!o.multiple, $, !1) : j !== !!o.multiple && (o.defaultValue != null ? xn(
                  l,
                  !!o.multiple,
                  o.defaultValue,
                  !0
                ) : xn(l, !!o.multiple, o.multiple ? [] : "", !1));
            }
            l[gr] = o;
          } catch (W) {
            Pe(e, e.return, W);
          }
        }
        break;
      case 6:
        if (vt(t, e), jt(e), r & 4) {
          if (e.stateNode === null) throw Error(a(162));
          l = e.stateNode, o = e.memoizedProps;
          try {
            l.nodeValue = o;
          } catch (W) {
            Pe(e, e.return, W);
          }
        }
        break;
      case 3:
        if (vt(t, e), jt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          ar(t.containerInfo);
        } catch (W) {
          Pe(e, e.return, W);
        }
        break;
      case 4:
        vt(t, e), jt(e);
        break;
      case 13:
        vt(t, e), jt(e), l = e.child, l.flags & 8192 && (o = l.memoizedState !== null, l.stateNode.isHidden = o, !o || l.alternate !== null && l.alternate.memoizedState !== null || (Bi = Te())), r & 4 && tc(e);
        break;
      case 22:
        if (T = n !== null && n.memoizedState !== null, e.mode & 1 ? (Qe = (C = Qe) || T, vt(t, e), Qe = C) : vt(t, e), jt(e), r & 8192) {
          if (C = e.memoizedState !== null, (e.stateNode.isHidden = C) && !T && (e.mode & 1) !== 0) for (H = e, T = e.child; T !== null; ) {
            for (z = H = T; H !== null; ) {
              switch (j = H, $ = j.child, j.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Pr(4, j, j.return);
                  break;
                case 1:
                  Hn(j, j.return);
                  var V = j.stateNode;
                  if (typeof V.componentWillUnmount == "function") {
                    r = j, n = j.return;
                    try {
                      t = r, V.props = t.memoizedProps, V.state = t.memoizedState, V.componentWillUnmount();
                    } catch (W) {
                      Pe(r, n, W);
                    }
                  }
                  break;
                case 5:
                  Hn(j, j.return);
                  break;
                case 22:
                  if (j.memoizedState !== null) {
                    oc(z);
                    continue;
                  }
              }
              $ !== null ? ($.return = j, H = $) : oc(z);
            }
            T = T.sibling;
          }
          e: for (T = null, z = e; ; ) {
            if (z.tag === 5) {
              if (T === null) {
                T = z;
                try {
                  l = z.stateNode, C ? (o = l.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (p = z.stateNode, m = z.memoizedProps.style, u = m != null && m.hasOwnProperty("display") ? m.display : null, p.style.display = Fa("display", u));
                } catch (W) {
                  Pe(e, e.return, W);
                }
              }
            } else if (z.tag === 6) {
              if (T === null) try {
                z.stateNode.nodeValue = C ? "" : z.memoizedProps;
              } catch (W) {
                Pe(e, e.return, W);
              }
            } else if ((z.tag !== 22 && z.tag !== 23 || z.memoizedState === null || z === e) && z.child !== null) {
              z.child.return = z, z = z.child;
              continue;
            }
            if (z === e) break e;
            for (; z.sibling === null; ) {
              if (z.return === null || z.return === e) break e;
              T === z && (T = null), z = z.return;
            }
            T === z && (T = null), z.sibling.return = z.return, z = z.sibling;
          }
        }
        break;
      case 19:
        vt(t, e), jt(e), r & 4 && tc(e);
        break;
      case 21:
        break;
      default:
        vt(
          t,
          e
        ), jt(e);
    }
  }
  function jt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (Zs(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(a(160));
        }
        switch (r.tag) {
          case 5:
            var l = r.stateNode;
            r.flags & 32 && (Gn(l, ""), r.flags &= -33);
            var o = bs(e);
            Ui(e, o, l);
            break;
          case 3:
          case 4:
            var u = r.stateNode.containerInfo, p = bs(e);
            Ai(e, p, u);
            break;
          default:
            throw Error(a(161));
        }
      } catch (m) {
        Pe(e, e.return, m);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Xf(e, t, n) {
    H = e, rc(e);
  }
  function rc(e, t, n) {
    for (var r = (e.mode & 1) !== 0; H !== null; ) {
      var l = H, o = l.child;
      if (l.tag === 22 && r) {
        var u = l.memoizedState !== null || Tl;
        if (!u) {
          var p = l.alternate, m = p !== null && p.memoizedState !== null || Qe;
          p = Tl;
          var C = Qe;
          if (Tl = u, (Qe = m) && !C) for (H = l; H !== null; ) u = H, m = u.child, u.tag === 22 && u.memoizedState !== null ? ic(l) : m !== null ? (m.return = u, H = m) : ic(l);
          for (; o !== null; ) H = o, rc(o), o = o.sibling;
          H = l, Tl = p, Qe = C;
        }
        lc(e);
      } else (l.subtreeFlags & 8772) !== 0 && o !== null ? (o.return = l, H = o) : lc(e);
    }
  }
  function lc(e) {
    for (; H !== null; ) {
      var t = H;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Qe || zl(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !Qe) if (n === null) r.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : mt(t.type, n.memoizedProps);
                r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var o = t.updateQueue;
              o !== null && os(t, o, r);
              break;
            case 3:
              var u = t.updateQueue;
              if (u !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                os(t, u, n);
              }
              break;
            case 5:
              var p = t.stateNode;
              if (n === null && t.flags & 4) {
                n = p;
                var m = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    m.autoFocus && n.focus();
                    break;
                  case "img":
                    m.src && (n.src = m.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var C = t.alternate;
                if (C !== null) {
                  var T = C.memoizedState;
                  if (T !== null) {
                    var z = T.dehydrated;
                    z !== null && ar(z);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(a(163));
          }
          Qe || t.flags & 512 && Fi(t);
        } catch (j) {
          Pe(t, t.return, j);
        }
      }
      if (t === e) {
        H = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, H = n;
        break;
      }
      H = t.return;
    }
  }
  function oc(e) {
    for (; H !== null; ) {
      var t = H;
      if (t === e) {
        H = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, H = n;
        break;
      }
      H = t.return;
    }
  }
  function ic(e) {
    for (; H !== null; ) {
      var t = H;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              zl(4, t);
            } catch (m) {
              Pe(t, n, m);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var l = t.return;
              try {
                r.componentDidMount();
              } catch (m) {
                Pe(t, l, m);
              }
            }
            var o = t.return;
            try {
              Fi(t);
            } catch (m) {
              Pe(t, o, m);
            }
            break;
          case 5:
            var u = t.return;
            try {
              Fi(t);
            } catch (m) {
              Pe(t, u, m);
            }
        }
      } catch (m) {
        Pe(t, t.return, m);
      }
      if (t === e) {
        H = null;
        break;
      }
      var p = t.sibling;
      if (p !== null) {
        p.return = t.return, H = p;
        break;
      }
      H = t.return;
    }
  }
  var Gf = Math.ceil, Ml = le.ReactCurrentDispatcher, $i = le.ReactCurrentOwner, ct = le.ReactCurrentBatchConfig, ie = 0, Ae = null, Me = null, He = 0, lt = 0, Bn = qt(0), Ie = 0, Lr = null, hn = 0, Dl = 0, Hi = 0, Tr = null, Je = null, Bi = 0, Vn = 1 / 0, Ot = null, Il = !1, Vi = null, Zt = null, Ol = !1, bt = null, Fl = 0, zr = 0, Wi = null, Al = -1, Ul = 0;
  function Ke() {
    return (ie & 6) !== 0 ? Te() : Al !== -1 ? Al : Al = Te();
  }
  function en(e) {
    return (e.mode & 1) === 0 ? 1 : (ie & 2) !== 0 && He !== 0 ? He & -He : Mf.transition !== null ? (Ul === 0 && (Ul = ba()), Ul) : (e = fe, e !== 0 || (e = window.event, e = e === void 0 ? 16 : uu(e.type)), e);
  }
  function gt(e, t, n, r) {
    if (50 < zr) throw zr = 0, Wi = null, Error(a(185));
    nr(e, n, r), ((ie & 2) === 0 || e !== Ae) && (e === Ae && ((ie & 2) === 0 && (Dl |= n), Ie === 4 && tn(e, He)), Ze(e, r), n === 1 && ie === 0 && (t.mode & 1) === 0 && (Vn = Te() + 500, pl && Yt()));
  }
  function Ze(e, t) {
    var n = e.callbackNode;
    zd(e, t);
    var r = Yr(e, e === Ae ? He : 0);
    if (r === 0) n !== null && Ga(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && Ga(n), t === 1) e.tag === 0 ? zf(uc.bind(null, e)) : Ku(uc.bind(null, e)), jf(function() {
        (ie & 6) === 0 && Yt();
      }), n = null;
      else {
        switch (eu(r)) {
          case 1:
            n = Eo;
            break;
          case 4:
            n = Ja;
            break;
          case 16:
            n = Wr;
            break;
          case 536870912:
            n = Za;
            break;
          default:
            n = Wr;
        }
        n = yc(n, ac.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function ac(e, t) {
    if (Al = -1, Ul = 0, (ie & 6) !== 0) throw Error(a(327));
    var n = e.callbackNode;
    if (Wn() && e.callbackNode !== n) return null;
    var r = Yr(e, e === Ae ? He : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = $l(e, r);
    else {
      t = r;
      var l = ie;
      ie |= 2;
      var o = cc();
      (Ae !== e || He !== t) && (Ot = null, Vn = Te() + 500, yn(e, t));
      do
        try {
          bf();
          break;
        } catch (p) {
          sc(e, p);
        }
      while (!0);
      ui(), Ml.current = o, ie = l, Me !== null ? t = 0 : (Ae = null, He = 0, t = Ie);
    }
    if (t !== 0) {
      if (t === 2 && (l = Co(e), l !== 0 && (r = l, t = Qi(e, l))), t === 1) throw n = Lr, yn(e, 0), tn(e, r), Ze(e, Te()), n;
      if (t === 6) tn(e, r);
      else {
        if (l = e.current.alternate, (r & 30) === 0 && !Jf(l) && (t = $l(e, r), t === 2 && (o = Co(e), o !== 0 && (r = o, t = Qi(e, o))), t === 1)) throw n = Lr, yn(e, 0), tn(e, r), Ze(e, Te()), n;
        switch (e.finishedWork = l, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(a(345));
          case 2:
            vn(e, Je, Ot);
            break;
          case 3:
            if (tn(e, r), (r & 130023424) === r && (t = Bi + 500 - Te(), 10 < t)) {
              if (Yr(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & r) !== r) {
                Ke(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = Jo(vn.bind(null, e, Je, Ot), t);
              break;
            }
            vn(e, Je, Ot);
            break;
          case 4:
            if (tn(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, l = -1; 0 < r; ) {
              var u = 31 - ft(r);
              o = 1 << u, u = t[u], u > l && (l = u), r &= ~o;
            }
            if (r = l, r = Te() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * Gf(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = Jo(vn.bind(null, e, Je, Ot), r);
              break;
            }
            vn(e, Je, Ot);
            break;
          case 5:
            vn(e, Je, Ot);
            break;
          default:
            throw Error(a(329));
        }
      }
    }
    return Ze(e, Te()), e.callbackNode === n ? ac.bind(null, e) : null;
  }
  function Qi(e, t) {
    var n = Tr;
    return e.current.memoizedState.isDehydrated && (yn(e, t).flags |= 256), e = $l(e, t), e !== 2 && (t = Je, Je = n, t !== null && qi(t)), e;
  }
  function qi(e) {
    Je === null ? Je = e : Je.push.apply(Je, e);
  }
  function Jf(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var l = n[r], o = l.getSnapshot;
          l = l.value;
          try {
            if (!pt(o(), l)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function tn(e, t) {
    for (t &= ~Hi, t &= ~Dl, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - ft(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function uc(e) {
    if ((ie & 6) !== 0) throw Error(a(327));
    Wn();
    var t = Yr(e, 0);
    if ((t & 1) === 0) return Ze(e, Te()), null;
    var n = $l(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = Co(e);
      r !== 0 && (t = r, n = Qi(e, r));
    }
    if (n === 1) throw n = Lr, yn(e, 0), tn(e, t), Ze(e, Te()), n;
    if (n === 6) throw Error(a(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, vn(e, Je, Ot), Ze(e, Te()), null;
  }
  function Ki(e, t) {
    var n = ie;
    ie |= 1;
    try {
      return e(t);
    } finally {
      ie = n, ie === 0 && (Vn = Te() + 500, pl && Yt());
    }
  }
  function mn(e) {
    bt !== null && bt.tag === 0 && (ie & 6) === 0 && Wn();
    var t = ie;
    ie |= 1;
    var n = ct.transition, r = fe;
    try {
      if (ct.transition = null, fe = 1, e) return e();
    } finally {
      fe = r, ct.transition = n, ie = t, (ie & 6) === 0 && Yt();
    }
  }
  function Yi() {
    lt = Bn.current, ke(Bn);
  }
  function yn(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, Rf(n)), Me !== null) for (n = Me.return; n !== null; ) {
      var r = n;
      switch (ri(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && dl();
          break;
        case 3:
          Un(), ke(Ye), ke(Be), yi();
          break;
        case 5:
          hi(r);
          break;
        case 4:
          Un();
          break;
        case 13:
          ke(Ne);
          break;
        case 19:
          ke(Ne);
          break;
        case 10:
          si(r.type._context);
          break;
        case 22:
        case 23:
          Yi();
      }
      n = n.return;
    }
    if (Ae = e, Me = e = nn(e.current, null), He = lt = t, Ie = 0, Lr = null, Hi = Dl = hn = 0, Je = Tr = null, dn !== null) {
      for (t = 0; t < dn.length; t++) if (n = dn[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var l = r.next, o = n.pending;
        if (o !== null) {
          var u = o.next;
          o.next = l, r.next = u;
        }
        n.pending = r;
      }
      dn = null;
    }
    return e;
  }
  function sc(e, t) {
    do {
      var n = Me;
      try {
        if (ui(), El.current = Rl, Cl) {
          for (var r = Re.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), r = r.next;
          }
          Cl = !1;
        }
        if (pn = 0, Fe = De = Re = null, Cr = !1, _r = 0, $i.current = null, n === null || n.return === null) {
          Ie = 1, Lr = t, Me = null;
          break;
        }
        e: {
          var o = e, u = n.return, p = n, m = t;
          if (t = He, p.flags |= 32768, m !== null && typeof m == "object" && typeof m.then == "function") {
            var C = m, T = p, z = T.tag;
            if ((T.mode & 1) === 0 && (z === 0 || z === 11 || z === 15)) {
              var j = T.alternate;
              j ? (T.updateQueue = j.updateQueue, T.memoizedState = j.memoizedState, T.lanes = j.lanes) : (T.updateQueue = null, T.memoizedState = null);
            }
            var $ = Ds(u);
            if ($ !== null) {
              $.flags &= -257, Is($, u, p, o, t), $.mode & 1 && Ms(o, C, t), t = $, m = C;
              var V = t.updateQueue;
              if (V === null) {
                var W = /* @__PURE__ */ new Set();
                W.add(m), t.updateQueue = W;
              } else V.add(m);
              break e;
            } else {
              if ((t & 1) === 0) {
                Ms(o, C, t), Xi();
                break e;
              }
              m = Error(a(426));
            }
          } else if (Ee && p.mode & 1) {
            var ze = Ds(u);
            if (ze !== null) {
              (ze.flags & 65536) === 0 && (ze.flags |= 256), Is(ze, u, p, o, t), ii($n(m, p));
              break e;
            }
          }
          o = m = $n(m, p), Ie !== 4 && (Ie = 2), Tr === null ? Tr = [o] : Tr.push(o), o = u;
          do {
            switch (o.tag) {
              case 3:
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var x = Ts(o, m, t);
                ls(o, x);
                break e;
              case 1:
                p = m;
                var y = o.type, S = o.stateNode;
                if ((o.flags & 128) === 0 && (typeof y.getDerivedStateFromError == "function" || S !== null && typeof S.componentDidCatch == "function" && (Zt === null || !Zt.has(S)))) {
                  o.flags |= 65536, t &= -t, o.lanes |= t;
                  var D = zs(o, p, t);
                  ls(o, D);
                  break e;
                }
            }
            o = o.return;
          } while (o !== null);
        }
        fc(n);
      } catch (Q) {
        t = Q, Me === n && n !== null && (Me = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function cc() {
    var e = Ml.current;
    return Ml.current = Rl, e === null ? Rl : e;
  }
  function Xi() {
    (Ie === 0 || Ie === 3 || Ie === 2) && (Ie = 4), Ae === null || (hn & 268435455) === 0 && (Dl & 268435455) === 0 || tn(Ae, He);
  }
  function $l(e, t) {
    var n = ie;
    ie |= 2;
    var r = cc();
    (Ae !== e || He !== t) && (Ot = null, yn(e, t));
    do
      try {
        Zf();
        break;
      } catch (l) {
        sc(e, l);
      }
    while (!0);
    if (ui(), ie = n, Ml.current = r, Me !== null) throw Error(a(261));
    return Ae = null, He = 0, Ie;
  }
  function Zf() {
    for (; Me !== null; ) dc(Me);
  }
  function bf() {
    for (; Me !== null && !Ed(); ) dc(Me);
  }
  function dc(e) {
    var t = mc(e.alternate, e, lt);
    e.memoizedProps = e.pendingProps, t === null ? fc(e) : Me = t, $i.current = null;
  }
  function fc(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = Qf(n, t, lt), n !== null) {
          Me = n;
          return;
        }
      } else {
        if (n = qf(n, t), n !== null) {
          n.flags &= 32767, Me = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          Ie = 6, Me = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        Me = t;
        return;
      }
      Me = t = e;
    } while (t !== null);
    Ie === 0 && (Ie = 5);
  }
  function vn(e, t, n) {
    var r = fe, l = ct.transition;
    try {
      ct.transition = null, fe = 1, ep(e, t, n, r);
    } finally {
      ct.transition = l, fe = r;
    }
    return null;
  }
  function ep(e, t, n, r) {
    do
      Wn();
    while (bt !== null);
    if ((ie & 6) !== 0) throw Error(a(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(a(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var o = n.lanes | n.childLanes;
    if (Md(e, o), e === Ae && (Me = Ae = null, He = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || Ol || (Ol = !0, yc(Wr, function() {
      return Wn(), null;
    })), o = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || o) {
      o = ct.transition, ct.transition = null;
      var u = fe;
      fe = 1;
      var p = ie;
      ie |= 4, $i.current = null, Yf(e, n), nc(n, e), xf(Xo), Jr = !!Yo, Xo = Yo = null, e.current = n, Xf(n), Cd(), ie = p, fe = u, ct.transition = o;
    } else e.current = n;
    if (Ol && (Ol = !1, bt = e, Fl = l), o = e.pendingLanes, o === 0 && (Zt = null), Rd(n.stateNode), Ze(e, Te()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
    if (Il) throw Il = !1, e = Vi, Vi = null, e;
    return (Fl & 1) !== 0 && e.tag !== 0 && Wn(), o = e.pendingLanes, (o & 1) !== 0 ? e === Wi ? zr++ : (zr = 0, Wi = e) : zr = 0, Yt(), null;
  }
  function Wn() {
    if (bt !== null) {
      var e = eu(Fl), t = ct.transition, n = fe;
      try {
        if (ct.transition = null, fe = 16 > e ? 16 : e, bt === null) var r = !1;
        else {
          if (e = bt, bt = null, Fl = 0, (ie & 6) !== 0) throw Error(a(331));
          var l = ie;
          for (ie |= 4, H = e.current; H !== null; ) {
            var o = H, u = o.child;
            if ((H.flags & 16) !== 0) {
              var p = o.deletions;
              if (p !== null) {
                for (var m = 0; m < p.length; m++) {
                  var C = p[m];
                  for (H = C; H !== null; ) {
                    var T = H;
                    switch (T.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Pr(8, T, o);
                    }
                    var z = T.child;
                    if (z !== null) z.return = T, H = z;
                    else for (; H !== null; ) {
                      T = H;
                      var j = T.sibling, $ = T.return;
                      if (Js(T), T === C) {
                        H = null;
                        break;
                      }
                      if (j !== null) {
                        j.return = $, H = j;
                        break;
                      }
                      H = $;
                    }
                  }
                }
                var V = o.alternate;
                if (V !== null) {
                  var W = V.child;
                  if (W !== null) {
                    V.child = null;
                    do {
                      var ze = W.sibling;
                      W.sibling = null, W = ze;
                    } while (W !== null);
                  }
                }
                H = o;
              }
            }
            if ((o.subtreeFlags & 2064) !== 0 && u !== null) u.return = o, H = u;
            else e: for (; H !== null; ) {
              if (o = H, (o.flags & 2048) !== 0) switch (o.tag) {
                case 0:
                case 11:
                case 15:
                  Pr(9, o, o.return);
              }
              var x = o.sibling;
              if (x !== null) {
                x.return = o.return, H = x;
                break e;
              }
              H = o.return;
            }
          }
          var y = e.current;
          for (H = y; H !== null; ) {
            u = H;
            var S = u.child;
            if ((u.subtreeFlags & 2064) !== 0 && S !== null) S.return = u, H = S;
            else e: for (u = y; H !== null; ) {
              if (p = H, (p.flags & 2048) !== 0) try {
                switch (p.tag) {
                  case 0:
                  case 11:
                  case 15:
                    zl(9, p);
                }
              } catch (Q) {
                Pe(p, p.return, Q);
              }
              if (p === u) {
                H = null;
                break e;
              }
              var D = p.sibling;
              if (D !== null) {
                D.return = p.return, H = D;
                break e;
              }
              H = p.return;
            }
          }
          if (ie = l, Yt(), Ct && typeof Ct.onPostCommitFiberRoot == "function") try {
            Ct.onPostCommitFiberRoot(Qr, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        fe = n, ct.transition = t;
      }
    }
    return !1;
  }
  function pc(e, t, n) {
    t = $n(n, t), t = Ts(e, t, 1), e = Gt(e, t, 1), t = Ke(), e !== null && (nr(e, 1, t), Ze(e, t));
  }
  function Pe(e, t, n) {
    if (e.tag === 3) pc(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        pc(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Zt === null || !Zt.has(r))) {
          e = $n(n, e), e = zs(t, e, 1), t = Gt(t, e, 1), e = Ke(), t !== null && (nr(t, 1, e), Ze(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function tp(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = Ke(), e.pingedLanes |= e.suspendedLanes & n, Ae === e && (He & n) === n && (Ie === 4 || Ie === 3 && (He & 130023424) === He && 500 > Te() - Bi ? yn(e, 0) : Hi |= n), Ze(e, t);
  }
  function hc(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Kr, Kr <<= 1, (Kr & 130023424) === 0 && (Kr = 4194304)));
    var n = Ke();
    e = Mt(e, t), e !== null && (nr(e, t, n), Ze(e, n));
  }
  function np(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), hc(e, n);
  }
  function rp(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var r = e.stateNode, l = e.memoizedState;
        l !== null && (n = l.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      default:
        throw Error(a(314));
    }
    r !== null && r.delete(t), hc(e, n);
  }
  var mc;
  mc = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || Ye.current) Ge = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Ge = !1, Wf(e, t, n);
      Ge = (e.flags & 131072) !== 0;
    }
    else Ge = !1, Ee && (t.flags & 1048576) !== 0 && Yu(t, ml, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        Ll(e, t), e = t.pendingProps;
        var l = zn(t, Be.current);
        An(t, n), l = wi(null, t, r, e, l, n);
        var o = xi();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Xe(r) ? (o = !0, fl(t)) : o = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, fi(t), l.updater = jl, t.stateNode = l, l._reactInternals = t, Ni(t, r, e, n), t = Li(null, t, r, !0, o, n)) : (t.tag = 0, Ee && o && ni(t), qe(null, t, l, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (Ll(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = op(r), e = mt(r, e), l) {
            case 0:
              t = Pi(null, t, r, e, n);
              break e;
            case 1:
              t = Hs(null, t, r, e, n);
              break e;
            case 11:
              t = Os(null, t, r, e, n);
              break e;
            case 14:
              t = Fs(null, t, r, mt(r.type, e), n);
              break e;
          }
          throw Error(a(
            306,
            r,
            ""
          ));
        }
        return t;
      case 0:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : mt(r, l), Pi(e, t, r, l, n);
      case 1:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : mt(r, l), Hs(e, t, r, l, n);
      case 3:
        e: {
          if (Bs(t), e === null) throw Error(a(387));
          r = t.pendingProps, o = t.memoizedState, l = o.element, rs(e, t), kl(t, r, null, n);
          var u = t.memoizedState;
          if (r = u.element, o.isDehydrated) if (o = { element: r, isDehydrated: !1, cache: u.cache, pendingSuspenseBoundaries: u.pendingSuspenseBoundaries, transitions: u.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
            l = $n(Error(a(423)), t), t = Vs(e, t, r, n, l);
            break e;
          } else if (r !== l) {
            l = $n(Error(a(424)), t), t = Vs(e, t, r, n, l);
            break e;
          } else for (rt = Qt(t.stateNode.containerInfo.firstChild), nt = t, Ee = !0, ht = null, n = ts(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (In(), r === l) {
              t = It(e, t, n);
              break e;
            }
            qe(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return is(t), e === null && oi(t), r = t.type, l = t.pendingProps, o = e !== null ? e.memoizedProps : null, u = l.children, Go(r, l) ? u = null : o !== null && Go(r, o) && (t.flags |= 32), $s(e, t), qe(e, t, u, n), t.child;
      case 6:
        return e === null && oi(t), null;
      case 13:
        return Ws(e, t, n);
      case 4:
        return pi(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = On(t, null, r, n) : qe(e, t, r, n), t.child;
      case 11:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : mt(r, l), Os(e, t, r, l, n);
      case 7:
        return qe(e, t, t.pendingProps, n), t.child;
      case 8:
        return qe(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return qe(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, l = t.pendingProps, o = t.memoizedProps, u = l.value, ge(gl, r._currentValue), r._currentValue = u, o !== null) if (pt(o.value, u)) {
            if (o.children === l.children && !Ye.current) {
              t = It(e, t, n);
              break e;
            }
          } else for (o = t.child, o !== null && (o.return = t); o !== null; ) {
            var p = o.dependencies;
            if (p !== null) {
              u = o.child;
              for (var m = p.firstContext; m !== null; ) {
                if (m.context === r) {
                  if (o.tag === 1) {
                    m = Dt(-1, n & -n), m.tag = 2;
                    var C = o.updateQueue;
                    if (C !== null) {
                      C = C.shared;
                      var T = C.pending;
                      T === null ? m.next = m : (m.next = T.next, T.next = m), C.pending = m;
                    }
                  }
                  o.lanes |= n, m = o.alternate, m !== null && (m.lanes |= n), ci(
                    o.return,
                    n,
                    t
                  ), p.lanes |= n;
                  break;
                }
                m = m.next;
              }
            } else if (o.tag === 10) u = o.type === t.type ? null : o.child;
            else if (o.tag === 18) {
              if (u = o.return, u === null) throw Error(a(341));
              u.lanes |= n, p = u.alternate, p !== null && (p.lanes |= n), ci(u, n, t), u = o.sibling;
            } else u = o.child;
            if (u !== null) u.return = o;
            else for (u = o; u !== null; ) {
              if (u === t) {
                u = null;
                break;
              }
              if (o = u.sibling, o !== null) {
                o.return = u.return, u = o;
                break;
              }
              u = u.return;
            }
            o = u;
          }
          qe(e, t, l.children, n), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, r = t.pendingProps.children, An(t, n), l = ut(l), r = r(l), t.flags |= 1, qe(e, t, r, n), t.child;
      case 14:
        return r = t.type, l = mt(r, t.pendingProps), l = mt(r.type, l), Fs(e, t, r, l, n);
      case 15:
        return As(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : mt(r, l), Ll(e, t), t.tag = 1, Xe(r) ? (e = !0, fl(t)) : e = !1, An(t, n), Ps(t, r, l), Ni(t, r, l, n), Li(null, t, r, !0, e, n);
      case 19:
        return qs(e, t, n);
      case 22:
        return Us(e, t, n);
    }
    throw Error(a(156, t.tag));
  };
  function yc(e, t) {
    return Xa(e, t);
  }
  function lp(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function dt(e, t, n, r) {
    return new lp(e, t, n, r);
  }
  function Gi(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function op(e) {
    if (typeof e == "function") return Gi(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === he) return 11;
      if (e === me) return 14;
    }
    return 2;
  }
  function nn(e, t) {
    var n = e.alternate;
    return n === null ? (n = dt(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function Hl(e, t, n, r, l, o) {
    var u = 2;
    if (r = e, typeof e == "function") Gi(e) && (u = 1);
    else if (typeof e == "string") u = 5;
    else e: switch (e) {
      case we:
        return gn(n.children, l, o, t);
      case Le:
        u = 8, l |= 8;
        break;
      case I:
        return e = dt(12, n, t, l | 2), e.elementType = I, e.lanes = o, e;
      case ye:
        return e = dt(13, n, t, l), e.elementType = ye, e.lanes = o, e;
      case oe:
        return e = dt(19, n, t, l), e.elementType = oe, e.lanes = o, e;
      case je:
        return Bl(n, l, o, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case b:
            u = 10;
            break e;
          case ne:
            u = 9;
            break e;
          case he:
            u = 11;
            break e;
          case me:
            u = 14;
            break e;
          case _e:
            u = 16, r = null;
            break e;
        }
        throw Error(a(130, e == null ? e : typeof e, ""));
    }
    return t = dt(u, n, t, l), t.elementType = e, t.type = r, t.lanes = o, t;
  }
  function gn(e, t, n, r) {
    return e = dt(7, e, r, t), e.lanes = n, e;
  }
  function Bl(e, t, n, r) {
    return e = dt(22, e, r, t), e.elementType = je, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function Ji(e, t, n) {
    return e = dt(6, e, null, t), e.lanes = n, e;
  }
  function Zi(e, t, n) {
    return t = dt(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function ip(e, t, n, r, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = _o(0), this.expirationTimes = _o(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = _o(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function bi(e, t, n, r, l, o, u, p, m) {
    return e = new ip(e, t, n, p, m), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = dt(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, fi(o), e;
  }
  function ap(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: pe, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function vc(e) {
    if (!e) return Kt;
    e = e._reactInternals;
    e: {
      if (on(e) !== e || e.tag !== 1) throw Error(a(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (Xe(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(a(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (Xe(n)) return Qu(e, n, t);
    }
    return t;
  }
  function gc(e, t, n, r, l, o, u, p, m) {
    return e = bi(n, r, !0, e, l, o, u, p, m), e.context = vc(null), n = e.current, r = Ke(), l = en(n), o = Dt(r, l), o.callback = t ?? null, Gt(n, o, l), e.current.lanes = l, nr(e, l, r), Ze(e, r), e;
  }
  function Vl(e, t, n, r) {
    var l = t.current, o = Ke(), u = en(l);
    return n = vc(n), t.context === null ? t.context = n : t.pendingContext = n, t = Dt(o, u), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = Gt(l, t, u), e !== null && (gt(e, l, u, o), xl(e, l, u)), u;
  }
  function Wl(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function wc(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function ea(e, t) {
    wc(e, t), (e = e.alternate) && wc(e, t);
  }
  function up() {
    return null;
  }
  var xc = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function ta(e) {
    this._internalRoot = e;
  }
  Ql.prototype.render = ta.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(a(409));
    Vl(e, t, null, null);
  }, Ql.prototype.unmount = ta.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      mn(function() {
        Vl(null, e, null, null);
      }), t[Pt] = null;
    }
  };
  function Ql(e) {
    this._internalRoot = e;
  }
  Ql.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = ru();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Bt.length && t !== 0 && t < Bt[n].priority; n++) ;
      Bt.splice(n, 0, e), n === 0 && iu(e);
    }
  };
  function na(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function ql(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function kc() {
  }
  function sp(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var o = r;
        r = function() {
          var C = Wl(u);
          o.call(C);
        };
      }
      var u = gc(t, r, e, 0, null, !1, !1, "", kc);
      return e._reactRootContainer = u, e[Pt] = u.current, yr(e.nodeType === 8 ? e.parentNode : e), mn(), u;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof r == "function") {
      var p = r;
      r = function() {
        var C = Wl(m);
        p.call(C);
      };
    }
    var m = bi(e, 0, !1, null, null, !1, !1, "", kc);
    return e._reactRootContainer = m, e[Pt] = m.current, yr(e.nodeType === 8 ? e.parentNode : e), mn(function() {
      Vl(t, m, n, r);
    }), m;
  }
  function Kl(e, t, n, r, l) {
    var o = n._reactRootContainer;
    if (o) {
      var u = o;
      if (typeof l == "function") {
        var p = l;
        l = function() {
          var m = Wl(u);
          p.call(m);
        };
      }
      Vl(t, u, e, l);
    } else u = sp(n, t, e, l, r);
    return Wl(u);
  }
  tu = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = tr(t.pendingLanes);
          n !== 0 && (No(t, n | 1), Ze(t, Te()), (ie & 6) === 0 && (Vn = Te() + 500, Yt()));
        }
        break;
      case 13:
        mn(function() {
          var r = Mt(e, 1);
          if (r !== null) {
            var l = Ke();
            gt(r, e, 1, l);
          }
        }), ea(e, 1);
    }
  }, Ro = function(e) {
    if (e.tag === 13) {
      var t = Mt(e, 134217728);
      if (t !== null) {
        var n = Ke();
        gt(t, e, 134217728, n);
      }
      ea(e, 134217728);
    }
  }, nu = function(e) {
    if (e.tag === 13) {
      var t = en(e), n = Mt(e, t);
      if (n !== null) {
        var r = Ke();
        gt(n, e, t, r);
      }
      ea(e, t);
    }
  }, ru = function() {
    return fe;
  }, lu = function(e, t) {
    var n = fe;
    try {
      return fe = e, t();
    } finally {
      fe = n;
    }
  }, wo = function(e, t, n) {
    switch (t) {
      case "input":
        if (co(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var l = cl(r);
              if (!l) throw Error(a(90));
              ja(r), co(r, l);
            }
          }
        }
        break;
      case "textarea":
        Ma(e, n);
        break;
      case "select":
        t = n.value, t != null && xn(e, !!n.multiple, t, !1);
    }
  }, Ba = Ki, Va = mn;
  var cp = { usingClientEntryPoint: !1, Events: [wr, Ln, cl, $a, Ha, Ki] }, Mr = { findFiberByHostInstance: an, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, dp = { bundleType: Mr.bundleType, version: Mr.version, rendererPackageName: Mr.rendererPackageName, rendererConfig: Mr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: le.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = Ka(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: Mr.findFiberByHostInstance || up, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Yl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Yl.isDisabled && Yl.supportsFiber) try {
      Qr = Yl.inject(dp), Ct = Yl;
    } catch {
    }
  }
  return be.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = cp, be.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!na(t)) throw Error(a(200));
    return ap(e, t, null, n);
  }, be.createRoot = function(e, t) {
    if (!na(e)) throw Error(a(299));
    var n = !1, r = "", l = xc;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = bi(e, 1, !1, null, null, n, !1, r, l), e[Pt] = t.current, yr(e.nodeType === 8 ? e.parentNode : e), new ta(t);
  }, be.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(a(188)) : (e = Object.keys(e).join(","), Error(a(268, e)));
    return e = Ka(t), e = e === null ? null : e.stateNode, e;
  }, be.flushSync = function(e) {
    return mn(e);
  }, be.hydrate = function(e, t, n) {
    if (!ql(t)) throw Error(a(200));
    return Kl(null, e, t, !0, n);
  }, be.hydrateRoot = function(e, t, n) {
    if (!na(e)) throw Error(a(405));
    var r = n != null && n.hydratedSources || null, l = !1, o = "", u = xc;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (u = n.onRecoverableError)), t = gc(t, null, e, 1, n ?? null, l, !1, o, u), e[Pt] = t.current, yr(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new Ql(t);
  }, be.render = function(e, t, n) {
    if (!ql(t)) throw Error(a(200));
    return Kl(null, e, t, !1, n);
  }, be.unmountComponentAtNode = function(e) {
    if (!ql(e)) throw Error(a(40));
    return e._reactRootContainer ? (mn(function() {
      Kl(null, null, e, !1, function() {
        e._reactRootContainer = null, e[Pt] = null;
      });
    }), !0) : !1;
  }, be.unstable_batchedUpdates = Ki, be.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!ql(n)) throw Error(a(200));
    if (e == null || e._reactInternals === void 0) throw Error(a(38));
    return Kl(e, t, n, !1, r);
  }, be.version = "18.3.1-next-f1338f8080-20240426", be;
}
var Pc;
function kp() {
  if (Pc) return oa.exports;
  Pc = 1;
  function i() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (s) {
        console.error(s);
      }
  }
  return i(), oa.exports = xp(), oa.exports;
}
var Lc;
function Sp() {
  if (Lc) return Xl;
  Lc = 1;
  var i = kp();
  return Xl.createRoot = i.createRoot, Xl.hydrateRoot = i.hydrateRoot, Xl;
}
var Ep = Sp();
/**
 * react-router v7.18.7
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
var no = /^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i, Vc = /^[\\/]{2}/;
function Cp(i, s) {
  return s + i.replace(/\\/g, "/");
}
var Tc = "popstate";
function zc(i) {
  return typeof i == "object" && i != null && "pathname" in i && "search" in i && "hash" in i && "state" in i && "key" in i;
}
function _p(i = {}) {
  function s(c, d) {
    var _;
    let h = (_ = d.state) == null ? void 0 : _.masked, { pathname: v, search: E, hash: g } = h || c.location;
    return ha(
      "",
      { pathname: v, search: E, hash: g },
      // state defaults to `null` because `window.history.state` does
      d.state && d.state.usr || null,
      d.state && d.state.key || "default",
      h ? {
        pathname: c.location.pathname,
        search: c.location.search,
        hash: c.location.hash
      } : void 0
    );
  }
  function a(c, d) {
    return typeof d == "string" ? d : wn(d);
  }
  return Rp(
    s,
    a,
    null,
    i
  );
}
function Ce(i, s) {
  if (i === !1 || i === null || typeof i > "u")
    throw new Error(s);
}
function kt(i, s) {
  if (!i) {
    typeof console < "u" && console.warn(s);
    try {
      throw new Error(s);
    } catch {
    }
  }
}
function Np() {
  return Math.random().toString(36).substring(2, 10);
}
function Mc(i, s) {
  return {
    usr: i.state,
    key: i.key,
    idx: s,
    masked: i.mask ? {
      pathname: i.pathname,
      search: i.search,
      hash: i.hash
    } : void 0
  };
}
function ha(i, s, a = null, c, d) {
  return {
    pathname: typeof i == "string" ? i : i.pathname,
    search: "",
    hash: "",
    ...typeof s == "string" ? qn(s) : s,
    state: a,
    // TODO: This could be cleaned up.  push/replace should probably just take
    // full Locations now and avoid the need to run through this flow at all
    // But that's a pretty big refactor to the current test suite so going to
    // keep as is for the time being and just let any incoming keys take precedence
    key: s && s.key || c || Np(),
    mask: d
  };
}
function wn({
  pathname: i = "/",
  search: s = "",
  hash: a = ""
}) {
  return s && s !== "?" && (i += s.charAt(0) === "?" ? s : "?" + s), a && a !== "#" && (i += a.charAt(0) === "#" ? a : "#" + a), i;
}
function qn(i) {
  let s = {};
  if (i) {
    let a = i.indexOf("#");
    a >= 0 && (s.hash = i.substring(a), i = i.substring(0, a));
    let c = i.indexOf("?");
    c >= 0 && (s.search = i.substring(c), i = i.substring(0, c)), i && (s.pathname = i);
  }
  return s;
}
function Rp(i, s, a, c = {}) {
  let { window: d = document.defaultView, v5Compat: h = !1 } = c, v = d.history, E = "POP", g = null, _ = N();
  _ == null && (_ = 0, v.replaceState({ ...v.state, idx: _ }, ""));
  function N() {
    return (v.state || { idx: null }).idx;
  }
  function R() {
    E = "POP";
    let M = N(), F = M == null ? null : M - _;
    _ = M, g && g({ action: E, location: O.location, delta: F });
  }
  function P(M, F) {
    E = "PUSH";
    let G = zc(M) ? M : ha(O.location, M, F);
    _ = N() + 1;
    let Z = Mc(G, _), le = O.createHref(G.mask || G);
    try {
      v.pushState(Z, "", le);
    } catch (ae) {
      if (ae instanceof DOMException && ae.name === "DataCloneError")
        throw ae;
      d.location.assign(le);
    }
    h && g && g({ action: E, location: O.location, delta: 1 });
  }
  function U(M, F) {
    E = "REPLACE";
    let G = zc(M) ? M : ha(O.location, M, F);
    _ = N();
    let Z = Mc(G, _), le = O.createHref(G.mask || G);
    v.replaceState(Z, "", le), h && g && g({ action: E, location: O.location, delta: 0 });
  }
  function q(M) {
    return jp(d, M);
  }
  let O = {
    get action() {
      return E;
    },
    get location() {
      return i(d, v);
    },
    listen(M) {
      if (g)
        throw new Error("A history only accepts one active listener");
      return d.addEventListener(Tc, R), g = M, () => {
        d.removeEventListener(Tc, R), g = null;
      };
    },
    createHref(M) {
      return s(d, M);
    },
    createURL: q,
    encodeLocation(M) {
      let F = q(M);
      return {
        pathname: F.pathname,
        search: F.search,
        hash: F.hash
      };
    },
    push: P,
    replace: U,
    go(M) {
      return v.go(M);
    }
  };
  return O;
}
function jp(i, s, a = !1) {
  let c = "http://localhost";
  i && (c = i.location.origin !== "null" ? i.location.origin : i.location.href), Ce(c, "No window.location.(origin|href) available to create URL");
  let d = typeof s == "string" ? s : wn(s);
  return d = d.replace(/ $/, "%20"), !a && Vc.test(d) && (d = c + d), new URL(d, c);
}
var ma = new URL("http://localhost");
function ga(i) {
  if (i.createURL)
    return i.createURL("/");
  try {
    return new URL(i.createHref("/"), ma);
  } catch {
    return ma;
  }
}
function ua(i, s) {
  return i.origin === s.origin && (i.origin !== "null" || i.protocol === s.protocol && i.host === s.host);
}
function Wc(i, s) {
  if (i.startsWith("//"))
    return !0;
  let a = s.protocol.toLowerCase();
  return i.toLowerCase().startsWith(a) ? s.host === "" || i.slice(a.length).startsWith("//") : !1;
}
function Qc(i) {
  let s = i.replace(/[\t\n\r]/g, ""), a = 0;
  for (; s.charCodeAt(a) <= 32; ) a++;
  if (s = s.slice(a), !no.test(s)) return;
  let c;
  try {
    c = new URL(i, ma);
  } catch {
    return;
  }
  if (!Wc(i, c))
    throw new Error("External navigation is not allowed");
}
function wa(i, s, a, c) {
  let d = null;
  try {
    d = i == null ? null : new URL(i, a);
  } catch {
  }
  let h = new URL(s, a), v = d != null && !ua(d, a), E = !ua(h, a);
  if (c === "reject") {
    if (v || E)
      throw new Error("External navigation is not allowed");
  } else if (E && (d == null || !Wc(i, d) || !ua(d, h)))
    throw new Error("External navigation is not allowed");
}
function qc(i, s, a = "/") {
  return Pp(i, s, a, !1);
}
function Pp(i, s, a, c, d) {
  let h = typeof s == "string" ? qn(s) : s, v = At(h.pathname || "/", a);
  if (v == null)
    return null;
  let E = Lp(i), g = null, _ = Hp(v);
  for (let N = 0; g == null && N < E.length; ++N)
    g = $p(
      E[N],
      _,
      c
    );
  return g;
}
function Lp(i) {
  let s = Kc(i);
  return Tp(s), s;
}
function Kc(i, s = [], a = [], c = "", d = !1) {
  let h = (v, E, g = d, _) => {
    let N = {
      relativePath: _ === void 0 ? v.path || "" : _,
      caseSensitive: v.caseSensitive === !0,
      childrenIndex: E,
      route: v
    };
    if (N.relativePath.startsWith("/")) {
      if (!N.relativePath.startsWith(c) && g)
        return;
      Ce(
        N.relativePath.startsWith(c),
        `Absolute route path "${N.relativePath}" nested under path "${c}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`
      ), N.relativePath = N.relativePath.slice(c.length);
    }
    let R = xt([c, N.relativePath]), P = a.concat(N);
    v.children && v.children.length > 0 && (Ce(
      // Our types know better, but runtime JS may not!
      // @ts-expect-error
      v.index !== !0,
      `Index routes must not have child routes. Please remove all child routes from route path "${R}".`
    ), Kc(
      v.children,
      s,
      P,
      R,
      g
    )), !(v.path == null && !v.index) && s.push({
      path: R,
      score: Ap(R, v.index),
      routesMeta: P.map((U, q) => {
        let [O, M] = Gc(
          U.relativePath,
          U.caseSensitive,
          q === P.length - 1
        );
        return {
          ...U,
          matcher: O,
          compiledParams: M
        };
      })
    });
  };
  return i.forEach((v, E) => {
    var g;
    if (v.path === "" || !((g = v.path) != null && g.includes("?")))
      h(v, E);
    else
      for (let _ of Yc(v.path))
        h(v, E, !0, _);
  }), s;
}
function Yc(i) {
  let s = i.split("/");
  if (s.length === 0) return [];
  let [a, ...c] = s, d = a.endsWith("?"), h = a.replace(/\?$/, "");
  if (c.length === 0)
    return d ? [h, ""] : [h];
  let v = Yc(c.join("/")), E = [];
  return E.push(
    ...v.map(
      (g) => g === "" ? h : [h, g].join("/")
    )
  ), d && E.push(...v), E.map(
    (g) => i.startsWith("/") && g === "" ? "/" : g
  );
}
function Tp(i) {
  i.sort(
    (s, a) => s.score !== a.score ? a.score - s.score : Up(
      s.routesMeta.map((c) => c.childrenIndex),
      a.routesMeta.map((c) => c.childrenIndex)
    )
  );
}
var zp = /^:[\w-]+$/, Mp = 3, Dp = 2, Ip = 1, Op = 10, Fp = -2, Dc = (i) => i === "*";
function Ap(i, s) {
  let a = i.split("/"), c = a.length;
  return a.some(Dc) && (c += Fp), s && (c += Dp), a.filter((d) => !Dc(d)).reduce(
    (d, h) => d + (zp.test(h) ? Mp : h === "" ? Ip : Op),
    c
  );
}
function Up(i, s) {
  return i.length === s.length && i.slice(0, -1).every((c, d) => c === s[d]) ? (
    // If two routes are siblings, we should try to match the earlier sibling
    // first. This allows people to have fine-grained control over the matching
    // behavior by simply putting routes with identical paths in the order they
    // want them tried.
    i[i.length - 1] - s[s.length - 1]
  ) : (
    // Otherwise, it doesn't really make sense to rank non-siblings by index,
    // so they sort equally.
    0
  );
}
function $p(i, s, a = !1) {
  let { routesMeta: c } = i, d = {}, h = "/", v = [];
  for (let E = 0; E < c.length; ++E) {
    let g = c[E], _ = E === c.length - 1, N = h === "/" ? s : s.slice(h.length) || "/", R = {
      path: g.relativePath,
      caseSensitive: g.caseSensitive,
      end: _
    }, P = (
      // Use precomputed matcher if it exists
      g.matcher && g.compiledParams ? Xc(
        R,
        N,
        g.matcher,
        g.compiledParams
      ) : eo(R, N)
    ), U = g.route;
    if (!P && _ && a && !c[c.length - 1].route.index && (P = eo(
      {
        path: g.relativePath,
        caseSensitive: g.caseSensitive,
        end: !1
      },
      N
    )), !P)
      return null;
    Object.assign(d, P.params), v.push({
      // TODO: Can this as be avoided?
      params: d,
      pathname: xt([h, P.pathname]),
      pathnameBase: Wp(
        xt([h, P.pathnameBase])
      ),
      route: U
    }), P.pathnameBase !== "/" && (h = xt([h, P.pathnameBase]));
  }
  return v;
}
var Ic = 12;
function eo(i, s) {
  typeof i == "string" && (i = { path: i, caseSensitive: !1, end: !0 });
  let { path: a } = i, c = 0;
  for (let v = a.indexOf("?"); v !== -1; v = a.indexOf("?", v + 1))
    if (++c > Ic)
      throw new Error(
        `Path pattern ${JSON.stringify(a)} exceeds the limit of ${Ic} optional segments.`
      );
  let [d, h] = Gc(
    a,
    i.caseSensitive,
    i.end
  );
  return Xc(i, s, d, h);
}
function Xc(i, s, a, c) {
  let d = s.match(a);
  if (!d) return null;
  let h = d[0], v = Qn(h, 1), E = d.slice(1);
  return {
    params: c.reduce(
      (_, { paramName: N, isOptional: R }, P) => {
        if (N === "*") {
          let q = E[P] || "";
          v = Qn(
            h.slice(0, h.length - q.length),
            1
          );
        }
        const U = E[P];
        return R && !U ? _[N] = void 0 : _[N] = (U || "").replace(/%2F/g, "/"), _;
      },
      {}
    ),
    pathname: h,
    pathnameBase: v,
    pattern: i
  };
}
function Gc(i, s = !1, a = !0) {
  kt(
    i === "*" || !i.endsWith("*") || i.endsWith("/*"),
    `Route path "${i}" will be treated as if it were "${i.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${i.replace(/\*$/, "/*")}".`
  );
  let c = [], d = "^" + i.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(
    /\/:([\w-]+)(\?)?/g,
    (v, E, g, _, N) => {
      if (c.push({ paramName: E, isOptional: g != null }), g) {
        let R = N.charAt(_ + v.length);
        return R && R !== "/" ? "/([^\\/]*)" : "(?:/([^\\/]*))?";
      }
      return "/([^\\/]+)";
    }
  ).replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
  return i.endsWith("*") ? (c.push({ paramName: "*" }), d += i === "*" || i === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : a ? d += "\\/*$" : i !== "" && i !== "/" && (d += "(?:(?=\\/|$))"), [new RegExp(d, s ? void 0 : "i"), c];
}
function Hp(i) {
  try {
    return i.split("/").map((s) => decodeURIComponent(s).replace(/\//g, "%2F")).join("/");
  } catch (s) {
    return kt(
      !1,
      `The URL path "${i}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${s}).`
    ), i;
  }
}
function At(i, s) {
  if (s === "/") return i;
  if (!i.toLowerCase().startsWith(s.toLowerCase()))
    return null;
  let a = s.endsWith("/") ? s.length - 1 : s.length, c = i.charAt(a);
  return c && c !== "/" ? null : i.slice(a) || "/";
}
function Bp(i, s = "/") {
  let {
    pathname: a,
    search: c = "",
    hash: d = ""
  } = typeof i == "string" ? qn(i) : i, h;
  return a ? (a = Jc(a), a.startsWith("/") || a.startsWith("\\") ? h = Oc(a.substring(1), "/") : h = Oc(a, s)) : h = s, {
    pathname: h,
    search: Qp(c),
    hash: qp(d)
  };
}
function Oc(i, s) {
  let a = Qn(s).split("/");
  return i.split("/").forEach((d) => {
    d === ".." ? a.length > 1 && a.pop() : d !== "." && a.push(d);
  }), a.length > 1 ? a.join("/") : "/";
}
function sa(i, s, a, c) {
  return `Cannot include a '${i}' character in a manually specified \`to.${s}\` field [${JSON.stringify(
    c
  )}].  Please separate it out to the \`to.${a}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function Vp(i) {
  return i.filter(
    (s, a) => a === 0 || s.route.path && s.route.path.length > 0
  );
}
function xa(i) {
  let s = Vp(i);
  return s.map(
    (a, c) => c === s.length - 1 ? a.pathname : a.pathnameBase
  );
}
function ro(i, s, a, c = !1) {
  let d;
  typeof i == "string" ? d = qn(i) : (d = { ...i }, Ce(
    !d.pathname || !d.pathname.includes("?"),
    sa("?", "pathname", "search", d)
  ), Ce(
    !d.pathname || !d.pathname.includes("#"),
    sa("#", "pathname", "hash", d)
  ), Ce(
    !d.search || !d.search.includes("#"),
    sa("#", "search", "hash", d)
  ));
  let h = i === "" || d.pathname === "", v = h ? "/" : d.pathname, E;
  if (v == null)
    E = a;
  else {
    let R = s.length - 1;
    if (!c && v.startsWith("..")) {
      let P = v.split("/");
      for (; P[0] === ".."; )
        P.shift(), R -= 1;
      d.pathname = P.join("/");
    }
    E = R >= 0 ? s[R] : "/";
  }
  let g = Bp(d, E), _ = v && v !== "/" && v.endsWith("/"), N = (h || v === ".") && a.endsWith("/");
  return !g.pathname.endsWith("/") && (_ || N) && (g.pathname += "/"), g;
}
var Jc = (i) => i.replace(/[\\/]{2,}/g, "/"), xt = (i) => Jc(i.join("/"));
function Qn(i, s = 0) {
  let a = i.length;
  for (; a > s && i.charCodeAt(a - 1) === 47; )
    a--;
  return a === i.length ? i : i.slice(0, a);
}
var Wp = (i) => Qn(i).replace(/^\/*/, "/"), Qp = (i) => !i || i === "?" ? "" : i.startsWith("?") ? i : "?" + i, qp = (i) => !i || i === "#" ? "" : i.startsWith("#") ? i : "#" + i, Kp = class {
  constructor(i, s, a, c = !1) {
    this.status = i, this.statusText = s || "", this.internal = c, a instanceof Error ? (this.data = a.toString(), this.error = a) : this.data = a;
  }
};
function Yp(i) {
  return i != null && typeof i.status == "number" && typeof i.statusText == "string" && typeof i.internal == "boolean" && "data" in i;
}
function Xp(i) {
  let s = i.map((a) => a.route.path).filter(Boolean);
  return xt(s) || "/";
}
var Zc = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
function bc(i, s) {
  let a = i;
  if (typeof a != "string" || !no.test(a))
    return {
      absoluteURL: void 0,
      isExternal: !1,
      to: a
    };
  let c = a, d = !1;
  if (Zc)
    try {
      let h = new URL(window.location.href), v = Vc.test(a) ? new URL(Cp(a, h.protocol)) : new URL(a), E = At(v.pathname, s);
      v.origin === h.origin && E != null ? a = E + v.search + v.hash : d = !0;
    } catch {
      kt(
        !1,
        `<Link to="${a}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`
      );
    }
  return {
    absoluteURL: c,
    isExternal: d,
    to: a
  };
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var ed = [
  "POST",
  "PUT",
  "PATCH",
  "DELETE"
];
new Set(
  ed
);
var Gp = [
  "GET",
  ...ed
];
new Set(Gp);
var Jp = [
  "about:",
  "blob:",
  "chrome:",
  "chrome-untrusted:",
  "content:",
  "data:",
  "devtools:",
  "file:",
  "filesystem:",
  // eslint-disable-next-line no-script-url
  "javascript:"
];
function Zp(i) {
  try {
    return Jp.includes(new URL(i).protocol);
  } catch {
    return !1;
  }
}
var Kn = k.createContext(null);
Kn.displayName = "DataRouter";
var lo = k.createContext(null);
lo.displayName = "DataRouterState";
var td = k.createContext(!1);
function bp() {
  return k.useContext(td);
}
var nd = k.createContext({
  isTransitioning: !1
});
nd.displayName = "ViewTransition";
var eh = k.createContext(
  /* @__PURE__ */ new Map()
);
eh.displayName = "Fetchers";
var th = k.createContext(null);
th.displayName = "Await";
var ot = k.createContext(
  null
);
ot.displayName = "Navigation";
var Or = k.createContext(
  null
);
Or.displayName = "Location";
var St = k.createContext({
  outlet: null,
  matches: [],
  isDataRoute: !1
});
St.displayName = "Route";
var ka = k.createContext(null);
ka.displayName = "RouteError";
var rd = "REACT_ROUTER_ERROR", nh = "REDIRECT", rh = "ROUTE_ERROR_RESPONSE";
function lh(i) {
  if (i.startsWith(`${rd}:${nh}:{`))
    try {
      let s = JSON.parse(i.slice(28));
      if (typeof s == "object" && s && typeof s.status == "number" && typeof s.statusText == "string" && typeof s.location == "string" && typeof s.reloadDocument == "boolean" && typeof s.replace == "boolean")
        return s;
    } catch {
    }
}
function oh(i) {
  if (i.startsWith(
    `${rd}:${rh}:{`
  ))
    try {
      let s = JSON.parse(i.slice(40));
      if (typeof s == "object" && s && typeof s.status == "number" && typeof s.statusText == "string")
        return new Kp(
          s.status,
          s.statusText,
          s.data
        );
    } catch {
    }
}
function ih(i, { relative: s } = {}) {
  Ce(
    Yn(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useHref() may be used only in the context of a <Router> component."
  );
  let { basename: a, navigator: c } = k.useContext(ot), { hash: d, pathname: h, search: v } = Fr(i, { relative: s }), E = h;
  return a !== "/" && (E = h === "/" ? a : xt([a, h])), c.createHref({ pathname: E, search: v, hash: d });
}
function Yn() {
  return k.useContext(Or) != null;
}
function Et() {
  return Ce(
    Yn(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useLocation() may be used only in the context of a <Router> component."
  ), k.useContext(Or).location;
}
var ld = "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function od(i) {
  k.useContext(ot).static || k.useLayoutEffect(i);
}
function oo() {
  let { isDataRoute: i } = k.useContext(St);
  return i ? kh() : ah();
}
function ah() {
  Ce(
    Yn(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useNavigate() may be used only in the context of a <Router> component."
  );
  let i = k.useContext(Kn), { basename: s, navigator: a } = k.useContext(ot), { matches: c } = k.useContext(St), { pathname: d } = Et(), h = JSON.stringify(xa(c)), v = k.useRef(!1);
  return od(() => {
    v.current = !0;
  }), k.useCallback(
    (g, _ = {}) => {
      if (kt(v.current, ld), !v.current) return;
      if (typeof g == "number") {
        a.go(g);
        return;
      }
      let N = ro(
        g,
        JSON.parse(h),
        d,
        _.relative === "path"
      );
      i == null && s !== "/" && (N.pathname = N.pathname === "/" ? s : xt([s, N.pathname])), wa(
        typeof g == "string" ? g : wn(g),
        a.createHref(N),
        ga(a),
        "reject"
      ), (_.replace ? a.replace : a.push)(
        N,
        _.state,
        _
      );
    },
    [
      s,
      a,
      h,
      d,
      i
    ]
  );
}
var uh = k.createContext(null);
function sh(i) {
  let s = k.useContext(St).outlet;
  return k.useMemo(
    () => s && /* @__PURE__ */ k.createElement(uh.Provider, { value: i }, s),
    [s, i]
  );
}
function Fr(i, { relative: s } = {}) {
  let { matches: a } = k.useContext(St), { pathname: c } = Et(), d = JSON.stringify(xa(a));
  return k.useMemo(
    () => ro(
      i,
      JSON.parse(d),
      c,
      s === "path"
    ),
    [i, d, c, s]
  );
}
function ch(i, s) {
  return id(i, s);
}
function id(i, s, a) {
  var M;
  Ce(
    Yn(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useRoutes() may be used only in the context of a <Router> component."
  );
  let { navigator: c } = k.useContext(ot), { matches: d } = k.useContext(St), h = d[d.length - 1], v = h ? h.params : {}, E = h ? h.pathname : "/", g = h ? h.pathnameBase : "/", _ = h && h.route;
  {
    let F = _ && _.path || "";
    ud(
      E,
      !_ || F.endsWith("*") || F.endsWith("*?"),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${E}" (under <Route path="${F}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${F}"> to <Route path="${F === "/" ? "*" : `${F}/*`}">.`
    );
  }
  let N = Et(), R;
  if (s) {
    let F = typeof s == "string" ? qn(s) : s;
    Ce(
      g === "/" || ((M = F.pathname) == null ? void 0 : M.startsWith(g)),
      `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${g}" but pathname "${F.pathname}" was given in the \`location\` prop.`
    ), R = F;
  } else
    R = N;
  let P = R.pathname || "/", U = P;
  if (g !== "/") {
    let F = g.replace(/^\//, "").split("/");
    U = "/" + P.replace(/^\//, "").split("/").slice(F.length).join("/");
  }
  let q = a && a.state.matches.length ? (
    // If we're in a data router, use the matches we've already identified but ensure
    // we have the latest route instances from the manifest in case elements have changed
    a.state.matches.map(
      (F) => Object.assign(F, {
        route: a.manifest[F.route.id] || F.route
      })
    )
  ) : qc(i, { pathname: U });
  kt(
    _ || q != null,
    `No routes matched location "${R.pathname}${R.search}${R.hash}" `
  ), kt(
    q == null || q[q.length - 1].route.element !== void 0 || q[q.length - 1].route.Component !== void 0 || q[q.length - 1].route.lazy !== void 0,
    `Matched leaf route at location "${R.pathname}${R.search}${R.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`
  );
  let O = mh(
    q && q.map(
      (F) => Object.assign({}, F, {
        params: Object.assign({}, v, F.params),
        pathname: xt([
          g,
          // Re-encode pathnames that were decoded inside matchRoutes.
          // Pre-encode `%`, `?` and `#` ahead of `encodeLocation` because it uses
          // `new URL()` internally and we need to prevent it from treating
          // them as separators
          c.encodeLocation ? c.encodeLocation(
            F.pathname.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")
          ).pathname : F.pathname
        ]),
        pathnameBase: F.pathnameBase === "/" ? g : xt([
          g,
          // Re-encode pathnames that were decoded inside matchRoutes
          // Pre-encode `%`, `?` and `#` ahead of `encodeLocation` because it uses
          // `new URL()` internally and we need to prevent it from treating
          // them as separators
          c.encodeLocation ? c.encodeLocation(
            F.pathnameBase.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")
          ).pathname : F.pathnameBase
        ])
      })
    ),
    d,
    a
  );
  return s && O ? /* @__PURE__ */ k.createElement(
    Or.Provider,
    {
      value: {
        location: {
          pathname: "/",
          search: "",
          hash: "",
          state: null,
          key: "default",
          mask: void 0,
          ...R
        },
        navigationType: "POP"
        /* Pop */
      }
    },
    O
  ) : O;
}
function dh() {
  let i = xh(), s = Yp(i) ? `${i.status} ${i.statusText}` : i instanceof Error ? i.message : JSON.stringify(i), a = i instanceof Error ? i.stack : null, c = "rgba(200,200,200, 0.5)", d = { padding: "0.5rem", backgroundColor: c }, h = { padding: "2px 4px", backgroundColor: c }, v = null;
  return console.error(
    "Error handled by React Router default ErrorBoundary:",
    i
  ), v = /* @__PURE__ */ k.createElement(k.Fragment, null, /* @__PURE__ */ k.createElement("p", null, "💿 Hey developer 👋"), /* @__PURE__ */ k.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", /* @__PURE__ */ k.createElement("code", { style: h }, "ErrorBoundary"), " or", " ", /* @__PURE__ */ k.createElement("code", { style: h }, "errorElement"), " prop on your route.")), /* @__PURE__ */ k.createElement(k.Fragment, null, /* @__PURE__ */ k.createElement("h2", null, "Unexpected Application Error!"), /* @__PURE__ */ k.createElement("h3", { style: { fontStyle: "italic" } }, s), a ? /* @__PURE__ */ k.createElement("pre", { style: d }, a) : null, v);
}
var fh = /* @__PURE__ */ k.createElement(dh, null), ad = class extends k.Component {
  constructor(i) {
    super(i), this.state = {
      location: i.location,
      revalidation: i.revalidation,
      error: i.error
    };
  }
  static getDerivedStateFromError(i) {
    return { error: i };
  }
  static getDerivedStateFromProps(i, s) {
    return s.location !== i.location || s.revalidation !== "idle" && i.revalidation === "idle" ? {
      error: i.error,
      location: i.location,
      revalidation: i.revalidation
    } : {
      error: i.error !== void 0 ? i.error : s.error,
      location: s.location,
      revalidation: i.revalidation || s.revalidation
    };
  }
  componentDidCatch(i, s) {
    this.props.onError ? this.props.onError(i, s) : console.error(
      "React Router caught the following error during render",
      i
    );
  }
  render() {
    let i = this.state.error;
    if (this.context && typeof i == "object" && i && "digest" in i && typeof i.digest == "string") {
      const a = oh(i.digest);
      a && (i = a);
    }
    let s = i !== void 0 ? /* @__PURE__ */ k.createElement(St.Provider, { value: this.props.routeContext }, /* @__PURE__ */ k.createElement(
      ka.Provider,
      {
        value: i,
        children: this.props.component
      }
    )) : this.props.children;
    return this.context ? /* @__PURE__ */ k.createElement(ph, { error: i }, s) : s;
  }
};
ad.contextType = td;
var ca = /* @__PURE__ */ new WeakMap();
function ph({
  children: i,
  error: s
}) {
  let { basename: a, navigator: c } = k.useContext(ot);
  if (typeof s == "object" && s && "digest" in s && typeof s.digest == "string") {
    let d = lh(s.digest);
    if (d) {
      let h = ca.get(s);
      if (h) throw h;
      let v = bc(d.location, a), E = v.absoluteURL || v.to;
      if (wa(
        d.location,
        E,
        ga(c),
        "allow-explicit"
      ), Zp(E))
        throw new Error("Invalid redirect location");
      if (Zc && !ca.get(s))
        if (v.isExternal || d.reloadDocument)
          window.location.href = E;
        else {
          const g = Promise.resolve().then(
            () => window.__reactRouterDataRouter.navigate(v.to, {
              replace: d.replace
            })
          );
          throw ca.set(s, g), g;
        }
      return /* @__PURE__ */ k.createElement("meta", { httpEquiv: "refresh", content: `0;url=${E}` });
    }
  }
  return i;
}
function hh({ routeContext: i, match: s, children: a }) {
  let c = k.useContext(Kn);
  return c && c.static && c.staticContext && (s.route.errorElement || s.route.ErrorBoundary) && (c.staticContext._deepestRenderedBoundaryId = s.route.id), /* @__PURE__ */ k.createElement(St.Provider, { value: i }, a);
}
function mh(i, s = [], a) {
  let c = a == null ? void 0 : a.state;
  if (i == null) {
    if (!c)
      return null;
    if (c.errors)
      i = c.matches;
    else if (s.length === 0 && !c.initialized && c.matches.length > 0)
      i = c.matches;
    else
      return null;
  }
  let d = i, h = c == null ? void 0 : c.errors;
  if (h != null) {
    let N = d.findIndex(
      (R) => R.route.id && (h == null ? void 0 : h[R.route.id]) !== void 0
    );
    Ce(
      N >= 0,
      `Could not find a matching route for errors on route IDs: ${Object.keys(
        h
      ).join(",")}`
    ), d = d.slice(
      0,
      Math.min(d.length, N + 1)
    );
  }
  let v = !1, E = -1;
  if (a && c) {
    v = c.renderFallback;
    for (let N = 0; N < d.length; N++) {
      let R = d[N];
      if ((R.route.HydrateFallback || R.route.hydrateFallbackElement) && (E = N), R.route.id) {
        let { loaderData: P, errors: U } = c, q = R.route.loader && !P.hasOwnProperty(R.route.id) && (!U || U[R.route.id] === void 0);
        if (R.route.lazy || q) {
          a.isStatic && (v = !0), E >= 0 ? d = d.slice(0, E + 1) : d = [d[0]];
          break;
        }
      }
    }
  }
  let g = a == null ? void 0 : a.onError, _ = c && g ? (N, R) => {
    var P, U;
    g(N, {
      location: c.location,
      params: ((U = (P = c.matches) == null ? void 0 : P[0]) == null ? void 0 : U.params) ?? {},
      pattern: Xp(c.matches),
      errorInfo: R
    });
  } : void 0;
  return d.reduceRight(
    (N, R, P) => {
      let U, q = !1, O = null, M = null;
      c && (U = h && R.route.id ? h[R.route.id] : void 0, O = R.route.errorElement || fh, v && (E < 0 && P === 0 ? (ud(
        "route-fallback",
        !1,
        "No `HydrateFallback` element provided to render during initial hydration"
      ), q = !0, M = null) : E === P && (q = !0, M = R.route.hydrateFallbackElement || null)));
      let F = s.concat(d.slice(0, P + 1)), G = () => {
        let Z;
        return U ? Z = O : q ? Z = M : R.route.Component ? Z = /* @__PURE__ */ k.createElement(R.route.Component, null) : R.route.element ? Z = R.route.element : Z = N, /* @__PURE__ */ k.createElement(
          hh,
          {
            match: R,
            routeContext: {
              outlet: N,
              matches: F,
              isDataRoute: c != null
            },
            children: Z
          }
        );
      };
      return c && (R.route.ErrorBoundary || R.route.errorElement || P === 0) ? /* @__PURE__ */ k.createElement(
        ad,
        {
          location: c.location,
          revalidation: c.revalidation,
          component: O,
          error: U,
          children: G(),
          routeContext: { outlet: null, matches: F, isDataRoute: !0 },
          onError: _
        }
      ) : G();
    },
    null
  );
}
function Sa(i) {
  return `${i} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function yh(i) {
  let s = k.useContext(Kn);
  return Ce(s, Sa(i)), s;
}
function vh(i) {
  let s = k.useContext(lo);
  return Ce(s, Sa(i)), s;
}
function gh(i) {
  let s = k.useContext(St);
  return Ce(s, Sa(i)), s;
}
function Ea(i) {
  let s = gh(i), a = s.matches[s.matches.length - 1];
  return Ce(
    a.route.id,
    `${i} can only be used on routes that contain a unique "id"`
  ), a.route.id;
}
function wh() {
  return Ea(
    "useRouteId"
    /* UseRouteId */
  );
}
function xh() {
  var c;
  let i = k.useContext(ka), s = vh(
    "useRouteError"
    /* UseRouteError */
  ), a = Ea(
    "useRouteError"
    /* UseRouteError */
  );
  return i !== void 0 ? i : (c = s.errors) == null ? void 0 : c[a];
}
function kh() {
  let { router: i } = yh(
    "useNavigate"
    /* UseNavigateStable */
  ), s = Ea(
    "useNavigate"
    /* UseNavigateStable */
  ), a = k.useRef(!1);
  return od(() => {
    a.current = !0;
  }), k.useCallback(
    async (d, h = {}) => {
      kt(a.current, ld), a.current && (typeof d == "number" ? await i.navigate(d) : await i.navigate(d, { fromRouteId: s, ...h }));
    },
    [i, s]
  );
}
var Fc = {};
function ud(i, s, a) {
  !s && !Fc[i] && (Fc[i] = !0, kt(!1, a));
}
k.memo(Sh);
function Sh({
  routes: i,
  manifest: s,
  future: a,
  state: c,
  isStatic: d,
  onError: h
}) {
  return id(i, void 0, {
    manifest: s,
    state: c,
    isStatic: d,
    onError: h
  });
}
function to({
  to: i,
  replace: s,
  state: a,
  relative: c
}) {
  Ce(
    Yn(),
    // TODO: This error is probably because they somehow have 2 versions of
    // the router loaded. We can help them understand how to avoid that.
    "<Navigate> may be used only in the context of a <Router> component."
  );
  let { static: d, navigator: h } = k.useContext(ot);
  kt(
    !d,
    "<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change."
  );
  let { matches: v } = k.useContext(St), { pathname: E } = Et(), g = oo(), _ = ro(
    i,
    xa(v),
    E,
    c === "path"
  );
  wa(
    typeof i == "string" ? i : wn(i),
    h.createHref(_),
    ga(h),
    "reject"
  );
  let N = JSON.stringify(_);
  return k.useEffect(() => {
    g(JSON.parse(N), { replace: s, state: a, relative: c });
  }, [g, N, c, s, a]), null;
}
function sd(i) {
  return sh(i.context);
}
function wt(i) {
  Ce(
    !1,
    "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>."
  );
}
function Eh({
  basename: i = "/",
  children: s = null,
  location: a,
  navigationType: c = "POP",
  navigator: d,
  static: h = !1,
  useTransitions: v
}) {
  Ce(
    !Yn(),
    "You cannot render a <Router> inside another <Router>. You should never have more than one in your app."
  );
  let E = i.replace(/^\/*/, "/"), g = k.useMemo(
    () => ({
      basename: E,
      navigator: d,
      static: h,
      useTransitions: v,
      future: {}
    }),
    [E, d, h, v]
  );
  typeof a == "string" && (a = qn(a));
  let {
    pathname: _ = "/",
    search: N = "",
    hash: R = "",
    state: P = null,
    key: U = "default",
    mask: q
  } = a, O = k.useMemo(() => {
    let M = At(_, E);
    return M == null ? null : {
      location: {
        pathname: M,
        search: N,
        hash: R,
        state: P,
        key: U,
        mask: q
      },
      navigationType: c
    };
  }, [E, _, N, R, P, U, c, q]);
  return kt(
    O != null,
    `<Router basename="${E}"> is not able to match the URL "${_}${N}${R}" because it does not start with the basename, so the <Router> won't render anything.`
  ), O == null ? null : /* @__PURE__ */ k.createElement(ot.Provider, { value: g }, /* @__PURE__ */ k.createElement(Or.Provider, { children: s, value: O }));
}
function Ch({
  children: i,
  location: s
}) {
  return ch(ya(i), s);
}
function ya(i, s = []) {
  let a = [];
  return k.Children.forEach(i, (c, d) => {
    if (!k.isValidElement(c))
      return;
    let h = [...s, d];
    if (c.type === k.Fragment) {
      a.push.apply(
        a,
        ya(c.props.children, h)
      );
      return;
    }
    Ce(
      c.type === wt,
      `[${typeof c.type == "string" ? c.type : c.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`
    ), Ce(
      !c.props.index || !c.props.children,
      "An index route cannot have child routes."
    );
    let v = {
      id: c.props.id || h.join("-"),
      caseSensitive: c.props.caseSensitive,
      element: c.props.element,
      Component: c.props.Component,
      index: c.props.index,
      path: c.props.path,
      middleware: c.props.middleware,
      loader: c.props.loader,
      action: c.props.action,
      hydrateFallbackElement: c.props.hydrateFallbackElement,
      HydrateFallback: c.props.HydrateFallback,
      errorElement: c.props.errorElement,
      ErrorBoundary: c.props.ErrorBoundary,
      hasErrorBoundary: c.props.hasErrorBoundary === !0 || c.props.ErrorBoundary != null || c.props.errorElement != null,
      shouldRevalidate: c.props.shouldRevalidate,
      handle: c.props.handle,
      lazy: c.props.lazy
    };
    c.props.children && (v.children = ya(
      c.props.children,
      h
    )), a.push(v);
  }), a;
}
var Zl = "get", bl = "application/x-www-form-urlencoded";
function io(i) {
  return typeof HTMLElement < "u" && i instanceof HTMLElement;
}
function _h(i) {
  return io(i) && i.tagName.toLowerCase() === "button";
}
function Nh(i) {
  return io(i) && i.tagName.toLowerCase() === "form";
}
function Rh(i) {
  return io(i) && i.tagName.toLowerCase() === "input";
}
function jh(i) {
  return !!(i.metaKey || i.altKey || i.ctrlKey || i.shiftKey);
}
function Ph(i, s) {
  return i.button === 0 && // Ignore everything but left clicks
  (!s || s === "_self") && // Let browser handle "target=_blank" etc.
  !jh(i);
}
var Gl = null;
function Lh() {
  if (Gl === null)
    try {
      new FormData(
        document.createElement("form"),
        // @ts-expect-error if FormData supports the submitter parameter, this will throw
        0
      ), Gl = !1;
    } catch {
      Gl = !0;
    }
  return Gl;
}
var Th = /* @__PURE__ */ new Set([
  "application/x-www-form-urlencoded",
  "multipart/form-data",
  "text/plain"
]);
function da(i) {
  return i != null && !Th.has(i) ? (kt(
    !1,
    `"${i}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${bl}"`
  ), null) : i;
}
function zh(i, s) {
  let a, c, d, h, v;
  if (Nh(i)) {
    let E = i.getAttribute("action");
    c = E ? At(E, s) : null, a = i.getAttribute("method") || Zl, d = da(i.getAttribute("enctype")) || bl, h = new FormData(i);
  } else if (_h(i) || Rh(i) && (i.type === "submit" || i.type === "image")) {
    let E = i.form;
    if (E == null)
      throw new Error(
        'Cannot submit a <button> or <input type="submit"> without a <form>'
      );
    let g = i.getAttribute("formaction") || E.getAttribute("action");
    if (c = g ? At(g, s) : null, a = i.getAttribute("formmethod") || E.getAttribute("method") || Zl, d = da(i.getAttribute("formenctype")) || da(E.getAttribute("enctype")) || bl, h = new FormData(E, i), !Lh()) {
      let { name: _, type: N, value: R } = i;
      if (N === "image") {
        let P = _ ? `${_}.` : "";
        h.append(`${P}x`, "0"), h.append(`${P}y`, "0");
      } else _ && h.append(_, R);
    }
  } else {
    if (io(i))
      throw new Error(
        'Cannot submit element that is not <form>, <button>, or <input type="submit|image">'
      );
    a = Zl, c = null, d = bl, v = i;
  }
  return h && d === "text/plain" && (v = h, h = void 0), { action: c, method: a.toLowerCase(), encType: d, formData: h, body: v };
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function Ca(i, s) {
  if (i === !1 || i === null || typeof i > "u")
    throw new Error(s);
}
function cd(i, s, a, c) {
  let d = typeof i == "string" ? new URL(
    i,
    // This can be called during the SSR flow via PrefetchPageLinksImpl so
    // don't assume window is available
    typeof window > "u" ? "server://singlefetch/" : window.location.origin
  ) : i;
  return a ? d.pathname.endsWith("/") ? d.pathname = `${d.pathname}_.${c}` : d.pathname = `${d.pathname}.${c}` : d.pathname === "/" ? d.pathname = `_root.${c}` : s && At(d.pathname, s) === "/" ? d.pathname = `${Qn(s)}/_root.${c}` : d.pathname = `${Qn(d.pathname)}.${c}`, d;
}
async function Mh(i, s) {
  if (i.id in s)
    return s[i.id];
  try {
    let a = await import(
      /* @vite-ignore */
      /* webpackIgnore: true */
      i.module
    );
    return s[i.id] = a, a;
  } catch (a) {
    return console.error(
      `Error loading route module \`${i.module}\`, reloading page...`
    ), console.error(a), window.__reactRouterContext && window.__reactRouterContext.isSpaMode, window.location.reload(), new Promise(() => {
    });
  }
}
function Dh(i) {
  return i == null ? !1 : i.href == null ? i.rel === "preload" && typeof i.imageSrcSet == "string" && typeof i.imageSizes == "string" : typeof i.rel == "string" && typeof i.href == "string";
}
async function Ih(i, s, a) {
  let c = await Promise.all(
    i.map(async (d) => {
      let h = s.routes[d.route.id];
      if (h) {
        let v = await Mh(h, a);
        return v.links ? v.links() : [];
      }
      return [];
    })
  );
  return Uh(
    c.flat(1).filter(Dh).filter((d) => d.rel === "stylesheet" || d.rel === "preload").map(
      (d) => d.rel === "stylesheet" ? { ...d, rel: "prefetch", as: "style" } : { ...d, rel: "prefetch" }
    )
  );
}
function Ac(i, s, a, c, d, h) {
  let v = (g, _) => a[_] ? g.route.id !== a[_].route.id : !0, E = (g, _) => {
    var N;
    return (
      // param change, /users/123 -> /users/456
      a[_].pathname !== g.pathname || // splat param changed, which is not present in match.path
      // e.g. /files/images/avatar.jpg -> files/finances.xls
      ((N = a[_].route.path) == null ? void 0 : N.endsWith("*")) && a[_].params["*"] !== g.params["*"]
    );
  };
  return h === "assets" ? s.filter(
    (g, _) => v(g, _) || E(g, _)
  ) : h === "data" ? s.filter((g, _) => {
    var R;
    let N = c.routes[g.route.id];
    if (!N || !N.hasLoader)
      return !1;
    if (v(g, _) || E(g, _))
      return !0;
    if (g.route.shouldRevalidate) {
      let P = g.route.shouldRevalidate({
        currentUrl: new URL(
          d.pathname + d.search + d.hash,
          window.origin
        ),
        currentParams: ((R = a[0]) == null ? void 0 : R.params) || {},
        nextUrl: new URL(i, window.origin),
        nextParams: g.params,
        defaultShouldRevalidate: !0
      });
      if (typeof P == "boolean")
        return P;
    }
    return !0;
  }) : [];
}
function Oh(i, s, { includeHydrateFallback: a } = {}) {
  return Fh(
    i.map((c) => {
      let d = s.routes[c.route.id];
      if (!d) return [];
      let h = [d.module];
      return d.clientActionModule && (h = h.concat(d.clientActionModule)), d.clientLoaderModule && (h = h.concat(d.clientLoaderModule)), a && d.hydrateFallbackModule && (h = h.concat(d.hydrateFallbackModule)), d.imports && (h = h.concat(d.imports)), h;
    }).flat(1)
  );
}
function Fh(i) {
  return [...new Set(i)];
}
function Ah(i) {
  let s = {}, a = Object.keys(i).sort();
  for (let c of a)
    s[c] = i[c];
  return s;
}
function Uh(i, s) {
  let a = /* @__PURE__ */ new Set();
  return new Set(s), i.reduce((c, d) => {
    let h = JSON.stringify(Ah(d));
    return a.has(h) || (a.add(h), c.push({ key: h, link: d })), c;
  }, []);
}
function _a() {
  let i = k.useContext(Kn);
  return Ca(
    i,
    "You must render this element inside a <DataRouterContext.Provider> element"
  ), i;
}
function $h() {
  let i = k.useContext(lo);
  return Ca(
    i,
    "You must render this element inside a <DataRouterStateContext.Provider> element"
  ), i;
}
var Na = k.createContext(void 0);
Na.displayName = "FrameworkContext";
function ao() {
  let i = k.useContext(Na);
  return Ca(
    i,
    "You must render this element inside a <HydratedRouter> element"
  ), i;
}
function Hh(i, s) {
  let a = k.useContext(Na), [c, d] = k.useState(!1), [h, v] = k.useState(!1), { onFocus: E, onBlur: g, onMouseEnter: _, onMouseLeave: N, onTouchStart: R } = s, P = k.useRef(null);
  k.useEffect(() => {
    if (i === "render" && v(!0), i === "viewport") {
      let O = (F) => {
        F.forEach((G) => {
          v(G.isIntersecting);
        });
      }, M = new IntersectionObserver(O, { threshold: 0.5 });
      return P.current && M.observe(P.current), () => {
        M.disconnect();
      };
    }
  }, [i]), k.useEffect(() => {
    if (c) {
      let O = setTimeout(() => {
        v(!0);
      }, 100);
      return () => {
        clearTimeout(O);
      };
    }
  }, [c]);
  let U = () => {
    d(!0);
  }, q = () => {
    d(!1), v(!1);
  };
  return a ? i !== "intent" ? [h, P, {}] : [
    h,
    P,
    {
      onFocus: Ir(E, U),
      onBlur: Ir(g, q),
      onMouseEnter: Ir(_, U),
      onMouseLeave: Ir(N, q),
      onTouchStart: Ir(R, U)
    }
  ] : [!1, P, {}];
}
function Ir(i, s) {
  return (a) => {
    i && i(a), a.defaultPrevented || s(a);
  };
}
function Bh({ page: i, ...s }) {
  let a = bp(), { nonce: c } = ao(), { router: d } = _a(), h = k.useMemo(
    () => qc(d.routes, i, d.basename),
    [d.routes, i, d.basename]
  );
  return h ? (s.nonce == null && c && (s = { ...s, nonce: c }), a ? /* @__PURE__ */ k.createElement(Wh, { page: i, matches: h, ...s }) : /* @__PURE__ */ k.createElement(Qh, { page: i, matches: h, ...s })) : null;
}
function Vh(i) {
  let { manifest: s, routeModules: a } = ao(), [c, d] = k.useState([]);
  return k.useEffect(() => {
    let h = !1;
    return Ih(i, s, a).then(
      (v) => {
        h || d(v);
      }
    ), () => {
      h = !0;
    };
  }, [i, s, a]), c;
}
function Wh({
  page: i,
  matches: s,
  ...a
}) {
  let c = Et(), { future: d } = ao(), { basename: h } = _a(), v = k.useMemo(() => {
    if (i === c.pathname + c.search + c.hash)
      return [];
    let E = cd(
      i,
      h,
      d.v8_trailingSlashAwareDataRequests,
      "rsc"
    ), g = !1, _ = [];
    for (let N of s)
      typeof N.route.shouldRevalidate == "function" ? g = !0 : _.push(N.route.id);
    return g && _.length > 0 && E.searchParams.set("_routes", _.join(",")), [E.pathname + E.search];
  }, [
    h,
    d.v8_trailingSlashAwareDataRequests,
    i,
    c,
    s
  ]);
  return /* @__PURE__ */ k.createElement(k.Fragment, null, v.map((E) => /* @__PURE__ */ k.createElement("link", { key: E, rel: "prefetch", as: "fetch", href: E, ...a })));
}
function Qh({
  page: i,
  matches: s,
  ...a
}) {
  let c = Et(), { future: d, manifest: h, routeModules: v } = ao(), { basename: E } = _a(), { loaderData: g, matches: _ } = $h(), N = k.useMemo(
    () => Ac(
      i,
      s,
      _,
      h,
      c,
      "data"
    ),
    [i, s, _, h, c]
  ), R = k.useMemo(
    () => Ac(
      i,
      s,
      _,
      h,
      c,
      "assets"
    ),
    [i, s, _, h, c]
  ), P = k.useMemo(() => {
    if (i === c.pathname + c.search + c.hash)
      return [];
    let O = /* @__PURE__ */ new Set(), M = !1;
    if (s.forEach((G) => {
      var le;
      let Z = h.routes[G.route.id];
      !Z || !Z.hasLoader || (!N.some((ae) => ae.route.id === G.route.id) && G.route.id in g && ((le = v[G.route.id]) != null && le.shouldRevalidate) || Z.hasClientLoader ? M = !0 : O.add(G.route.id));
    }), O.size === 0)
      return [];
    let F = cd(
      i,
      E,
      d.v8_trailingSlashAwareDataRequests,
      "data"
    );
    return M && O.size > 0 && F.searchParams.set(
      "_routes",
      s.filter((G) => O.has(G.route.id)).map((G) => G.route.id).join(",")
    ), [F.pathname + F.search];
  }, [
    E,
    d.v8_trailingSlashAwareDataRequests,
    g,
    c,
    h,
    N,
    s,
    i,
    v
  ]), U = k.useMemo(
    () => Oh(R, h),
    [R, h]
  ), q = Vh(R);
  return /* @__PURE__ */ k.createElement(k.Fragment, null, P.map((O) => /* @__PURE__ */ k.createElement("link", { key: O, rel: "prefetch", as: "fetch", href: O, ...a })), U.map((O) => /* @__PURE__ */ k.createElement("link", { key: O, rel: "modulepreload", href: O, ...a })), q.map(({ key: O, link: M }) => (
    // these don't spread `linkProps` because they are full link descriptors
    // already with their own props
    /* @__PURE__ */ k.createElement(
      "link",
      {
        key: O,
        nonce: a.nonce,
        ...M,
        crossOrigin: M.crossOrigin ?? a.crossOrigin
      }
    )
  )));
}
function qh(...i) {
  return (s) => {
    i.forEach((a) => {
      typeof a == "function" ? a(s) : a != null && (a.current = s);
    });
  };
}
var Kh = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
try {
  Kh && (window.__reactRouterVersion = // @ts-expect-error
  "7.18.7");
} catch {
}
function Yh({
  basename: i,
  children: s,
  useTransitions: a,
  window: c
}) {
  let d = k.useRef();
  d.current == null && (d.current = _p({ window: c, v5Compat: !0 }));
  let h = d.current, [v, E] = k.useState({
    action: h.action,
    location: h.location
  }), g = k.useCallback(
    (_) => {
      a === !1 ? E(_) : k.startTransition(() => E(_));
    },
    [a]
  );
  return k.useLayoutEffect(() => h.listen(g), [h, g]), /* @__PURE__ */ k.createElement(
    Eh,
    {
      basename: i,
      children: s,
      location: v.location,
      navigationType: v.action,
      navigator: h,
      useTransitions: a
    }
  );
}
var Ft = k.forwardRef(
  function({
    onClick: s,
    discover: a = "render",
    prefetch: c = "none",
    relative: d,
    reloadDocument: h,
    replace: v,
    mask: E,
    state: g,
    target: _,
    to: N,
    preventScrollReset: R,
    viewTransition: P,
    defaultShouldRevalidate: U,
    ...q
  }, O) {
    let { basename: M, navigator: F, useTransitions: G } = k.useContext(ot), Z = typeof N == "string" && no.test(N), le = bc(N, M);
    N = le.to;
    let ae = ih(N, { relative: d }), pe = Et(), we = null;
    if (E) {
      let _e = ro(
        E,
        [],
        pe.mask ? pe.mask.pathname : "/",
        !0
      );
      M !== "/" && (_e.pathname = _e.pathname === "/" ? M : xt([M, _e.pathname])), we = F.createHref(_e);
    }
    let [Le, I, b] = Hh(
      c,
      q
    ), ne = Jh(N, {
      replace: v,
      mask: E,
      state: g,
      target: _,
      preventScrollReset: R,
      relative: d,
      viewTransition: P,
      defaultShouldRevalidate: U,
      useTransitions: G
    });
    function he(_e) {
      s && s(_e), _e.defaultPrevented || ne(_e);
    }
    let ye = !(le.isExternal || h), oe = (ye ? we : void 0) || le.absoluteURL || ae;
    Qc(oe);
    let me = (
      // eslint-disable-next-line jsx-a11y/anchor-has-content
      /* @__PURE__ */ k.createElement(
        "a",
        {
          ...q,
          ...b,
          href: oe,
          onClick: ye ? he : s,
          ref: qh(O, I),
          target: _,
          "data-discover": !Z && a === "render" ? "true" : void 0
        }
      )
    );
    return Le && !Z ? /* @__PURE__ */ k.createElement(k.Fragment, null, me, /* @__PURE__ */ k.createElement(Bh, { page: ae })) : me;
  }
);
Ft.displayName = "Link";
var dd = k.forwardRef(
  function({
    "aria-current": s = "page",
    caseSensitive: a = !1,
    className: c = "",
    end: d = !1,
    style: h,
    to: v,
    viewTransition: E,
    children: g,
    ..._
  }, N) {
    let R = Fr(v, { relative: _.relative }), P = Et(), U = k.useContext(lo), { navigator: q, basename: O } = k.useContext(ot), M = U != null && // Conditional usage is OK here because the usage of a data router is static
    // eslint-disable-next-line react-hooks/rules-of-hooks
    nm(R) && E === !0, F = q.encodeLocation ? q.encodeLocation(R).pathname : R.pathname, G = P.pathname, Z = U && U.navigation && U.navigation.location ? U.navigation.location.pathname : null;
    a || (G = G.toLowerCase(), Z = Z ? Z.toLowerCase() : null, F = F.toLowerCase()), Z && O && (Z = At(Z, O) || Z);
    const le = F !== "/" && F.endsWith("/") ? F.length - 1 : F.length;
    let ae = G === F || !d && G.startsWith(F) && G.charAt(le) === "/", pe = Z != null && (Z === F || !d && Z.startsWith(F) && Z.charAt(F.length) === "/"), we = {
      isActive: ae,
      isPending: pe,
      isTransitioning: M
    }, Le = ae ? s : void 0, I;
    typeof c == "function" ? I = c(we) : I = [
      c,
      ae ? "active" : null,
      pe ? "pending" : null,
      M ? "transitioning" : null
    ].filter(Boolean).join(" ");
    let b = typeof h == "function" ? h(we) : h;
    return /* @__PURE__ */ k.createElement(
      Ft,
      {
        ..._,
        "aria-current": Le,
        className: I,
        ref: N,
        style: b,
        to: v,
        viewTransition: E
      },
      typeof g == "function" ? g(we) : g
    );
  }
);
dd.displayName = "NavLink";
var Xh = k.forwardRef(
  ({
    discover: i = "render",
    fetcherKey: s,
    navigate: a,
    reloadDocument: c,
    replace: d,
    state: h,
    method: v = Zl,
    action: E,
    onSubmit: g,
    relative: _,
    preventScrollReset: N,
    viewTransition: R,
    defaultShouldRevalidate: P,
    ...U
  }, q) => {
    let { useTransitions: O } = k.useContext(ot), M = em(), F = tm(E, { relative: _ }), G = v.toLowerCase() === "get" ? "get" : "post", Z = typeof E == "string" && no.test(E), le = (ae) => {
      if (g && g(ae), ae.defaultPrevented) return;
      ae.preventDefault();
      let pe = ae.nativeEvent.submitter, we = (pe == null ? void 0 : pe.getAttribute("formmethod")) || v, Le = () => M(pe || ae.currentTarget, {
        fetcherKey: s,
        method: we,
        navigate: a,
        replace: d,
        state: h,
        relative: _,
        preventScrollReset: N,
        viewTransition: R,
        defaultShouldRevalidate: P
      });
      O && a !== !1 ? k.startTransition(() => Le()) : Le();
    };
    return /* @__PURE__ */ k.createElement(
      "form",
      {
        ref: q,
        method: G,
        action: F,
        onSubmit: c ? g : le,
        ...U,
        "data-discover": !Z && i === "render" ? "true" : void 0
      }
    );
  }
);
Xh.displayName = "Form";
function Gh(i) {
  return `${i} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function fd(i) {
  let s = k.useContext(Kn);
  return Ce(s, Gh(i)), s;
}
function Jh(i, {
  target: s,
  replace: a,
  mask: c,
  state: d,
  preventScrollReset: h,
  relative: v,
  viewTransition: E,
  defaultShouldRevalidate: g,
  useTransitions: _
} = {}) {
  let N = oo(), R = Et(), P = Fr(i, { relative: v });
  return k.useCallback(
    (U) => {
      if (Ph(U, s)) {
        U.preventDefault();
        let q = a !== void 0 ? a : wn(R) === wn(P), O = () => N(i, {
          replace: q,
          mask: c,
          state: d,
          preventScrollReset: h,
          relative: v,
          viewTransition: E,
          defaultShouldRevalidate: g
        });
        _ ? k.startTransition(() => O()) : O();
      }
    },
    [
      R,
      N,
      P,
      a,
      c,
      d,
      s,
      i,
      h,
      v,
      E,
      g,
      _
    ]
  );
}
var Zh = 0, bh = () => `__${String(++Zh)}__`;
function em() {
  let { router: i } = fd(
    "useSubmit"
    /* UseSubmit */
  ), { basename: s } = k.useContext(ot), a = wh(), c = i.fetch, d = i.navigate;
  return k.useCallback(
    async (h, v = {}) => {
      let { action: E, method: g, encType: _, formData: N, body: R } = zh(
        h,
        s
      );
      if (v.navigate === !1) {
        let P = v.fetcherKey || bh();
        await c(P, a, v.action || E, {
          defaultShouldRevalidate: v.defaultShouldRevalidate,
          preventScrollReset: v.preventScrollReset,
          formData: N,
          body: R,
          formMethod: v.method || g,
          formEncType: v.encType || _,
          flushSync: v.flushSync
        });
      } else
        await d(v.action || E, {
          defaultShouldRevalidate: v.defaultShouldRevalidate,
          preventScrollReset: v.preventScrollReset,
          formData: N,
          body: R,
          formMethod: v.method || g,
          formEncType: v.encType || _,
          replace: v.replace,
          state: v.state,
          fromRouteId: a,
          flushSync: v.flushSync,
          viewTransition: v.viewTransition
        });
    },
    [c, d, s, a]
  );
}
function tm(i, { relative: s } = {}) {
  let { basename: a } = k.useContext(ot), c = k.useContext(St);
  Ce(c, "useFormAction must be used inside a RouteContext");
  let [d] = c.matches.slice(-1), h = { ...Fr(i || ".", { relative: s }) }, v = Et();
  if (i == null) {
    h.search = v.search;
    let g = new URLSearchParams(h.search), _ = g.getAll("index");
    if (_.some((R) => R === "")) {
      g.delete("index"), _.filter((P) => P).forEach((P) => g.append("index", P));
      let R = g.toString();
      h.search = R ? `?${R}` : "";
    }
  }
  (!i || i === ".") && d.route.index && (h.search = h.search ? h.search.replace(/^\?/, "?index&") : "?index"), a !== "/" && (h.pathname = h.pathname === "/" ? a : xt([a, h.pathname]));
  let E = wn(h);
  return Qc(E), E;
}
function nm(i, { relative: s } = {}) {
  let a = k.useContext(nd);
  Ce(
    a != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?"
  );
  let { basename: c } = fd(
    "useViewTransitionState"
    /* useViewTransitionState */
  ), d = Fr(i, { relative: s });
  if (!a.isTransitioning)
    return !1;
  let h = At(a.currentLocation.pathname, c) || a.currentLocation.pathname, v = At(a.nextLocation.pathname, c) || a.nextLocation.pathname;
  return eo(d.pathname, v) != null || eo(d.pathname, h) != null;
}
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rm = (i) => i.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), pd = (...i) => i.filter((s, a, c) => !!s && s.trim() !== "" && c.indexOf(s) === a).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var lm = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const om = k.forwardRef(
  ({
    color: i = "currentColor",
    size: s = 24,
    strokeWidth: a = 2,
    absoluteStrokeWidth: c,
    className: d = "",
    children: h,
    iconNode: v,
    ...E
  }, g) => k.createElement(
    "svg",
    {
      ref: g,
      ...lm,
      width: s,
      height: s,
      stroke: i,
      strokeWidth: c ? Number(a) * 24 / Number(s) : a,
      className: pd("lucide", d),
      ...E
    },
    [
      ...v.map(([_, N]) => k.createElement(_, N)),
      ...Array.isArray(h) ? h : [h]
    ]
  )
);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Oe = (i, s) => {
  const a = k.forwardRef(
    ({ className: c, ...d }, h) => k.createElement(om, {
      ref: h,
      iconNode: s,
      className: pd(`lucide-${rm(i)}`, c),
      ...d
    })
  );
  return a.displayName = `${i}`, a;
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const im = Oe("ArrowRight", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ra = Oe("CalendarDays", [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M16 14h.01", key: "1gbofw" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M16 18h.01", key: "kzsmim" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const am = Oe("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const um = Oe("ClipboardList", [
  ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
  [
    "path",
    {
      d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
      key: "116196"
    }
  ],
  ["path", { d: "M12 11h4", key: "1jrz19" }],
  ["path", { d: "M12 16h4", key: "n85exb" }],
  ["path", { d: "M8 11h.01", key: "1dfujw" }],
  ["path", { d: "M8 16h.01", key: "18s6g9" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const sm = Oe("Clock3", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16.5 12", key: "1aq6pp" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const cm = Oe("EyeOff", [
  [
    "path",
    {
      d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
      key: "ct8e1f"
    }
  ],
  ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242", key: "151rxh" }],
  [
    "path",
    {
      d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
      key: "13bj9a"
    }
  ],
  ["path", { d: "m2 2 20 20", key: "1ooewy" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const dm = Oe("Eye", [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const fm = Oe("FileText", [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ar = Oe("HeartHandshake", [
  [
    "path",
    {
      d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
      key: "c3ymky"
    }
  ],
  [
    "path",
    {
      d: "M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66",
      key: "4oyue0"
    }
  ],
  ["path", { d: "m18 15-2-2", key: "60u0ii" }],
  ["path", { d: "m15 18-2-2", key: "6p76be" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const pm = Oe("House", [
  ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
  [
    "path",
    {
      d: "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
      key: "1d0kgt"
    }
  ]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hm = Oe("LogOut", [
  ["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", key: "1uf3rs" }],
  ["polyline", { points: "16 17 21 12 16 7", key: "1gabdz" }],
  ["line", { x1: "21", x2: "9", y1: "12", y2: "12", key: "1uyos4" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const mm = Oe("Pencil", [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Uc = Oe("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ym = Oe("Scale", [
  ["path", { d: "m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z", key: "7g6ntu" }],
  ["path", { d: "m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z", key: "ijws7r" }],
  ["path", { d: "M7 21h10", key: "1b0cd5" }],
  ["path", { d: "M12 3v18", key: "108xh3" }],
  ["path", { d: "M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2", key: "3gwbw2" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $c = Oe("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vm = Oe("ShieldCheck", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const gm = Oe("Trash2", [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const hd = Oe("Users", [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["path", { d: "M16 3.13a4 4 0 0 1 0 7.75", key: "1da9ce" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Hc = Oe("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]), wm = "https://dif-backend-uj1x.onrender.com/api";
async function ln(i, s = {}) {
  const a = localStorage.getItem("dif_session"), c = await fetch(`${wm}${i}`, {
    ...s,
    headers: {
      ...s.body ? { "Content-Type": "application/json" } : {},
      ...a ? { Authorization: `Bearer ${a}` } : {},
      ...s.headers
    }
  }), d = await c.json().catch(() => null);
  if (!c.ok)
    throw c.status === 401 && !i.startsWith("/login") && (localStorage.removeItem("dif_session"), window.dispatchEvent(new Event("dif:unauthorized"))), new Error((d == null ? void 0 : d.message) || "No se pudo completar la solicitud.");
  return d;
}
const xm = (i) => ln("/login", { method: "POST", body: JSON.stringify(i) }), km = () => ln("/me"), Sm = () => ln("/logout", { method: "POST" }), Em = () => ln("/dashboard"), fa = (i) => ln(`/${i}`), Cm = (i, s) => ln(`/${i}`, { method: "POST", body: JSON.stringify(s) }), _m = (i, s, a) => ln(`/${i}/${s}`, { method: "PUT", body: JSON.stringify(a) }), Nm = (i, s) => ln(`/${i}/${s}`, { method: "DELETE" }), md = k.createContext(null);
function Rm({ children: i }) {
  const [s, a] = k.useState(null), [c, d] = k.useState(!0);
  k.useEffect(() => {
    if (!localStorage.getItem("dif_session")) {
      d(!1);
      return;
    }
    km().then((g) => a(g.user)).catch(() => {
      localStorage.removeItem("dif_session"), a(null);
    }).finally(() => d(!1));
  }, []), k.useEffect(() => {
    const E = () => a(null);
    return window.addEventListener("dif:unauthorized", E), () => window.removeEventListener("dif:unauthorized", E);
  }, []);
  async function h(E) {
    const g = await xm(E);
    localStorage.setItem("dif_session", g.token), a(g.user);
  }
  async function v() {
    try {
      localStorage.getItem("dif_session") && await Sm();
    } finally {
      localStorage.removeItem("dif_session"), a(null);
    }
  }
  return /* @__PURE__ */ f.jsx(md.Provider, { value: { user: s, checking: c, signIn: h, signOut: v }, children: i });
}
function uo() {
  return k.useContext(md);
}
const Bc = [
  { to: "/dashboard", label: "Resumen", icon: pm },
  { to: "/personas", label: "Personas atendidas", icon: hd },
  { to: "/expedientes", label: "Expedientes", icon: um },
  { to: "/citas", label: "Agenda", icon: Ra },
  { to: "/profesionales", label: "Equipo jurídico", icon: Ar }
];
function jm() {
  var v;
  const { user: i, signOut: s } = uo(), a = oo(), c = Et(), d = ((v = Bc.find((E) => E.to === c.pathname)) == null ? void 0 : v.label) || "Resumen";
  async function h() {
    await s(), a("/login", { replace: !0 });
  }
  return /* @__PURE__ */ f.jsxs("div", { className: "app-shell", children: [
    /* @__PURE__ */ f.jsxs("aside", { className: "sidebar", children: [
      /* @__PURE__ */ f.jsxs("div", { className: "brand-lockup", children: [
        /* @__PURE__ */ f.jsx("div", { className: "brand-mark", children: /* @__PURE__ */ f.jsx(ym, { size: 22 }) }),
        /* @__PURE__ */ f.jsxs("div", { children: [
          /* @__PURE__ */ f.jsxs("strong", { children: [
            "DIF ",
            /* @__PURE__ */ f.jsx("span", { children: "familiar" })
          ] }),
          /* @__PURE__ */ f.jsx("small", { children: "Asistencia jurídica" })
        ] })
      ] }),
      /* @__PURE__ */ f.jsx("div", { className: "sidebar-caption", children: "ESPACIO DE TRABAJO" }),
      /* @__PURE__ */ f.jsx("nav", { className: "side-nav", children: Bc.map(({ to: E, label: g, icon: _ }) => /* @__PURE__ */ f.jsxs(dd, { to: E, className: ({ isActive: N }) => `nav-link ${N ? "active" : ""}`, children: [
        /* @__PURE__ */ f.jsx(_, { size: 19 }),
        /* @__PURE__ */ f.jsx("span", { children: g })
      ] }, E)) }),
      /* @__PURE__ */ f.jsxs("div", { className: "sidebar-note", children: [
        /* @__PURE__ */ f.jsx(Ar, { size: 20 }),
        /* @__PURE__ */ f.jsx("strong", { children: "Atención con enfoque humano" }),
        /* @__PURE__ */ f.jsx("span", { children: "Un espacio para acompañar a cada familia." })
      ] }),
      /* @__PURE__ */ f.jsxs("div", { className: "sidebar-footer", children: [
        /* @__PURE__ */ f.jsx("div", { className: "user-avatar", children: ((i == null ? void 0 : i.full_name) || "U")[0] }),
        /* @__PURE__ */ f.jsxs("div", { className: "user-data", children: [
          /* @__PURE__ */ f.jsx("strong", { children: i == null ? void 0 : i.full_name }),
          /* @__PURE__ */ f.jsx("span", { children: i == null ? void 0 : i.role })
        ] }),
        /* @__PURE__ */ f.jsx("button", { className: "icon-button", onClick: h, title: "Cerrar sesión", children: /* @__PURE__ */ f.jsx(hm, { size: 18 }) })
      ] })
    ] }),
    /* @__PURE__ */ f.jsxs("div", { className: "main-column", children: [
      /* @__PURE__ */ f.jsxs("header", { className: "topbar", children: [
        /* @__PURE__ */ f.jsxs("div", { className: "breadcrumbs", children: [
          /* @__PURE__ */ f.jsx("span", { children: "Asistencia jurídica" }),
          /* @__PURE__ */ f.jsx("b", { children: "/" }),
          /* @__PURE__ */ f.jsx("strong", { children: d })
        ] }),
        /* @__PURE__ */ f.jsx("span", { className: "today-label", children: new Intl.DateTimeFormat("es-MX", { weekday: "long", day: "numeric", month: "long" }).format(/* @__PURE__ */ new Date()) })
      ] }),
      /* @__PURE__ */ f.jsx("main", { className: "page-content", children: /* @__PURE__ */ f.jsx(sd, {}) }),
      /* @__PURE__ */ f.jsxs("footer", { className: "app-footer", children: [
        /* @__PURE__ */ f.jsx("span", { children: "DIF · Unidad de Asistencia Jurídica Familiar" }),
        /* @__PURE__ */ f.jsx("span", { children: "Atención cercana, orientación clara" })
      ] })
    ] })
  ] });
}
function Pm() {
  const { user: i, checking: s } = uo();
  return s ? /* @__PURE__ */ f.jsx("div", { className: "app-loading", children: "Preparando tu espacio…" }) : i ? /* @__PURE__ */ f.jsx(sd, {}) : /* @__PURE__ */ f.jsx(to, { to: "/login", replace: !0 });
}
const Lm = [
  { key: "people", label: "Personas atendidas", icon: hd, path: "/personas" },
  { key: "open_cases", label: "Expedientes activos", icon: fm, path: "/expedientes" },
  { key: "today_appointments", label: "Citas de hoy", icon: Ra, path: "/citas" },
  { key: "professionals", label: "Equipo profesional", icon: Ar, path: "/profesionales" }
];
function pa(i, s) {
  const a = new Date(i);
  return Number.isNaN(a.getTime()) ? i : new Intl.DateTimeFormat("es-MX", s).format(a);
}
function Tm() {
  const [i, s] = k.useState(null), [a, c] = k.useState("");
  k.useEffect(() => {
    Em().then(s).catch((h) => c(h.message));
  }, []);
  const d = new Intl.DateTimeFormat("es-MX", { weekday: "long", day: "numeric", month: "long" }).format(/* @__PURE__ */ new Date());
  return /* @__PURE__ */ f.jsxs("div", { className: "dashboard-page", children: [
    /* @__PURE__ */ f.jsxs("section", { className: "welcome-banner", children: [
      /* @__PURE__ */ f.jsxs("div", { children: [
        /* @__PURE__ */ f.jsx("span", { className: "eyebrow eyebrow-light", children: d }),
        /* @__PURE__ */ f.jsxs("h1", { children: [
          "Un día a la vez,",
          /* @__PURE__ */ f.jsx("br", {}),
          /* @__PURE__ */ f.jsx("em", { children: "una familia a la vez." })
        ] }),
        /* @__PURE__ */ f.jsx("p", { children: "Tu acompañamiento hace la diferencia. Aquí tienes lo que está pasando hoy." }),
        /* @__PURE__ */ f.jsxs(Ft, { className: "welcome-link", to: "/expedientes", children: [
          "Ver expedientes ",
          /* @__PURE__ */ f.jsx("span", { children: "→" })
        ] })
      ] }),
      /* @__PURE__ */ f.jsxs("div", { className: "welcome-art", children: [
        /* @__PURE__ */ f.jsx(Ar, { size: 78, strokeWidth: 1.2 }),
        /* @__PURE__ */ f.jsx("span", { children: "cuidar · orientar · acompañar" })
      ] })
    ] }),
    a && /* @__PURE__ */ f.jsx("div", { className: "notice notice-error", role: "alert", children: a }),
    /* @__PURE__ */ f.jsxs("div", { className: "section-heading", children: [
      /* @__PURE__ */ f.jsxs("div", { children: [
        /* @__PURE__ */ f.jsx("span", { className: "eyebrow", children: "EN UN VISTAZO" }),
        /* @__PURE__ */ f.jsx("h2", { children: "Tu espacio de trabajo" })
      ] }),
      /* @__PURE__ */ f.jsxs(Ft, { className: "button-soft", to: "/citas", children: [
        /* @__PURE__ */ f.jsx(Ra, { size: 16 }),
        " Abrir agenda"
      ] })
    ] }),
    /* @__PURE__ */ f.jsx("section", { className: "stats-grid", children: Lm.map(({ key: h, label: v, icon: E, path: g }) => {
      var _;
      return /* @__PURE__ */ f.jsxs(Ft, { to: g, className: "stat-card", children: [
        /* @__PURE__ */ f.jsx("div", { className: "stat-icon", children: /* @__PURE__ */ f.jsx(E, { size: 20 }) }),
        /* @__PURE__ */ f.jsx("span", { className: "stat-label", children: v }),
        /* @__PURE__ */ f.jsx("strong", { className: "stat-value", children: ((_ = i == null ? void 0 : i.stats) == null ? void 0 : _[h]) ?? "—" }),
        /* @__PURE__ */ f.jsx("span", { className: "stat-hint", children: "Ver registros →" })
      ] }, h);
    }) }),
    /* @__PURE__ */ f.jsxs("section", { className: "dashboard-lower", children: [
      /* @__PURE__ */ f.jsxs("div", { className: "surface-card", children: [
        /* @__PURE__ */ f.jsxs("div", { className: "surface-heading", children: [
          /* @__PURE__ */ f.jsxs("div", { children: [
            /* @__PURE__ */ f.jsx("span", { className: "eyebrow", children: "PRÓXIMOS ENCUENTROS" }),
            /* @__PURE__ */ f.jsx("h3", { children: "Tu agenda cercana" })
          ] }),
          /* @__PURE__ */ f.jsx(Ft, { to: "/citas", children: "Ver agenda →" })
        ] }),
        i ? i.upcoming_appointments.length === 0 ? /* @__PURE__ */ f.jsxs("p", { children: [
          "No hay citas próximas. ",
          /* @__PURE__ */ f.jsx(Ft, { to: "/citas", children: "Agendar una cita" })
        ] }) : i.upcoming_appointments.map((h) => /* @__PURE__ */ f.jsxs("div", { className: "appointment-row", children: [
          /* @__PURE__ */ f.jsxs("div", { className: "appointment-date", children: [
            /* @__PURE__ */ f.jsx("strong", { children: pa(h.start_at, { day: "2-digit" }) }),
            /* @__PURE__ */ f.jsx("span", { children: pa(h.start_at, { month: "short" }) })
          ] }),
          /* @__PURE__ */ f.jsxs("div", { className: "appointment-info", children: [
            /* @__PURE__ */ f.jsx("strong", { children: h.person_name }),
            /* @__PURE__ */ f.jsxs("span", { children: [
              h.appointment_type,
              " · ",
              h.professional_name
            ] })
          ] }),
          /* @__PURE__ */ f.jsxs("span", { className: "appointment-time", children: [
            /* @__PURE__ */ f.jsx(sm, { size: 14 }),
            pa(h.start_at, { hour: "2-digit", minute: "2-digit" })
          ] })
        ] }, h.id)) : /* @__PURE__ */ f.jsx("p", { children: "Cargando agenda…" })
      ] }),
      /* @__PURE__ */ f.jsxs("div", { className: "surface-card", children: [
        /* @__PURE__ */ f.jsxs("div", { className: "surface-heading", children: [
          /* @__PURE__ */ f.jsxs("div", { children: [
            /* @__PURE__ */ f.jsx("span", { className: "eyebrow", children: "SEGUIMIENTO" }),
            /* @__PURE__ */ f.jsx("h3", { children: "Expedientes recientes" })
          ] }),
          /* @__PURE__ */ f.jsx(Ft, { to: "/expedientes", children: "Ver todos →" })
        ] }),
        i ? i.latest_cases.length === 0 ? /* @__PURE__ */ f.jsx("p", { children: "Aún no hay expedientes registrados." }) : i.latest_cases.map((h) => /* @__PURE__ */ f.jsxs(Ft, { to: "/expedientes", className: "recent-case-row", children: [
          /* @__PURE__ */ f.jsxs("span", { children: [
            /* @__PURE__ */ f.jsx("strong", { children: h.title }),
            /* @__PURE__ */ f.jsxs("small", { children: [
              h.person_name,
              " · ",
              h.case_type
            ] })
          ] }),
          /* @__PURE__ */ f.jsx("span", { className: "status-chip", children: h.status })
        ] }, h.id)) : /* @__PURE__ */ f.jsx("p", { children: "Cargando expedientes…" })
      ] })
    ] })
  ] });
}
function zm() {
  const { signIn: i } = uo(), s = oo(), [a, c] = k.useState(""), [d, h] = k.useState(""), [v, E] = k.useState(""), [g, _] = k.useState(!1), [N, R] = k.useState(!1);
  async function P(U) {
    if (U.preventDefault(), E(""), !a.trim() || !d) {
      E("Escribe tu correo y contraseña para continuar.");
      return;
    }
    _(!0);
    try {
      await i({ username: a, password: d }), s("/dashboard", { replace: !0 });
    } catch (q) {
      E(q.message);
    } finally {
      _(!1);
    }
  }
  return /* @__PURE__ */ f.jsxs("div", { className: "login-page", children: [
    /* @__PURE__ */ f.jsxs("section", { className: "login-art", children: [
      /* @__PURE__ */ f.jsxs("div", { className: "login-brand", children: [
        /* @__PURE__ */ f.jsx("span", { className: "brand-mark brand-mark-light", children: /* @__PURE__ */ f.jsx(Ar, { size: 24 }) }),
        /* @__PURE__ */ f.jsxs("div", { children: [
          /* @__PURE__ */ f.jsxs("strong", { children: [
            "DIF ",
            /* @__PURE__ */ f.jsx("span", { children: "familiar" })
          ] }),
          /* @__PURE__ */ f.jsx("small", { children: "Asistencia jurídica" })
        ] })
      ] }),
      /* @__PURE__ */ f.jsxs("div", { className: "art-copy", children: [
        /* @__PURE__ */ f.jsx("span", { className: "eyebrow eyebrow-light", children: "UNIDAD DE ASISTENCIA JURÍDICA" }),
        /* @__PURE__ */ f.jsxs("h1", { children: [
          "Un lugar para",
          /* @__PURE__ */ f.jsx("br", {}),
          "encontrar ",
          /* @__PURE__ */ f.jsx("em", { children: "orientación." })
        ] }),
        /* @__PURE__ */ f.jsx("p", { children: "Acompañamos a las familias con cercanía, respeto y atención especializada." }),
        /* @__PURE__ */ f.jsxs("blockquote", { children: [
          "“Escuchar también es una forma de cuidar.”",
          /* @__PURE__ */ f.jsx("small", { children: "Atención centrada en las personas" })
        ] })
      ] }),
      /* @__PURE__ */ f.jsx("div", { className: "art-footer", children: "Orientación · Acompañamiento · Bienestar familiar" })
    ] }),
    /* @__PURE__ */ f.jsx("section", { className: "login-panel", children: /* @__PURE__ */ f.jsxs("div", { className: "login-panel-inner", children: [
      /* @__PURE__ */ f.jsxs("div", { className: "eyebrow", children: [
        /* @__PURE__ */ f.jsx("span", { className: "eyebrow-dot" }),
        " PORTAL DE ATENCIÓN"
      ] }),
      /* @__PURE__ */ f.jsxs("h2", { children: [
        "Qué bueno tenerte",
        /* @__PURE__ */ f.jsx("br", {}),
        "de vuelta."
      ] }),
      /* @__PURE__ */ f.jsx("p", { children: "Ingresa a tu espacio de trabajo para continuar acompañando." }),
      /* @__PURE__ */ f.jsxs("form", { className: "login-form", onSubmit: P, children: [
        /* @__PURE__ */ f.jsx("label", { htmlFor: "username", children: "Correo institucional" }),
        /* @__PURE__ */ f.jsx("input", { id: "username", type: "email", autoComplete: "username", placeholder: "nombre@dif.gob.mx", value: a, onChange: (U) => c(U.target.value) }),
        /* @__PURE__ */ f.jsx("label", { htmlFor: "password", children: "Contraseña" }),
        /* @__PURE__ */ f.jsxs("div", { className: "password-wrapper", children: [
          /* @__PURE__ */ f.jsx("input", { id: "password", type: N ? "text" : "password", autoComplete: "current-password", placeholder: "Tu contraseña", value: d, onChange: (U) => h(U.target.value) }),
          /* @__PURE__ */ f.jsx("button", { type: "button", className: "password-toggle", onClick: () => R((U) => !U), "aria-label": N ? "Ocultar contraseña" : "Mostrar contraseña", children: N ? /* @__PURE__ */ f.jsx(cm, { size: 18 }) : /* @__PURE__ */ f.jsx(dm, { size: 18 }) })
        ] }),
        v && /* @__PURE__ */ f.jsx("div", { className: "form-error", role: "alert", children: v }),
        /* @__PURE__ */ f.jsx("button", { className: "button-primary login-submit", type: "submit", disabled: g, children: g ? "Verificando acceso…" : /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
          "Entrar a mi espacio ",
          /* @__PURE__ */ f.jsx(im, { size: 18 })
        ] }) })
      ] }),
      /* @__PURE__ */ f.jsxs("div", { className: "login-secure", children: [
        /* @__PURE__ */ f.jsx(vm, { size: 17 }),
        " Acceso protegido · Tu sesión es privada"
      ] }),
      /* @__PURE__ */ f.jsxs("div", { className: "demo-access", children: [
        /* @__PURE__ */ f.jsx("strong", { children: "Acceso de demostración" }),
        /* @__PURE__ */ f.jsx("span", { children: "admin@dif.local · DIF2026!" }),
        /* @__PURE__ */ f.jsx("small", { children: "Solo para pruebas locales." })
      ] }),
      /* @__PURE__ */ f.jsx("div", { className: "login-legal", children: "Plataforma de uso interno · DIF Familiar" })
    ] }) })
  ] });
}
const Mm = {
  personas: {
    title: "Personas atendidas",
    eyebrow: "ATENCIÓN Y ACOMPAÑAMIENTO",
    description: "Un registro respetuoso para dar continuidad a la atención de cada familia.",
    singular: "persona",
    newLabel: "Nueva persona",
    searchHint: "Buscar por nombre, municipio o contacto…",
    columns: [
      { key: "full_name", label: "Persona", secondary: "municipality" },
      { key: "phone", label: "Teléfono" },
      { key: "email", label: "Correo" },
      { key: "case_count", label: "Expedientes" }
    ],
    fields: [
      { name: "full_name", label: "Nombre completo", required: !0, onlyLetters: !0, placeholder: "Nombre y apellidos" },
      { name: "phone", label: "Teléfono de contacto", type: "tel", required: !0, placeholder: "10 dígitos" },
      { name: "email", label: "Correo electrónico", type: "email", required: !0, placeholder: "persona@correo.com" },
      { name: "municipality", label: "Municipio o comunidad", required: !0 },
      { name: "notes", label: "Notas de atención", type: "textarea", required: !0, wide: !0 }
    ]
  },
  profesionales: {
    title: "Equipo jurídico",
    eyebrow: "PERSONAS PROFESIONALES",
    description: "Administra al equipo que brinda orientación, asesoría y seguimiento.",
    singular: "profesional",
    newLabel: "Nuevo profesional",
    searchHint: "Buscar por nombre, área o contacto…",
    columns: [
      { key: "full_name", label: "Profesional", secondary: "position" },
      { key: "phone", label: "Teléfono" },
      { key: "email", label: "Correo" },
      { key: "case_count", label: "Expedientes" }
    ],
    fields: [
      { name: "full_name", label: "Nombre completo", required: !0, onlyLetters: !0 },
      { name: "position", label: "Área o función", required: !0 },
      { name: "email", label: "Correo institucional", type: "email", required: !0 },
      { name: "phone", label: "Teléfono de contacto", type: "tel", required: !0, placeholder: "10 dígitos" }
    ]
  },
  expedientes: {
    title: "Expedientes",
    eyebrow: "GESTIÓN Y SEGUIMIENTO",
    description: "Organiza la atención jurídica y revisa el avance de cada solicitud.",
    singular: "expediente",
    newLabel: "Nuevo expediente",
    searchHint: "Buscar folio, persona, asunto o estado…",
    columns: [
      { key: "folio", label: "Folio" },
      { key: "title", label: "Asunto", secondary: "case_type" },
      { key: "person_name", label: "Persona atendida" },
      { key: "professional_name", label: "Responsable" },
      { key: "status", label: "Estado" },
      { key: "priority", label: "Prioridad" }
    ],
    fields: [
      { name: "person_id", label: "Persona atendida", type: "select", source: "personas", required: !0 },
      { name: "assigned_to_id", label: "Profesional responsable", type: "select", source: "profesionales", required: !0 },
      { name: "title", label: "Asunto del expediente", required: !0 },
      { name: "case_type", label: "Tipo de atención", type: "select", required: !0, options: ["Orientación jurídica", "Pensión alimenticia", "Convivencia familiar", "Patria potestad", "Trabajo social", "Canalización", "Otro"], required: !0 },
      { name: "status", label: "Estado", type: "select", required: !0, options: ["Abierto", "En valoración", "En seguimiento", "Concluido", "Canalizado"], required: !0 },
      { name: "priority", label: "Prioridad", type: "select", required: !0, options: ["Baja", "Media", "Alta"] },
      { name: "opened_at", label: "Fecha de apertura", type: "date", required: !0, minToday: !0 },
      { name: "next_action", label: "Próximo seguimiento", type: "date", required: !0, minToday: !0, minField: "opened_at" },
      { name: "summary", label: "Nota de seguimiento", type: "textarea", wide: !0, required: !0 }
    ]
  },
  citas: {
    title: "Agenda de atención",
    eyebrow: "CITAS Y SEGUIMIENTO",
    description: "Coordina las próximas sesiones y ten a la mano cada detalle.",
    singular: "cita",
    newLabel: "Nueva cita",
    searchHint: "Buscar por persona, profesional o tipo de cita…",
    columns: [
      { key: "start_at", label: "Fecha y hora" },
      { key: "person_name", label: "Persona atendida" },
      { key: "professional_name", label: "Profesional" },
      { key: "appointment_type", label: "Tipo de atención" },
      { key: "status", label: "Estado" }
    ],
    fields: [
      { name: "person_id", label: "Persona atendida", type: "select", source: "personas", required: !0 },
      { name: "professional_id", label: "Profesional", type: "select", source: "profesionales", required: !0 },
      { name: "case_id", label: "Expediente relacionado", type: "select", source: "expedientes", required: !0 },
      { name: "start_at", label: "Fecha y hora", type: "datetime-local", required: !0, minToday: !0, required: !0 },
      { name: "appointment_type", label: "Motivo de atención", type: "select", required: !0, options: ["Primera asesoría", "Orientación", "Seguimiento", "Revisión de documentos", "Canalización", "Otro"], required: !0 },
      { name: "status", label: "Estado", type: "select", required: !0, options: ["Programada", "Por confirmar", "Atendida", "Cancelada"], required: !0 },
      { name: "notes", label: "Notas para la cita", type: "textarea", wide: !0, required: !0 }
    ]
  }
}, Dm = {
  personas: (i) => i.full_name,
  profesionales: (i) => `${i.full_name} · ${i.position}`,
  expedientes: (i) => `${i.title} · ${i.person_name}`
};
function Im(i, s) {
  return Object.fromEntries(i.fields.map(({ name: a, type: c }) => {
    let d = (s == null ? void 0 : s[a]) ?? "";
    return c === "datetime-local" && d && (d = String(d).slice(0, 16)), [a, d];
  }));
}
function Om(i) {
  if (!i) return "—";
  const s = new Date(i);
  return Number.isNaN(s.getTime()) ? i : new Intl.DateTimeFormat("es-MX", { dateStyle: "medium", timeStyle: i.includes("T") ? "short" : void 0 }).format(s);
}
function Jl({ resource: i }) {
  const s = Mm[i], [a, c] = k.useState([]), [d, h] = k.useState({}), [v, E] = k.useState(""), [g, _] = k.useState(null), [N, R] = k.useState({}), [P, U] = k.useState(!1), [q, O] = k.useState(!0), [M, F] = k.useState(null);
  async function G() {
    const I = await fa(i);
    c(I.items);
  }
  k.useEffect(() => {
    let I = !0;
    O(!0);
    const b = [...new Set(s.fields.filter((ne) => ne.source).map((ne) => ne.source))];
    return Promise.all([
      fa(i),
      ...b.map(async (ne) => [ne, (await fa(ne)).items])
    ]).then(([ne, ...he]) => {
      I && (c(ne.items), h(Object.fromEntries(he)));
    }).catch((ne) => {
      I && F({ type: "error", text: ne.message });
    }).finally(() => {
      I && O(!1);
    }), () => {
      I = !1;
    };
  }, [i, s]);
  const Z = k.useMemo(() => {
    const I = v.trim().toLocaleLowerCase("es");
    return I ? a.filter((b) => Object.values(b).some((ne) => String(ne ?? "").toLocaleLowerCase("es").includes(I))) : a;
  }, [a, v]);
  function le(I = null) {
    _(I ? { mode: "edit", record: I } : { mode: "create", record: null }), R(Im(s, I)), F(null);
  }
  function ae(I, b) {
    R((ne) => {
      const he = { ...ne, [I]: b };
      if (i === "expedientes" && I === "opened_at" && he.next_action && b > he.next_action && (he.next_action = ""), i === "citas" && I === "person_id") {
        const ye = (d.expedientes || []).filter((me) => String(me.person_id) === String(b)), oe = ye.find((me) => !["Concluido", "Canalizado"].includes(me.status)) || ye[0];
        he.case_id = (oe == null ? void 0 : oe.id) || "", oe != null && oe.assigned_to_id && (he.professional_id = oe.assigned_to_id), he.appointment_type = oe ? "Seguimiento" : "Primera asesoría", he.status = he.status || "Programada";
      }
      if (i === "citas" && I === "case_id" && b) {
        const ye = (d.expedientes || []).find((oe) => String(oe.id) === String(b));
        ye != null && ye.assigned_to_id && (he.professional_id = ye.assigned_to_id);
      }
      return he;
    });
  }
  async function pe(I) {
    if (I.preventDefault(), !P) {
      U(!0);
      try {
        const b = Object.fromEntries(s.fields.map((ne) => [
          ne.name,
          ne.source && N[ne.name] !== "" ? Number(N[ne.name]) : ne.source ? null : N[ne.name] ?? ""
        ]));
        g.mode === "edit" ? await _m(i, g.record.id, b) : await Cm(i, b), await G(), _(null), F({ type: "success", text: `${s.singular} ${g.mode === "edit" ? "actualizada" : "registrada"} correctamente.` });
      } catch (b) {
        F({ type: "error", text: b.message });
      } finally {
        U(!1);
      }
    }
  }
  async function we(I) {
    const b = I.full_name || I.title || I.appointment_type;
    if (window.confirm(`¿Eliminar ${s.singular} “${b}”? Esta acción no se puede deshacer.`)) {
      U(!0);
      try {
        await Nm(i, I.id), await G(), F({ type: "success", text: "El registro se eliminó correctamente." });
      } catch (ne) {
        F({ type: "error", text: ne.message });
      } finally {
        U(!1);
      }
    }
  }
  function Le(I) {
    const b = N[I.name] ?? "", ne = {
      id: I.name,
      value: b,
      required: I.required,
      placeholder: I.placeholder || "",
      disabled: P,
      onChange: (oe) => ae(I.name, oe.target.value)
    };
    if (I.type === "textarea") return /* @__PURE__ */ f.jsx("textarea", { ...ne, rows: 3 });
    if (I.type === "select") {
      let oe = I.source ? d[I.source] || [] : I.options.map((me) => ({ id: me, label: me }));
      return I.name === "case_id" && N.person_id && (oe = oe.filter((me) => String(me.person_id) === String(N.person_id))), /* @__PURE__ */ f.jsxs("select", { ...ne, children: [
        /* @__PURE__ */ f.jsx("option", { value: "", children: I.placeholder || "Selecciona una opción" }),
        oe.map((me) => /* @__PURE__ */ f.jsx("option", { value: me.id, children: I.source ? Dm[I.source](me) : me.label }, me.id))
      ] });
    }
    const he = I.type === "datetime-local" ? `${(/* @__PURE__ */ new Date()).toLocaleDateString("en-CA")}T${(/* @__PURE__ */ new Date()).toTimeString().slice(0, 5)}` : (/* @__PURE__ */ new Date()).toLocaleDateString("en-CA"), ye = I.minField && N[I.minField] ? N[I.minField] : I.minToday && !(g != null && g.record) ? he : void 0;
    return /* @__PURE__ */ f.jsx(
      "input",
      {
        ...ne,
        type: I.type || "text",
        min: ye,
        maxLength: I.type === "tel" ? 10 : void 0,
        onInput: (oe) => {
          I.type === "tel" && (oe.target.value = oe.target.value.replace(/\D/g, "").slice(0, 10)), I.onlyLetters && (oe.target.value = oe.target.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]/g, ""));
        }
      }
    );
  }
  return /* @__PURE__ */ f.jsxs("div", { className: "module-page", children: [
    /* @__PURE__ */ f.jsxs("div", { className: "module-intro", children: [
      /* @__PURE__ */ f.jsxs("div", { children: [
        /* @__PURE__ */ f.jsxs("span", { className: "eyebrow", children: [
          /* @__PURE__ */ f.jsx("span", { className: "eyebrow-dot" }),
          " ",
          s.eyebrow
        ] }),
        /* @__PURE__ */ f.jsx("h1", { children: s.title }),
        /* @__PURE__ */ f.jsx("p", { children: s.description })
      ] }),
      /* @__PURE__ */ f.jsxs("button", { className: "button-primary", onClick: () => le(), children: [
        /* @__PURE__ */ f.jsx(Uc, { size: 17 }),
        " ",
        s.newLabel
      ] })
    ] }),
    M && /* @__PURE__ */ f.jsxs("div", { className: `notice notice-${M.type}`, role: "status", children: [
      /* @__PURE__ */ f.jsx("span", { children: M.text }),
      /* @__PURE__ */ f.jsx("button", { onClick: () => F(null), "aria-label": "Cerrar", children: /* @__PURE__ */ f.jsx(Hc, { size: 16 }) })
    ] }),
    /* @__PURE__ */ f.jsxs("section", { className: "surface-card records-card", children: [
      /* @__PURE__ */ f.jsxs("div", { className: "records-toolbar", children: [
        /* @__PURE__ */ f.jsxs("div", { children: [
          /* @__PURE__ */ f.jsx("h2", { children: "Directorio" }),
          /* @__PURE__ */ f.jsxs("span", { children: [
            a.length,
            " ",
            a.length === 1 ? "registro" : "registros"
          ] })
        ] }),
        /* @__PURE__ */ f.jsxs("label", { className: "search-box", children: [
          /* @__PURE__ */ f.jsx($c, { size: 17 }),
          /* @__PURE__ */ f.jsx("input", { value: v, onChange: (I) => E(I.target.value), placeholder: s.searchHint })
        ] })
      ] }),
      q ? /* @__PURE__ */ f.jsx("div", { className: "empty-state", children: "Cargando registros…" }) : Z.length === 0 ? /* @__PURE__ */ f.jsxs("div", { className: "empty-state", children: [
        /* @__PURE__ */ f.jsx("div", { className: "empty-icon", children: /* @__PURE__ */ f.jsx($c, { size: 22 }) }),
        /* @__PURE__ */ f.jsx("h3", { children: a.length ? "No encontramos resultados" : "Todavía no hay registros" }),
        /* @__PURE__ */ f.jsx("p", { children: a.length ? "Prueba con otro nombre o palabra clave." : `Agrega una ${s.singular} para comenzar.` }),
        /* @__PURE__ */ f.jsxs("button", { className: "button-soft", onClick: () => le(), children: [
          /* @__PURE__ */ f.jsx(Uc, { size: 16 }),
          " ",
          s.newLabel
        ] })
      ] }) : /* @__PURE__ */ f.jsx("div", { className: "table-scroll", children: /* @__PURE__ */ f.jsxs("table", { className: "data-table", children: [
        /* @__PURE__ */ f.jsx("thead", { children: /* @__PURE__ */ f.jsxs("tr", { children: [
          s.columns.map((I) => /* @__PURE__ */ f.jsx("th", { children: I.label }, I.key)),
          /* @__PURE__ */ f.jsx("th", { children: "Acciones" })
        ] }) }),
        /* @__PURE__ */ f.jsx("tbody", { children: Z.map((I) => /* @__PURE__ */ f.jsxs("tr", { children: [
          s.columns.map((b) => /* @__PURE__ */ f.jsx("td", { children: b.secondary ? /* @__PURE__ */ f.jsxs("div", { className: "primary-cell", children: [
            /* @__PURE__ */ f.jsx("strong", { children: I[b.key] || "Sin asignar" }),
            /* @__PURE__ */ f.jsx("span", { children: I[b.secondary] || "Sin detalle" })
          ] }) : b.key === "start_at" || b.key === "opened_at" ? Om(I[b.key]) : b.key === "status" || b.key === "priority" ? /* @__PURE__ */ f.jsx("span", { className: "status-chip", children: I[b.key] }) : I[b.key] ?? "—" }, b.key)),
          /* @__PURE__ */ f.jsx("td", { children: /* @__PURE__ */ f.jsxs("div", { className: "row-actions", children: [
            /* @__PURE__ */ f.jsx("button", { className: "row-action", onClick: () => le(I), "aria-label": `Editar ${s.singular}`, children: /* @__PURE__ */ f.jsx(mm, { size: 16 }) }),
            /* @__PURE__ */ f.jsx("button", { className: "row-action danger-action", onClick: () => we(I), disabled: P, "aria-label": `Eliminar ${s.singular}`, children: /* @__PURE__ */ f.jsx(gm, { size: 16 }) })
          ] }) })
        ] }, I.id)) })
      ] }) })
    ] }),
    g && /* @__PURE__ */ f.jsx("div", { className: "modal-backdrop", onMouseDown: (I) => {
      I.target === I.currentTarget && !P && _(null);
    }, children: /* @__PURE__ */ f.jsxs("section", { className: "form-modal", role: "dialog", "aria-modal": "true", children: [
      /* @__PURE__ */ f.jsxs("div", { className: "modal-heading", children: [
        /* @__PURE__ */ f.jsxs("div", { children: [
          /* @__PURE__ */ f.jsx("span", { className: "eyebrow", children: g.mode === "edit" ? "ACTUALIZAR REGISTRO" : "NUEVA ATENCIÓN" }),
          /* @__PURE__ */ f.jsx("h2", { children: g.mode === "edit" ? `Editar ${s.singular}` : `Registrar ${s.singular}` }),
          /* @__PURE__ */ f.jsx("p", { children: "Los campos con * son obligatorios." })
        ] }),
        /* @__PURE__ */ f.jsx("button", { className: "icon-button", onClick: () => _(null), disabled: P, "aria-label": "Cerrar", children: /* @__PURE__ */ f.jsx(Hc, { size: 20 }) })
      ] }),
      /* @__PURE__ */ f.jsxs("form", { onSubmit: pe, children: [
        /* @__PURE__ */ f.jsx("div", { className: "form-grid", children: s.fields.map((I) => /* @__PURE__ */ f.jsxs("div", { className: `form-field ${I.wide ? "field-wide" : ""}`, children: [
          /* @__PURE__ */ f.jsxs("label", { htmlFor: I.name, children: [
            I.label,
            I.required && /* @__PURE__ */ f.jsx("span", { className: "required-star", children: " *" })
          ] }),
          Le(I)
        ] }, I.name)) }),
        /* @__PURE__ */ f.jsxs("div", { className: "modal-actions", children: [
          /* @__PURE__ */ f.jsx("button", { type: "button", className: "button-quiet", onClick: () => _(null), disabled: P, children: "Cancelar" }),
          /* @__PURE__ */ f.jsx("button", { type: "submit", className: "button-primary", disabled: P, children: P ? "Guardando…" : /* @__PURE__ */ f.jsxs(f.Fragment, { children: [
            /* @__PURE__ */ f.jsx(am, { size: 16 }),
            " Guardar ",
            s.singular
          ] }) })
        ] }),
        (M == null ? void 0 : M.type) === "error" && /* @__PURE__ */ f.jsx("div", { className: "modal-inline-error", role: "alert", children: M.text })
      ] })
    ] }) })
  ] });
}
function Fm() {
  const { user: i, checking: s } = uo();
  return s ? /* @__PURE__ */ f.jsx("div", { className: "app-loading", children: "Preparando tu espacio…" }) : i ? /* @__PURE__ */ f.jsx(to, { to: "/dashboard", replace: !0 }) : /* @__PURE__ */ f.jsx(zm, {});
}
function Am() {
  return /* @__PURE__ */ f.jsxs(Ch, { children: [
    /* @__PURE__ */ f.jsx(wt, { path: "/login", element: /* @__PURE__ */ f.jsx(Fm, {}) }),
    /* @__PURE__ */ f.jsx(wt, { element: /* @__PURE__ */ f.jsx(Pm, {}), children: /* @__PURE__ */ f.jsxs(wt, { element: /* @__PURE__ */ f.jsx(jm, {}), children: [
      /* @__PURE__ */ f.jsx(wt, { index: !0, element: /* @__PURE__ */ f.jsx(to, { to: "/dashboard", replace: !0 }) }),
      /* @__PURE__ */ f.jsx(wt, { path: "/dashboard", element: /* @__PURE__ */ f.jsx(Tm, {}) }),
      /* @__PURE__ */ f.jsx(wt, { path: "/personas", element: /* @__PURE__ */ f.jsx(Jl, { resource: "personas" }) }),
      /* @__PURE__ */ f.jsx(wt, { path: "/expedientes", element: /* @__PURE__ */ f.jsx(Jl, { resource: "expedientes" }) }),
      /* @__PURE__ */ f.jsx(wt, { path: "/citas", element: /* @__PURE__ */ f.jsx(Jl, { resource: "citas" }) }),
      /* @__PURE__ */ f.jsx(wt, { path: "/profesionales", element: /* @__PURE__ */ f.jsx(Jl, { resource: "profesionales" }) })
    ] }) }),
    /* @__PURE__ */ f.jsx(wt, { path: "*", element: /* @__PURE__ */ f.jsx(to, { to: "/", replace: !0 }) })
  ] });
}
function Um() {
  return /* @__PURE__ */ f.jsx(Rm, { children: /* @__PURE__ */ f.jsx(Yh, { children: /* @__PURE__ */ f.jsx(Am, {}) }) });
}
Ep.createRoot(document.getElementById("root")).render(
  /* @__PURE__ */ f.jsx(vp.StrictMode, { children: /* @__PURE__ */ f.jsx(Um, {}) })
);
