import { app as F, BrowserWindow as kt, ipcMain as U, clipboard as zr, shell as tr, Menu as is } from "electron";
import Or from "node:fs";
import se from "node:path";
import { fileURLToPath as Ys } from "node:url";
import Xs from "node-machine-id";
import as from "node:http";
import { randomUUID as Zs } from "node:crypto";
import { execFile as $r, execSync as os } from "node:child_process";
import { promisify as Ir } from "node:util";
import re from "node:os";
import { createRequire as Qs } from "node:module";
const ei = Symbol.for("@supabase/supabase-js.traceContextExtractor");
function ti() {
  return globalThis[ei];
}
var qr = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function ri(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
var rr = { exports: {} }, Vr;
function ni() {
  return Vr || (Vr = 1, (function(t) {
    var e, r, n, s, i, a, l, o, c, u, h, f, d, m, b, _, T, A, E, $, V, j, x, Te, ae, Dr, Fr, Br, St, Mr, Hr, Wr;
    (function(I) {
      var Et = typeof qr == "object" ? qr : typeof self == "object" ? self : typeof this == "object" ? this : {};
      I(Tt(Et, Tt(t.exports)));
      function Tt(Ce, Ct) {
        return Ce !== Et && (typeof Object.create == "function" ? Object.defineProperty(Ce, "__esModule", { value: !0 }) : Ce.__esModule = !0), function(p, g) {
          return Ce[p] = Ct ? Ct(p, g) : g;
        };
      }
    })(function(I) {
      var Et = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(p, g) {
        p.__proto__ = g;
      } || function(p, g) {
        for (var y in g) Object.prototype.hasOwnProperty.call(g, y) && (p[y] = g[y]);
      };
      e = function(p, g) {
        if (typeof g != "function" && g !== null)
          throw new TypeError("Class extends value " + String(g) + " is not a constructor or null");
        Et(p, g);
        function y() {
          this.constructor = p;
        }
        p.prototype = g === null ? Object.create(g) : (y.prototype = g.prototype, new y());
      }, r = Object.assign || function(p) {
        for (var g, y = 1, v = arguments.length; y < v; y++) {
          g = arguments[y];
          for (var k in g) Object.prototype.hasOwnProperty.call(g, k) && (p[k] = g[k]);
        }
        return p;
      }, n = function(p, g) {
        var y = {};
        for (var v in p) Object.prototype.hasOwnProperty.call(p, v) && g.indexOf(v) < 0 && (y[v] = p[v]);
        if (p != null && typeof Object.getOwnPropertySymbols == "function")
          for (var k = 0, v = Object.getOwnPropertySymbols(p); k < v.length; k++)
            g.indexOf(v[k]) < 0 && Object.prototype.propertyIsEnumerable.call(p, v[k]) && (y[v[k]] = p[v[k]]);
        return y;
      }, s = function(p, g, y, v) {
        var k = arguments.length, w = k < 3 ? g : v === null ? v = Object.getOwnPropertyDescriptor(g, y) : v, P;
        if (typeof Reflect == "object" && typeof Reflect.decorate == "function") w = Reflect.decorate(p, g, y, v);
        else for (var L = p.length - 1; L >= 0; L--) (P = p[L]) && (w = (k < 3 ? P(w) : k > 3 ? P(g, y, w) : P(g, y)) || w);
        return k > 3 && w && Object.defineProperty(g, y, w), w;
      }, i = function(p, g) {
        return function(y, v) {
          g(y, v, p);
        };
      }, a = function(p, g, y, v, k, w) {
        function P(Ie) {
          if (Ie !== void 0 && typeof Ie != "function") throw new TypeError("Function expected");
          return Ie;
        }
        for (var L = v.kind, Z = L === "getter" ? "get" : L === "setter" ? "set" : "value", O = !g && p ? v.static ? p : p.prototype : null, W = g || (O ? Object.getOwnPropertyDescriptor(O, v.name) : {}), Y, it = !1, B = y.length - 1; B >= 0; B--) {
          var te = {};
          for (var le in v) te[le] = le === "access" ? {} : v[le];
          for (var le in v.access) te.access[le] = v.access[le];
          te.addInitializer = function(Ie) {
            if (it) throw new TypeError("Cannot add initializers after decoration has completed");
            w.push(P(Ie || null));
          };
          var ye = (0, y[B])(L === "accessor" ? { get: W.get, set: W.set } : W[Z], te);
          if (L === "accessor") {
            if (ye === void 0) continue;
            if (ye === null || typeof ye != "object") throw new TypeError("Object expected");
            (Y = P(ye.get)) && (W.get = Y), (Y = P(ye.set)) && (W.set = Y), (Y = P(ye.init)) && k.unshift(Y);
          } else (Y = P(ye)) && (L === "field" ? k.unshift(Y) : W[Z] = Y);
        }
        O && Object.defineProperty(O, v.name, W), it = !0;
      }, l = function(p, g, y) {
        for (var v = arguments.length > 2, k = 0; k < g.length; k++)
          y = v ? g[k].call(p, y) : g[k].call(p);
        return v ? y : void 0;
      }, o = function(p) {
        return typeof p == "symbol" ? p : "".concat(p);
      }, c = function(p, g, y) {
        return typeof g == "symbol" && (g = g.description ? "[".concat(g.description, "]") : ""), Object.defineProperty(p, "name", { configurable: !0, value: y ? "".concat(y, " ", g) : g });
      }, u = function(p, g) {
        if (typeof Reflect == "object" && typeof Reflect.metadata == "function") return Reflect.metadata(p, g);
      }, h = function(p, g, y, v) {
        function k(w) {
          return w instanceof y ? w : new y(function(P) {
            P(w);
          });
        }
        return new (y || (y = Promise))(function(w, P) {
          function L(W) {
            try {
              O(v.next(W));
            } catch (Y) {
              P(Y);
            }
          }
          function Z(W) {
            try {
              O(v.throw(W));
            } catch (Y) {
              P(Y);
            }
          }
          function O(W) {
            W.done ? w(W.value) : k(W.value).then(L, Z);
          }
          O((v = v.apply(p, g || [])).next());
        });
      }, f = function(p, g) {
        var y = { label: 0, sent: function() {
          if (w[0] & 1) throw w[1];
          return w[1];
        }, trys: [], ops: [] }, v, k, w, P = Object.create((typeof Iterator == "function" ? Iterator : Object).prototype);
        return P.next = L(0), P.throw = L(1), P.return = L(2), typeof Symbol == "function" && (P[Symbol.iterator] = function() {
          return this;
        }), P;
        function L(O) {
          return function(W) {
            return Z([O, W]);
          };
        }
        function Z(O) {
          if (v) throw new TypeError("Generator is already executing.");
          for (; P && (P = 0, O[0] && (y = 0)), y; ) try {
            if (v = 1, k && (w = O[0] & 2 ? k.return : O[0] ? k.throw || ((w = k.return) && w.call(k), 0) : k.next) && !(w = w.call(k, O[1])).done) return w;
            switch (k = 0, w && (O = [O[0] & 2, w.value]), O[0]) {
              case 0:
              case 1:
                w = O;
                break;
              case 4:
                return y.label++, { value: O[1], done: !1 };
              case 5:
                y.label++, k = O[1], O = [0];
                continue;
              case 7:
                O = y.ops.pop(), y.trys.pop();
                continue;
              default:
                if (w = y.trys, !(w = w.length > 0 && w[w.length - 1]) && (O[0] === 6 || O[0] === 2)) {
                  y = 0;
                  continue;
                }
                if (O[0] === 3 && (!w || O[1] > w[0] && O[1] < w[3])) {
                  y.label = O[1];
                  break;
                }
                if (O[0] === 6 && y.label < w[1]) {
                  y.label = w[1], w = O;
                  break;
                }
                if (w && y.label < w[2]) {
                  y.label = w[2], y.ops.push(O);
                  break;
                }
                w[2] && y.ops.pop(), y.trys.pop();
                continue;
            }
            O = g.call(p, y);
          } catch (W) {
            O = [6, W], k = 0;
          } finally {
            v = w = 0;
          }
          if (O[0] & 5) throw O[1];
          return { value: O[0] ? O[1] : void 0, done: !0 };
        }
      }, d = function(p, g) {
        for (var y in p) y !== "default" && !Object.prototype.hasOwnProperty.call(g, y) && St(g, p, y);
      }, St = Object.create ? (function(p, g, y, v) {
        v === void 0 && (v = y);
        var k = Object.getOwnPropertyDescriptor(g, y);
        (!k || ("get" in k ? !g.__esModule : k.writable || k.configurable)) && (k = { enumerable: !0, get: function() {
          return g[y];
        } }), Object.defineProperty(p, v, k);
      }) : (function(p, g, y, v) {
        v === void 0 && (v = y), p[v] = g[y];
      }), m = function(p) {
        var g = typeof Symbol == "function" && Symbol.iterator, y = g && p[g], v = 0;
        if (y) return y.call(p);
        if (p && typeof p.length == "number") return {
          next: function() {
            return p && v >= p.length && (p = void 0), { value: p && p[v++], done: !p };
          }
        };
        throw new TypeError(g ? "Object is not iterable." : "Symbol.iterator is not defined.");
      }, b = function(p, g) {
        var y = typeof Symbol == "function" && p[Symbol.iterator];
        if (!y) return p;
        var v = y.call(p), k, w = [], P;
        try {
          for (; (g === void 0 || g-- > 0) && !(k = v.next()).done; ) w.push(k.value);
        } catch (L) {
          P = { error: L };
        } finally {
          try {
            k && !k.done && (y = v.return) && y.call(v);
          } finally {
            if (P) throw P.error;
          }
        }
        return w;
      }, _ = function() {
        for (var p = [], g = 0; g < arguments.length; g++)
          p = p.concat(b(arguments[g]));
        return p;
      }, T = function() {
        for (var p = 0, g = 0, y = arguments.length; g < y; g++) p += arguments[g].length;
        for (var v = Array(p), k = 0, g = 0; g < y; g++)
          for (var w = arguments[g], P = 0, L = w.length; P < L; P++, k++)
            v[k] = w[P];
        return v;
      }, A = function(p, g, y) {
        if (y || arguments.length === 2) for (var v = 0, k = g.length, w; v < k; v++)
          (w || !(v in g)) && (w || (w = Array.prototype.slice.call(g, 0, v)), w[v] = g[v]);
        return p.concat(w || Array.prototype.slice.call(g));
      }, E = function(p) {
        return this instanceof E ? (this.v = p, this) : new E(p);
      }, $ = function(p, g, y) {
        if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
        var v = y.apply(p, g || []), k, w = [];
        return k = Object.create((typeof AsyncIterator == "function" ? AsyncIterator : Object).prototype), L("next"), L("throw"), L("return", P), k[Symbol.asyncIterator] = function() {
          return this;
        }, k;
        function P(B) {
          return function(te) {
            return Promise.resolve(te).then(B, Y);
          };
        }
        function L(B, te) {
          v[B] && (k[B] = function(le) {
            return new Promise(function(ye, Ie) {
              w.push([B, le, ye, Ie]) > 1 || Z(B, le);
            });
          }, te && (k[B] = te(k[B])));
        }
        function Z(B, te) {
          try {
            O(v[B](te));
          } catch (le) {
            it(w[0][3], le);
          }
        }
        function O(B) {
          B.value instanceof E ? Promise.resolve(B.value.v).then(W, Y) : it(w[0][2], B);
        }
        function W(B) {
          Z("next", B);
        }
        function Y(B) {
          Z("throw", B);
        }
        function it(B, te) {
          B(te), w.shift(), w.length && Z(w[0][0], w[0][1]);
        }
      }, V = function(p) {
        var g, y;
        return g = {}, v("next"), v("throw", function(k) {
          throw k;
        }), v("return"), g[Symbol.iterator] = function() {
          return this;
        }, g;
        function v(k, w) {
          g[k] = p[k] ? function(P) {
            return (y = !y) ? { value: E(p[k](P)), done: !1 } : w ? w(P) : P;
          } : w;
        }
      }, j = function(p) {
        if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
        var g = p[Symbol.asyncIterator], y;
        return g ? g.call(p) : (p = typeof m == "function" ? m(p) : p[Symbol.iterator](), y = {}, v("next"), v("throw"), v("return"), y[Symbol.asyncIterator] = function() {
          return this;
        }, y);
        function v(w) {
          y[w] = p[w] && function(P) {
            return new Promise(function(L, Z) {
              P = p[w](P), k(L, Z, P.done, P.value);
            });
          };
        }
        function k(w, P, L, Z) {
          Promise.resolve(Z).then(function(O) {
            w({ value: O, done: L });
          }, P);
        }
      }, x = function(p, g) {
        return Object.defineProperty ? Object.defineProperty(p, "raw", { value: g }) : p.raw = g, p;
      };
      var Tt = Object.create ? (function(p, g) {
        Object.defineProperty(p, "default", { enumerable: !0, value: g });
      }) : function(p, g) {
        p.default = g;
      }, Ce = function(p) {
        return Ce = Object.getOwnPropertyNames || function(g) {
          var y = [];
          for (var v in g) Object.prototype.hasOwnProperty.call(g, v) && (y[y.length] = v);
          return y;
        }, Ce(p);
      };
      Te = function(p) {
        if (p && p.__esModule) return p;
        var g = {};
        if (p != null) for (var y = Ce(p), v = 0; v < y.length; v++) y[v] !== "default" && St(g, p, y[v]);
        return Tt(g, p), g;
      }, ae = function(p) {
        return p && p.__esModule ? p : { default: p };
      }, Dr = function(p, g, y, v) {
        if (y === "a" && !v) throw new TypeError("Private accessor was defined without a getter");
        if (typeof g == "function" ? p !== g || !v : !g.has(p)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
        return y === "m" ? v : y === "a" ? v.call(p) : v ? v.value : g.get(p);
      }, Fr = function(p, g, y, v, k) {
        if (v === "m") throw new TypeError("Private method is not writable");
        if (v === "a" && !k) throw new TypeError("Private accessor was defined without a setter");
        if (typeof g == "function" ? p !== g || !k : !g.has(p)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
        return v === "a" ? k.call(p, y) : k ? k.value = y : g.set(p, y), y;
      }, Br = function(p, g) {
        if (g === null || typeof g != "object" && typeof g != "function") throw new TypeError("Cannot use 'in' operator on non-object");
        return typeof p == "function" ? g === p : p.has(g);
      }, Mr = function(p, g, y) {
        if (g != null) {
          if (typeof g != "object" && typeof g != "function") throw new TypeError("Object expected.");
          var v, k;
          if (y) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            v = g[Symbol.asyncDispose];
          }
          if (v === void 0) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            v = g[Symbol.dispose], y && (k = v);
          }
          if (typeof v != "function") throw new TypeError("Object not disposable.");
          k && (v = function() {
            try {
              k.call(this);
            } catch (w) {
              return Promise.reject(w);
            }
          }), p.stack.push({ value: g, dispose: v, async: y });
        } else y && p.stack.push({ async: !0 });
        return g;
      };
      var Ct = typeof SuppressedError == "function" ? SuppressedError : function(p, g, y) {
        var v = new Error(y);
        return v.name = "SuppressedError", v.error = p, v.suppressed = g, v;
      };
      Hr = function(p) {
        function g(w) {
          p.error = p.hasError ? new Ct(w, p.error, "An error was suppressed during disposal.") : w, p.hasError = !0;
        }
        var y, v = 0;
        function k() {
          for (; y = p.stack.pop(); )
            try {
              if (!y.async && v === 1) return v = 0, p.stack.push(y), Promise.resolve().then(k);
              if (y.dispose) {
                var w = y.dispose.call(y.value);
                if (y.async) return v |= 2, Promise.resolve(w).then(k, function(P) {
                  return g(P), k();
                });
              } else v |= 1;
            } catch (P) {
              g(P);
            }
          if (v === 1) return p.hasError ? Promise.reject(p.error) : Promise.resolve();
          if (p.hasError) throw p.error;
        }
        return k();
      }, Wr = function(p, g) {
        return typeof p == "string" && /^\.\.?\//.test(p) ? p.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, function(y, v, k, w, P) {
          return v ? g ? ".jsx" : ".js" : k && (!w || !P) ? y : k + w + "." + P.toLowerCase() + "js";
        }) : p;
      }, I("__extends", e), I("__assign", r), I("__rest", n), I("__decorate", s), I("__param", i), I("__esDecorate", a), I("__runInitializers", l), I("__propKey", o), I("__setFunctionName", c), I("__metadata", u), I("__awaiter", h), I("__generator", f), I("__exportStar", d), I("__createBinding", St), I("__values", m), I("__read", b), I("__spread", _), I("__spreadArrays", T), I("__spreadArray", A), I("__await", E), I("__asyncGenerator", $), I("__asyncDelegator", V), I("__asyncValues", j), I("__makeTemplateObject", x), I("__importStar", Te), I("__importDefault", ae), I("__classPrivateFieldGet", Dr), I("__classPrivateFieldSet", Fr), I("__classPrivateFieldIn", Br), I("__addDisposableResource", Mr), I("__disposeResources", Hr), I("__rewriteRelativeImportExtension", Wr);
    });
  })(rr)), rr.exports;
}
var si = /* @__PURE__ */ ni();
const ii = /* @__PURE__ */ ri(si), {
  __extends: ud,
  __assign: hd,
  __rest: Gt,
  __decorate: dd,
  __param: fd,
  __esDecorate: pd,
  __runInitializers: md,
  __propKey: gd,
  __setFunctionName: yd,
  __metadata: bd,
  __awaiter: ai,
  __generator: vd,
  __exportStar: _d,
  __createBinding: kd,
  __values: wd,
  __read: Sd,
  __spread: Ed,
  __spreadArrays: Td,
  __spreadArray: Cd,
  __await: Ad,
  __asyncGenerator: Rd,
  __asyncDelegator: Pd,
  __asyncValues: Od,
  __makeTemplateObject: $d,
  __importStar: Id,
  __importDefault: jd,
  __classPrivateFieldGet: Nd,
  __classPrivateFieldSet: xd,
  __classPrivateFieldIn: Ld,
  __addDisposableResource: Ud,
  __disposeResources: Dd,
  __rewriteRelativeImportExtension: Fd
} = ii, oi = (t) => t ? (...e) => t(...e) : (...e) => fetch(...e);
class jr extends Error {
  constructor(e, r = "FunctionsError", n) {
    super(e), this.name = r, this.context = n;
  }
  toJSON() {
    return {
      name: this.name,
      message: this.message,
      context: this.context
    };
  }
}
class li extends jr {
  constructor(e) {
    super("Failed to send a request to the Edge Function", "FunctionsFetchError", e);
  }
}
class Kr extends jr {
  constructor(e) {
    super("Relay Error invoking the Edge Function", "FunctionsRelayError", e);
  }
}
class Gr extends jr {
  constructor(e) {
    super("Edge Function returned a non-2xx status code", "FunctionsHttpError", e);
  }
}
var br;
(function(t) {
  t.Any = "any", t.ApNortheast1 = "ap-northeast-1", t.ApNortheast2 = "ap-northeast-2", t.ApSouth1 = "ap-south-1", t.ApSoutheast1 = "ap-southeast-1", t.ApSoutheast2 = "ap-southeast-2", t.CaCentral1 = "ca-central-1", t.EuCentral1 = "eu-central-1", t.EuWest1 = "eu-west-1", t.EuWest2 = "eu-west-2", t.EuWest3 = "eu-west-3", t.SaEast1 = "sa-east-1", t.UsEast1 = "us-east-1", t.UsWest1 = "us-west-1", t.UsWest2 = "us-west-2";
})(br || (br = {}));
class ci {
  /**
   * Creates a new Functions client bound to an Edge Functions URL.
   *
   * @example Using supabase-js (recommended)
   * ```ts
   * import { createClient } from '@supabase/supabase-js'
   *
   * const supabase = createClient('https://xyzcompany.supabase.co', 'your-publishable-key')
   * const { data, error } = await supabase.functions.invoke('hello-world')
   * ```
   *
   * @category Edge Functions
   *
   * @example Standalone import for bundle-sensitive environments
   * ```ts
   * import { FunctionsClient, FunctionRegion } from '@supabase/functions-js'
   *
   * const functions = new FunctionsClient('https://xyzcompany.supabase.co/functions/v1', {
   *   headers: { apikey: 'your-publishable-key' },
   *   region: FunctionRegion.UsEast1,
   * })
   * ```
   */
  constructor(e, { headers: r = {}, customFetch: n, region: s = br.Any } = {}) {
    this.url = e, this.headers = r, this.region = s, this.fetch = oi(n);
  }
  /**
   * Updates the authorization header
   * @param token - the new jwt token sent in the authorisation header
   *
   * @category Edge Functions
   *
   * @example Setting the authorization header
   * ```ts
   * functions.setAuth(session.access_token)
   * ```
   */
  setAuth(e) {
    this.headers.Authorization = `Bearer ${e}`;
  }
  /**
   * Invokes a function
   * @param functionName - The name of the Function to invoke.
   * @param options - Options for invoking the Function.
   * @example
   * ```ts
   * const { data, error } = await functions.invoke('hello-world', {
   *   body: { name: 'Ada' },
   * })
   * ```
   *
   * @category Edge Functions
   *
   * @remarks
   * - The API key is sent in the `apikey` header. The `Authorization` header is reserved
   *   for the signed-in user's JWT (or a custom auth token) — when there is no session, a
   *   new-format API key (`sb_publishable_…` / `sb_secret_…`) is not sent as a Bearer token.
   * - Invoke params generally match the [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API) spec.
   * - When you pass in a body to your function, we automatically attach the Content-Type header for `Blob`, `ArrayBuffer`, `File`, `FormData` and `String`. If it doesn't match any of these types we assume the payload is `json`, serialize it and attach the `Content-Type` header as `application/json`. You can override this behavior by passing in a `Content-Type` header of your own.
   * - Responses are automatically parsed as `json`, `blob` and `form-data` depending on the `Content-Type` header sent by your function. Responses are parsed as `text` by default.
   *
   * @example Basic invocation
   * ```js
   * const { data, error } = await supabase.functions.invoke('hello', {
   *   body: { foo: 'bar' }
   * })
   * ```
   *
   * @exampleDescription Error handling
   * A `FunctionsHttpError` error is returned if your function throws an error, `FunctionsRelayError` if the Supabase Relay has an error processing your function and `FunctionsFetchError` if there is a network error in calling your function. Log the full error object so fields like `name`, `context`, and any structured body aren't hidden.
   *
   * @example Error handling
   * ```js
   * import { FunctionsHttpError, FunctionsRelayError, FunctionsFetchError } from "@supabase/supabase-js";
   *
   * const { data, error } = await supabase.functions.invoke('hello', {
   *   headers: {
   *     "my-custom-header": 'my-custom-header-value'
   *   },
   *   body: { foo: 'bar' }
   * })
   *
   * if (error instanceof FunctionsHttpError) {
   *   const errorMessage = await error.context.json()
   *   console.error('Function returned an error', errorMessage)
   * } else if (error instanceof FunctionsRelayError) {
   *   console.error('Relay error:', error)
   * } else if (error instanceof FunctionsFetchError) {
   *   console.error('Fetch error:', error)
   * }
   * ```
   *
   * @exampleDescription Passing custom headers
   * You can pass custom headers to your function. Note: supabase-js automatically passes the `Authorization` header with the signed in user's JWT.
   *
   * @example Passing custom headers
   * ```js
   * const { data, error } = await supabase.functions.invoke('hello', {
   *   headers: {
   *     "my-custom-header": 'my-custom-header-value'
   *   },
   *   body: { foo: 'bar' }
   * })
   * ```
   *
   * @exampleDescription Calling with DELETE HTTP verb
   * You can also set the HTTP verb to `DELETE` when calling your Edge Function.
   *
   * @example Calling with DELETE HTTP verb
   * ```js
   * const { data, error } = await supabase.functions.invoke('hello', {
   *   headers: {
   *     "my-custom-header": 'my-custom-header-value'
   *   },
   *   body: { foo: 'bar' },
   *   method: 'DELETE'
   * })
   * ```
   *
   * @exampleDescription Invoking a Function in the UsEast1 region
   * Here are the available regions:
   * - `FunctionRegion.Any`
   * - `FunctionRegion.ApNortheast1`
   * - `FunctionRegion.ApNortheast2`
   * - `FunctionRegion.ApSouth1`
   * - `FunctionRegion.ApSoutheast1`
   * - `FunctionRegion.ApSoutheast2`
   * - `FunctionRegion.CaCentral1`
   * - `FunctionRegion.EuCentral1`
   * - `FunctionRegion.EuWest1`
   * - `FunctionRegion.EuWest2`
   * - `FunctionRegion.EuWest3`
   * - `FunctionRegion.SaEast1`
   * - `FunctionRegion.UsEast1`
   * - `FunctionRegion.UsWest1`
   * - `FunctionRegion.UsWest2`
   *
   * @example Invoking a Function in the UsEast1 region
   * ```js
   * import { createClient, FunctionRegion } from '@supabase/supabase-js'
   *
   * const { data, error } = await supabase.functions.invoke('hello', {
   *   body: { foo: 'bar' },
   *   region: FunctionRegion.UsEast1
   * })
   * ```
   *
   * @exampleDescription Calling with GET HTTP verb
   * You can also set the HTTP verb to `GET` when calling your Edge Function.
   *
   * @example Calling with GET HTTP verb
   * ```js
   * const { data, error } = await supabase.functions.invoke('hello', {
   *   headers: {
   *     "my-custom-header": 'my-custom-header-value'
   *   },
   *   method: 'GET'
   * })
   * ```
   *
   * @example Standalone client invoke
   * ```ts
   * const { data, error } = await functions.invoke('hello-world', {
   *   body: { name: 'Ada' },
   * })
   * ```
   */
  invoke(e) {
    return ai(this, arguments, void 0, function* (r, n = {}) {
      var s, i;
      let a, l, o;
      try {
        const { headers: c, method: u, body: h, signal: f, timeout: d } = n;
        let m = {}, { region: b } = n;
        b || (b = this.region);
        const _ = new URL(`${this.url}/${r}`);
        b && b !== "any" && (m["x-region"] = b, _.searchParams.set("forceFunctionRegion", b));
        let T;
        const A = !!c && Object.keys(c).some((Te) => Te.toLowerCase() === "content-type");
        h && !A ? typeof Blob < "u" && h instanceof Blob || h instanceof ArrayBuffer ? (m["Content-Type"] = h.type || "application/octet-stream", T = h) : typeof h == "string" ? (m["Content-Type"] = "text/plain", T = h) : typeof FormData < "u" && h instanceof FormData ? T = h : (m["Content-Type"] = "application/json", T = JSON.stringify(h)) : h && typeof h != "string" && !(typeof Blob < "u" && h instanceof Blob) && !(h instanceof ArrayBuffer) && !(typeof FormData < "u" && h instanceof FormData) ? T = JSON.stringify(h) : T = h;
        let E = f;
        d && (l = new AbortController(), a = setTimeout(() => l.abort(), d), f ? (E = l.signal, o = () => l.abort(), f.addEventListener("abort", o)) : E = l.signal);
        const $ = yield this.fetch(_.toString(), {
          method: u || "POST",
          // headers priority is (high to low):
          // 1. invoke-level headers
          // 2. client-level headers
          // 3. default Content-Type header
          headers: Object.assign(Object.assign(Object.assign({}, m), this.headers), c),
          body: T,
          signal: E
        }).catch((Te) => {
          throw new li(Te);
        }), V = $.headers.get("x-relay-error");
        if (V && V === "true")
          throw new Kr($);
        if (!$.ok)
          throw new Gr($);
        let j = ((s = $.headers.get("Content-Type")) !== null && s !== void 0 ? s : "text/plain").split(";")[0].trim().toLowerCase(), x;
        return j === "application/json" ? x = yield $.json() : j === "application/octet-stream" || j === "application/pdf" ? x = yield $.blob() : j === "text/event-stream" ? x = $ : j === "multipart/form-data" ? x = yield $.formData() : x = yield $.text(), { data: x, error: null, response: $ };
      } catch (c) {
        return {
          data: null,
          error: c,
          response: c instanceof Gr || c instanceof Kr ? c.context : void 0
        };
      } finally {
        a && clearTimeout(a), o && ((i = n.signal) === null || i === void 0 || i.removeEventListener("abort", o));
      }
    });
  }
}
var Xe = class extends Error {
  /**
  * @example
  * ```ts
  * import PostgrestError from '@supabase/postgrest-js'
  *
  * throw new PostgrestError({
  *   message: 'Row level security prevented the request',
  *   details: 'RLS denied the insert',
  *   hint: 'Check your policies',
  *   code: 'PGRST301',
  * })
  * ```
  */
  constructor(t) {
    super(t.message), this.name = "PostgrestError", this.details = t.details, this.hint = t.hint, this.code = t.code;
  }
  toJSON() {
    return {
      name: this.name,
      message: this.message,
      details: this.details,
      hint: this.hint,
      code: this.code
    };
  }
};
const ls = 3, Jr = (t) => Math.min(1e3 * 2 ** t, 3e4), ui = [520, 503], cs = [
  "GET",
  "HEAD",
  "OPTIONS"
];
function pt(t) {
  "@babel/helpers - typeof";
  return pt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, pt(t);
}
function hi(t, e) {
  if (pt(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(t, e);
    if (pt(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
function di(t) {
  var e = hi(t, "string");
  return pt(e) == "symbol" ? e : e + "";
}
function fi(t, e, r) {
  return (e = di(e)) in t ? Object.defineProperty(t, e, {
    value: r,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[e] = r, t;
}
function Yr(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(t);
    e && (n = n.filter(function(s) {
      return Object.getOwnPropertyDescriptor(t, s).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function Ue(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? Yr(Object(r), !0).forEach(function(n) {
      fi(t, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : Yr(Object(r)).forEach(function(n) {
      Object.defineProperty(t, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return t;
}
function Xr(t, e) {
  return new Promise((r) => {
    if (e != null && e.aborted) {
      r();
      return;
    }
    const n = setTimeout(() => {
      e == null || e.removeEventListener("abort", s), r();
    }, t);
    function s() {
      clearTimeout(n), r();
    }
    e == null || e.addEventListener("abort", s);
  });
}
function pi(t, e, r, n) {
  return !(!n || r >= ls || !cs.includes(t) || !ui.includes(e));
}
async function us(t, e, r, n) {
  let s = 0;
  for (; ; ) {
    const o = Ue({}, r.headers);
    s > 0 && (o["X-Retry-Count"] = String(s));
    let c;
    try {
      c = await t(e, {
        method: r.method,
        headers: o,
        body: r.body,
        signal: r.signal
      });
    } catch (u) {
      var i;
      if ((u == null ? void 0 : u.name) === "AbortError" || (u == null ? void 0 : u.code) === "ABORT_ERR" || (u == null ? void 0 : u.name) === "TimeoutError" && (!((i = r.signal) === null || i === void 0) && i.aborted) || !cs.includes(r.method)) throw u;
      if (n && s < ls) {
        const h = Jr(s);
        s++, await Xr(h, r.signal);
        continue;
      }
      throw u;
    }
    if (pi(r.method, c.status, s, n)) {
      var a, l;
      const u = (a = (l = c.headers) === null || l === void 0 ? void 0 : l.get("Retry-After")) !== null && a !== void 0 ? a : null, h = u !== null ? Math.max(0, parseInt(u, 10) || 0) * 1e3 : Jr(s);
      await c.text(), s++, await Xr(h, r.signal);
      continue;
    }
    return c;
  }
}
var mi = class {
  /**
  * Creates a builder configured for a specific PostgREST request.
  *
  * @example Using supabase-js (recommended)
  * ```ts
  * import { createClient } from '@supabase/supabase-js'
  *
  * const supabase = createClient('https://xyzcompany.supabase.co', 'your-publishable-key')
  * const { data, error } = await supabase.from('users').select('*')
  * ```
  *
  * @category Database
  *
  * @example Standalone import for bundle-sensitive environments
  * ```ts
  * import { PostgrestQueryBuilder } from '@supabase/postgrest-js'
  *
  * const builder = new PostgrestQueryBuilder(
  *   new URL('https://xyzcompany.supabase.co/rest/v1/users'),
  *   { headers: new Headers({ apikey: 'your-publishable-key' }) }
  * )
  * ```
  */
  constructor(t) {
    var e, r, n, s, i;
    this.shouldThrowOnError = !1, this.retryEnabled = !0, this.method = t.method, this.url = t.url, this.headers = new Headers(t.headers), this.schema = t.schema, this.body = t.body, this.shouldThrowOnError = (e = t.shouldThrowOnError) !== null && e !== void 0 ? e : !1, this.signal = t.signal, this.isMaybeSingle = (r = t.isMaybeSingle) !== null && r !== void 0 ? r : !1, this.shouldStripNulls = (n = t.shouldStripNulls) !== null && n !== void 0 ? n : !1, this.urlLengthLimit = (s = t.urlLengthLimit) !== null && s !== void 0 ? s : 8e3, this.retryEnabled = (i = t.retry) !== null && i !== void 0 ? i : !0, t.fetch ? this.fetch = t.fetch : this.fetch = fetch;
  }
  /**
  * If there's an error with the query, throwOnError will reject the promise by
  * throwing the error instead of returning it as part of a successful response.
  *
  * {@link https://github.com/supabase/supabase-js/issues/92}
  *
  * @category Database
  * @subcategory Using modifiers
  */
  throwOnError() {
    return this.shouldThrowOnError = !0, this;
  }
  /**
  * Strip null values from the response data. Properties with `null` values
  * will be omitted from the returned JSON objects.
  *
  * Requires PostgREST 11.2.0+.
  *
  * {@link https://docs.postgrest.org/en/stable/references/api/resource_representation.html#stripped-nulls}
  *
  * @category Database
  * @subcategory Using modifiers
  *
  * @example With `select()`
  * ```ts
  * const { data, error } = await supabase
  *   .from('characters')
  *   .select()
  *   .stripNulls()
  * ```
  *
  * @exampleSql With `select()`
  * ```sql
  * create table
  *   characters (id int8 primary key, name text, bio text);
  *
  * insert into
  *   characters (id, name, bio)
  * values
  *   (1, 'Luke', null),
  *   (2, 'Leia', 'Princess of Alderaan');
  * ```
  *
  * @exampleResponse With `select()`
  * ```json
  * {
  *   "data": [
  *     {
  *       "id": 1,
  *       "name": "Luke"
  *     },
  *     {
  *       "id": 2,
  *       "name": "Leia",
  *       "bio": "Princess of Alderaan"
  *     }
  *   ],
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  */
  stripNulls() {
    if (this.headers.get("Accept") === "text/csv") throw new Error("stripNulls() cannot be used with csv()");
    return this.shouldStripNulls = !0, this;
  }
  /**
  * Set an HTTP header on this single PostgREST request, overriding any header
  * with the same name set on the client.
  *
  * This is an advanced escape hatch for one-off needs (passing a custom
  * `Authorization` for a single query, attaching a tracing header, etc.).
  * Most callers do not need it: configure client-wide headers via the
  * `headers` option when constructing the client, and authentication via
  * Supabase Auth.
  *
  * @param name - HTTP header name
  * @param value - HTTP header value
  *
  * @category Database
  * @subcategory Using modifiers
  */
  setHeader(t, e) {
    return this.headers = new Headers(this.headers), this.headers.set(t, e), this;
  }
  /**
  * @category Database
  * @subcategory Using modifiers
  *
  * Configure retry behavior for this request.
  *
  * By default, retries are enabled for idempotent requests (GET, HEAD, OPTIONS)
  * that fail with network errors or specific HTTP status codes (503, 520).
  * Retries use exponential backoff (1s, 2s, 4s) with a maximum of 3 attempts.
  *
  * @param enabled - Whether to enable retries for this request
  *
  * @example
  * ```ts
  * // Disable retries for a specific query
  * const { data, error } = await supabase
  *   .from('users')
  *   .select()
  *   .retry(false)
  * ```
  */
  retry(t) {
    return this.retryEnabled = t, this;
  }
  then(t, e) {
    var r = this;
    if (this.schema === void 0 || (["GET", "HEAD"].includes(this.method) ? this.headers.set("Accept-Profile", this.schema) : this.headers.set("Content-Profile", this.schema)), this.method !== "GET" && this.method !== "HEAD" && this.headers.set("Content-Type", "application/json"), this.shouldStripNulls) {
      const a = this.headers.get("Accept");
      a === "application/vnd.pgrst.object+json" ? this.headers.set("Accept", "application/vnd.pgrst.object+json;nulls=stripped") : (!a || a === "application/json") && this.headers.set("Accept", "application/vnd.pgrst.array+json;nulls=stripped");
    }
    const n = this.fetch;
    let i = (async () => {
      const a = {};
      r.headers.forEach((o, c) => {
        a[c] = o;
      });
      const l = await us(n, r.url.toString(), {
        method: r.method,
        headers: a,
        body: JSON.stringify(r.body, (o, c) => typeof c == "bigint" ? c.toString() : c),
        signal: r.signal
      }, r.retryEnabled);
      return await r.processResponse(l);
    })();
    return this.shouldThrowOnError || (i = i.catch((a) => {
      var l;
      let o = "", c = "", u = "";
      const h = a == null ? void 0 : a.cause;
      if (h) {
        var f, d, m, b;
        const A = (f = h == null ? void 0 : h.message) !== null && f !== void 0 ? f : "", E = (d = h == null ? void 0 : h.code) !== null && d !== void 0 ? d : "";
        o = `${(m = a == null ? void 0 : a.name) !== null && m !== void 0 ? m : "FetchError"}: ${a == null ? void 0 : a.message}`, o += `

Caused by: ${(b = h == null ? void 0 : h.name) !== null && b !== void 0 ? b : "Error"}: ${A}`, E && (o += ` (${E})`), h != null && h.stack && (o += `
${h.stack}`);
      } else {
        var _;
        o = (_ = a == null ? void 0 : a.stack) !== null && _ !== void 0 ? _ : "";
      }
      const T = this.url.toString().length;
      return (a == null ? void 0 : a.name) === "AbortError" || (a == null ? void 0 : a.code) === "ABORT_ERR" ? (u = "", c = "Request was aborted (timeout or manual cancellation)", T > this.urlLengthLimit && (c += `. Note: Your request URL is ${T} characters, which may exceed server limits. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [many IDs])), consider using an RPC function to pass values server-side.`)) : ((h == null ? void 0 : h.name) === "HeadersOverflowError" || (h == null ? void 0 : h.code) === "UND_ERR_HEADERS_OVERFLOW") && (u = "", c = "HTTP headers exceeded server limits (typically 16KB)", T > this.urlLengthLimit && (c += `. Your request URL is ${T} characters. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [200+ IDs])), consider using an RPC function instead.`)), {
        success: !1,
        error: {
          message: `${(l = a == null ? void 0 : a.name) !== null && l !== void 0 ? l : "FetchError"}: ${a == null ? void 0 : a.message}`,
          details: o,
          hint: c,
          code: u
        },
        data: null,
        count: null,
        status: 0,
        statusText: ""
      };
    })), i.then(t, e);
  }
  /**
  * Process a fetch response and return the standardized postgrest response.
  */
  async processResponse(t) {
    var e = this;
    let r = null, n = null, s = null, i = t.status, a = t.statusText;
    if (t.ok) {
      var l, o;
      if (e.method !== "HEAD") {
        var c;
        const d = await t.text();
        if (d !== "") if (e.headers.get("Accept") === "text/csv") n = d;
        else if (e.headers.get("Accept") && (!((c = e.headers.get("Accept")) === null || c === void 0) && c.includes("application/vnd.pgrst.plan+text"))) n = d;
        else try {
          n = JSON.parse(d);
        } catch {
          if (r = { message: d }, n = null, e.shouldThrowOnError) throw new Xe({
            message: d,
            details: "",
            hint: "",
            code: ""
          });
        }
      }
      const h = (l = e.headers.get("Prefer")) === null || l === void 0 ? void 0 : l.match(/count=(exact|planned|estimated)/), f = (o = t.headers.get("content-range")) === null || o === void 0 ? void 0 : o.split("/");
      if (h && f && f.length > 1 && (s = parseInt(f[1])), e.isMaybeSingle && Array.isArray(n)) if (n.length > 1) {
        if (r = {
          code: "PGRST116",
          details: `Results contain ${n.length} rows, application/vnd.pgrst.object+json requires 1 row`,
          hint: null,
          message: "JSON object requested, multiple (or no) rows returned"
        }, n = null, s = null, i = 406, a = "Not Acceptable", e.shouldThrowOnError) {
          var u;
          throw new Xe(Ue(Ue({}, r), {}, { hint: (u = r.hint) !== null && u !== void 0 ? u : "" }));
        }
      } else n.length === 1 ? n = n[0] : n = null;
    } else {
      const h = await t.text();
      try {
        r = JSON.parse(h), Array.isArray(r) && t.status === 404 && (n = [], r = null, i = 200, a = "OK");
      } catch {
        t.status === 404 && h === "" ? (i = 204, a = "No Content") : r = { message: h };
      }
      if (r && e.shouldThrowOnError) throw new Xe(r);
    }
    return {
      success: r === null,
      error: r,
      data: n,
      count: s,
      status: i,
      statusText: a
    };
  }
  /**
  * Override the type of the returned `data`.
  *
  * @typeParam NewResult - The new result type to override with
  * @deprecated Use overrideTypes<yourType, { merge: false }>() method at the end of your call chain instead
  *
  * @category Database
  * @subcategory Using modifiers
  */
  returns() {
    return this;
  }
  /**
  * Override the type of the returned `data` field in the response.
  *
  * @typeParam NewResult - The new type to cast the response data to
  * @typeParam Options - Optional type configuration (defaults to { merge: true })
  * @typeParam Options.merge - When true, merges the new type with existing return type. When false, replaces the existing types entirely (defaults to true)
  * @example
  * ```typescript
  * // Merge with existing types (default behavior)
  * const query = supabase
  *   .from('users')
  *   .select()
  *   .overrideTypes<{ custom_field: string }>()
  *
  * // Replace existing types completely
  * const replaceQuery = supabase
  *   .from('users')
  *   .select()
  *   .overrideTypes<{ id: number; name: string }, { merge: false }>()
  * ```
  * @returns A PostgrestBuilder instance with the new type
  *
  * @category Database
  * @subcategory Using modifiers
  *
  * @example Complete Override type of successful response
  * ```ts
  * const { data } = await supabase
  *   .from('countries')
  *   .select()
  *   .overrideTypes<Array<MyType>, { merge: false }>()
  * ```
  *
  * @exampleResponse Complete Override type of successful response
  * ```ts
  * let x: typeof data // MyType[]
  * ```
  *
  * @example Complete Override type of object response
  * ```ts
  * const { data } = await supabase
  *   .from('countries')
  *   .select()
  *   .maybeSingle()
  *   .overrideTypes<MyType, { merge: false }>()
  * ```
  *
  * @exampleResponse Complete Override type of object response
  * ```ts
  * let x: typeof data // MyType | null
  * ```
  *
  * @example Partial Override type of successful response
  * ```ts
  * const { data } = await supabase
  *   .from('countries')
  *   .select()
  *   .overrideTypes<Array<{ status: "A" | "B" }>>()
  * ```
  *
  * @exampleResponse Partial Override type of successful response
  * ```ts
  * let x: typeof data // Array<CountryRowProperties & { status: "A" | "B" }>
  * ```
  *
  * @example Partial Override type of object response
  * ```ts
  * const { data } = await supabase
  *   .from('countries')
  *   .select()
  *   .maybeSingle()
  *   .overrideTypes<{ status: "A" | "B" }>()
  * ```
  *
  * @exampleResponse Partial Override type of object response
  * ```ts
  * let x: typeof data // CountryRowProperties & { status: "A" | "B" } | null
  * ```
  *
  * @example Merge vs replace existing types
  * ```typescript
  * // Merge with existing types (default behavior)
  * const query = supabase
  *   .from('users')
  *   .select()
  *   .overrideTypes<{ custom_field: string }>()
  *
  * // Replace existing types completely
  * const replaceQuery = supabase
  *   .from('users')
  *   .select()
  *   .overrideTypes<{ id: number; name: string }, { merge: false }>()
  * ```
  */
  overrideTypes() {
    return this;
  }
}, gi = class extends mi {
  throwOnError() {
    return super.throwOnError();
  }
  /**
  * Perform a SELECT on the query result.
  *
  * By default, `.insert()`, `.update()`, `.upsert()`, and `.delete()` do not
  * return modified rows. By calling this method, modified rows are returned in
  * `data`.
  *
  * @param columns - The columns to retrieve, separated by commas
  *
  * @category Database
  * @subcategory Using modifiers
  *
  * @example With `upsert()`
  * ```ts
  * const { data, error } = await supabase
  *   .from('characters')
  *   .upsert({ id: 1, name: 'Han Solo' })
  *   .select()
  * ```
  *
  * @exampleSql With `upsert()`
  * ```sql
  * create table
  *   characters (id int8 primary key, name text);
  *
  * insert into
  *   characters (id, name)
  * values
  *   (1, 'Han');
  * ```
  *
  * @exampleResponse With `upsert()`
  * ```json
  * {
  *   "data": [
  *     {
  *       "id": 1,
  *       "name": "Han Solo"
  *     }
  *   ],
  *   "status": 201,
  *   "statusText": ""
  * }
  * ```
  */
  select(t) {
    let e = !1;
    const r = (t ?? "*").split("").map((n) => /\s/.test(n) && !e ? "" : (n === '"' && (e = !e), n)).join("");
    return this.url.searchParams.set("select", r), this.headers.append("Prefer", "return=representation"), this;
  }
  /**
  * Order the query result by `column`.
  *
  * You can call this method multiple times to order by multiple columns.
  *
  * You can order referenced tables, but it only affects the ordering of the
  * parent table if you use `!inner` in the query.
  *
  * @param column - The column to order by
  * @param options - Named parameters
  * @param options.ascending - If `true`, the result will be in ascending order
  * @param options.nullsFirst - If `true`, `null`s appear first. If `false`,
  * `null`s appear last.
  * @param options.referencedTable - Set this to order a referenced table by
  * its columns
  * @param options.foreignTable - Deprecated, use `options.referencedTable`
  * instead
  *
  * @category Database
  * @subcategory Using modifiers
  *
  * @example With `select()`
  * ```ts
  * const { data, error } = await supabase
  *   .from('characters')
  *   .select('id, name')
  *   .order('id', { ascending: false })
  * ```
  *
  * @exampleSql With `select()`
  * ```sql
  * create table
  *   characters (id int8 primary key, name text);
  *
  * insert into
  *   characters (id, name)
  * values
  *   (1, 'Luke'),
  *   (2, 'Leia'),
  *   (3, 'Han');
  * ```
  *
  * @exampleResponse With `select()`
  * ```json
  * {
  *   "data": [
  *     {
  *       "id": 3,
  *       "name": "Han"
  *     },
  *     {
  *       "id": 2,
  *       "name": "Leia"
  *     },
  *     {
  *       "id": 1,
  *       "name": "Luke"
  *     }
  *   ],
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  *
  * @exampleDescription On a referenced table
  * Ordering with `referencedTable` doesn't affect the ordering of the
  * parent table.
  *
  * @example On a referenced table
  * ```ts
  *   const { data, error } = await supabase
  *     .from('orchestral_sections')
  *     .select(`
  *       name,
  *       instruments (
  *         name
  *       )
  *     `)
  *     .order('name', { referencedTable: 'instruments', ascending: false })
  *
  * ```
  *
  * @exampleSql On a referenced table
  * ```sql
  * create table
  *   orchestral_sections (id int8 primary key, name text);
  * create table
  *   instruments (
  *     id int8 primary key,
  *     section_id int8 not null references orchestral_sections,
  *     name text
  *   );
  *
  * insert into
  *   orchestral_sections (id, name)
  * values
  *   (1, 'strings'),
  *   (2, 'woodwinds');
  * insert into
  *   instruments (id, section_id, name)
  * values
  *   (1, 1, 'harp'),
  *   (2, 1, 'violin');
  * ```
  *
  * @exampleResponse On a referenced table
  * ```json
  * {
  *   "data": [
  *     {
  *       "name": "strings",
  *       "instruments": [
  *         {
  *           "name": "violin"
  *         },
  *         {
  *           "name": "harp"
  *         }
  *       ]
  *     },
  *     {
  *       "name": "woodwinds",
  *       "instruments": []
  *     }
  *   ],
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  *
  * @exampleDescription Order parent table by a referenced table
  * Ordering with `referenced_table(col)` affects the ordering of the
  * parent table.
  *
  * @example Order parent table by a referenced table
  * ```ts
  *   const { data, error } = await supabase
  *     .from('instruments')
  *     .select(`
  *       name,
  *       section:orchestral_sections (
  *         name
  *       )
  *     `)
  *     .order('section(name)', { ascending: true })
  *
  * ```
  *
  * @exampleSql Order parent table by a referenced table
  * ```sql
  * create table
  *   orchestral_sections (id int8 primary key, name text);
  * create table
  *   instruments (
  *     id int8 primary key,
  *     section_id int8 not null references orchestral_sections,
  *     name text
  *   );
  *
  * insert into
  *   orchestral_sections (id, name)
  * values
  *   (1, 'strings'),
  *   (2, 'woodwinds');
  * insert into
  *   instruments (id, section_id, name)
  * values
  *   (1, 2, 'flute'),
  *   (2, 1, 'violin');
  * ```
  *
  * @exampleResponse Order parent table by a referenced table
  * ```json
  * {
  *   "data": [
  *     {
  *       "name": "violin",
  *       "orchestral_sections": {"name": "strings"}
  *     },
  *     {
  *       "name": "flute",
  *       "orchestral_sections": {"name": "woodwinds"}
  *     }
  *   ],
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  */
  order(t, { ascending: e = !0, nullsFirst: r, foreignTable: n, referencedTable: s = n } = {}) {
    const i = s ? `${s}.order` : "order", a = this.url.searchParams.get(i);
    return this.url.searchParams.set(i, `${a ? `${a},` : ""}${t}.${e ? "asc" : "desc"}${r === void 0 ? "" : r ? ".nullsfirst" : ".nullslast"}`), this;
  }
  /**
  * Limit the query result by `rows`.
  *
  * @param rows - The maximum number of rows to return
  * @param options - Named parameters
  * @param options.referencedTable - Set this to limit rows of referenced
  * tables instead of the parent table
  * @param options.foreignTable - Deprecated, use `options.referencedTable`
  * instead
  *
  * @category Database
  * @subcategory Using modifiers
  *
  * @example With `select()`
  * ```ts
  * const { data, error } = await supabase
  *   .from('characters')
  *   .select('name')
  *   .limit(1)
  * ```
  *
  * @exampleSql With `select()`
  * ```sql
  * create table
  *   characters (id int8 primary key, name text);
  *
  * insert into
  *   characters (id, name)
  * values
  *   (1, 'Luke'),
  *   (2, 'Leia'),
  *   (3, 'Han');
  * ```
  *
  * @exampleResponse With `select()`
  * ```json
  * {
  *   "data": [
  *     {
  *       "name": "Luke"
  *     }
  *   ],
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  *
  * @example On a referenced table
  * ```ts
  * const { data, error } = await supabase
  *   .from('orchestral_sections')
  *   .select(`
  *     name,
  *     instruments (
  *       name
  *     )
  *   `)
  *   .limit(1, { referencedTable: 'instruments' })
  * ```
  *
  * @exampleSql On a referenced table
  * ```sql
  * create table
  *   orchestral_sections (id int8 primary key, name text);
  * create table
  *   instruments (
  *     id int8 primary key,
  *     section_id int8 not null references orchestral_sections,
  *     name text
  *   );
  *
  * insert into
  *   orchestral_sections (id, name)
  * values
  *   (1, 'strings');
  * insert into
  *   instruments (id, section_id, name)
  * values
  *   (1, 1, 'harp'),
  *   (2, 1, 'violin');
  * ```
  *
  * @exampleResponse On a referenced table
  * ```json
  * {
  *   "data": [
  *     {
  *       "name": "strings",
  *       "instruments": [
  *         {
  *           "name": "violin"
  *         }
  *       ]
  *     }
  *   ],
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  */
  limit(t, { foreignTable: e, referencedTable: r = e } = {}) {
    const n = typeof r > "u" ? "limit" : `${r}.limit`;
    return this.url.searchParams.set(n, `${t}`), this;
  }
  /**
  * Limit the query result by starting at an offset `from` and ending at the offset `to`.
  * Only records within this range are returned.
  * This respects the query order and if there is no order clause the range could behave unexpectedly.
  * The `from` and `to` values are 0-based and inclusive: `range(1, 3)` will include the second, third
  * and fourth rows of the query.
  *
  * @param from - The starting index from which to limit the result
  * @param to - The last index to which to limit the result
  * @param options - Named parameters
  * @param options.referencedTable - Set this to limit rows of referenced
  * tables instead of the parent table
  * @param options.foreignTable - Deprecated, use `options.referencedTable`
  * instead
  *
  * @category Database
  * @subcategory Using modifiers
  *
  * @example With `select()`
  * ```ts
  * const { data, error } = await supabase
  *   .from('characters')
  *   .select('name')
  *   .range(0, 1)
  * ```
  *
  * @exampleSql With `select()`
  * ```sql
  * create table
  *   characters (id int8 primary key, name text);
  *
  * insert into
  *   characters (id, name)
  * values
  *   (1, 'Luke'),
  *   (2, 'Leia'),
  *   (3, 'Han');
  * ```
  *
  * @exampleResponse With `select()`
  * ```json
  * {
  *   "data": [
  *     {
  *       "name": "Luke"
  *     },
  *     {
  *       "name": "Leia"
  *     }
  *   ],
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  */
  range(t, e, { foreignTable: r, referencedTable: n = r } = {}) {
    const s = typeof n > "u" ? "offset" : `${n}.offset`, i = typeof n > "u" ? "limit" : `${n}.limit`;
    return this.url.searchParams.set(s, `${t}`), this.url.searchParams.set(i, `${e - t + 1}`), this;
  }
  /**
  * Set the AbortSignal for the fetch request.
  *
  * @param signal - The AbortSignal to use for the fetch request
  *
  * @category Database
  * @subcategory Using modifiers
  *
  * @remarks
  * You can use this to set a timeout for the request.
  *
  * @exampleDescription Aborting requests in-flight
  * You can use an [`AbortController`](https://developer.mozilla.org/en-US/docs/Web/API/AbortController) to abort requests.
  * Note that `status` and `statusText` don't mean anything for aborted requests as the request wasn't fulfilled.
  *
  * @example Aborting requests in-flight
  * ```ts
  * const ac = new AbortController()
  *
  * const { data, error } = await supabase
  *   .from('very_big_table')
  *   .select()
  *   .abortSignal(ac.signal)
  *
  * // Abort the request after 100 ms
  * setTimeout(() => ac.abort(), 100)
  * ```
  *
  * @exampleResponse Aborting requests in-flight
  * ```json
  *   {
  *     "error": {
  *       "message": "AbortError: The user aborted a request.",
  *       "details": "",
  *       "hint": "The request was aborted locally via the provided AbortSignal.",
  *       "code": ""
  *     },
  *     "status": 0,
  *     "statusText": ""
  *   }
  *
  * ```
  *
  * @example Set a timeout
  * ```ts
  * const { data, error } = await supabase
  *   .from('very_big_table')
  *   .select()
  *   .abortSignal(AbortSignal.timeout(1000 /* ms *\/))
  * ```
  *
  * @exampleResponse Set a timeout
  * ```json
  *   {
  *     "error": {
  *       "message": "FetchError: The user aborted a request.",
  *       "details": "",
  *       "hint": "",
  *       "code": ""
  *     },
  *     "status": 0,
  *     "statusText": ""
  *   }
  *
  * ```
  */
  abortSignal(t) {
    return this.signal = t, this;
  }
  /**
  * Return `data` as a single object instead of an array of objects.
  *
  * Query result must be one row (e.g. using `.limit(1)`), otherwise this
  * returns an error.
  *
  * @category Database
  * @subcategory Using modifiers
  *
  * @example With `select()`
  * ```ts
  * const { data, error } = await supabase
  *   .from('characters')
  *   .select('name')
  *   .limit(1)
  *   .single()
  * ```
  *
  * @exampleSql With `select()`
  * ```sql
  * create table
  *   characters (id int8 primary key, name text);
  *
  * insert into
  *   characters (id, name)
  * values
  *   (1, 'Luke'),
  *   (2, 'Leia'),
  *   (3, 'Han');
  * ```
  *
  * @exampleResponse With `select()`
  * ```json
  * {
  *   "data": {
  *     "name": "Luke"
  *   },
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  */
  single() {
    return this.headers.set("Accept", "application/vnd.pgrst.object+json"), this;
  }
  /**
  * Return `data` as a single object instead of an array of objects.
  *
  * Query result must be zero or one row (e.g. using `.limit(1)`), otherwise
  * this returns an error.
  *
  * @category Database
  * @subcategory Using modifiers
  *
  * @example With `select()`
  * ```ts
  * const { data, error } = await supabase
  *   .from('characters')
  *   .select()
  *   .eq('name', 'Katniss')
  *   .maybeSingle()
  * ```
  *
  * @exampleSql With `select()`
  * ```sql
  * create table
  *   characters (id int8 primary key, name text);
  *
  * insert into
  *   characters (id, name)
  * values
  *   (1, 'Luke'),
  *   (2, 'Leia'),
  *   (3, 'Han');
  * ```
  *
  * @exampleResponse With `select()`
  * ```json
  * {
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  */
  maybeSingle() {
    return this.isMaybeSingle = !0, this;
  }
  /**
  * Return `data` as a string in CSV format.
  *
  * @category Database
  * @subcategory Using modifiers
  *
  * @exampleDescription Return data as CSV
  * By default, the data is returned in JSON format, but can also be returned as Comma Separated Values.
  *
  * @example Return data as CSV
  * ```ts
  * const { data, error } = await supabase
  *   .from('characters')
  *   .select()
  *   .csv()
  * ```
  *
  * @exampleSql Return data as CSV
  * ```sql
  * create table
  *   characters (id int8 primary key, name text);
  *
  * insert into
  *   characters (id, name)
  * values
  *   (1, 'Luke'),
  *   (2, 'Leia'),
  *   (3, 'Han');
  * ```
  *
  * @exampleResponse Return data as CSV
  * ```json
  * {
  *   "data": "id,name\n1,Luke\n2,Leia\n3,Han",
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  */
  csv() {
    return this.headers.set("Accept", "text/csv"), this;
  }
  /**
  * Return `data` as an object in [GeoJSON](https://geojson.org) format.
  *
  * @category Database
  * @subcategory Using modifiers
  */
  geojson() {
    return this.headers.set("Accept", "application/geo+json"), this;
  }
  /**
  * Return `data` as the EXPLAIN plan for the query.
  *
  * You need to enable the
  * [db_plan_enabled](https://supabase.com/docs/guides/database/debugging-performance#enabling-explain)
  * setting before using this method.
  *
  * @param options - Named parameters
  *
  * @param options.analyze - If `true`, the query will be executed and the
  * actual run time will be returned
  *
  * @param options.verbose - If `true`, the query identifier will be returned
  * and `data` will include the output columns of the query
  *
  * @param options.settings - If `true`, include information on configuration
  * parameters that affect query planning
  *
  * @param options.buffers - If `true`, include information on buffer usage
  *
  * @param options.wal - If `true`, include information on WAL record generation
  *
  * @param options.format - The format of the output, can be `"text"` (default)
  * or `"json"`
  *
  * @category Database
  * @subcategory Using modifiers
  *
  * @exampleDescription Get the execution plan
  * By default, the data is returned in TEXT format, but can also be returned as JSON by using the `format` parameter.
  *
  * @example Get the execution plan
  * ```ts
  * const { data, error } = await supabase
  *   .from('characters')
  *   .select()
  *   .explain()
  * ```
  *
  * @exampleSql Get the execution plan
  * ```sql
  * create table
  *   characters (id int8 primary key, name text);
  *
  * insert into
  *   characters (id, name)
  * values
  *   (1, 'Luke'),
  *   (2, 'Leia'),
  *   (3, 'Han');
  * ```
  *
  * @exampleResponse Get the execution plan
  * ```js
  * Aggregate  (cost=33.34..33.36 rows=1 width=112)
  *   ->  Limit  (cost=0.00..18.33 rows=1000 width=40)
  *         ->  Seq Scan on characters  (cost=0.00..22.00 rows=1200 width=40)
  * ```
  *
  * @exampleDescription Get the execution plan with analyze and verbose
  * By default, the data is returned in TEXT format, but can also be returned as JSON by using the `format` parameter.
  *
  * @example Get the execution plan with analyze and verbose
  * ```ts
  * const { data, error } = await supabase
  *   .from('characters')
  *   .select()
  *   .explain({analyze:true,verbose:true})
  * ```
  *
  * @exampleSql Get the execution plan with analyze and verbose
  * ```sql
  * create table
  *   characters (id int8 primary key, name text);
  *
  * insert into
  *   characters (id, name)
  * values
  *   (1, 'Luke'),
  *   (2, 'Leia'),
  *   (3, 'Han');
  * ```
  *
  * @exampleResponse Get the execution plan with analyze and verbose
  * ```js
  * Aggregate  (cost=33.34..33.36 rows=1 width=112) (actual time=0.041..0.041 rows=1 loops=1)
  *   Output: NULL::bigint, count(ROW(characters.id, characters.name)), COALESCE(json_agg(ROW(characters.id, characters.name)), '[]'::json), NULLIF(current_setting('response.headers'::text, true), ''::text), NULLIF(current_setting('response.status'::text, true), ''::text)
  *   ->  Limit  (cost=0.00..18.33 rows=1000 width=40) (actual time=0.005..0.006 rows=3 loops=1)
  *         Output: characters.id, characters.name
  *         ->  Seq Scan on public.characters  (cost=0.00..22.00 rows=1200 width=40) (actual time=0.004..0.005 rows=3 loops=1)
  *               Output: characters.id, characters.name
  * Query Identifier: -4730654291623321173
  * Planning Time: 0.407 ms
  * Execution Time: 0.119 ms
  * ```
  */
  explain({ analyze: t = !1, verbose: e = !1, settings: r = !1, buffers: n = !1, wal: s = !1, format: i = "text" } = {}) {
    var a;
    const l = [
      t ? "analyze" : null,
      e ? "verbose" : null,
      r ? "settings" : null,
      n ? "buffers" : null,
      s ? "wal" : null
    ].filter(Boolean).join("|"), o = (a = this.headers.get("Accept")) !== null && a !== void 0 ? a : "application/json";
    return this.headers.set("Accept", `application/vnd.pgrst.plan+${i}; for="${o}"; options=${l};`), i === "json" ? this : this;
  }
  /**
  * Dry-run this request: execute the query but discard the changes.
  *
  * Server-side, PostgREST runs the query inside a transaction and rolls it back
  * instead of committing. The response still contains the data that *would* have
  * been returned — `RETURNING` clauses execute and RLS, triggers, and constraints
  * are all evaluated — but no row is actually inserted, updated, or deleted.
  *
  * This affects only the single request it is chained to. The JS caller has no
  * handle on the transaction: supabase-js does not group multiple queries into
  * one transaction. For multi-statement transactional logic, use a database
  * function (`supabase.rpc(...)`).
  *
  * Sets the `Prefer: tx=rollback` header. See PostgREST's docs on transaction
  * preferences for the underlying mechanism.
  *
  * @category Database
  * @subcategory Using modifiers
  *
  * @example Validate an insert without persisting
  * ```ts
  * const { data, error } = await supabase
  *   .from('countries')
  *   .insert({ name: 'France' })
  *   .select()
  *   .rollback()
  * // `data` shows what would have been inserted; nothing is saved.
  * ```
  */
  rollback() {
    return this.headers.append("Prefer", "tx=rollback"), this;
  }
  /**
  * Override the type of the returned `data`.
  *
  * @typeParam NewResult - The new result type to override with
  * @deprecated Use overrideTypes<yourType, { merge: false }>() method at the end of your call chain instead
  *
  * @category Database
  * @subcategory Using modifiers
  *
  * @remarks
  * - Deprecated: use overrideTypes method instead
  *
  * @example Override type of successful response
  * ```ts
  * const { data } = await supabase
  *   .from('countries')
  *   .select()
  *   .returns<Array<MyType>>()
  * ```
  *
  * @exampleResponse Override type of successful response
  * ```js
  * let x: typeof data // MyType[]
  * ```
  *
  * @example Override type of object response
  * ```ts
  * const { data } = await supabase
  *   .from('countries')
  *   .select()
  *   .maybeSingle()
  *   .returns<MyType>()
  * ```
  *
  * @exampleResponse Override type of object response
  * ```js
  * let x: typeof data // MyType | null
  * ```
  */
  returns() {
    return this;
  }
  /**
  * Set the maximum number of rows that can be affected by the query.
  * Only available in PostgREST v13+ and only works with PATCH and DELETE methods.
  *
  * @param rows - The maximum number of rows that can be affected
  *
  * @category Database
  * @subcategory Using modifiers
  */
  maxAffected(t) {
    return this.headers.append("Prefer", "handling=strict"), this.headers.append("Prefer", `max-affected=${t}`), this;
  }
};
const Zr = /* @__PURE__ */ new RegExp("[,()]");
var Ke = class extends gi {
  throwOnError() {
    return super.throwOnError();
  }
  /**
  * Match only rows where `column` is equal to `value`.
  *
  * To check if the value of `column` is NULL, you should use `.is()` instead.
  *
  * @param column - The column to filter on
  * @param value - The value to filter with
  *
  * @category Database
  * @subcategory Using filters
  *
  * @example With `select()`
  * ```ts
  * const { data, error } = await supabase
  *   .from('characters')
  *   .select()
  *   .eq('name', 'Leia')
  * ```
  *
  * @exampleSql With `select()`
  * ```sql
  * create table
  *   characters (id int8 primary key, name text);
  *
  * insert into
  *   characters (id, name)
  * values
  *   (1, 'Luke'),
  *   (2, 'Leia'),
  *   (3, 'Han');
  * ```
  *
  * @exampleResponse With `select()`
  * ```json
  * {
  *   "data": [
  *     {
  *       "id": 2,
  *       "name": "Leia"
  *     }
  *   ],
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  */
  eq(t, e) {
    return this.url.searchParams.append(t, `eq.${e}`), this;
  }
  /**
  * Match only rows where `column` is not equal to `value`.
  *
  * This filter does not include rows where `column` is `NULL`. To match null
  * values, use `.is(column, null)` instead.
  *
  * @param column - The column to filter on
  * @param value - The value to filter with
  *
  * @category Database
  * @subcategory Using filters
  *
  * @example With `select()`
  * ```ts
  * const { data, error } = await supabase
  *   .from('characters')
  *   .select()
  *   .neq('name', 'Leia')
  * ```
  *
  * @exampleSql With `select()`
  * ```sql
  * create table
  *   characters (id int8 primary key, name text);
  *
  * insert into
  *   characters (id, name)
  * values
  *   (1, 'Luke'),
  *   (2, 'Leia'),
  *   (3, 'Han');
  * ```
  *
  * @exampleResponse With `select()`
  * ```json
  * {
  *   "data": [
  *     {
  *       "id": 1,
  *       "name": "Luke"
  *     },
  *     {
  *       "id": 3,
  *       "name": "Han"
  *     }
  *   ],
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  */
  neq(t, e) {
    return this.url.searchParams.append(t, `neq.${e}`), this;
  }
  gt(t, e) {
    return this.url.searchParams.append(t, `gt.${e}`), this;
  }
  gte(t, e) {
    return this.url.searchParams.append(t, `gte.${e}`), this;
  }
  lt(t, e) {
    return this.url.searchParams.append(t, `lt.${e}`), this;
  }
  lte(t, e) {
    return this.url.searchParams.append(t, `lte.${e}`), this;
  }
  like(t, e) {
    return this.url.searchParams.append(t, `like.${e}`), this;
  }
  likeAllOf(t, e) {
    return this.url.searchParams.append(t, `like(all).{${e.join(",")}}`), this;
  }
  likeAnyOf(t, e) {
    return this.url.searchParams.append(t, `like(any).{${e.join(",")}}`), this;
  }
  ilike(t, e) {
    return this.url.searchParams.append(t, `ilike.${e}`), this;
  }
  ilikeAllOf(t, e) {
    return this.url.searchParams.append(t, `ilike(all).{${e.join(",")}}`), this;
  }
  ilikeAnyOf(t, e) {
    return this.url.searchParams.append(t, `ilike(any).{${e.join(",")}}`), this;
  }
  regexMatch(t, e) {
    return this.url.searchParams.append(t, `match.${e}`), this;
  }
  regexIMatch(t, e) {
    return this.url.searchParams.append(t, `imatch.${e}`), this;
  }
  is(t, e) {
    return this.url.searchParams.append(t, `is.${e}`), this;
  }
  /**
  * Match only rows where `column` IS DISTINCT FROM `value`.
  *
  * Unlike `.neq()`, this treats `NULL` as a comparable value. Two `NULL` values
  * are considered equal (not distinct), and comparing `NULL` with any non-NULL
  * value returns true (distinct).
  *
  * @param column - The column to filter on
  * @param value - The value to filter with
  */
  isDistinct(t, e) {
    return this.url.searchParams.append(t, `isdistinct.${e}`), this;
  }
  /**
  * Match only rows where `column` is included in the `values` array.
  *
  * @param column - The column to filter on
  * @param values - The values array to filter with
  *
  * @category Database
  * @subcategory Using filters
  *
  * @example With `select()`
  * ```ts
  * const { data, error } = await supabase
  *   .from('characters')
  *   .select()
  *   .in('name', ['Leia', 'Han'])
  * ```
  *
  * @exampleSql With `select()`
  * ```sql
  * create table
  *   characters (id int8 primary key, name text);
  *
  * insert into
  *   characters (id, name)
  * values
  *   (1, 'Luke'),
  *   (2, 'Leia'),
  *   (3, 'Han');
  * ```
  *
  * @exampleResponse With `select()`
  * ```json
  * {
  *   "data": [
  *     {
  *       "id": 2,
  *       "name": "Leia"
  *     },
  *     {
  *       "id": 3,
  *       "name": "Han"
  *     }
  *   ],
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  */
  in(t, e) {
    const r = Array.from(new Set(e)).map((n) => typeof n == "string" && Zr.test(n) ? `"${n}"` : `${n}`).join(",");
    return this.url.searchParams.append(t, `in.(${r})`), this;
  }
  /**
  * Match only rows where `column` is NOT included in the `values` array.
  *
  * @param column - The column to filter on
  * @param values - The values array to filter with
  */
  notIn(t, e) {
    const r = Array.from(new Set(e)).map((n) => typeof n == "string" && Zr.test(n) ? `"${n}"` : `${n}`).join(",");
    return this.url.searchParams.append(t, `not.in.(${r})`), this;
  }
  contains(t, e) {
    return typeof e == "string" ? this.url.searchParams.append(t, `cs.${e}`) : Array.isArray(e) ? this.url.searchParams.append(t, `cs.{${e.join(",")}}`) : this.url.searchParams.append(t, `cs.${JSON.stringify(e)}`), this;
  }
  containedBy(t, e) {
    return typeof e == "string" ? this.url.searchParams.append(t, `cd.${e}`) : Array.isArray(e) ? this.url.searchParams.append(t, `cd.{${e.join(",")}}`) : this.url.searchParams.append(t, `cd.${JSON.stringify(e)}`), this;
  }
  rangeGt(t, e) {
    return this.url.searchParams.append(t, `sr.${e}`), this;
  }
  rangeGte(t, e) {
    return this.url.searchParams.append(t, `nxl.${e}`), this;
  }
  rangeLt(t, e) {
    return this.url.searchParams.append(t, `sl.${e}`), this;
  }
  rangeLte(t, e) {
    return this.url.searchParams.append(t, `nxr.${e}`), this;
  }
  rangeAdjacent(t, e) {
    return this.url.searchParams.append(t, `adj.${e}`), this;
  }
  overlaps(t, e) {
    return typeof e == "string" ? this.url.searchParams.append(t, `ov.${e}`) : this.url.searchParams.append(t, `ov.{${e.join(",")}}`), this;
  }
  textSearch(t, e, { config: r, type: n } = {}) {
    let s = "";
    n === "plain" ? s = "pl" : n === "phrase" ? s = "ph" : n === "websearch" && (s = "w");
    const i = r === void 0 ? "" : `(${r})`;
    return this.url.searchParams.append(t, `${s}fts${i}.${e}`), this;
  }
  match(t) {
    return Object.entries(t).filter(([e, r]) => r !== void 0).forEach(([e, r]) => {
      this.url.searchParams.append(e, `eq.${r}`);
    }), this;
  }
  /**
  * Match only rows which doesn't satisfy the filter.
  *
  * Unlike most filters, `opearator` and `value` are used as-is and need to
  * follow [PostgREST
  * syntax](https://postgrest.org/en/stable/api.html#operators). You also need
  * to make sure they are properly sanitized.
  *
  * @param column - The column to filter on
  * @param operator - The operator to be negated to filter with, following
  * PostgREST syntax
  * @param value - The value to filter with, following PostgREST syntax
  *
  * @category Database
  * @subcategory Using filters
  *
  * @remarks
  * not() expects you to use the raw PostgREST syntax for the filter values.
  *
  * ```ts
  * .not('id', 'in', '(5,6,7)')  // Use `()` for `in` filter
  * .not('arraycol', 'cs', '{"a","b"}')  // Use `cs` for `contains()`, `{}` for array values
  * ```
  *
  * @example With `select()`
  * ```ts
  * const { data, error } = await supabase
  *   .from('countries')
  *   .select()
  *   .not('name', 'is', null)
  * ```
  *
  * @exampleSql With `select()`
  * ```sql
  * create table
  *   countries (id int8 primary key, name text);
  *
  * insert into
  *   countries (id, name)
  * values
  *   (1, 'null'),
  *   (2, null);
  * ```
  *
  * @exampleResponse With `select()`
  * ```json
  *   {
  *     "data": [
  *       {
  *         "id": 1,
  *         "name": "null"
  *       }
  *     ],
  *     "status": 200,
  *     "statusText": "OK"
  *   }
  *
  * ```
  */
  not(t, e, r) {
    return this.url.searchParams.append(t, `not.${e}.${r}`), this;
  }
  /**
  * Match only rows which satisfy at least one of the filters.
  *
  * Unlike most filters, `filters` is used as-is and needs to follow [PostgREST
  * syntax](https://postgrest.org/en/stable/api.html#operators). You also need
  * to make sure it's properly sanitized.
  *
  * It's currently not possible to do an `.or()` filter across multiple tables.
  *
  * @param filters - The filters to use, following PostgREST syntax
  * @param options - Named parameters
  * @param options.referencedTable - Set this to filter on referenced tables
  * instead of the parent table
  * @param options.foreignTable - Deprecated, use `referencedTable` instead
  *
  * @category Database
  * @subcategory Using filters
  *
  * @remarks
  * or() expects you to use the raw PostgREST syntax for the filter names and values.
  *
  * ```ts
  * .or('id.in.(5,6,7), arraycol.cs.{"a","b"}')  // Use `()` for `in` filter, `{}` for array values and `cs` for `contains()`.
  * .or('id.in.(5,6,7), arraycol.cd.{"a","b"}')  // Use `cd` for `containedBy()`
  * ```
  *
  * @example With `select()`
  * ```ts
  * const { data, error } = await supabase
  *   .from('characters')
  *   .select('name')
  *   .or('id.eq.2,name.eq.Han')
  * ```
  *
  * @exampleSql With `select()`
  * ```sql
  * create table
  *   characters (id int8 primary key, name text);
  *
  * insert into
  *   characters (id, name)
  * values
  *   (1, 'Luke'),
  *   (2, 'Leia'),
  *   (3, 'Han');
  * ```
  *
  * @exampleResponse With `select()`
  * ```json
  * {
  *   "data": [
  *     {
  *       "name": "Leia"
  *     },
  *     {
  *       "name": "Han"
  *     }
  *   ],
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  *
  * @example Use `or` with `and`
  * ```ts
  * const { data, error } = await supabase
  *   .from('characters')
  *   .select('name')
  *   .or('id.gt.3,and(id.eq.1,name.eq.Luke)')
  * ```
  *
  * @exampleSql Use `or` with `and`
  * ```sql
  * create table
  *   characters (id int8 primary key, name text);
  *
  * insert into
  *   characters (id, name)
  * values
  *   (1, 'Luke'),
  *   (2, 'Leia'),
  *   (3, 'Han');
  * ```
  *
  * @exampleResponse Use `or` with `and`
  * ```json
  * {
  *   "data": [
  *     {
  *       "name": "Luke"
  *     }
  *   ],
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  *
  * @example Use `or` on referenced tables
  * ```ts
  * const { data, error } = await supabase
  *   .from('orchestral_sections')
  *   .select(`
  *     name,
  *     instruments!inner (
  *       name
  *     )
  *   `)
  *   .or('section_id.eq.1,name.eq.guzheng', { referencedTable: 'instruments' })
  * ```
  *
  * @exampleSql Use `or` on referenced tables
  * ```sql
  * create table
  *   orchestral_sections (id int8 primary key, name text);
  * create table
  *   instruments (
  *     id int8 primary key,
  *     section_id int8 not null references orchestral_sections,
  *     name text
  *   );
  *
  * insert into
  *   orchestral_sections (id, name)
  * values
  *   (1, 'strings'),
  *   (2, 'woodwinds');
  * insert into
  *   instruments (id, section_id, name)
  * values
  *   (1, 2, 'flute'),
  *   (2, 1, 'violin');
  * ```
  *
  * @exampleResponse Use `or` on referenced tables
  * ```json
  * {
  *   "data": [
  *     {
  *       "name": "strings",
  *       "instruments": [
  *         {
  *           "name": "violin"
  *         }
  *       ]
  *     }
  *   ],
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  */
  or(t, { foreignTable: e, referencedTable: r = e } = {}) {
    const n = r ? `${r}.or` : "or";
    return this.url.searchParams.append(n, `(${t})`), this;
  }
  filter(t, e, r) {
    return this.url.searchParams.append(t, `${e}.${r}`), this;
  }
}, yi = class {
  /**
  * Creates a query builder scoped to a Postgres table or view.
  *
  * @category Database
  *
  * @param url - The URL for the query
  * @param options - Named parameters
  * @param options.headers - Custom headers
  * @param options.schema - Postgres schema to use
  * @param options.fetch - Custom fetch implementation
  * @param options.urlLengthLimit - Maximum URL length before warning
  * @param options.retry - Enable automatic retries for transient errors (default: true)
  *
  * @example Using supabase-js (recommended)
  * ```ts
  * import { createClient } from '@supabase/supabase-js'
  *
  * const supabase = createClient('https://xyzcompany.supabase.co', 'your-publishable-key')
  * const { data, error } = await supabase.from('users').select('*')
  * ```
  *
  * @example Standalone import for bundle-sensitive environments
  * ```ts
  * import { PostgrestQueryBuilder } from '@supabase/postgrest-js'
  *
  * const query = new PostgrestQueryBuilder(
  *   new URL('https://xyzcompany.supabase.co/rest/v1/users'),
  *   { headers: { apikey: 'your-publishable-key' }, retry: true }
  * )
  * ```
  */
  constructor(t, { headers: e = {}, schema: r, fetch: n, urlLengthLimit: s = 8e3, retry: i }) {
    this.url = t, this.headers = new Headers(e), this.schema = r, this.fetch = n, this.urlLengthLimit = s, this.retry = i;
  }
  /**
  * Clone URL and headers to prevent shared state between operations.
  */
  cloneRequestState() {
    return {
      url: new URL(this.url.toString()),
      headers: new Headers(this.headers)
    };
  }
  /**
  * Perform a SELECT query on the table or view.
  *
  * @param columns - The columns to retrieve, separated by commas. Columns can be renamed when returned with `customName:columnName`
  *
  * @param options - Named parameters
  *
  * @param options.head - When set to `true`, `data` will not be returned.
  * Useful if you only need the count.
  *
  * @param options.count - Count algorithm to use to count rows in the table or view.
  *
  * `"exact"`: Exact but slow count algorithm. Performs a `COUNT(*)` under the
  * hood.
  *
  * `"planned"`: Approximated but fast count algorithm. Uses the Postgres
  * statistics under the hood.
  *
  * `"estimated"`: Uses exact count for low numbers and planned count for high
  * numbers.
  *
  * @remarks
  * When using `count` with `.range()` or `.limit()`, the returned `count` is the total number of rows
  * that match your filters, not the number of rows in the current page. Use this to build pagination UI.
  
  * - By default, Supabase projects return a maximum of 1,000 rows. This setting can be changed in your project's [API settings](/dashboard/project/_/settings/api). It's recommended that you keep it low to limit the payload size of accidental or malicious requests. You can use `range()` queries to paginate through your data.
  * - `select()` can be combined with [Filters](/docs/reference/javascript/using-filters)
  * - `select()` can be combined with [Modifiers](/docs/reference/javascript/using-modifiers)
  * - `apikey` is a reserved keyword if you're using the [Supabase Platform](/docs/guides/platform) and [should be avoided as a column name](https://github.com/supabase/supabase/issues/5465). *
  * @category Database
  *
  * @example Getting your data
  * ```js
  * const { data, error } = await supabase
  *   .from('characters')
  *   .select()
  * ```
  *
  * @exampleSql Getting your data
  * ```sql
  * create table
  *   characters (id int8 primary key, name text);
  *
  * insert into
  *   characters (id, name)
  * values
  *   (1, 'Harry'),
  *   (2, 'Frodo'),
  *   (3, 'Katniss');
  * ```
  *
  * @exampleResponse Getting your data
  * ```json
  * {
  *   "data": [
  *     {
  *       "id": 1,
  *       "name": "Harry"
  *     },
  *     {
  *       "id": 2,
  *       "name": "Frodo"
  *     },
  *     {
  *       "id": 3,
  *       "name": "Katniss"
  *     }
  *   ],
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  *
  * @exampleDescription Handling errors
  * The most useful field on a Postgres error is usually `hint` — when the database knows the fix, it puts the literal SQL there. For example, a permission-denied error (`code: '42501'`) arrives with a `hint` like `"Grant the required privileges to the current role with: GRANT SELECT ON public.characters TO anon;"`. Log the full `error` object so the hint isn't hidden behind `error.message`.
  *
  * @example Handling errors
  * ```js
  * const { data, error } = await supabase.from('characters').select()
  * if (error) {
  *   // Logs the full error: message, code, details, and hint.
  *   console.error(error)
  *   return
  * }
  * ```
  *
  * @exampleResponse Handling errors
  * ```json
  * {
  *   "error": {
  *     "code": "42501",
  *     "details": null,
  *     "hint": "Grant the required privileges to the current role with: GRANT SELECT ON public.characters TO anon;",
  *     "message": "permission denied for table characters"
  *   },
  *   "status": 401,
  *   "statusText": ""
  * }
  * ```
  *
  * @example Selecting specific columns
  * ```js
  * const { data, error } = await supabase
  *   .from('characters')
  *   .select('name')
  * ```
  *
  * @exampleSql Selecting specific columns
  * ```sql
  * create table
  *   characters (id int8 primary key, name text);
  *
  * insert into
  *   characters (id, name)
  * values
  *   (1, 'Frodo'),
  *   (2, 'Harry'),
  *   (3, 'Katniss');
  * ```
  *
  * @exampleResponse Selecting specific columns
  * ```json
  * {
  *   "data": [
  *     {
  *       "name": "Frodo"
  *     },
  *     {
  *       "name": "Harry"
  *     },
  *     {
  *       "name": "Katniss"
  *     }
  *   ],
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  *
  * @exampleDescription Query referenced tables
  * If your database has foreign key relationships, you can query related tables too.
  *
  * @example Query referenced tables
  * ```js
  * const { data, error } = await supabase
  *   .from('orchestral_sections')
  *   .select(`
  *     name,
  *     instruments (
  *       name
  *     )
  *   `)
  * ```
  *
  * @exampleSql Query referenced tables
  * ```sql
  * create table
  *   orchestral_sections (id int8 primary key, name text);
  * create table
  *   instruments (
  *     id int8 primary key,
  *     section_id int8 not null references orchestral_sections,
  *     name text
  *   );
  *
  * insert into
  *   orchestral_sections (id, name)
  * values
  *   (1, 'strings'),
  *   (2, 'woodwinds');
  * insert into
  *   instruments (id, section_id, name)
  * values
  *   (1, 2, 'flute'),
  *   (2, 1, 'violin');
  * ```
  *
  * @exampleResponse Query referenced tables
  * ```json
  * {
  *   "data": [
  *     {
  *       "name": "strings",
  *       "instruments": [
  *         {
  *           "name": "violin"
  *         }
  *       ]
  *     },
  *     {
  *       "name": "woodwinds",
  *       "instruments": [
  *         {
  *           "name": "flute"
  *         }
  *       ]
  *     }
  *   ],
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  *
  * @exampleDescription Query referenced tables with spaces in their names
  * If your table name contains spaces, you must use double quotes in the `select` statement to reference the table.
  *
  * @example Query referenced tables with spaces in their names
  * ```js
  * const { data, error } = await supabase
  *   .from('orchestral sections')
  *   .select(`
  *     name,
  *     "musical instruments" (
  *       name
  *     )
  *   `)
  * ```
  *
  * @exampleSql Query referenced tables with spaces in their names
  * ```sql
  * create table
  *   "orchestral sections" (id int8 primary key, name text);
  * create table
  *   "musical instruments" (
  *     id int8 primary key,
  *     section_id int8 not null references "orchestral sections",
  *     name text
  *   );
  *
  * insert into
  *   "orchestral sections" (id, name)
  * values
  *   (1, 'strings'),
  *   (2, 'woodwinds');
  * insert into
  *   "musical instruments" (id, section_id, name)
  * values
  *   (1, 2, 'flute'),
  *   (2, 1, 'violin');
  * ```
  *
  * @exampleResponse Query referenced tables with spaces in their names
  * ```json
  * {
  *   "data": [
  *     {
  *       "name": "strings",
  *       "musical instruments": [
  *         {
  *           "name": "violin"
  *         }
  *       ]
  *     },
  *     {
  *       "name": "woodwinds",
  *       "musical instruments": [
  *         {
  *           "name": "flute"
  *         }
  *       ]
  *     }
  *   ],
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  *
  * @exampleDescription Query referenced tables through a join table
  * If you're in a situation where your tables are **NOT** directly
  * related, but instead are joined by a _join table_, you can still use
  * the `select()` method to query the related data. The join table needs
  * to have the foreign keys as part of its composite primary key.
  *
  * @example Query referenced tables through a join table
  * ```ts
  * const { data, error } = await supabase
  *   .from('users')
  *   .select(`
  *     name,
  *     teams (
  *       name
  *     )
  *   `)
  *   
  * ```
  *
  * @exampleSql Query referenced tables through a join table
  * ```sql
  * create table
  *   users (
  *     id int8 primary key,
  *     name text
  *   );
  * create table
  *   teams (
  *     id int8 primary key,
  *     name text
  *   );
  * -- join table
  * create table
  *   users_teams (
  *     user_id int8 not null references users,
  *     team_id int8 not null references teams,
  *     -- both foreign keys must be part of a composite primary key
  *     primary key (user_id, team_id)
  *   );
  *
  * insert into
  *   users (id, name)
  * values
  *   (1, 'Kiran'),
  *   (2, 'Evan');
  * insert into
  *   teams (id, name)
  * values
  *   (1, 'Green'),
  *   (2, 'Blue');
  * insert into
  *   users_teams (user_id, team_id)
  * values
  *   (1, 1),
  *   (1, 2),
  *   (2, 2);
  * ```
  *
  * @exampleResponse Query referenced tables through a join table
  * ```json
  *   {
  *     "data": [
  *       {
  *         "name": "Kiran",
  *         "teams": [
  *           {
  *             "name": "Green"
  *           },
  *           {
  *             "name": "Blue"
  *           }
  *         ]
  *       },
  *       {
  *         "name": "Evan",
  *         "teams": [
  *           {
  *             "name": "Blue"
  *           }
  *         ]
  *       }
  *     ],
  *     "status": 200,
  *     "statusText": "OK"
  *   }
  *   
  * ```
  *
  * @exampleDescription Query the same referenced table multiple times
  * If you need to query the same referenced table twice, use the name of the
  * joined column to identify which join to use. You can also give each
  * column an alias.
  *
  * @example Query the same referenced table multiple times
  * ```ts
  * const { data, error } = await supabase
  *   .from('messages')
  *   .select(`
  *     content,
  *     from:sender_id(name),
  *     to:receiver_id(name)
  *   `)
  *
  * // To infer types, use the name of the table (in this case `users`) and
  * // the name of the foreign key constraint.
  * const { data, error } = await supabase
  *   .from('messages')
  *   .select(`
  *     content,
  *     from:users!messages_sender_id_fkey(name),
  *     to:users!messages_receiver_id_fkey(name)
  *   `)
  * ```
  *
  * @exampleSql Query the same referenced table multiple times
  * ```sql
  *  create table
  *  users (id int8 primary key, name text);
  *
  *  create table
  *    messages (
  *      sender_id int8 not null references users,
  *      receiver_id int8 not null references users,
  *      content text
  *    );
  *
  *  insert into
  *    users (id, name)
  *  values
  *    (1, 'Kiran'),
  *    (2, 'Evan');
  *
  *  insert into
  *    messages (sender_id, receiver_id, content)
  *  values
  *    (1, 2, '👋');
  *  ```
  * ```
  *
  * @exampleResponse Query the same referenced table multiple times
  * ```json
  * {
  *   "data": [
  *     {
  *       "content": "👋",
  *       "from": {
  *         "name": "Kiran"
  *       },
  *       "to": {
  *         "name": "Evan"
  *       }
  *     }
  *   ],
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  *
  * @exampleDescription Query nested foreign tables through a join table
  * You can use the result of a joined table to gather data in
  * another foreign table. With multiple references to the same foreign
  * table you must specify the column on which to conduct the join.
  *
  * @example Query nested foreign tables through a join table
  * ```ts
  *   const { data, error } = await supabase
  *     .from('games')
  *     .select(`
  *       game_id:id,
  *       away_team:teams!games_away_team_fkey (
  *         users (
  *           id,
  *           name
  *         )
  *       )
  *     `)
  *   
  * ```
  *
  * @exampleSql Query nested foreign tables through a join table
  * ```sql
  * ```sql
  * create table
  *   users (
  *     id int8 primary key,
  *     name text
  *   );
  * create table
  *   teams (
  *     id int8 primary key,
  *     name text
  *   );
  * -- join table
  * create table
  *   users_teams (
  *     user_id int8 not null references users,
  *     team_id int8 not null references teams,
  *
  *     primary key (user_id, team_id)
  *   );
  * create table
  *   games (
  *     id int8 primary key,
  *     home_team int8 not null references teams,
  *     away_team int8 not null references teams,
  *     name text
  *   );
  *
  * insert into users (id, name)
  * values
  *   (1, 'Kiran'),
  *   (2, 'Evan');
  * insert into
  *   teams (id, name)
  * values
  *   (1, 'Green'),
  *   (2, 'Blue');
  * insert into
  *   users_teams (user_id, team_id)
  * values
  *   (1, 1),
  *   (1, 2),
  *   (2, 2);
  * insert into
  *   games (id, home_team, away_team, name)
  * values
  *   (1, 1, 2, 'Green vs Blue'),
  *   (2, 2, 1, 'Blue vs Green');
  * ```
  *
  * @exampleResponse Query nested foreign tables through a join table
  * ```json
  *   {
  *     "data": [
  *       {
  *         "game_id": 1,
  *         "away_team": {
  *           "users": [
  *             {
  *               "id": 1,
  *               "name": "Kiran"
  *             },
  *             {
  *               "id": 2,
  *               "name": "Evan"
  *             }
  *           ]
  *         }
  *       },
  *       {
  *         "game_id": 2,
  *         "away_team": {
  *           "users": [
  *             {
  *               "id": 1,
  *               "name": "Kiran"
  *             }
  *           ]
  *         }
  *       }
  *     ],
  *     "status": 200,
  *     "statusText": "OK"
  *   }
  *   
  * ```
  *
  * @exampleDescription Filtering through referenced tables
  * If the filter on a referenced table's column is not satisfied, the referenced
  * table returns `[]` or `null` but the parent table is not filtered out.
  * If you want to filter out the parent table rows, use the `!inner` hint
  *
  * @example Filtering through referenced tables
  * ```ts
  * const { data, error } = await supabase
  *   .from('instruments')
  *   .select('name, orchestral_sections(*)')
  *   .eq('orchestral_sections.name', 'percussion')
  * ```
  *
  * @exampleSql Filtering through referenced tables
  * ```sql
  * create table
  *   orchestral_sections (id int8 primary key, name text);
  * create table
  *   instruments (
  *     id int8 primary key,
  *     section_id int8 not null references orchestral_sections,
  *     name text
  *   );
  *
  * insert into
  *   orchestral_sections (id, name)
  * values
  *   (1, 'strings'),
  *   (2, 'woodwinds');
  * insert into
  *   instruments (id, section_id, name)
  * values
  *   (1, 2, 'flute'),
  *   (2, 1, 'violin');
  * ```
  *
  * @exampleResponse Filtering through referenced tables
  * ```json
  * {
  *   "data": [
  *     {
  *       "name": "flute",
  *       "orchestral_sections": null
  *     },
  *     {
  *       "name": "violin",
  *       "orchestral_sections": null
  *     }
  *   ],
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  *
  * @exampleDescription Querying referenced table with count
  * You can get the number of rows in a related table by using the
  * **count** property.
  *
  * @example Querying referenced table with count
  * ```ts
  * const { data, error } = await supabase
  *   .from('orchestral_sections')
  *   .select(`*, instruments(count)`)
  * ```
  *
  * @exampleSql Querying referenced table with count
  * ```sql
  * create table orchestral_sections (
  *   "id" "uuid" primary key default "extensions"."uuid_generate_v4"() not null,
  *   "name" text
  * );
  *
  * create table characters (
  *   "id" "uuid" primary key default "extensions"."uuid_generate_v4"() not null,
  *   "name" text,
  *   "section_id" "uuid" references public.orchestral_sections on delete cascade
  * );
  *
  * with section as (
  *   insert into orchestral_sections (name)
  *   values ('strings') returning id
  * )
  * insert into instruments (name, section_id) values
  * ('violin', (select id from section)),
  * ('viola', (select id from section)),
  * ('cello', (select id from section)),
  * ('double bass', (select id from section));
  * ```
  *
  * @exampleResponse Querying referenced table with count
  * ```json
  * [
  *   {
  *     "id": "693694e7-d993-4360-a6d7-6294e325d9b6",
  *     "name": "strings",
  *     "instruments": [
  *       {
  *         "count": 4
  *       }
  *     ]
  *   }
  * ]
  * ```
  *
  * @exampleDescription Querying with count option
  * You can get the number of rows by using the
  * [count](/docs/reference/javascript/select#parameters) option.
  *
  * @example Querying with count option
  * ```ts
  * const { count, error } = await supabase
  *   .from('characters')
  *   .select('*', { count: 'exact', head: true })
  * ```
  *
  * @exampleSql Querying with count option
  * ```sql
  * create table
  *   characters (id int8 primary key, name text);
  *
  * insert into
  *   characters (id, name)
  * values
  *   (1, 'Luke'),
  *   (2, 'Leia'),
  *   (3, 'Han');
  * ```
  *
  * @exampleResponse Querying with count option
  * ```json
  * {
  *   "count": 3,
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  *
  * @exampleDescription Querying JSON data
  * You can select and filter data inside of
  * [JSON](/docs/guides/database/json) columns. Postgres offers some
  * [operators](/docs/guides/database/json#query-the-jsonb-data) for
  * querying JSON data.
  *
  * @example Querying JSON data
  * ```ts
  * const { data, error } = await supabase
  *   .from('users')
  *   .select(`
  *     id, name,
  *     address->city
  *   `)
  * ```
  *
  * @exampleSql Querying JSON data
  * ```sql
  * create table
  *   users (
  *     id int8 primary key,
  *     name text,
  *     address jsonb
  *   );
  *
  * insert into
  *   users (id, name, address)
  * values
  *   (1, 'Frodo', '{"city":"Hobbiton"}');
  * ```
  *
  * @exampleResponse Querying JSON data
  * ```json
  * {
  *   "data": [
  *     {
  *       "id": 1,
  *       "name": "Frodo",
  *       "city": "Hobbiton"
  *     }
  *   ],
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  *
  * @exampleDescription Querying referenced table with inner join
  * If you don't want to return the referenced table contents, you can leave the parenthesis empty.
  * Like `.select('name, orchestral_sections!inner()')`.
  *
  * @example Querying referenced table with inner join
  * ```ts
  * const { data, error } = await supabase
  *   .from('instruments')
  *   .select('name, orchestral_sections!inner(name)')
  *   .eq('orchestral_sections.name', 'woodwinds')
  *   .limit(1)
  * ```
  *
  * @exampleSql Querying referenced table with inner join
  * ```sql
  * create table orchestral_sections (
  *   "id" "uuid" primary key default "extensions"."uuid_generate_v4"() not null,
  *   "name" text
  * );
  *
  * create table instruments (
  *   "id" "uuid" primary key default "extensions"."uuid_generate_v4"() not null,
  *   "name" text,
  *   "section_id" "uuid" references public.orchestral_sections on delete cascade
  * );
  *
  * with section as (
  *   insert into orchestral_sections (name)
  *   values ('woodwinds') returning id
  * )
  * insert into instruments (name, section_id) values
  * ('flute', (select id from section)),
  * ('clarinet', (select id from section)),
  * ('bassoon', (select id from section)),
  * ('piccolo', (select id from section));
  * ```
  *
  * @exampleResponse Querying referenced table with inner join
  * ```json
  * {
  *   "data": [
  *     {
  *       "name": "flute",
  *       "orchestral_sections": {"name": "woodwinds"}
  *     }
  *   ],
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  *
  * @exampleDescription Switching schemas per query
  * In addition to setting the schema during initialization, you can also switch schemas on a per-query basis.
  * Make sure you've set up your [database privileges and API settings](/docs/guides/api/using-custom-schemas).
  *
  * @example Switching schemas per query
  * ```ts
  * const { data, error } = await supabase
  *   .schema('myschema')
  *   .from('mytable')
  *   .select()
  * ```
  *
  * @exampleSql Switching schemas per query
  * ```sql
  * create schema myschema;
  *
  * create table myschema.mytable (
  *   id uuid primary key default gen_random_uuid(),
  *   data text
  * );
  *
  * insert into myschema.mytable (data) values ('mydata');
  * ```
  *
  * @exampleResponse Switching schemas per query
  * ```json
  * {
  *   "data": [
  *     {
  *       "id": "4162e008-27b0-4c0f-82dc-ccaeee9a624d",
  *       "data": "mydata"
  *     }
  *   ],
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  */
  select(t, e) {
    const { head: r = !1, count: n } = e ?? {}, s = r ? "HEAD" : "GET";
    let i = !1;
    const a = (t ?? "*").split("").map((c) => /\s/.test(c) && !i ? "" : (c === '"' && (i = !i), c)).join(""), { url: l, headers: o } = this.cloneRequestState();
    return l.searchParams.set("select", a), n && o.append("Prefer", `count=${n}`), new Ke({
      method: s,
      url: l,
      headers: o,
      schema: this.schema,
      fetch: this.fetch,
      urlLengthLimit: this.urlLengthLimit,
      retry: this.retry
    });
  }
  /**
  * Perform an INSERT into the table or view.
  *
  * By default, inserted rows are not returned. To return it, chain the call
  * with `.select()`.
  *
  * @param values - The values to insert. Pass an object to insert a single row
  * or an array to insert multiple rows.
  *
  * @param options - Named parameters
  *
  * @param options.count - Count algorithm to use to count inserted rows.
  *
  * `"exact"`: Exact but slow count algorithm. Performs a `COUNT(*)` under the
  * hood.
  *
  * `"planned"`: Approximated but fast count algorithm. Uses the Postgres
  * statistics under the hood.
  *
  * `"estimated"`: Uses exact count for low numbers and planned count for high
  * numbers.
  *
  * @param options.defaultToNull - Make missing fields default to `null`.
  * Otherwise, use the default value for the column. Only applies for bulk
  * inserts.
  *
  * @category Database
  *
  * @example Create a record
  * ```ts
  * const { error } = await supabase
  *   .from('countries')
  *   .insert({ id: 1, name: 'Mordor' })
  * ```
  *
  * @exampleSql Create a record
  * ```sql
  * create table
  *   countries (id int8 primary key, name text);
  * ```
  *
  * @exampleResponse Create a record
  * ```json
  * {
  *   "status": 201,
  *   "statusText": ""
  * }
  * ```
  *
  * @exampleDescription Handling errors
  * `error.hint` from Postgres often contains the actionable fix (e.g. `"Grant the required privileges to the current role with: GRANT INSERT ON public.countries TO anon;"` for a `42501` permission-denied error). Log the full `error` object so it isn't hidden behind `error.message`.
  *
  * @example Handling errors
  * ```js
  * const { error } = await supabase.from('countries').insert({ id: 1, name: 'Mordor' })
  * if (error) console.error(error)
  * ```
  *
  * @example Create a record and return it
  * ```ts
  * const { data, error } = await supabase
  *   .from('countries')
  *   .insert({ id: 1, name: 'Mordor' })
  *   .select()
  * ```
  *
  * @exampleSql Create a record and return it
  * ```sql
  * create table
  *   countries (id int8 primary key, name text);
  * ```
  *
  * @exampleResponse Create a record and return it
  * ```json
  * {
  *   "data": [
  *     {
  *       "id": 1,
  *       "name": "Mordor"
  *     }
  *   ],
  *   "status": 201,
  *   "statusText": ""
  * }
  * ```
  *
  * @exampleDescription Bulk create
  * A bulk create operation is handled in a single transaction.
  * If any of the inserts fail, none of the rows are inserted.
  *
  * @example Bulk create
  * ```ts
  * const { error } = await supabase
  *   .from('countries')
  *   .insert([
  *     { id: 1, name: 'Mordor' },
  *     { id: 1, name: 'The Shire' },
  *   ])
  * ```
  *
  * @exampleSql Bulk create
  * ```sql
  * create table
  *   countries (id int8 primary key, name text);
  * ```
  *
  * @exampleResponse Bulk create
  * ```json
  * {
  *   "error": {
  *     "code": "23505",
  *     "details": "Key (id)=(1) already exists.",
  *     "hint": null,
  *     "message": "duplicate key value violates unique constraint \"countries_pkey\""
  *   },
  *   "status": 409,
  *   "statusText": ""
  * }
  * ```
  */
  insert(t, { count: e, defaultToNull: r = !0 } = {}) {
    var n;
    const s = "POST", { url: i, headers: a } = this.cloneRequestState();
    if (e && a.append("Prefer", `count=${e}`), r || a.append("Prefer", "missing=default"), Array.isArray(t)) {
      const l = t.reduce((o, c) => o.concat(Object.keys(c)), []);
      if (l.length > 0) {
        const o = [...new Set(l)].map((c) => `"${c}"`);
        i.searchParams.set("columns", o.join(","));
      }
    }
    return new Ke({
      method: s,
      url: i,
      headers: a,
      schema: this.schema,
      body: t,
      fetch: (n = this.fetch) !== null && n !== void 0 ? n : fetch,
      urlLengthLimit: this.urlLengthLimit,
      retry: this.retry
    });
  }
  /**
  * Perform an UPSERT on the table or view. Depending on the column(s) passed
  * to `onConflict`, `.upsert()` allows you to perform the equivalent of
  * `.insert()` if a row with the corresponding `onConflict` columns doesn't
  * exist, or if it does exist, perform an alternative action depending on
  * `ignoreDuplicates`.
  *
  * By default, upserted rows are not returned. To return it, chain the call
  * with `.select()`.
  *
  * @param values - The values to upsert with. Pass an object to upsert a
  * single row or an array to upsert multiple rows.
  *
  * @param options - Named parameters
  *
  * @param options.onConflict - Comma-separated UNIQUE column(s) to specify how
  * duplicate rows are determined. Two rows are duplicates if all the
  * `onConflict` columns are equal.
  *
  * @param options.ignoreDuplicates - If `true`, duplicate rows are ignored. If
  * `false`, duplicate rows are merged with existing rows.
  *
  * @param options.count - Count algorithm to use to count upserted rows.
  *
  * `"exact"`: Exact but slow count algorithm. Performs a `COUNT(*)` under the
  * hood.
  *
  * `"planned"`: Approximated but fast count algorithm. Uses the Postgres
  * statistics under the hood.
  *
  * `"estimated"`: Uses exact count for low numbers and planned count for high
  * numbers.
  *
  * @param options.defaultToNull - Make missing fields default to `null`.
  * Otherwise, use the default value for the column. This only applies when
  * inserting new rows, not when merging with existing rows under
  * `ignoreDuplicates: false`. This also only applies when doing bulk upserts.
  *
  * @example Upsert a single row using a unique key
  * ```ts
  * // Upserting a single row, overwriting based on the 'username' unique column
  * const { data, error } = await supabase
  *   .from('users')
  *   .upsert({ username: 'supabot' }, { onConflict: 'username' })
  *
  * // Example response:
  * // {
  * //   data: [
  * //     { id: 4, message: 'bar', username: 'supabot' }
  * //   ],
  * //   error: null
  * // }
  * ```
  *
  * @example Upsert with conflict resolution and exact row counting
  * ```ts
  * // Upserting and returning exact count
  * const { data, error, count } = await supabase
  *   .from('users')
  *   .upsert(
  *     {
  *       id: 3,
  *       message: 'foo',
  *       username: 'supabot'
  *     },
  *     {
  *       onConflict: 'username',
  *       count: 'exact'
  *     }
  *   )
  *
  * // Example response:
  * // {
  * //   data: [
  * //     {
  * //       id: 42,
  * //       handle: "saoirse",
  * //       display_name: "Saoirse"
  * //     }
  * //   ],
  * //   count: 1,
  * //   error: null
  * // }
  * ```
  *
  * @category Database
  *
  * @remarks
  * - Primary keys must be included in `values` to use upsert.
  *
  * @example Upsert your data
  * ```ts
  * const { data, error } = await supabase
  *   .from('instruments')
  *   .upsert({ id: 1, name: 'piano' })
  *   .select()
  * ```
  *
  * @exampleSql Upsert your data
  * ```sql
  * create table
  *   instruments (id int8 primary key, name text);
  *
  * insert into
  *   instruments (id, name)
  * values
  *   (1, 'harpsichord');
  * ```
  *
  * @exampleResponse Upsert your data
  * ```json
  * {
  *   "data": [
  *     {
  *       "id": 1,
  *       "name": "piano"
  *     }
  *   ],
  *   "status": 201,
  *   "statusText": ""
  * }
  * ```
  *
  * @exampleDescription Handling errors
  * `error.hint` from Postgres often contains the actionable fix (e.g. `"Grant the required privileges to the current role with: GRANT INSERT, UPDATE ON public.instruments TO anon;"` for a `42501` permission-denied error). Log the full `error` object so it isn't hidden behind `error.message`.
  *
  * @example Handling errors
  * ```js
  * const { data, error } = await supabase.from('instruments').upsert({ id: 1, name: 'piano' }).select()
  * if (error) console.error(error)
  * ```
  *
  * @example Bulk Upsert your data
  * ```ts
  * const { data, error } = await supabase
  *   .from('instruments')
  *   .upsert([
  *     { id: 1, name: 'piano' },
  *     { id: 2, name: 'harp' },
  *   ])
  *   .select()
  * ```
  *
  * @exampleSql Bulk Upsert your data
  * ```sql
  * create table
  *   instruments (id int8 primary key, name text);
  *
  * insert into
  *   instruments (id, name)
  * values
  *   (1, 'harpsichord');
  * ```
  *
  * @exampleResponse Bulk Upsert your data
  * ```json
  * {
  *   "data": [
  *     {
  *       "id": 1,
  *       "name": "piano"
  *     },
  *     {
  *       "id": 2,
  *       "name": "harp"
  *     }
  *   ],
  *   "status": 201,
  *   "statusText": ""
  * }
  * ```
  *
  * @exampleDescription Upserting into tables with constraints
  * In the following query, `upsert()` implicitly uses the `id`
  * (primary key) column to determine conflicts. If there is no existing
  * row with the same `id`, `upsert()` inserts a new row, which
  * will fail in this case as there is already a row with `handle` `"saoirse"`.
  * Using the `onConflict` option, you can instruct `upsert()` to use
  * another column with a unique constraint to determine conflicts.
  *
  * @example Upserting into tables with constraints
  * ```ts
  * const { data, error } = await supabase
  *   .from('users')
  *   .upsert({ id: 42, handle: 'saoirse', display_name: 'Saoirse' })
  *   .select()
  * ```
  *
  * @exampleSql Upserting into tables with constraints
  * ```sql
  * create table
  *   users (
  *     id int8 generated by default as identity primary key,
  *     handle text not null unique,
  *     display_name text
  *   );
  *
  * insert into
  *   users (id, handle, display_name)
  * values
  *   (1, 'saoirse', null);
  * ```
  *
  * @exampleResponse Upserting into tables with constraints
  * ```json
  * {
  *   "error": {
  *     "code": "23505",
  *     "details": "Key (handle)=(saoirse) already exists.",
  *     "hint": null,
  *     "message": "duplicate key value violates unique constraint \"users_handle_key\""
  *   },
  *   "status": 409,
  *   "statusText": ""
  * }
  * ```
  */
  upsert(t, { onConflict: e, ignoreDuplicates: r = !1, count: n, defaultToNull: s = !0 } = {}) {
    var i;
    const a = "POST", { url: l, headers: o } = this.cloneRequestState();
    if (o.append("Prefer", `resolution=${r ? "ignore" : "merge"}-duplicates`), e !== void 0 && l.searchParams.set("on_conflict", e), n && o.append("Prefer", `count=${n}`), s || o.append("Prefer", "missing=default"), Array.isArray(t)) {
      const c = t.reduce((u, h) => u.concat(Object.keys(h)), []);
      if (c.length > 0) {
        const u = [...new Set(c)].map((h) => `"${h}"`);
        l.searchParams.set("columns", u.join(","));
      }
    }
    return new Ke({
      method: a,
      url: l,
      headers: o,
      schema: this.schema,
      body: t,
      fetch: (i = this.fetch) !== null && i !== void 0 ? i : fetch,
      urlLengthLimit: this.urlLengthLimit,
      retry: this.retry
    });
  }
  /**
  * Perform an UPDATE on the table or view.
  *
  * By default, updated rows are not returned. To return it, chain the call
  * with `.select()` after filters.
  *
  * @param values - The values to update with
  *
  * @param options - Named parameters
  *
  * @param options.count - Count algorithm to use to count updated rows.
  *
  * `"exact"`: Exact but slow count algorithm. Performs a `COUNT(*)` under the
  * hood.
  *
  * `"planned"`: Approximated but fast count algorithm. Uses the Postgres
  * statistics under the hood.
  *
  * `"estimated"`: Uses exact count for low numbers and planned count for high
  * numbers.
  *
  * @category Database
  *
  * @remarks
  * - `update()` should always be combined with [Filters](/docs/reference/javascript/using-filters) to target the item(s) you wish to update.
  *
  * @example Updating your data
  * ```ts
  * const { error } = await supabase
  *   .from('instruments')
  *   .update({ name: 'piano' })
  *   .eq('id', 1)
  * ```
  *
  * @exampleSql Updating your data
  * ```sql
  * create table
  *   instruments (id int8 primary key, name text);
  *
  * insert into
  *   instruments (id, name)
  * values
  *   (1, 'harpsichord');
  * ```
  *
  * @exampleResponse Updating your data
  * ```json
  * {
  *   "status": 204,
  *   "statusText": ""
  * }
  * ```
  *
  * @exampleDescription Handling errors
  * `error.hint` from Postgres often contains the actionable fix (e.g. `"Grant the required privileges to the current role with: GRANT UPDATE ON public.instruments TO anon;"` for a `42501` permission-denied error). Log the full `error` object so it isn't hidden behind `error.message`.
  *
  * @example Handling errors
  * ```js
  * const { error } = await supabase.from('instruments').update({ name: 'piano' }).eq('id', 1)
  * if (error) console.error(error)
  * ```
  *
  * @example Update a record and return it
  * ```ts
  * const { data, error } = await supabase
  *   .from('instruments')
  *   .update({ name: 'piano' })
  *   .eq('id', 1)
  *   .select()
  * ```
  *
  * @exampleSql Update a record and return it
  * ```sql
  * create table
  *   instruments (id int8 primary key, name text);
  *
  * insert into
  *   instruments (id, name)
  * values
  *   (1, 'harpsichord');
  * ```
  *
  * @exampleResponse Update a record and return it
  * ```json
  * {
  *   "data": [
  *     {
  *       "id": 1,
  *       "name": "piano"
  *     }
  *   ],
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  *
  * @exampleDescription Updating JSON data
  * Postgres offers some
  * [operators](/docs/guides/database/json#query-the-jsonb-data) for
  * working with JSON data. Currently, it is only possible to update the entire JSON document.
  *
  * @example Updating JSON data
  * ```ts
  * const { data, error } = await supabase
  *   .from('users')
  *   .update({
  *     address: {
  *       street: 'Melrose Place',
  *       postcode: 90210
  *     }
  *   })
  *   .eq('address->postcode', 90210)
  *   .select()
  * ```
  *
  * @exampleSql Updating JSON data
  * ```sql
  * create table
  *   users (
  *     id int8 primary key,
  *     name text,
  *     address jsonb
  *   );
  *
  * insert into
  *   users (id, name, address)
  * values
  *   (1, 'Michael', '{ "postcode": 90210 }');
  * ```
  *
  * @exampleResponse Updating JSON data
  * ```json
  * {
  *   "data": [
  *     {
  *       "id": 1,
  *       "name": "Michael",
  *       "address": {
  *         "street": "Melrose Place",
  *         "postcode": 90210
  *       }
  *     }
  *   ],
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  */
  update(t, { count: e } = {}) {
    var r;
    const n = "PATCH", { url: s, headers: i } = this.cloneRequestState();
    return e && i.append("Prefer", `count=${e}`), new Ke({
      method: n,
      url: s,
      headers: i,
      schema: this.schema,
      body: t,
      fetch: (r = this.fetch) !== null && r !== void 0 ? r : fetch,
      urlLengthLimit: this.urlLengthLimit,
      retry: this.retry
    });
  }
  /**
  * Perform a DELETE on the table or view.
  *
  * By default, deleted rows are not returned. To return it, chain the call
  * with `.select()` after filters.
  *
  * @param options - Named parameters
  *
  * @param options.count - Count algorithm to use to count deleted rows.
  *
  * `"exact"`: Exact but slow count algorithm. Performs a `COUNT(*)` under the
  * hood.
  *
  * `"planned"`: Approximated but fast count algorithm. Uses the Postgres
  * statistics under the hood.
  *
  * `"estimated"`: Uses exact count for low numbers and planned count for high
  * numbers.
  *
  * @category Database
  *
  * @remarks
  * - `delete()` should always be combined with [filters](/docs/reference/javascript/using-filters) to target the item(s) you wish to delete.
  * - If you use `delete()` with filters and you have
  *   [RLS](/docs/learn/auth-deep-dive/auth-row-level-security) enabled, only
  *   rows visible through `SELECT` policies are deleted. Note that by default
  *   no rows are visible, so you need at least one `SELECT`/`ALL` policy that
  *   makes the rows visible.
  * - When using `delete().in()`, specify an array of values to target multiple rows with a single query. This is particularly useful for batch deleting entries that share common criteria, such as deleting users by their IDs. Ensure that the array you provide accurately represents all records you intend to delete to avoid unintended data removal.
  *
  * @example Delete a single record
  * ```ts
  * const response = await supabase
  *   .from('countries')
  *   .delete()
  *   .eq('id', 1)
  * ```
  *
  * @exampleSql Delete a single record
  * ```sql
  * create table
  *   countries (id int8 primary key, name text);
  *
  * insert into
  *   countries (id, name)
  * values
  *   (1, 'Mordor');
  * ```
  *
  * @exampleResponse Delete a single record
  * ```json
  * {
  *   "status": 204,
  *   "statusText": ""
  * }
  * ```
  *
  * @exampleDescription Handling errors
  * `error.hint` from Postgres often contains the actionable fix (e.g. `"Grant the required privileges to the current role with: GRANT DELETE ON public.countries TO anon;"` for a `42501` permission-denied error). Log the full `error` object so it isn't hidden behind `error.message`.
  *
  * @example Handling errors
  * ```js
  * const { error } = await supabase.from('countries').delete().eq('id', 1)
  * if (error) console.error(error)
  * ```
  *
  * @example Delete a record and return it
  * ```ts
  * const { data, error } = await supabase
  *   .from('countries')
  *   .delete()
  *   .eq('id', 1)
  *   .select()
  * ```
  *
  * @exampleSql Delete a record and return it
  * ```sql
  * create table
  *   countries (id int8 primary key, name text);
  *
  * insert into
  *   countries (id, name)
  * values
  *   (1, 'Mordor');
  * ```
  *
  * @exampleResponse Delete a record and return it
  * ```json
  * {
  *   "data": [
  *     {
  *       "id": 1,
  *       "name": "Mordor"
  *     }
  *   ],
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  *
  * @example Delete multiple records
  * ```ts
  * const response = await supabase
  *   .from('countries')
  *   .delete()
  *   .in('id', [1, 2, 3])
  * ```
  *
  * @exampleSql Delete multiple records
  * ```sql
  * create table
  *   countries (id int8 primary key, name text);
  *
  * insert into
  *   countries (id, name)
  * values
  *   (1, 'Rohan'), (2, 'The Shire'), (3, 'Mordor');
  * ```
  *
  * @exampleResponse Delete multiple records
  * ```json
  * {
  *   "status": 204,
  *   "statusText": ""
  * }
  * ```
  */
  delete({ count: t } = {}) {
    var e;
    const r = "DELETE", { url: n, headers: s } = this.cloneRequestState();
    return t && s.append("Prefer", `count=${t}`), new Ke({
      method: r,
      url: n,
      headers: s,
      schema: this.schema,
      fetch: (e = this.fetch) !== null && e !== void 0 ? e : fetch,
      urlLengthLimit: this.urlLengthLimit,
      retry: this.retry
    });
  }
};
function bi(t, e) {
  try {
    const a = JSON.parse(t);
    if (a && typeof a == "object" && !Array.isArray(a)) {
      var r, n, s, i;
      return new Xe({
        message: String((r = a.message) !== null && r !== void 0 ? r : t),
        details: (n = a.details) !== null && n !== void 0 ? n : "",
        hint: (s = a.hint) !== null && s !== void 0 ? s : "",
        code: (i = a.code) !== null && i !== void 0 ? i : ""
      });
    }
  } catch {
  }
  return new Xe({
    message: t || e,
    details: "",
    hint: "",
    code: ""
  });
}
function Qr(t, e, r) {
  var n;
  const s = t;
  return {
    success: !1,
    error: new Xe({
      message: `${(n = s == null ? void 0 : s.name) !== null && n !== void 0 ? n : "FetchError"}: ${s == null ? void 0 : s.message}`,
      details: "",
      hint: "",
      code: ""
    }),
    data: null,
    count: null,
    status: e,
    statusText: r
  };
}
var vi = class hs {
  /**
  * Creates a PostgREST client.
  *
  * @param url - URL of the PostgREST endpoint
  * @param options - Named parameters
  * @param options.headers - Custom headers
  * @param options.schema - Postgres schema to switch to
  * @param options.fetch - Custom fetch
  * @param options.timeout - Optional timeout in milliseconds for all requests. When set, requests will automatically abort after this duration to prevent indefinite hangs.
  * @param options.urlLengthLimit - Maximum URL length in characters before warnings/errors are triggered. Defaults to 8000.
  * @param options.retry - Enable or disable automatic retries for transient errors.
  *   When enabled, idempotent requests (GET, HEAD, OPTIONS) that fail with network
  *   errors or HTTP 503/520 responses will be automatically retried up to 3 times
  *   with exponential backoff (1s, 2s, 4s). Defaults to `true`.
  * @example Using supabase-js (recommended)
  * ```ts
  * import { createClient } from '@supabase/supabase-js'
  *
  * const supabase = createClient('https://xyzcompany.supabase.co', 'your-publishable-key')
  * const { data, error } = await supabase.from('profiles').select('*')
  * ```
  *
  * @category Database
  *
  * @remarks
  * - A `timeout` option (in milliseconds) can be set to automatically abort requests that take too long.
  * - A `urlLengthLimit` option (default: 8000) can be set to control when URL length warnings are included in error messages for aborted requests.
  *
  * @example Standalone import for bundle-sensitive environments
  * ```ts
  * import { PostgrestClient } from '@supabase/postgrest-js'
  *
  * const postgrest = new PostgrestClient('https://xyzcompany.supabase.co/rest/v1', {
  *   headers: { apikey: 'your-publishable-key' },
  *   schema: 'public',
  *   timeout: 30000, // 30 second timeout
  * })
  * ```
  */
  constructor(e, { headers: r = {}, schema: n, fetch: s, timeout: i, urlLengthLimit: a = 8e3, retry: l } = {}) {
    this.url = e, this.headers = new Headers(r), this.schemaName = n, this.urlLengthLimit = a;
    const o = s ?? globalThis.fetch;
    i !== void 0 && i > 0 ? this.fetch = (c, u) => {
      const h = new AbortController(), f = setTimeout(() => h.abort(), i), d = u == null ? void 0 : u.signal;
      if (d) {
        if (d.aborted)
          return clearTimeout(f), o(c, u);
        const m = () => {
          clearTimeout(f), h.abort();
        };
        return d.addEventListener("abort", m, { once: !0 }), o(c, Ue(Ue({}, u), {}, { signal: h.signal })).finally(() => {
          clearTimeout(f), d.removeEventListener("abort", m);
        });
      }
      return o(c, Ue(Ue({}, u), {}, { signal: h.signal })).finally(() => clearTimeout(f));
    } : this.fetch = o, this.retry = l;
  }
  from(e) {
    if (!e || typeof e != "string" || e.trim() === "") throw new Error("Invalid relation name: relation must be a non-empty string.");
    return new yi(new URL(`${this.url}/${e}`), {
      headers: new Headers(this.headers),
      schema: this.schemaName,
      fetch: this.fetch,
      urlLengthLimit: this.urlLengthLimit,
      retry: this.retry
    });
  }
  /**
  * Select a schema to query or perform an function (rpc) call.
  *
  * The schema needs to be on the list of exposed schemas inside Supabase.
  *
  * @param schema - The schema to query
  *
  * @category Database
  */
  schema(e) {
    return new hs(this.url, {
      headers: this.headers,
      schema: e,
      fetch: this.fetch,
      urlLengthLimit: this.urlLengthLimit,
      retry: this.retry
    });
  }
  /**
  * Fetch the OpenAPI description PostgREST publishes for this client's schema.
  *
  * The document lists only the tables, views and functions the caller's role
  * holds privileges on; PostgREST applies that filtering server-side. The
  * schema is the one this client was created with, so call `.schema()` first
  * to describe a different one. Transient failures are retried according to
  * the client's `retry` option, like any other idempotent request.
  *
  * @example
  * ```ts
  * const { data, error } = await supabase.getOpenApiSpec()
  * ```
  *
  * @example Describe a schema other than the client default
  * ```ts
  * const { data, error } = await supabase.schema('billing').getOpenApiSpec()
  * ```
  *
  * @category Database
  */
  async getOpenApiSpec() {
    var e = this, r;
    const n = new Headers(e.headers);
    n.set("Accept", "application/openapi+json"), e.schemaName && n.set("Accept-Profile", e.schemaName);
    const s = {};
    n.forEach((c, u) => {
      s[u] = c;
    });
    const i = (r = e.fetch) !== null && r !== void 0 ? r : globalThis.fetch;
    let a;
    try {
      var l;
      a = await us(i, `${e.url}/`, {
        method: "GET",
        headers: s
      }, (l = e.retry) !== null && l !== void 0 ? l : !0);
    } catch (c) {
      return Qr(c, 0, "");
    }
    let o;
    try {
      o = await a.text();
    } catch (c) {
      return Qr(c, a.status, a.statusText);
    }
    if (a.ok) try {
      return {
        success: !0,
        error: null,
        data: JSON.parse(o),
        count: null,
        status: a.status,
        statusText: a.statusText
      };
    } catch {
    }
    return {
      success: !1,
      error: bi(o, a.statusText),
      data: null,
      count: null,
      status: a.status,
      statusText: a.statusText
    };
  }
  /**
  * Perform a function call.
  *
  * @param fn - The function name to call
  * @param args - The arguments to pass to the function call
  * @param options - Named parameters
  * @param options.head - When set to `true`, `data` will not be returned.
  * Useful if you only need the count.
  * @param options.get - When set to `true`, the function will be called with
  * read-only access mode.
  * @param options.count - Count algorithm to use to count rows returned by the
  * function. Only applicable for [set-returning
  * functions](https://www.postgresql.org/docs/current/functions-srf.html).
  *
  * `"exact"`: Exact but slow count algorithm. Performs a `COUNT(*)` under the
  * hood.
  *
  * `"planned"`: Approximated but fast count algorithm. Uses the Postgres
  * statistics under the hood.
  *
  * `"estimated"`: Uses exact count for low numbers and planned count for high
  * numbers.
  *
  * @example
  * ```ts
  * // For cross-schema functions where type inference fails, use overrideTypes:
  * const { data } = await supabase
  *   .schema('schema_b')
  *   .rpc('function_a', {})
  *   .overrideTypes<{ id: string; user_id: string }[]>()
  * ```
  *
  * @category Database
  *
  * @example Call a Postgres function without arguments
  * ```ts
  * const { data, error } = await supabase.rpc('hello_world')
  * ```
  *
  * @exampleSql Call a Postgres function without arguments
  * ```sql
  * create function hello_world() returns text as $$
  *   select 'Hello world';
  * $$ language sql;
  * ```
  *
  * @exampleResponse Call a Postgres function without arguments
  * ```json
  * {
  *   "data": "Hello world",
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  *
  * @example Call a Postgres function with arguments
  * ```ts
  * const { data, error } = await supabase.rpc('echo', { say: '👋' })
  * ```
  *
  * @exampleSql Call a Postgres function with arguments
  * ```sql
  * create function echo(say text) returns text as $$
  *   select say;
  * $$ language sql;
  * ```
  *
  * @exampleResponse Call a Postgres function with arguments
  * ```json
  *   {
  *     "data": "👋",
  *     "status": 200,
  *     "statusText": "OK"
  *   }
  *
  * ```
  *
  * @exampleDescription Bulk processing
  * You can process large payloads by passing in an array as an argument.
  *
  * @example Bulk processing
  * ```ts
  * const { data, error } = await supabase.rpc('add_one_each', { arr: [1, 2, 3] })
  * ```
  *
  * @exampleSql Bulk processing
  * ```sql
  * create function add_one_each(arr int[]) returns int[] as $$
  *   select array_agg(n + 1) from unnest(arr) as n;
  * $$ language sql;
  * ```
  *
  * @exampleResponse Bulk processing
  * ```json
  * {
  *   "data": [
  *     2,
  *     3,
  *     4
  *   ],
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  *
  * @exampleDescription Call a Postgres function with filters
  * Postgres functions that return tables can also be combined with [Filters](/docs/reference/javascript/using-filters) and [Modifiers](/docs/reference/javascript/using-modifiers).
  *
  * @example Call a Postgres function with filters
  * ```ts
  * const { data, error } = await supabase
  *   .rpc('list_stored_countries')
  *   .eq('id', 1)
  *   .single()
  * ```
  *
  * @exampleSql Call a Postgres function with filters
  * ```sql
  * create table
  *   countries (id int8 primary key, name text);
  *
  * insert into
  *   countries (id, name)
  * values
  *   (1, 'Rohan'),
  *   (2, 'The Shire');
  *
  * create function list_stored_countries() returns setof countries as $$
  *   select * from countries;
  * $$ language sql;
  * ```
  *
  * @exampleResponse Call a Postgres function with filters
  * ```json
  * {
  *   "data": {
  *     "id": 1,
  *     "name": "Rohan"
  *   },
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  *
  * @example Call a read-only Postgres function
  * ```ts
  * const { data, error } = await supabase.rpc('hello_world', undefined, { get: true })
  * ```
  *
  * @exampleSql Call a read-only Postgres function
  * ```sql
  * create function hello_world() returns text as $$
  *   select 'Hello world';
  * $$ language sql;
  * ```
  *
  * @exampleResponse Call a read-only Postgres function
  * ```json
  * {
  *   "data": "Hello world",
  *   "status": 200,
  *   "statusText": "OK"
  * }
  * ```
  */
  rpc(e, r = {}, { head: n = !1, get: s = !1, count: i } = {}) {
    var a;
    let l;
    const o = new URL(`${this.url}/rpc/${e}`);
    let c;
    const u = (d) => d !== null && typeof d == "object" && (!Array.isArray(d) || d.some(u)), h = n && Object.values(r).some(u);
    h ? (l = "POST", c = r) : n || s ? (l = n ? "HEAD" : "GET", Object.entries(r).filter(([d, m]) => m !== void 0).map(([d, m]) => [d, Array.isArray(m) ? `{${m.join(",")}}` : `${m}`]).forEach(([d, m]) => {
      o.searchParams.append(d, m);
    })) : (l = "POST", c = r);
    const f = new Headers(this.headers);
    return h ? f.set("Prefer", i ? `count=${i},return=minimal` : "return=minimal") : i && f.set("Prefer", `count=${i}`), new Ke({
      method: l,
      url: o,
      headers: f,
      schema: this.schemaName,
      body: c,
      fetch: (a = this.fetch) !== null && a !== void 0 ? a : fetch,
      urlLengthLimit: this.urlLengthLimit,
      retry: this.retry
    });
  }
};
class _i {
  /**
   * Static-only utility – prevent instantiation.
   */
  constructor() {
  }
  static detectEnvironment() {
    var e;
    if (typeof WebSocket < "u")
      return { type: "native", wsConstructor: WebSocket };
    const r = globalThis;
    if (typeof globalThis < "u" && typeof r.WebSocket < "u")
      return { type: "native", wsConstructor: r.WebSocket };
    const n = typeof global < "u" ? global : void 0;
    if (n && typeof n.WebSocket < "u")
      return { type: "native", wsConstructor: n.WebSocket };
    if (typeof globalThis < "u" && typeof r.WebSocketPair < "u" && typeof globalThis.WebSocket > "u")
      return {
        type: "cloudflare",
        error: "Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.",
        workaround: "Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime."
      };
    if (typeof globalThis < "u" && r.EdgeRuntime || typeof navigator < "u" && (!((e = navigator.userAgent) === null || e === void 0) && e.includes("Vercel-Edge")))
      return {
        type: "unsupported",
        error: "Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.",
        workaround: "Use serverless functions or a different deployment target for WebSocket functionality."
      };
    const s = globalThis.process;
    if (s) {
      const i = s.versions;
      if (i && i.node)
        return {
          type: "unsupported",
          error: "Node.js detected but native WebSocket not found.",
          workaround: "Ensure you are running Node.js 22+ or provide a WebSocket implementation via the transport option."
        };
    }
    return {
      type: "unsupported",
      error: "Unknown JavaScript runtime without WebSocket support.",
      workaround: "Ensure you're running in a supported environment (browser, Node.js, Deno) or provide a custom WebSocket implementation."
    };
  }
  /**
   * Returns the best available WebSocket constructor for the current runtime.
   *
   * @category Realtime
   *
   * @example Example with error handling
   * ```ts
   * try {
   *   const WS = WebSocketFactory.getWebSocketConstructor()
   *   const socket = new WS('wss://example.com/socket')
   * } catch (error) {
   *   console.error('WebSocket not available in this environment.', error)
   * }
   * ```
   */
  static getWebSocketConstructor() {
    const e = this.detectEnvironment();
    if (e.wsConstructor)
      return e.wsConstructor;
    let r = e.error || "WebSocket not supported in this environment.";
    throw e.workaround && (r += `

Suggested solution: ${e.workaround}`), new Error(r);
  }
  /**
   * Detects whether the runtime can establish WebSocket connections.
   *
   * @category Realtime
   *
   * @example Example in a Node.js script
   * ```ts
   * if (!WebSocketFactory.isWebSocketSupported()) {
   *   console.error('WebSockets are required for this script.')
   *   process.exitCode = 1
   * }
   * ```
   */
  static isWebSocketSupported() {
    try {
      return this.detectEnvironment().type === "native";
    } catch {
      return !1;
    }
  }
}
const ki = "2.118.0", wi = `realtime-js/${ki}`, Si = "1.0.0", ds = "2.0.0", Ei = ds, Ti = 1e4, Ci = 15e3, Ai = 1e4, Ri = 100, Re = {
  closed: "closed",
  errored: "errored",
  joined: "joined",
  joining: "joining",
  leaving: "leaving"
}, fs = {
  close: "phx_close",
  error: "phx_error",
  join: "phx_join",
  leave: "phx_leave",
  access_token: "access_token"
}, vr = {
  connecting: "connecting",
  closing: "closing",
  closed: "closed"
};
class Pi {
  constructor(e) {
    this.HEADER_LENGTH = 1, this.USER_BROADCAST_PUSH_META_LENGTH = 6, this.KINDS = { userBroadcastPush: 3, userBroadcast: 4 }, this.BINARY_ENCODING = 0, this.JSON_ENCODING = 1, this.BROADCAST_EVENT = "broadcast", this.allowedMetadataKeys = [], this.allowedMetadataKeys = e ?? [];
  }
  encode(e, r) {
    if (e.event === this.BROADCAST_EVENT && !(e.payload instanceof ArrayBuffer) && typeof e.payload.event == "string")
      return r(this._binaryEncodeUserBroadcastPush(e));
    let n = [e.join_ref, e.ref, e.topic, e.event, e.payload];
    return r(JSON.stringify(n));
  }
  _binaryEncodeUserBroadcastPush(e) {
    var r;
    return this._isArrayBuffer((r = e.payload) === null || r === void 0 ? void 0 : r.payload) ? this._encodeBinaryUserBroadcastPush(e) : this._encodeJsonUserBroadcastPush(e);
  }
  _encodeBinaryUserBroadcastPush(e) {
    var r, n;
    const s = (n = (r = e.payload) === null || r === void 0 ? void 0 : r.payload) !== null && n !== void 0 ? n : new ArrayBuffer(0);
    return this._encodeUserBroadcastPush(e, this.BINARY_ENCODING, s);
  }
  _encodeJsonUserBroadcastPush(e) {
    var r, n;
    const s = (n = (r = e.payload) === null || r === void 0 ? void 0 : r.payload) !== null && n !== void 0 ? n : {}, a = new TextEncoder().encode(JSON.stringify(s)).buffer;
    return this._encodeUserBroadcastPush(e, this.JSON_ENCODING, a);
  }
  _encodeUserBroadcastPush(e, r, n) {
    var s, i;
    const a = new TextEncoder(), l = a.encode(e.topic), o = a.encode((s = e.ref) !== null && s !== void 0 ? s : ""), c = a.encode((i = e.join_ref) !== null && i !== void 0 ? i : ""), u = a.encode(e.payload.event), h = this.allowedMetadataKeys ? this._pick(e.payload, this.allowedMetadataKeys) : {}, f = a.encode(Object.keys(h).length === 0 ? "" : JSON.stringify(h));
    if (c.length > 255)
      throw new Error(`joinRef length ${c.length} exceeds maximum of 255`);
    if (o.length > 255)
      throw new Error(`ref length ${o.length} exceeds maximum of 255`);
    if (l.length > 255)
      throw new Error(`topic length ${l.length} exceeds maximum of 255`);
    if (u.length > 255)
      throw new Error(`userEvent length ${u.length} exceeds maximum of 255`);
    if (f.length > 255)
      throw new Error(`metadata length ${f.length} exceeds maximum of 255`);
    const d = this.USER_BROADCAST_PUSH_META_LENGTH + c.length + o.length + l.length + u.length + f.length, m = new ArrayBuffer(this.HEADER_LENGTH + d), b = new DataView(m), _ = new Uint8Array(m);
    let T = 0;
    b.setUint8(T++, this.KINDS.userBroadcastPush), b.setUint8(T++, c.length), b.setUint8(T++, o.length), b.setUint8(T++, l.length), b.setUint8(T++, u.length), b.setUint8(T++, f.length), b.setUint8(T++, r), _.set(c, T), T += c.length, _.set(o, T), T += o.length, _.set(l, T), T += l.length, _.set(u, T), T += u.length, _.set(f, T), T += f.length;
    var A = new Uint8Array(m.byteLength + n.byteLength);
    return A.set(new Uint8Array(m), 0), A.set(new Uint8Array(n), m.byteLength), A.buffer;
  }
  decode(e, r) {
    if (this._isArrayBuffer(e)) {
      let n = this._binaryDecode(e);
      return r(n);
    }
    if (typeof e == "string") {
      const n = JSON.parse(e), [s, i, a, l, o] = n;
      return r({ join_ref: s, ref: i, topic: a, event: l, payload: o });
    }
    return r({});
  }
  _binaryDecode(e) {
    const r = new DataView(e), n = r.getUint8(0), s = new TextDecoder();
    switch (n) {
      case this.KINDS.userBroadcast:
        return this._decodeUserBroadcast(e, r, s);
    }
  }
  _decodeUserBroadcast(e, r, n) {
    const s = r.getUint8(1), i = r.getUint8(2), a = r.getUint8(3), l = r.getUint8(4);
    let o = this.HEADER_LENGTH + 4;
    const c = n.decode(e.slice(o, o + s));
    o = o + s;
    const u = n.decode(e.slice(o, o + i));
    o = o + i;
    const h = n.decode(e.slice(o, o + a));
    o = o + a;
    const f = e.slice(o, e.byteLength), d = l === this.JSON_ENCODING ? JSON.parse(n.decode(f)) : f, m = {
      type: this.BROADCAST_EVENT,
      event: u,
      payload: d
    };
    return a > 0 && (m.meta = JSON.parse(h)), { join_ref: null, ref: null, topic: c, event: this.BROADCAST_EVENT, payload: m };
  }
  _isArrayBuffer(e) {
    var r;
    return e instanceof ArrayBuffer || ((r = e == null ? void 0 : e.constructor) === null || r === void 0 ? void 0 : r.name) === "ArrayBuffer";
  }
  _pick(e, r) {
    return !e || typeof e != "object" ? {} : Object.fromEntries(Object.entries(e).filter(([n]) => r.includes(n)));
  }
}
var D;
(function(t) {
  t.abstime = "abstime", t.bool = "bool", t.date = "date", t.daterange = "daterange", t.float4 = "float4", t.float8 = "float8", t.int2 = "int2", t.int4 = "int4", t.int4range = "int4range", t.int8 = "int8", t.int8range = "int8range", t.json = "json", t.jsonb = "jsonb", t.money = "money", t.numeric = "numeric", t.oid = "oid", t.reltime = "reltime", t.text = "text", t.time = "time", t.timestamp = "timestamp", t.timestamptz = "timestamptz", t.timetz = "timetz", t.tsrange = "tsrange", t.tstzrange = "tstzrange";
})(D || (D = {}));
const en = (t, e, r = {}) => {
  var n;
  const s = (n = r.skipTypes) !== null && n !== void 0 ? n : [];
  return e ? Object.keys(e).reduce((i, a) => (i[a] = Oi(a, t, e, s), i), {}) : {};
}, Oi = (t, e, r, n) => {
  const s = e.find((l) => l.name === t), i = s == null ? void 0 : s.type, a = r[t];
  return i && !n.includes(i) ? ps(i, a) : _r(a);
}, ps = (t, e) => {
  if (t.charAt(0) === "_") {
    const r = t.slice(1, t.length);
    return Ni(e, r);
  }
  switch (t) {
    case D.bool:
      return $i(e);
    case D.float4:
    case D.float8:
    case D.int2:
    case D.int4:
    case D.int8:
    case D.numeric:
    case D.oid:
      return Ii(e);
    case D.json:
    case D.jsonb:
      return ji(e);
    case D.timestamp:
      return xi(e);
    // Format to be consistent with PostgREST
    case D.abstime:
    // To allow users to cast it based on Timezone
    case D.date:
    // To allow users to cast it based on Timezone
    case D.daterange:
    case D.int4range:
    case D.int8range:
    case D.money:
    case D.reltime:
    // To allow users to cast it based on Timezone
    case D.text:
    case D.time:
    // To allow users to cast it based on Timezone
    case D.timestamptz:
    // To allow users to cast it based on Timezone
    case D.timetz:
    // To allow users to cast it based on Timezone
    case D.tsrange:
    case D.tstzrange:
      return _r(e);
    default:
      return _r(e);
  }
}, _r = (t) => t, $i = (t) => {
  switch (t) {
    case "t":
      return !0;
    case "f":
      return !1;
    default:
      return t;
  }
}, Ii = (t) => {
  if (typeof t == "string") {
    const e = parseFloat(t);
    if (!Number.isNaN(e))
      return e;
  }
  return t;
}, ji = (t) => {
  if (typeof t == "string")
    try {
      return JSON.parse(t);
    } catch {
      return t;
    }
  return t;
}, Ni = (t, e) => {
  if (typeof t != "string")
    return t;
  const r = t.length - 1, n = t[r];
  if (t[0] === "{" && n === "}") {
    let i;
    const a = t.slice(1, r);
    try {
      i = JSON.parse("[" + a + "]");
    } catch {
      i = a ? a.split(",") : [];
    }
    return i.map((l) => ps(e, l));
  }
  return t;
}, xi = (t) => typeof t == "string" ? t.replace(" ", "T") : t, ms = (t) => {
  const e = new URL(t);
  return e.protocol = e.protocol.replace(/^ws/i, "http"), e.pathname = e.pathname.replace(/\/+$/, "").replace(/\/socket\/websocket$/i, "").replace(/\/socket$/i, "").replace(/\/websocket$/i, ""), e.pathname === "" || e.pathname === "/" ? e.pathname = "/api/broadcast" : e.pathname = e.pathname + "/api/broadcast", e.href;
};
var Ze = (t) => typeof t == "function" ? (
  /** @type {() => T} */
  t
) : function() {
  return t;
}, Li = typeof self < "u" ? self : null, Ge = typeof window < "u" ? window : null, fe = Li || Ge || globalThis, Ui = "2.0.0", Di = 1e4, Fi = 1e3, Bi = 100, pe = (
  /** @type {const} */
  { connecting: 0, open: 1, closing: 2, closed: 3 }
), Q = (
  /** @type {const} */
  {
    closed: "closed",
    errored: "errored",
    joined: "joined",
    joining: "joining",
    leaving: "leaving"
  }
), _e = (
  /** @type {const} */
  {
    close: "phx_close",
    error: "phx_error",
    join: "phx_join",
    reply: "phx_reply",
    leave: "phx_leave"
  }
), kr = (
  /** @type {const} */
  {
    longpoll: "longpoll",
    websocket: "websocket"
  }
), Mi = (
  /** @type {const} */
  {
    complete: 4
  }
), wr = "base64url.bearer.phx.", At = class {
  /**
   * Initializes the Push
   * @param {Channel} channel - The Channel
   * @param {ChannelEvent} event - The event, for example `"phx_join"`
   * @param {() => Record<string, unknown>} payload - The payload, for example `{user_id: 123}`
   * @param {number} timeout - The push timeout in milliseconds
   */
  constructor(t, e, r, n) {
    this.channel = t, this.event = e, this.payload = r || function() {
      return {};
    }, this.receivedResp = null, this.timeout = n, this.timeoutTimer = null, this.recHooks = [], this.sent = !1, this.ref = void 0;
  }
  /**
   *
   * @param {number} timeout
   */
  resend(t) {
    this.timeout = t, this.reset(), this.send();
  }
  /**
   *
   */
  send() {
    this.hasReceived("timeout") || (this.startTimeout(), this.sent = !0, this.channel.socket.push({
      topic: this.channel.topic,
      event: this.event,
      payload: this.payload(),
      ref: this.ref,
      join_ref: this.channel.joinRef()
    }));
  }
  /**
   *
   * @param {string} status
   * @param {(response: any) => void} callback
   */
  receive(t, e) {
    return this.hasReceived(t) && e(this.receivedResp.response), this.recHooks.push({ status: t, callback: e }), this;
  }
  reset() {
    this.cancelRefEvent(), this.ref = null, this.refEvent = null, this.receivedResp = null, this.sent = !1;
  }
  destroy() {
    this.cancelRefEvent(), this.cancelTimeout();
  }
  /**
   * @private
   */
  matchReceive({ status: t, response: e, _ref: r }) {
    this.recHooks.filter((n) => n.status === t).forEach((n) => n.callback(e));
  }
  /**
   * @private
   */
  cancelRefEvent() {
    this.refEvent && this.channel.off(this.refEvent);
  }
  cancelTimeout() {
    clearTimeout(this.timeoutTimer), this.timeoutTimer = null;
  }
  startTimeout() {
    this.timeoutTimer && this.cancelTimeout(), this.ref = this.channel.socket.makeRef(), this.refEvent = this.channel.replyEventName(this.ref), this.channel.on(this.refEvent, (t) => {
      this.cancelRefEvent(), this.cancelTimeout(), this.receivedResp = t, this.matchReceive(t);
    }), this.timeoutTimer = setTimeout(() => {
      this.trigger("timeout", {});
    }, this.timeout);
  }
  /**
   * @private
   */
  hasReceived(t) {
    return this.receivedResp && this.receivedResp.status === t;
  }
  trigger(t, e) {
    this.channel.trigger(this.refEvent, { status: t, response: e });
  }
}, gs = class {
  /**
  * @param {() => void} callback
  * @param {(tries: number) => number} timerCalc
  */
  constructor(t, e) {
    this.callback = t, this.timerCalc = e, this.timer = void 0, this.tries = 0;
  }
  reset() {
    this.tries = 0, clearTimeout(this.timer);
  }
  /**
   * Cancels any previous scheduleTimeout and schedules callback
   */
  scheduleTimeout() {
    clearTimeout(this.timer), this.timer = setTimeout(() => {
      this.tries = this.tries + 1, this.callback();
    }, this.timerCalc(this.tries + 1));
  }
}, Hi = class {
  /**
   * @param {string} topic
   * @param {Params | (() => Params)} params
   * @param {Socket} socket
   */
  constructor(t, e, r) {
    this.state = Q.closed, this.topic = t, this.params = Ze(e || {}), this.socket = r, this.bindings = [], this.bindingRef = 0, this.timeout = this.socket.timeout, this.joinedOnce = !1, this.joinPush = new At(this, _e.join, this.params, this.timeout), this.pushBuffer = [], this.stateChangeRefs = [], this.rejoinTimer = new gs(() => {
      this.socket.isConnected() && this.rejoin();
    }, this.socket.rejoinAfterMs), this.stateChangeRefs.push(this.socket.onError(() => this.rejoinTimer.reset())), this.stateChangeRefs.push(
      this.socket.onOpen(() => {
        this.rejoinTimer.reset(), this.isErrored() && this.rejoin();
      })
    ), this.joinPush.receive("ok", () => {
      this.state = Q.joined, this.rejoinTimer.reset(), this.pushBuffer.forEach((n) => n.send()), this.pushBuffer = [];
    }), this.joinPush.receive("error", (n) => {
      this.state = Q.errored, this.socket.hasLogger() && this.socket.log("channel", `error ${this.topic}`, n), this.socket.isConnected() && this.rejoinTimer.scheduleTimeout();
    }), this.onClose(() => {
      this.rejoinTimer.reset(), this.socket.hasLogger() && this.socket.log("channel", `close ${this.topic}`), this.state = Q.closed, this.socket.remove(this);
    }), this.onError((n) => {
      this.socket.hasLogger() && this.socket.log("channel", `error ${this.topic}`, n), this.isJoining() && this.joinPush.reset(), this.state = Q.errored, this.socket.isConnected() && this.rejoinTimer.scheduleTimeout();
    }), this.joinPush.receive("timeout", () => {
      this.socket.hasLogger() && this.socket.log("channel", `timeout ${this.topic}`, this.joinPush.timeout), new At(this, _e.leave, Ze({}), this.timeout).send(), this.state = Q.errored, this.joinPush.reset(), this.socket.isConnected() && this.rejoinTimer.scheduleTimeout();
    }), this.on(_e.reply, (n, s) => {
      this.trigger(this.replyEventName(s), n);
    });
  }
  /**
   * Join the channel
   * @param {number} timeout
   * @returns {Push}
   */
  join(t = this.timeout) {
    if (this.joinedOnce)
      throw new Error("tried to join multiple times. 'join' can only be called a single time per channel instance");
    return this.timeout = t, this.joinedOnce = !0, this.rejoin(), this.joinPush;
  }
  /**
   * Teardown the channel.
   *
   * Destroys and stops related timers.
   */
  teardown() {
    this.pushBuffer.forEach((t) => t.destroy()), this.pushBuffer = [], this.rejoinTimer.reset(), this.joinPush.destroy(), this.state = Q.closed, this.bindings = [];
  }
  /**
   * Hook into channel close
   * @param {ChannelBindingCallback} callback
   */
  onClose(t) {
    this.on(_e.close, t);
  }
  /**
   * Hook into channel errors
   * @param {ChannelOnErrorCallback} callback
   * @return {number}
   */
  onError(t) {
    return this.on(_e.error, (e) => t(e));
  }
  /**
   * Subscribes on channel events
   *
   * Subscription returns a ref counter, which can be used later to
   * unsubscribe the exact event listener
   *
   * @example
   * const ref1 = channel.on("event", do_stuff)
   * const ref2 = channel.on("event", do_other_stuff)
   * channel.off("event", ref1)
   * // Since unsubscription, do_stuff won't fire,
   * // while do_other_stuff will keep firing on the "event"
   *
   * @param {string} event
   * @param {ChannelBindingCallback} callback
   * @returns {number} ref
   */
  on(t, e) {
    let r = this.bindingRef++;
    return this.bindings.push({ event: t, ref: r, callback: e }), r;
  }
  /**
   * Unsubscribes off of channel events
   *
   * Use the ref returned from a channel.on() to unsubscribe one
   * handler, or pass nothing for the ref to unsubscribe all
   * handlers for the given event.
   *
   * @example
   * // Unsubscribe the do_stuff handler
   * const ref1 = channel.on("event", do_stuff)
   * channel.off("event", ref1)
   *
   * // Unsubscribe all handlers from event
   * channel.off("event")
   *
   * @param {string} event
   * @param {number} [ref]
   */
  off(t, e) {
    this.bindings = this.bindings.filter((r) => !(r.event === t && (typeof e > "u" || e === r.ref)));
  }
  /**
   * @private
   */
  canPush() {
    return this.socket.isConnected() && this.isJoined();
  }
  /**
   * Sends a message `event` to phoenix with the payload `payload`.
   * Phoenix receives this in the `handle_in(event, payload, socket)`
   * function. if phoenix replies or it times out (default 10000ms),
   * then optionally the reply can be received.
   *
   * @example
   * channel.push("event")
   *   .receive("ok", payload => console.log("phoenix replied:", payload))
   *   .receive("error", err => console.log("phoenix errored", err))
   *   .receive("timeout", () => console.log("timed out pushing"))
   * @param {string} event
   * @param {Object} payload
   * @param {number} [timeout]
   * @returns {Push}
   */
  push(t, e, r = this.timeout) {
    if (e = e || {}, !this.joinedOnce)
      throw new Error(`tried to push '${t}' to '${this.topic}' before joining. Use channel.join() before pushing events`);
    let n = new At(this, t, function() {
      return e;
    }, r);
    return this.canPush() ? n.send() : (n.startTimeout(), this.pushBuffer.push(n)), n;
  }
  /** Leaves the channel
   *
   * Unsubscribes from server events, and
   * instructs channel to terminate on server
   *
   * Triggers onClose() hooks
   *
   * To receive leave acknowledgements, use the `receive`
   * hook to bind to the server ack, ie:
   *
   * @example
   * channel.leave().receive("ok", () => alert("left!") )
   *
   * @param {number} timeout
   * @returns {Push}
   */
  leave(t = this.timeout) {
    this.rejoinTimer.reset(), this.joinPush.cancelTimeout(), this.state = Q.leaving;
    let e = () => {
      this.socket.hasLogger() && this.socket.log("channel", `leave ${this.topic}`), this.trigger(_e.close, "leave");
    }, r = new At(this, _e.leave, Ze({}), t);
    return r.receive("ok", () => e()).receive("timeout", () => e()), r.send(), this.canPush() || r.trigger("ok", {}), r;
  }
  /**
   * Overridable message hook
   *
   * Receives all events for specialized message handling
   * before dispatching to the channel callbacks.
   *
   * Must return the payload, modified or unmodified
   * @type{ChannelOnMessage}
   */
  onMessage(t, e, r) {
    return e;
  }
  /**
   * Overridable filter hook
   *
   * If this function returns `true`, `binding`'s callback will be called.
   *
   * @type{ChannelFilterBindings}
   */
  filterBindings(t, e, r) {
    return !0;
  }
  isMember(t, e, r, n) {
    return this.topic !== t ? !1 : n && n !== this.joinRef() ? (this.socket.hasLogger() && this.socket.log("channel", "dropping outdated message", { topic: t, event: e, payload: r, joinRef: n }), !1) : !0;
  }
  joinRef() {
    return this.joinPush.ref;
  }
  /**
   * @private
   */
  rejoin(t = this.timeout) {
    this.isLeaving() || (this.socket.leaveOpenTopic(this.topic), this.state = Q.joining, this.joinPush.resend(t));
  }
  /**
   * @param {string} event
   * @param {unknown} [payload]
   * @param {?string} [ref]
   * @param {?string} [joinRef]
   */
  trigger(t, e, r, n) {
    let s = this.onMessage(t, e, r, n);
    if (e && !s)
      throw new Error("channel onMessage callbacks must return the payload, modified or unmodified");
    let i = this.bindings.filter((a) => a.event === t && this.filterBindings(a, e, r));
    for (let a = 0; a < i.length; a++)
      i[a].callback(s, r, n || this.joinRef());
  }
  /**
  * @param {string} ref
  */
  replyEventName(t) {
    return `chan_reply_${t}`;
  }
  isClosed() {
    return this.state === Q.closed;
  }
  isErrored() {
    return this.state === Q.errored;
  }
  isJoined() {
    return this.state === Q.joined;
  }
  isJoining() {
    return this.state === Q.joining;
  }
  isLeaving() {
    return this.state === Q.leaving;
  }
}, Ft = class {
  static request(t, e, r, n, s, i, a) {
    if (fe.XDomainRequest) {
      let l = new fe.XDomainRequest();
      return this.xdomainRequest(l, t, e, n, s, i, a);
    } else if (fe.XMLHttpRequest) {
      let l = new fe.XMLHttpRequest();
      return this.xhrRequest(l, t, e, r, n, s, i, a);
    } else {
      if (fe.fetch && fe.AbortController)
        return this.fetchRequest(t, e, r, n, s, i, a);
      throw new Error("No suitable XMLHttpRequest implementation found");
    }
  }
  static fetchRequest(t, e, r, n, s, i, a) {
    let l = {
      method: t,
      headers: r,
      body: n
    }, o = null;
    return s && (o = new AbortController(), setTimeout(() => o.abort(), s), l.signal = o.signal), fe.fetch(e, l).then((c) => c.text()).then((c) => this.parseJSON(c)).then((c) => a && a(c)).catch((c) => {
      c.name === "AbortError" && i ? i() : a && a(null);
    }), o;
  }
  static xdomainRequest(t, e, r, n, s, i, a) {
    return t.timeout = s, t.open(e, r), t.onload = () => {
      let l = this.parseJSON(t.responseText);
      a && a(l);
    }, i && (t.ontimeout = i), t.onprogress = () => {
    }, t.send(n), t;
  }
  static xhrRequest(t, e, r, n, s, i, a, l) {
    t.open(e, r, !0), t.timeout = i;
    for (let [o, c] of Object.entries(n))
      t.setRequestHeader(o, c);
    return t.onerror = () => l && l(null), t.onreadystatechange = () => {
      if (t.readyState === Mi.complete && l) {
        let o = this.parseJSON(t.responseText);
        l(o);
      }
    }, a && (t.ontimeout = a), t.send(s), t;
  }
  static parseJSON(t) {
    if (!t || t === "")
      return null;
    try {
      return JSON.parse(t);
    } catch {
      return console && console.log("failed to parse JSON response", t), null;
    }
  }
  static serialize(t, e) {
    let r = [];
    for (var n in t) {
      if (!Object.prototype.hasOwnProperty.call(t, n))
        continue;
      let s = e ? `${e}[${n}]` : n, i = t[n];
      typeof i == "object" ? r.push(this.serialize(i, s)) : r.push(encodeURIComponent(s) + "=" + encodeURIComponent(i));
    }
    return r.join("&");
  }
  static appendParams(t, e) {
    if (Object.keys(e).length === 0)
      return t;
    let r = t.match(/\?/) ? "&" : "?";
    return `${t}${r}${this.serialize(e)}`;
  }
}, Wi = (t) => {
  let e = "", r = new Uint8Array(t), n = r.byteLength;
  for (let s = 0; s < n; s++)
    e += String.fromCharCode(r[s]);
  return btoa(e);
}, We = class {
  constructor(t, e) {
    e && e.length === 2 && e[1].startsWith(wr) && (this.authToken = atob(e[1].slice(wr.length))), this.endPoint = null, this.token = null, this.skipHeartbeat = !0, this.reqs = /* @__PURE__ */ new Set(), this.awaitingBatchAck = !1, this.currentBatch = null, this.currentBatchTimer = null, this.batchBuffer = [], this.onopen = function() {
    }, this.onerror = function() {
    }, this.onmessage = function() {
    }, this.onclose = function() {
    }, this.pollEndpoint = this.normalizeEndpoint(t), this.readyState = pe.connecting, setTimeout(() => this.poll(), 0);
  }
  normalizeEndpoint(t) {
    return t.replace("ws://", "http://").replace("wss://", "https://").replace(new RegExp("(.*)/" + kr.websocket), "$1/" + kr.longpoll);
  }
  endpointURL() {
    return Ft.appendParams(this.pollEndpoint, { token: this.token });
  }
  closeAndRetry(t, e, r) {
    this.close(t, e, r), this.readyState = pe.connecting;
  }
  ontimeout() {
    this.onerror("timeout"), this.closeAndRetry(1005, "timeout", !1);
  }
  isActive() {
    return this.readyState === pe.open || this.readyState === pe.connecting;
  }
  poll() {
    const t = { Accept: "application/json" };
    this.authToken && (t["X-Phoenix-AuthToken"] = this.authToken), this.ajax("GET", t, null, () => this.ontimeout(), (e) => {
      if (e) {
        var { status: r, token: n, messages: s } = e;
        if (r === 410 && this.token !== null) {
          this.onerror(410), this.closeAndRetry(3410, "session_gone", !1);
          return;
        }
        this.token = n;
      } else
        r = 0;
      switch (r) {
        case 200:
          s.forEach((i) => {
            setTimeout(() => this.onmessage({ data: i }), 0);
          }), this.poll();
          break;
        case 204:
          this.poll();
          break;
        case 410:
          this.readyState = pe.open, this.onopen({}), this.poll();
          break;
        case 403:
          this.onerror(403), this.close(1008, "forbidden", !1);
          break;
        case 0:
        case 500:
          this.onerror(500), this.closeAndRetry(1011, "internal server error", 500);
          break;
        default:
          throw new Error(`unhandled poll status ${r}`);
      }
    });
  }
  // we collect all pushes within the current event loop by
  // setTimeout 0, which optimizes back-to-back procedural
  // pushes against an empty buffer
  send(t) {
    typeof t != "string" && (t = Wi(t)), this.currentBatch ? this.currentBatch.push(t) : this.awaitingBatchAck ? this.batchBuffer.push(t) : (this.currentBatch = [t], this.currentBatchTimer = setTimeout(() => {
      this.batchSend(this.currentBatch), this.currentBatch = null;
    }, 0));
  }
  batchSend(t, e = 0) {
    this.awaitingBatchAck = !0;
    const r = e + Bi, n = t.slice(e, r);
    this.ajax("POST", { "Content-Type": "application/x-ndjson" }, n.join(`
`), () => this.onerror("timeout"), (s) => {
      !s || s.status !== 200 ? (this.awaitingBatchAck = !1, this.onerror(s && s.status), this.closeAndRetry(1011, "internal server error", !1)) : r < t.length ? this.batchSend(t, r) : this.batchBuffer.length > 0 ? (this.batchSend(this.batchBuffer), this.batchBuffer = []) : this.awaitingBatchAck = !1;
    });
  }
  close(t, e, r) {
    for (let s of this.reqs)
      s.abort();
    this.readyState = pe.closed;
    let n = Object.assign({ code: 1e3, reason: void 0, wasClean: !0 }, { code: t, reason: e, wasClean: r });
    this.batchBuffer = [], clearTimeout(this.currentBatchTimer), this.currentBatchTimer = null, typeof CloseEvent < "u" ? this.onclose(new CloseEvent("close", n)) : this.onclose(n);
  }
  ajax(t, e, r, n, s) {
    let i, a = () => {
      this.reqs.delete(i), n();
    };
    i = Ft.request(t, this.endpointURL(), e, r, this.timeout, a, (l) => {
      this.reqs.delete(i), this.isActive() && s(l);
    }), this.reqs.add(i);
  }
}, zi = class ct {
  /**
   * Initializes the Presence
   * @param {Channel} channel - The Channel
   * @param {PresenceOptions} [opts] - The options, for example `{events: {state: "state", diff: "diff"}}`
   */
  constructor(e, r = {}) {
    let n = r.events || /** @type {PresenceEvents} */
    { state: "presence_state", diff: "presence_diff" };
    this.state = /* @__PURE__ */ Object.create(null), this.pendingDiffs = [], this.channel = e, this.joinRef = null, this.caller = {
      onJoin: function() {
      },
      onLeave: function() {
      },
      onSync: function() {
      }
    }, this.channel.on(n.state, (s) => {
      let { onJoin: i, onLeave: a, onSync: l } = this.caller;
      this.joinRef = this.channel.joinRef(), this.state = ct.syncState(this.state, s, i, a), this.pendingDiffs.forEach((o) => {
        this.state = ct.syncDiff(this.state, o, i, a);
      }), this.pendingDiffs = [], l();
    }), this.channel.on(n.diff, (s) => {
      let { onJoin: i, onLeave: a, onSync: l } = this.caller;
      this.inPendingSyncState() ? this.pendingDiffs.push(s) : (this.state = ct.syncDiff(this.state, s, i, a), l());
    });
  }
  /**
   * @param {PresenceOnJoin} callback
   */
  onJoin(e) {
    this.caller.onJoin = e;
  }
  /**
   * @param {PresenceOnLeave} callback
   */
  onLeave(e) {
    this.caller.onLeave = e;
  }
  /**
   * @param {PresenceOnSync} callback
   */
  onSync(e) {
    this.caller.onSync = e;
  }
  /**
   * Returns the array of presences, with selected metadata.
   *
   * @template [T=PresenceState]
   * @param {((key: string, obj: PresenceState) => T)} [by]
   *
   * @returns {T[]}
   */
  list(e) {
    return ct.list(this.state, e);
  }
  inPendingSyncState() {
    return !this.joinRef || this.joinRef !== this.channel.joinRef();
  }
  // lower-level public static API
  /**
   * Used to sync the list of presences on the server
   * with the client's state. An optional `onJoin` and `onLeave` callback can
   * be provided to react to changes in the client's local presences across
   * disconnects and reconnects with the server.
   *
   * @param {Record<string, PresenceState>} currentState
   * @param {Record<string, PresenceState>} newState
   * @param {PresenceOnJoin} onJoin
   * @param {PresenceOnLeave} onLeave
   *
   * @returns {Record<string, PresenceState>}
   */
  static syncState(e, r, n, s) {
    let i = this.toNullProtoObj(this.clone(e));
    r = this.toNullProtoObj(r);
    let a = /* @__PURE__ */ Object.create(null), l = /* @__PURE__ */ Object.create(null);
    return this.map(i, (o, c) => {
      r[o] || (l[o] = c);
    }), this.map(r, (o, c) => {
      let u = i[o];
      if (u) {
        let h = c.metas.map((b) => b.phx_ref), f = u.metas.map((b) => b.phx_ref), d = c.metas.filter((b) => f.indexOf(b.phx_ref) < 0), m = u.metas.filter((b) => h.indexOf(b.phx_ref) < 0);
        d.length > 0 && (a[o] = c, a[o].metas = d), m.length > 0 && (l[o] = this.clone(u), l[o].metas = m);
      } else
        a[o] = c;
    }), this.syncDiff(i, { joins: a, leaves: l }, n, s);
  }
  /**
   *
   * Used to sync a diff of presence join and leave
   * events from the server, as they happen. Like `syncState`, `syncDiff`
   * accepts optional `onJoin` and `onLeave` callbacks to react to a user
   * joining or leaving from a device.
   *
   * @param {Record<string, PresenceState>} state
   * @param {PresenceDiff} diff
   * @param {PresenceOnJoin} onJoin
   * @param {PresenceOnLeave} onLeave
   *
   * @returns {Record<string, PresenceState>}
   */
  static syncDiff(e, r, n, s) {
    e = this.toNullProtoObj(e);
    let { joins: i, leaves: a } = this.clone(r);
    return n || (n = function() {
    }), s || (s = function() {
    }), this.map(i, (l, o) => {
      let c = e[l];
      if (e[l] = this.clone(o), c) {
        let u = e[l].metas.map((f) => f.phx_ref), h = c.metas.filter((f) => u.indexOf(f.phx_ref) < 0);
        e[l].metas.unshift(...h);
      }
      n(l, c, o);
    }), this.map(a, (l, o) => {
      let c = e[l];
      if (!c)
        return;
      let u = o.metas.map((h) => h.phx_ref);
      c.metas = c.metas.filter((h) => u.indexOf(h.phx_ref) < 0), s(l, c, o), c.metas.length === 0 && delete e[l];
    }), e;
  }
  /**
   * Returns the array of presences, with selected metadata.
   *
   * @template [T=PresenceState]
   * @param {Record<string, PresenceState>} presences
   * @param {((key: string, obj: PresenceState) => T)} [chooser]
   *
   * @returns {T[]}
   */
  static list(e, r) {
    return r || (r = function(n, s) {
      return s;
    }), this.map(e, (n, s) => r(n, s));
  }
  // private
  /**
  * @template T
  * @param {Record<string, PresenceState>} obj
  * @param {(key: string, obj: PresenceState) => T} func
  */
  static map(e, r) {
    return Object.getOwnPropertyNames(e).map((n) => r(n, e[n]));
  }
  // Presence keys are chosen on the server and may collide with
  // Object.prototype properties ("__proto__", "constructor", ...), so any
  // object indexed by presence key must not have a prototype chain
  //
  // TODO: replace the null-prototype objects with Maps in Phoenix 2.0
  // (breaking change for the lower-level static API)
  static toNullProtoObj(e) {
    if (Object.getPrototypeOf(e) === null)
      return e;
    let r = /* @__PURE__ */ Object.create(null);
    return Object.getOwnPropertyNames(e).forEach((n) => {
      r[n] = e[n];
    }), r;
  }
  /**
  * @template T
  * @param {T} obj
  * @returns {T}
  */
  static clone(e) {
    return JSON.parse(JSON.stringify(e));
  }
}, Rt = {
  HEADER_LENGTH: 1,
  META_LENGTH: 4,
  KINDS: { push: 0, reply: 1, broadcast: 2 },
  /**
  * @template T
  * @param {Message<Record<string, any>>} msg
  * @param {(msg: ArrayBuffer | string) => T} callback
  * @returns {T}
  */
  encode(t, e) {
    if (t.payload.constructor === ArrayBuffer)
      return e(this.binaryEncode(t));
    {
      let r = [t.join_ref, t.ref, t.topic, t.event, t.payload];
      return e(JSON.stringify(r));
    }
  },
  /**
  * @template T
  * @param {ArrayBuffer | string} rawPayload
  * @param {(msg: Message<unknown>) => T} callback
  * @returns {T}
  */
  decode(t, e) {
    if (t.constructor === ArrayBuffer)
      return e(this.binaryDecode(t));
    {
      let [r, n, s, i, a] = JSON.parse(t);
      return e({ join_ref: r, ref: n, topic: s, event: i, payload: a });
    }
  },
  /** @private */
  binaryEncode(t) {
    let { join_ref: e, ref: r, event: n, topic: s, payload: i } = t, a = new TextEncoder(), l = a.encode(e), o = a.encode(r), c = a.encode(s), u = a.encode(n);
    this.assertFieldSize(l.byteLength, "join_ref"), this.assertFieldSize(o.byteLength, "ref"), this.assertFieldSize(c.byteLength, "topic"), this.assertFieldSize(u.byteLength, "event");
    let h = this.META_LENGTH + l.byteLength + o.byteLength + c.byteLength + u.byteLength, f = new ArrayBuffer(this.HEADER_LENGTH + h), d = new Uint8Array(f), m = new DataView(f), b = 0;
    m.setUint8(b++, this.KINDS.push), m.setUint8(b++, l.byteLength), m.setUint8(b++, o.byteLength), m.setUint8(b++, c.byteLength), m.setUint8(b++, u.byteLength), d.set(l, b), b += l.byteLength, d.set(o, b), b += o.byteLength, d.set(c, b), b += c.byteLength, d.set(u, b), b += u.byteLength;
    var _ = new Uint8Array(f.byteLength + i.byteLength);
    return _.set(d, 0), _.set(new Uint8Array(i), f.byteLength), _.buffer;
  },
  assertFieldSize(t, e) {
    if (t > 255)
      throw new Error(`unable to convert ${e} to binary: must be less than or equal to 255 bytes, but is ${t} bytes`);
  },
  /**
  * @private
  */
  binaryDecode(t) {
    let e = new DataView(t), r = e.getUint8(0), n = new TextDecoder();
    switch (r) {
      case this.KINDS.push:
        return this.decodePush(t, e, n);
      case this.KINDS.reply:
        return this.decodeReply(t, e, n);
      case this.KINDS.broadcast:
        return this.decodeBroadcast(t, e, n);
    }
  },
  /** @private */
  decodePush(t, e, r) {
    let n = e.getUint8(1), s = e.getUint8(2), i = e.getUint8(3), a = this.HEADER_LENGTH + this.META_LENGTH - 1, l = r.decode(t.slice(a, a + n));
    a = a + n;
    let o = r.decode(t.slice(a, a + s));
    a = a + s;
    let c = r.decode(t.slice(a, a + i));
    a = a + i;
    let u = t.slice(a, t.byteLength);
    return { join_ref: l, ref: null, topic: o, event: c, payload: u };
  },
  /** @private */
  decodeReply(t, e, r) {
    let n = e.getUint8(1), s = e.getUint8(2), i = e.getUint8(3), a = e.getUint8(4), l = this.HEADER_LENGTH + this.META_LENGTH, o = r.decode(t.slice(l, l + n));
    l = l + n;
    let c = r.decode(t.slice(l, l + s));
    l = l + s;
    let u = r.decode(t.slice(l, l + i));
    l = l + i;
    let h = r.decode(t.slice(l, l + a));
    l = l + a;
    let f = t.slice(l, t.byteLength), d = { status: h, response: f };
    return { join_ref: o, ref: c, topic: u, event: _e.reply, payload: d };
  },
  /** @private */
  decodeBroadcast(t, e, r) {
    let n = e.getUint8(1), s = e.getUint8(2), i = this.HEADER_LENGTH + 2, a = r.decode(t.slice(i, i + n));
    i = i + n;
    let l = r.decode(t.slice(i, i + s));
    i = i + s;
    let o = t.slice(i, t.byteLength);
    return { join_ref: null, ref: null, topic: a, event: l, payload: o };
  }
}, qi = class {
  /** Initializes the Socket *
   *
   * For IE8 support use an ES5-shim (https://github.com/es-shims/es5-shim)
   *
   * @constructor
   * @param {string} endPoint - The string WebSocket endpoint, ie, `"ws://example.com/socket"`,
   *                                               `"wss://example.com"`
   *                                               `"/socket"` (inherited host & protocol)
   * @param {SocketOptions} [opts] - Optional configuration
   */
  constructor(t, e = {}) {
    this.stateChangeCallbacks = { open: [], close: [], error: [], message: [] }, this.channels = [], this.sendBuffer = [], this.ref = 0, this.fallbackRef = null, this.timeout = e.timeout || Di, this.transport = e.transport || fe.WebSocket || We, this.conn = void 0, this.primaryPassedHealthCheck = !1, this.longPollFallbackMs = e.longPollFallbackMs, this.fallbackTimer = null;
    let r = null;
    try {
      r = fe && fe.sessionStorage;
    } catch {
    }
    this.sessionStore = e.sessionStorage || r, this.establishedConnections = 0, this.defaultEncoder = Rt.encode.bind(Rt), this.defaultDecoder = Rt.decode.bind(Rt), this.closeWasClean = !0, this.disconnecting = !1, this.binaryType = e.binaryType || "arraybuffer", this.connectClock = 1, this.pageHidden = !1, this.encode = void 0, this.decode = void 0, this.transport !== We ? (this.encode = e.encode || this.defaultEncoder, this.decode = e.decode || this.defaultDecoder) : (this.encode = this.defaultEncoder, this.decode = this.defaultDecoder);
    let n = null;
    Ge && Ge.addEventListener && (Ge.addEventListener("pagehide", (s) => {
      this.conn && (this.disconnect(), n = this.connectClock);
    }), Ge.addEventListener("pageshow", (s) => {
      n === this.connectClock && (n = null, this.connect());
    }), Ge.addEventListener("visibilitychange", () => {
      document.visibilityState === "hidden" ? this.pageHidden = !0 : (this.pageHidden = !1, !this.isConnected() && !this.closeWasClean && this.teardown(() => this.connect()));
    })), this.heartbeatIntervalMs = e.heartbeatIntervalMs || 3e4, this.autoSendHeartbeat = e.autoSendHeartbeat ?? !0, this.heartbeatCallback = e.heartbeatCallback ?? (() => {
    }), this.rejoinAfterMs = (s) => e.rejoinAfterMs ? e.rejoinAfterMs(s) : [1e3, 2e3, 5e3][s - 1] || 1e4, this.reconnectAfterMs = (s) => e.reconnectAfterMs ? e.reconnectAfterMs(s) : [10, 50, 100, 150, 200, 250, 500, 1e3, 2e3][s - 1] || 5e3, this.logger = e.logger || null, !this.logger && e.debug && (this.logger = (s, i, a) => {
      console.log(`${s}: ${i}`, a);
    }), this.longpollerTimeout = e.longpollerTimeout || 2e4, this.params = Ze(e.params || {}), this.endPoint = `${t}/${kr.websocket}`, this.vsn = e.vsn || Ui, this.heartbeatTimeoutTimer = null, this.heartbeatTimer = null, this.heartbeatSentAt = null, this.pendingHeartbeatRef = null, this.reconnectTimer = new gs(() => {
      if (this.pageHidden) {
        this.log("Not reconnecting as page is hidden!"), this.teardown();
        return;
      }
      this.teardown(async () => {
        e.beforeReconnect && await e.beforeReconnect(), this.connect();
      });
    }, this.reconnectAfterMs), this.authToken = e.authToken && Ze(e.authToken);
  }
  /**
   * Returns the LongPoll transport reference
   */
  getLongPollTransport() {
    return We;
  }
  /**
   * Disconnects and replaces the active transport
   *
   * @param {SocketTransport} newTransport - The new transport class to instantiate
   *
   */
  replaceTransport(t) {
    this.connectClock++, this.closeWasClean = !0, clearTimeout(this.fallbackTimer), this.reconnectTimer.reset(), this.conn && (this.conn.close(), this.conn = null), this.transport = t;
  }
  /**
   * Returns the socket protocol
   *
   * @returns {"wss" | "ws"}
   */
  protocol() {
    return location.protocol.match(/^https/) ? "wss" : "ws";
  }
  /**
   * The fully qualified socket url
   *
   * @returns {string}
   */
  endPointURL() {
    let t = Ft.appendParams(
      Ft.appendParams(this.endPoint, this.params()),
      { vsn: this.vsn }
    );
    return t.charAt(0) !== "/" ? t : t.charAt(1) === "/" ? `${this.protocol()}:${t}` : `${this.protocol()}://${location.host}${t}`;
  }
  /**
   * Disconnects the socket
   *
   * See https://developer.mozilla.org/en-US/docs/Web/API/CloseEvent#Status_codes for valid status codes.
   *
   * @param {() => void} [callback] - Optional callback which is called after socket is disconnected.
   * @param {number} [code] - A status code for disconnection (Optional).
   * @param {string} [reason] - A textual description of the reason to disconnect. (Optional)
   */
  disconnect(t, e, r) {
    this.connectClock++, this.disconnecting = !0, this.closeWasClean = !0, clearTimeout(this.fallbackTimer), this.reconnectTimer.reset(), this.teardown(() => {
      this.disconnecting = !1, t && t();
    }, e, r);
  }
  /**
   * @param {Params} [params] - [DEPRECATED] The params to send when connecting, for example `{user_id: userToken}`
   *
   * Passing params to connect is deprecated; pass them in the Socket constructor instead:
   * `new Socket("/socket", {params: {user_id: userToken}})`.
   */
  connect(t) {
    t && (console && console.log("passing params to connect is deprecated. Instead pass :params to the Socket constructor"), this.params = Ze(t)), !(this.conn && !this.disconnecting) && (this.longPollFallbackMs && this.transport !== We ? this.connectWithFallback(We, this.longPollFallbackMs) : this.transportConnect());
  }
  /**
   * Logs the message. Override `this.logger` for specialized logging. noops by default
   * @param {string} kind
   * @param {string} msg
   * @param {Object} data
   */
  log(t, e, r) {
    this.logger && this.logger(t, e, r);
  }
  /**
   * Returns true if a logger has been set on this socket.
   */
  hasLogger() {
    return this.logger !== null;
  }
  /**
   * Registers callbacks for connection open events
   *
   * @example socket.onOpen(function(){ console.info("the socket was opened") })
   *
   * @param {SocketOnOpen} callback
   */
  onOpen(t) {
    let e = this.makeRef();
    return this.stateChangeCallbacks.open.push([e, t]), e;
  }
  /**
   * Registers callbacks for connection close events
   * @param {SocketOnClose} callback
   * @returns {string}
   */
  onClose(t) {
    let e = this.makeRef();
    return this.stateChangeCallbacks.close.push([e, t]), e;
  }
  /**
   * Registers callbacks for connection error events
   *
   * @example socket.onError(function(error){ alert("An error occurred") })
   *
   * @param {SocketOnError} callback
   * @returns {string}
   */
  onError(t) {
    let e = this.makeRef();
    return this.stateChangeCallbacks.error.push([e, t]), e;
  }
  /**
   * Registers callbacks for connection message events
   * @param {SocketOnMessage} callback
   * @returns {string}
   */
  onMessage(t) {
    let e = this.makeRef();
    return this.stateChangeCallbacks.message.push([e, t]), e;
  }
  /**
   * Sets a callback that receives lifecycle events for internal heartbeat messages.
   * Useful for instrumenting connection health (e.g. sent/ok/timeout/disconnected).
   * @param {HeartbeatCallback} callback
   */
  onHeartbeat(t) {
    this.heartbeatCallback = t;
  }
  /**
   * Pings the server and invokes the callback with the RTT in milliseconds
   * @param {(timeDelta: number) => void} callback
   *
   * Returns true if the ping was pushed or false if unable to be pushed.
   */
  ping(t) {
    if (!this.isConnected())
      return !1;
    let e = this.makeRef(), r = Date.now();
    this.push({ topic: "phoenix", event: "heartbeat", payload: {}, ref: e });
    let n = this.onMessage((s) => {
      s.ref === e && (this.off([n]), t(Date.now() - r));
    });
    return !0;
  }
  /**
   * @private
   *
   * @param {Function}
   */
  transportName(t) {
    switch (t) {
      case We:
        return "LongPoll";
      default:
        return t.name;
    }
  }
  /**
   * @private
   */
  transportConnect() {
    this.connectClock++, this.closeWasClean = !1;
    let t;
    this.authToken && (t = ["phoenix", `${wr}${btoa(this.authToken()).replace(/=/g, "")}`]), this.conn = new this.transport(this.endPointURL(), t), this.conn.binaryType = this.binaryType, this.conn.timeout = this.longpollerTimeout, this.conn.onopen = () => this.onConnOpen(), this.conn.onerror = (e) => this.onConnError(e), this.conn.onmessage = (e) => this.onConnMessage(e), this.conn.onclose = (e) => this.onConnClose(e);
  }
  getSession(t) {
    return this.sessionStore && this.sessionStore.getItem(t);
  }
  storeSession(t, e) {
    this.sessionStore && this.sessionStore.setItem(t, e);
  }
  connectWithFallback(t, e = 2500) {
    clearTimeout(this.fallbackTimer);
    let r = !1, n = !0, s, i, a = this.transportName(t), l = (o) => {
      this.log("transport", `falling back to ${a}...`, o), this.off([s, i]), n = !1, this.replaceTransport(t), this.transportConnect();
    };
    if (this.getSession(`phx:fallback:${a}`))
      return l("memorized");
    this.fallbackTimer = setTimeout(l, e), i = this.onError((o) => {
      this.log("transport", "error", o), n && !r && (clearTimeout(this.fallbackTimer), l(o));
    }), this.fallbackRef && this.off([this.fallbackRef]), this.fallbackRef = this.onOpen(() => {
      if (r = !0, !n) {
        let o = this.transportName(t);
        return this.primaryPassedHealthCheck || this.storeSession(`phx:fallback:${o}`, "true"), this.log("transport", `established ${o} fallback`);
      }
      clearTimeout(this.fallbackTimer), this.fallbackTimer = setTimeout(l, e), this.ping((o) => {
        this.log("transport", "connected to primary after", o), this.primaryPassedHealthCheck = !0, clearTimeout(this.fallbackTimer);
      });
    }), this.transportConnect();
  }
  clearHeartbeats() {
    clearTimeout(this.heartbeatTimer), clearTimeout(this.heartbeatTimeoutTimer);
  }
  onConnOpen() {
    this.hasLogger() && this.log("transport", `connected to ${this.endPointURL()}`), this.closeWasClean = !1, this.disconnecting = !1, this.establishedConnections++, this.flushSendBuffer(), this.reconnectTimer.reset(), this.autoSendHeartbeat && this.resetHeartbeat(), this.triggerStateCallbacks("open");
  }
  /**
   * @private
   */
  heartbeatTimeout() {
    if (this.pendingHeartbeatRef) {
      this.pendingHeartbeatRef = null, this.heartbeatSentAt = null, this.hasLogger() && this.log("transport", "heartbeat timeout. Attempting to re-establish connection");
      try {
        this.heartbeatCallback("timeout");
      } catch (t) {
        this.log("error", "error in heartbeat callback", t);
      }
      this.triggerChanError(new Error("heartbeat timeout")), this.closeWasClean = !1, this.teardown(() => this.reconnectTimer.scheduleTimeout(), Fi, "heartbeat timeout");
    }
  }
  resetHeartbeat() {
    this.conn && this.conn.skipHeartbeat || (this.pendingHeartbeatRef = null, this.clearHeartbeats(), this.heartbeatTimer = setTimeout(() => this.sendHeartbeat(), this.heartbeatIntervalMs));
  }
  teardown(t, e, r) {
    if (!this.conn)
      return t && t();
    const n = this.conn;
    this.waitForBufferDone(n, () => {
      e ? n.close(e, r || "") : n.close(), this.waitForSocketClosed(n, () => {
        this.conn === n && (this.conn.onopen = function() {
        }, this.conn.onerror = function() {
        }, this.conn.onmessage = function() {
        }, this.conn.onclose = function() {
        }, this.conn = null), t && t();
      });
    });
  }
  waitForBufferDone(t, e, r = 1) {
    if (r === 5 || !t.bufferedAmount) {
      e();
      return;
    }
    setTimeout(() => {
      this.waitForBufferDone(t, e, r + 1);
    }, 150 * r);
  }
  waitForSocketClosed(t, e, r = 1) {
    if (r === 5 || t.readyState === pe.closed) {
      e();
      return;
    }
    setTimeout(() => {
      this.waitForSocketClosed(t, e, r + 1);
    }, 150 * r);
  }
  /**
  * @param {CloseEvent} event
  */
  onConnClose(t) {
    this.conn && (this.conn.onclose = () => {
    }), this.hasLogger() && this.log("transport", "close", t), this.triggerChanError(t), this.clearHeartbeats(), this.closeWasClean || this.reconnectTimer.scheduleTimeout(), this.triggerStateCallbacks("close", t);
  }
  /**
   * @private
   * @param {Event} error
   */
  onConnError(t) {
    this.hasLogger() && this.log("transport", "error", t);
    let e = this.transport, r = this.establishedConnections;
    this.triggerStateCallbacks("error", t, e, r), (e === this.transport || r > 0) && this.triggerChanError(t);
  }
  /**
   * @private
   * @param {unknown} [reason] underlying close/error event forwarded to channel error listeners
   */
  triggerChanError(t) {
    this.channels.forEach((e) => {
      e.isErrored() || e.isLeaving() || e.isClosed() || e.trigger(_e.error, t);
    });
  }
  /**
   * @returns {string}
   */
  connectionState() {
    switch (this.conn && this.conn.readyState) {
      case pe.connecting:
        return "connecting";
      case pe.open:
        return "open";
      case pe.closing:
        return "closing";
      default:
        return "closed";
    }
  }
  /**
   * @returns {boolean}
   */
  isConnected() {
    return this.connectionState() === "open";
  }
  /**
   *
   * @param {Channel} channel
   */
  remove(t) {
    this.off(t.stateChangeRefs), this.channels = this.channels.filter((e) => e !== t);
  }
  /**
   * Removes `onOpen`, `onClose`, `onError,` and `onMessage` registrations.
   *
   * @param {string[]} refs - list of refs returned by calls to
   *                 `onOpen`, `onClose`, `onError,` and `onMessage`
   */
  off(t) {
    for (let e in this.stateChangeCallbacks)
      this.stateChangeCallbacks[e] = this.stateChangeCallbacks[e].filter(([r]) => t.indexOf(r) === -1);
  }
  /**
   * Initiates a new channel for the given topic
   *
   * @param {string} topic
   * @param {Params | (() => Params)} [chanParams]- Parameters for the channel
   * @returns {Channel}
   */
  channel(t, e = {}) {
    let r = new Hi(t, e, this);
    return this.channels.push(r), r;
  }
  /**
   * @param {Message<Record<string, any>>} data
   */
  push(t) {
    if (this.hasLogger()) {
      let { topic: e, event: r, payload: n, ref: s, join_ref: i } = t;
      this.log("push", `${e} ${r} (${i}, ${s})`, n);
    }
    this.isConnected() ? this.encode(t, (e) => this.conn.send(e)) : this.sendBuffer.push(() => this.encode(t, (e) => this.conn.send(e)));
  }
  /**
   * Return the next message ref, accounting for overflows
   * @returns {string}
   */
  makeRef() {
    let t = this.ref + 1;
    return t === this.ref ? this.ref = 0 : this.ref = t, this.ref.toString();
  }
  sendHeartbeat() {
    if (!this.isConnected()) {
      try {
        this.heartbeatCallback("disconnected");
      } catch (t) {
        this.log("error", "error in heartbeat callback", t);
      }
      return;
    }
    if (this.pendingHeartbeatRef) {
      this.heartbeatTimeout();
      return;
    }
    this.pendingHeartbeatRef = this.makeRef(), this.heartbeatSentAt = Date.now(), this.push({ topic: "phoenix", event: "heartbeat", payload: {}, ref: this.pendingHeartbeatRef });
    try {
      this.heartbeatCallback("sent");
    } catch (t) {
      this.log("error", "error in heartbeat callback", t);
    }
    this.heartbeatTimeoutTimer = setTimeout(() => this.heartbeatTimeout(), this.heartbeatIntervalMs);
  }
  flushSendBuffer() {
    this.isConnected() && this.sendBuffer.length > 0 && (this.sendBuffer.forEach((t) => t()), this.sendBuffer = []);
  }
  /**
  * @param {MessageEvent<any>} rawMessage
  */
  onConnMessage(t) {
    this.decode(t.data, (e) => {
      let { topic: r, event: n, payload: s, ref: i, join_ref: a } = e;
      if (i && i === this.pendingHeartbeatRef) {
        const l = this.heartbeatSentAt ? Date.now() - this.heartbeatSentAt : void 0;
        this.clearHeartbeats();
        try {
          this.heartbeatCallback(s.status === "ok" ? "ok" : "error", l);
        } catch (o) {
          this.log("error", "error in heartbeat callback", o);
        }
        this.pendingHeartbeatRef = null, this.heartbeatSentAt = null, this.autoSendHeartbeat && (this.heartbeatTimer = setTimeout(() => this.sendHeartbeat(), this.heartbeatIntervalMs));
      }
      this.hasLogger() && this.log("receive", `${s.status || ""} ${r} ${n} ${i && "(" + i + ")" || ""}`.trim(), s);
      for (let l = 0; l < this.channels.length; l++) {
        const o = this.channels[l];
        o.isMember(r, n, s, a) && o.trigger(n, s, i, a);
      }
      this.triggerStateCallbacks("message", e);
    });
  }
  /**
   * @private
   * @template {keyof SocketStateChangeCallbacks} K
   * @param {K} event
   * @param {...Parameters<SocketStateChangeCallbacks[K][number][1]>} args
   * @returns {void}
   */
  triggerStateCallbacks(t, ...e) {
    try {
      this.stateChangeCallbacks[t].forEach(([r, n]) => {
        try {
          n(...e);
        } catch (s) {
          this.log("error", `error in ${t} callback`, s);
        }
      });
    } catch (r) {
      this.log("error", `error triggering ${t} callbacks`, r);
    }
  }
  leaveOpenTopic(t) {
    let e = this.channels.find((r) => r.topic === t && (r.isJoined() || r.isJoining()));
    e && (this.hasLogger() && this.log("transport", `leaving duplicate topic "${t}"`), e.leave());
  }
};
class dt {
  constructor(e, r) {
    const n = Ki(r);
    this.presence = new zi(e.getChannel(), n), this.presence.onJoin((s, i, a) => {
      const l = dt.onJoinPayload(s, i, a);
      e.getChannel().trigger("presence", l);
    }), this.presence.onLeave((s, i, a) => {
      const l = dt.onLeavePayload(s, i, a);
      e.getChannel().trigger("presence", l);
    }), this.presence.onSync(() => {
      e.getChannel().trigger("presence", { event: "sync" });
    });
  }
  get state() {
    return dt.transformState(this.presence.state);
  }
  /**
   * @private
   * Remove 'metas' key
   * Change 'phx_ref' to 'presence_ref'
   * Remove 'phx_ref' and 'phx_ref_prev'
   *
   * @example Transform state
   * // returns {
   *  abc123: [
   *    { presence_ref: '2', user_id: 1 },
   *    { presence_ref: '3', user_id: 2 }
   *  ]
   * }
   * RealtimePresence.transformState({
   *  abc123: {
   *    metas: [
   *      { phx_ref: '2', phx_ref_prev: '1' user_id: 1 },
   *      { phx_ref: '3', user_id: 2 }
   *    ]
   *  }
   * })
   *
   */
  static transformState(e) {
    return e = Vi(e), Object.getOwnPropertyNames(e).reduce((r, n) => {
      const s = e[n];
      return r[n] = xt(s), r;
    }, {});
  }
  static onJoinPayload(e, r, n) {
    const s = tn(r), i = xt(n);
    return {
      event: "join",
      key: e,
      currentPresences: s,
      newPresences: i
    };
  }
  static onLeavePayload(e, r, n) {
    const s = tn(r), i = xt(n);
    return {
      event: "leave",
      key: e,
      currentPresences: s,
      leftPresences: i
    };
  }
}
function xt(t) {
  return t.metas.map((e) => {
    const r = Object.getOwnPropertyDescriptors(e), n = Object.defineProperties({}, r);
    return n.presence_ref = n.phx_ref, delete n.phx_ref, delete n.phx_ref_prev, n;
  });
}
function Vi(t) {
  return JSON.parse(JSON.stringify(t));
}
function Ki(t) {
  return (t == null ? void 0 : t.events) && { events: t.events };
}
function tn(t) {
  return t != null && t.metas ? xt(t) : [];
}
var rn;
(function(t) {
  t.SYNC = "sync", t.JOIN = "join", t.LEAVE = "leave";
})(rn || (rn = {}));
class Gi {
  get state() {
    return this.presenceAdapter.state;
  }
  /**
   * Creates a Presence helper that keeps the local presence state in sync with the server.
   *
   * @param channel - The realtime channel to bind to.
   * @param opts - Optional custom event names, e.g. `{ events: { state: 'state', diff: 'diff' } }`.
   *
   * @category Realtime
   *
   * @example Example for a presence channel
   * ```ts
   * const presence = new RealtimePresence(channel)
   *
   * channel.on('presence', ({ event, key }) => {
   *   console.log(`Presence ${event} on ${key}`)
   * })
   * ```
   */
  constructor(e, r) {
    this.channel = e, this.presenceAdapter = new dt(this.channel.channelAdapter, r);
  }
}
function Ji(t) {
  if (t instanceof Error)
    return t;
  if (typeof t == "string")
    return new Error(t);
  if (t && typeof t == "object") {
    const e = t;
    if (typeof e.code == "number") {
      const r = typeof e.reason == "string" && e.reason ? ` (${e.reason})` : "";
      return new Error(`socket closed: ${e.code}${r}`, { cause: t });
    }
    return new Error("channel error: transport failure", { cause: t });
  }
  return new Error("channel error: connection lost");
}
class Yi {
  constructor(e, r, n) {
    const s = Xi(n);
    this.channel = e.getSocket().channel(r, s), this.socket = e;
  }
  get state() {
    return this.channel.state;
  }
  set state(e) {
    this.channel.state = e;
  }
  get joinedOnce() {
    return this.channel.joinedOnce;
  }
  get joinPush() {
    return this.channel.joinPush;
  }
  get rejoinTimer() {
    return this.channel.rejoinTimer;
  }
  on(e, r) {
    return this.channel.on(e, r);
  }
  off(e, r) {
    this.channel.off(e, r);
  }
  subscribe(e) {
    return this.channel.join(e);
  }
  unsubscribe(e) {
    return this.channel.leave(e);
  }
  teardown() {
    this.channel.teardown();
  }
  onClose(e) {
    this.channel.onClose(e);
  }
  onError(e) {
    return this.channel.onError(e);
  }
  push(e, r, n) {
    let s;
    try {
      s = this.channel.push(e, r, n);
    } catch {
      throw new Error(`tried to push '${e}' to '${this.channel.topic}' before joining. Use channel.subscribe() before pushing events`);
    }
    if (this.channel.pushBuffer.length > Ri) {
      const i = this.channel.pushBuffer.shift();
      i.cancelTimeout(), this.socket.log("channel", `discarded push due to buffer overflow: ${i.event}`, i.payload());
    }
    return s;
  }
  updateJoinPayload(e) {
    const r = this.channel.joinPush.payload();
    this.channel.joinPush.payload = () => Object.assign(Object.assign({}, r), e);
  }
  canPush() {
    return this.socket.isConnected() && this.state === Re.joined;
  }
  isJoined() {
    return this.state === Re.joined;
  }
  isJoining() {
    return this.state === Re.joining;
  }
  isClosed() {
    return this.state === Re.closed;
  }
  isLeaving() {
    return this.state === Re.leaving;
  }
  updateFilterBindings(e) {
    this.channel.filterBindings = e;
  }
  updatePayloadTransform(e) {
    this.channel.onMessage = e;
  }
  /**
   * @internal
   */
  getChannel() {
    return this.channel;
  }
}
function Xi(t) {
  return {
    config: Object.assign({
      broadcast: { ack: !1, self: !1 },
      presence: { key: "", enabled: !1 },
      private: !1
    }, t.config)
  };
}
const Zi = /[,()"\\]/, Qi = (t) => Zi.test(t) || t !== t.trim(), ea = (t) => `"${t.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`, nn = (t) => {
  const e = t === null ? "null" : String(t);
  return Qi(e) ? ea(e) : e;
}, ta = (t) => t === null ? "null" : String(t), ra = (t, e) => {
  if (t === "in") {
    const r = Array.isArray(e) ? e : [e];
    if (r.length === 0)
      throw new Error("Realtime `in` filter requires at least one value.");
    return `in.(${Array.from(new Set(r)).map((s) => nn(s)).join(",")})`;
  }
  return t === "is" ? `is.${ta(e)}` : `${t}.${nn(e)}`;
};
class na {
  constructor() {
    this.filters = [];
  }
  add(e, r, n, s = !1) {
    const i = s ? "not." : "";
    return this.filters.push(`${e}=${i}${ra(r, n)}`), this;
  }
  /** Match rows where `column` equals `value` (`column=eq.value`). */
  eq(e, r) {
    return this.add(e, "eq", r);
  }
  /** Match rows where `column` does not equal `value` (`column=neq.value`). */
  neq(e, r) {
    return this.add(e, "neq", r);
  }
  /** Match rows where `column` is greater than `value` (`column=gt.value`). */
  gt(e, r) {
    return this.add(e, "gt", r);
  }
  /** Match rows where `column` is greater than or equal to `value` (`column=gte.value`). */
  gte(e, r) {
    return this.add(e, "gte", r);
  }
  /** Match rows where `column` is less than `value` (`column=lt.value`). */
  lt(e, r) {
    return this.add(e, "lt", r);
  }
  /** Match rows where `column` is less than or equal to `value` (`column=lte.value`). */
  lte(e, r) {
    return this.add(e, "lte", r);
  }
  /**
   * Match rows where `column` is one of `values` (`column=in.(a,b,c)`).
   * Requires at least one value; duplicates are removed. An element containing a
   * reserved character is double-quoted (`in.("a,b",c)`), so commas inside an
   * element are preserved. `null` is intentionally not accepted (`IN (null)`
   * never matches in SQL) — use `is`/`not('col','is',null)` for null checks.
   */
  in(e, r) {
    return this.add(e, "in", r);
  }
  /** Match rows where `column` matches the case-sensitive `pattern` (`column=like.pattern`). */
  like(e, r) {
    return this.add(e, "like", r);
  }
  /** Match rows where `column` matches the case-insensitive `pattern` (`column=ilike.pattern`). */
  ilike(e, r) {
    return this.add(e, "ilike", r);
  }
  /** Match rows where `column` matches the POSIX regex `pattern` (`column=match.pattern`). */
  match(e, r) {
    return this.add(e, "match", r);
  }
  /** Match rows where `column` matches the case-insensitive POSIX regex `pattern` (`column=imatch.pattern`). */
  imatch(e, r) {
    return this.add(e, "imatch", r);
  }
  /**
   * Match rows where `column` `IS` the given value (`column=is.null`).
   * Accepts `null`, a boolean, or the keywords `'null' | 'true' | 'false' | 'unknown'`.
   */
  is(e, r) {
    return this.add(e, "is", r);
  }
  /** Match rows where `column` is distinct from `value` (`column=isdistinct.value`). NULL-safe inequality. */
  isDistinct(e, r) {
    return this.add(e, "isdistinct", r);
  }
  not(e, r, n) {
    return this.add(e, r, n, !0);
  }
  /**
   * Serialize all conditions into the comma-separated (AND) filter string.
   *
   * Conditions are joined by commas, which the server applies as `AND`. A scalar
   * value (or single `in` element) that contains a reserved character — `,`,
   * `(`, `)`, `"`, `\` — or surrounding whitespace is double-quoted and escaped
   * the way PostgREST does, so commas inside a value are preserved rather than
   * read as a condition boundary.
   */
  build() {
    return this.filters.join(",");
  }
  /** Alias for {@link build}; lets the builder be used wherever a string is expected. */
  toString() {
    return this.build();
  }
}
var sn;
(function(t) {
  t.ALL = "*", t.INSERT = "INSERT", t.UPDATE = "UPDATE", t.DELETE = "DELETE";
})(sn || (sn = {}));
var Le;
(function(t) {
  t.BROADCAST = "broadcast", t.PRESENCE = "presence", t.POSTGRES_CHANGES = "postgres_changes", t.SYSTEM = "system";
})(Le || (Le = {}));
var ke;
(function(t) {
  t.SUBSCRIBED = "SUBSCRIBED", t.TIMED_OUT = "TIMED_OUT", t.CLOSED = "CLOSED", t.CHANNEL_ERROR = "CHANNEL_ERROR";
})(ke || (ke = {}));
class we {
  get state() {
    return this.channelAdapter.state;
  }
  set state(e) {
    this.channelAdapter.state = e;
  }
  get joinedOnce() {
    return this.channelAdapter.joinedOnce;
  }
  get timeout() {
    return this.socket.timeout;
  }
  get joinPush() {
    return this.channelAdapter.joinPush;
  }
  get rejoinTimer() {
    return this.channelAdapter.rejoinTimer;
  }
  /**
   * Creates a channel that can broadcast messages, sync presence, and listen to Postgres changes.
   *
   * The topic determines which realtime stream you are subscribing to. Config options let you
   * enable acknowledgement for broadcasts, presence tracking, or private channels.
   *
   * @category Realtime
   *
   * @example Using supabase-js (recommended)
   * ```ts
   * import { createClient } from '@supabase/supabase-js'
   *
   * const supabase = createClient('https://xyzcompany.supabase.co', 'your-publishable-key')
   * const channel = supabase.channel('room1')
   * channel
   *   .on('broadcast', { event: 'cursor-pos' }, (payload) => console.log(payload))
   *   .subscribe()
   * ```
   *
   * @example Standalone import for bundle-sensitive environments
   * ```ts
   * import RealtimeClient from '@supabase/realtime-js'
   *
   * const client = new RealtimeClient('https://xyzcompany.supabase.co/realtime/v1', {
   *   params: { apikey: 'your-publishable-key' },
   * })
   * const channel = new RealtimeChannel('realtime:public:messages', { config: {} }, client)
   * ```
   */
  constructor(e, r = { config: {} }, n) {
    var s, i;
    if (this.topic = e, this.params = r, this.socket = n, this.bindings = {}, this.subTopic = e.replace(/^realtime:/i, ""), this.params.config = Object.assign({
      broadcast: { ack: !1, self: !1 },
      presence: { key: "", enabled: !1 },
      private: !1
    }, r.config), this.channelAdapter = new Yi(this.socket.socketAdapter, e, this.params), this.presence = new Gi(this), this._onClose(() => {
      this.socket._remove(this);
    }), this._updateFilterTransform(), this.broadcastEndpointURL = ms(this.socket.socketAdapter.endPointURL()), this.private = this.params.config.private || !1, !this.private && (!((i = (s = this.params.config) === null || s === void 0 ? void 0 : s.broadcast) === null || i === void 0) && i.replay))
      throw new Error(`tried to use replay on public channel '${this.topic}'. It must be a private channel.`);
  }
  /**
   * Subscribe registers your client with the server.
   *
   * The optional `callback` receives a `status` and, on failure, an `err` argument.
   * Log the full `err` so its `cause`, `name`, and any structured fields aren't hidden
   * behind `err.message`.
   *
   * @category Realtime
   *
   * @example Handling errors
   * ```js
   * supabase.channel('room1').subscribe((status, err) => {
   *   if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
   *     // Log the full error: its `cause` often holds the underlying reason.
   *     console.error(status, err)
   *   }
   * })
   * ```
   */
  subscribe(e, r = this.timeout) {
    var n, s, i, a;
    if (this.socket.isConnected() || this.socket.connect(), this.channelAdapter.isClosed()) {
      const { config: { broadcast: l, presence: o, private: c, postgres_changes_options: u } } = this.params, h = (s = (n = this.bindings.postgres_changes) === null || n === void 0 ? void 0 : n.map((_) => _.filter)) !== null && s !== void 0 ? s : [], f = !!this.bindings[Le.PRESENCE] && this.bindings[Le.PRESENCE].length > 0 || ((i = this.params.config.presence) === null || i === void 0 ? void 0 : i.enabled) === !0, d = {}, m = Object.assign({ broadcast: l, presence: Object.assign(Object.assign({}, o), { enabled: f }), postgres_changes: h, private: c }, u ? { postgres_changes_options: u } : {});
      this.socket.accessTokenValue && (d.access_token = this.socket.accessTokenValue), this._onError((_) => {
        e == null || e(ke.CHANNEL_ERROR, Ji(_));
      }), this._onClose(() => e == null ? void 0 : e(ke.CLOSED)), this.updateJoinPayload(Object.assign({ config: m }, d)), this._updateFilterMessage();
      const b = u != null && u.wait && h.length > 0 ? Math.max(r, ((a = u.timeout) !== null && a !== void 0 ? a : Ci) + Ai) : r;
      this.channelAdapter.subscribe(b).receive("ok", async ({ postgres_changes: _ }) => {
        if (this.socket._isManualToken() || this.socket.setAuth(), _ === void 0) {
          e == null || e(ke.SUBSCRIBED);
          return;
        }
        this._updatePostgresBindings(_, e);
      }).receive("error", (_) => {
        this.state = Re.errored;
        const T = Object.values(_).join(", ") || "error";
        e == null || e(ke.CHANNEL_ERROR, new Error(T, { cause: _ }));
      }).receive("timeout", () => {
        e == null || e(ke.TIMED_OUT);
      });
    }
    return this;
  }
  _updatePostgresBindings(e, r) {
    var n;
    const s = this.bindings.postgres_changes, i = (n = s == null ? void 0 : s.length) !== null && n !== void 0 ? n : 0, a = [];
    for (let l = 0; l < i; l++) {
      const o = s[l], { filter: { event: c, schema: u, table: h, filter: f } } = o, d = e && e[l];
      if (d && d.event === c && we.isFilterValueEqual(d.schema, u) && we.isFilterValueEqual(d.table, h) && we.isFilterValueEqual(d.filter, f))
        a.push(Object.assign(Object.assign({}, o), { id: d.id }));
      else {
        this.unsubscribe(), this.state = Re.errored, r == null || r(ke.CHANNEL_ERROR, new Error("mismatch between server and client bindings for postgres changes"));
        return;
      }
    }
    this.bindings.postgres_changes = a, this.state != Re.errored && r && r(ke.SUBSCRIBED);
  }
  /**
   * Returns the current presence state for this channel.
   *
   * The shape is a map keyed by presence key (for example a user id) where each entry contains the
   * tracked metadata for that user.
   *
   * @category Realtime
   */
  presenceState() {
    return this.presence.state;
  }
  /**
   * Sends the supplied payload to the presence tracker so other subscribers can see that this
   * client is online. Use `untrack` to stop broadcasting presence for the same key.
   *
   * Tracking makes this client visible to other subscribers immediately, regardless of this
   * channel's `config.presence.enabled` setting or whether it has a `presence` listener — that
   * flag only affects whether *this* client receives presence updates from others (and, on
   * RLS-protected channels, whether it's authorized to do so).
   *
   * @category Realtime
   */
  async track(e, r = {}) {
    return await this.send({
      type: "presence",
      event: "track",
      payload: e
    }, r);
  }
  /**
   * Removes the current presence state for this client.
   *
   * @category Realtime
   */
  async untrack(e = {}) {
    return await this.send({
      type: "presence",
      event: "untrack"
    }, e);
  }
  /**
   * Listen to realtime events on this channel.
   * @category Realtime
   *
   * @remarks
   * - By default, Broadcast and Presence are enabled for all projects.
   * - By default, listening to database changes is disabled for new projects due to database performance and security concerns. You can turn it on by managing Realtime's [replication](/docs/guides/api#realtime-api-overview).
   * - You can receive the "previous" data for updates and deletes by setting the table's `REPLICA IDENTITY` to `FULL` (e.g., `ALTER TABLE your_table REPLICA IDENTITY FULL;`).
   * - Row level security is not applied to delete statements. When RLS is enabled and replica identity is set to full, only the primary key is sent to clients.
   *
   * @example Listen to broadcast messages
   * ```js
   * const channel = supabase.channel("room1")
   *
   * channel.on("broadcast", { event: "cursor-pos" }, (payload) => {
   *   console.log("Cursor position received!", payload);
   * }).subscribe((status) => {
   *   if (status === "SUBSCRIBED") {
   *     channel.send({
   *       type: "broadcast",
   *       event: "cursor-pos",
   *       payload: { x: Math.random(), y: Math.random() },
   *     });
   *   }
   * });
   * ```
   *
   * @example Listen to presence sync
   * ```js
   * const channel = supabase.channel('room1')
   * channel
   *   .on('presence', { event: 'sync' }, () => {
   *     console.log('Synced presence state: ', channel.presenceState())
   *   })
   *   .subscribe(async (status) => {
   *     if (status === 'SUBSCRIBED') {
   *       await channel.track({ online_at: new Date().toISOString() })
   *     }
   *   })
   * ```
   *
   * @example Listen to presence join
   * ```js
   * const channel = supabase.channel('room1')
   * channel
   *   .on('presence', { event: 'join' }, ({ newPresences }) => {
   *     console.log('Newly joined presences: ', newPresences)
   *   })
   *   .subscribe(async (status) => {
   *     if (status === 'SUBSCRIBED') {
   *       await channel.track({ online_at: new Date().toISOString() })
   *     }
   *   })
   * ```
   *
   * @example Listen to presence leave
   * ```js
   * const channel = supabase.channel('room1')
   * channel
   *   .on('presence', { event: 'leave' }, ({ leftPresences }) => {
   *     console.log('Newly left presences: ', leftPresences)
   *   })
   *   .subscribe(async (status) => {
   *     if (status === 'SUBSCRIBED') {
   *       await channel.track({ online_at: new Date().toISOString() })
   *       await channel.untrack()
   *     }
   *   })
   * ```
   *
   * Registering the same `postgres_changes` filter more than once on a channel is a no-op: the
   * duplicate is ignored and an error is logged, since the server only ever creates one
   * subscription per distinct filter.
   *
   * @example Listen to all database changes
   * ```js
   * supabase
   *   .channel('room1')
   *   .on('postgres_changes', { event: '*', schema: '*' }, payload => {
   *     console.log('Change received!', payload)
   *   })
   *   .subscribe()
   * ```
   *
   * @example Listen to a specific table
   * ```js
   * supabase
   *   .channel('room1')
   *   .on('postgres_changes', { event: '*', schema: 'public', table: 'countries' }, payload => {
   *     console.log('Change received!', payload)
   *   })
   *   .subscribe()
   * ```
   *
   * @example Listen to inserts
   * ```js
   * supabase
   *   .channel('room1')
   *   .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'countries' }, payload => {
   *     console.log('Change received!', payload)
   *   })
   *   .subscribe()
   * ```
   *
   * @exampleDescription Listen to updates
   * By default, Supabase will send only the updated record. If you want to receive the previous values as well you can
   * enable full replication for the table you are listening to:
   *
   * ```sql
   * alter table "your_table" replica identity full;
   * ```
   *
   * @example Listen to updates
   * ```js
   * supabase
   *   .channel('room1')
   *   .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'countries' }, payload => {
   *     console.log('Change received!', payload)
   *   })
   *   .subscribe()
   * ```
   *
   * @exampleDescription Listen to deletes
   * By default, Supabase does not send deleted records. If you want to receive the deleted record you can
   * enable full replication for the table you are listening to:
   *
   * ```sql
   * alter table "your_table" replica identity full;
   * ```
   *
   * @example Listen to deletes
   * ```js
   * supabase
   *   .channel('room1')
   *   .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'countries' }, payload => {
   *     console.log('Change received!', payload)
   *   })
   *   .subscribe()
   * ```
   *
   * @exampleDescription Listen to multiple events
   * You can chain listeners if you want to listen to multiple events for each table.
   *
   * @example Listen to multiple events
   * ```js
   * supabase
   *   .channel('room1')
   *   .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'countries' }, handleRecordInserted)
   *   .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'countries' }, handleRecordDeleted)
   *   .subscribe()
   * ```
   *
   * @exampleDescription Listen to row level changes
   * You can listen to individual rows using the format `{table}:{col}=eq.{val}` - where `{col}` is the column name, and `{val}` is the value which you want to match.
   *
   * @example Listen to row level changes
   * ```js
   * supabase
   *   .channel('room1')
   *   .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'countries', filter: 'id=eq.200' }, handleRecordUpdated)
   *   .subscribe()
   * ```
   */
  on(e, r, n) {
    const s = this.channelAdapter.isJoined() || this.channelAdapter.isJoining(), i = e === Le.PRESENCE || e === Le.POSTGRES_CHANGES;
    if (s && i)
      throw this.socket.log("channel", `cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`), new Error(`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`);
    return this._on(e, r, n);
  }
  /**
   * Sends a broadcast message explicitly via REST API.
   *
   * This method always uses the REST API endpoint regardless of WebSocket connection state.
   * Useful when you want to guarantee REST delivery or when gradually migrating from implicit REST fallback.
   *
   * Payloads that are `ArrayBuffer` or `ArrayBufferView` (e.g. `Uint8Array`) are sent as
   * `application/octet-stream`; all other payloads are JSON-encoded.
   *
   * @param event The name of the broadcast event
   * @param payload Payload to be sent (required)
   * @param opts Options including timeout
   * @returns Promise resolving to object with success status, and error details if failed
   *
   * @category Realtime
   */
  async httpSend(e, r, n = {}) {
    var s;
    if (r == null)
      return Promise.reject(new Error("Payload is required for httpSend()"));
    const i = r instanceof ArrayBuffer || ArrayBuffer.isView(r), a = {
      apikey: this.socket.apiKey ? this.socket.apiKey : "",
      "Content-Type": i ? "application/octet-stream" : "application/json"
    };
    this.socket.accessTokenValue && (a.Authorization = `Bearer ${this.socket.accessTokenValue}`);
    const l = new URL(this.broadcastEndpointURL);
    l.pathname += `/${encodeURIComponent(this.subTopic)}/events/${encodeURIComponent(e)}`, this.private && l.searchParams.set("private", "true");
    const o = {
      method: "POST",
      headers: a,
      body: i ? r : JSON.stringify(r)
    }, c = await this._fetchWithTimeout(l.toString(), o, (s = n.timeout) !== null && s !== void 0 ? s : this.timeout);
    if (c.status === 202)
      return { success: !0 };
    if (c.status === 404)
      return Promise.reject(new Error("httpSend() requires Realtime server v2.97.0 or newer; the endpoint returned 404. Update your Supabase CLI to a recent version, or upgrade the Realtime server in your self-hosted setup. See https://github.com/supabase/supabase-js/blob/master/packages/core/realtime-js/migrations/httpsend-server-version.md"));
    let u = c.statusText;
    try {
      const h = await c.json();
      u = h.error || h.message || u;
    } catch {
    }
    return Promise.reject(new Error(u));
  }
  /**
   * Sends a message into the channel.
   *
   * @param args Arguments to send to channel
   * @param args.type The type of event to send
   * @param args.event The name of the event being sent
   * @param args.payload Payload to be sent
   * @param opts Options to be used during the send process
   *
   * @category Realtime
   *
   * @remarks
   * - When using REST you don't need to subscribe to the channel
   * - REST calls are only available from 2.37.0 onwards
   * - If you create a channel only to send a REST broadcast, remove it from
   *   the client when the send completes
   *
   * @example Send a message via websocket
   * ```js
   * const channel = supabase.channel('room1')
   *
   * channel.subscribe((status) => {
   *   if (status === 'SUBSCRIBED') {
   *     channel.send({
   *       type: 'broadcast',
   *       event: 'cursor-pos',
   *       payload: { x: Math.random(), y: Math.random() },
   *     })
   *   }
   * })
   * ```
   *
   * @exampleResponse Send a message via websocket
   * ```js
   * ok | timed out | error
   * ```
   *
   * @example Send a message via REST
   * ```js
   * const channel = supabase.channel('room1')
   *
   * try {
   *   await channel.httpSend('cursor-pos', { x: Math.random(), y: Math.random() })
   * } finally {
   *   await supabase.removeChannel(channel)
   * }
   * ```
   */
  async send(e, r = {}) {
    var n, s;
    if (!this.channelAdapter.canPush() && e.type === "broadcast") {
      const i = "Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery.";
      this.socket.hasLogger() ? this.socket.log("channel", i) : console.warn(i);
      const { event: a, payload: l } = e, o = {
        apikey: this.socket.apiKey ? this.socket.apiKey : "",
        "Content-Type": "application/json"
      };
      this.socket.accessTokenValue && (o.Authorization = `Bearer ${this.socket.accessTokenValue}`);
      const c = {
        method: "POST",
        headers: o,
        body: JSON.stringify({
          messages: [
            {
              topic: this.subTopic,
              event: a,
              payload: l,
              private: this.private
            }
          ]
        })
      };
      try {
        const u = await this._fetchWithTimeout(this.broadcastEndpointURL, c, (n = r.timeout) !== null && n !== void 0 ? n : this.timeout);
        return await ((s = u.body) === null || s === void 0 ? void 0 : s.cancel()), u.ok ? "ok" : "error";
      } catch (u) {
        return u instanceof Error && u.name === "AbortError" ? "timed out" : "error";
      }
    } else
      return new Promise((i) => {
        var a, l, o;
        const c = this.channelAdapter.push(e.type, e, r.timeout || this.timeout);
        e.type === "broadcast" && !(!((o = (l = (a = this.params) === null || a === void 0 ? void 0 : a.config) === null || l === void 0 ? void 0 : l.broadcast) === null || o === void 0) && o.ack) && i("ok"), c.receive("ok", () => i("ok")), c.receive("error", () => i("error")), c.receive("timeout", () => i("timed out"));
      });
  }
  /**
   * Updates the payload that will be sent the next time the channel joins (reconnects).
   * Useful for rotating access tokens or updating config without re-creating the channel.
   *
   * @category Realtime
   */
  updateJoinPayload(e) {
    this.channelAdapter.updateJoinPayload(e);
  }
  /**
   * Leaves the channel.
   *
   * Unsubscribes from server events, and instructs channel to terminate on server.
   * Triggers onClose() hooks.
   *
   * To receive leave acknowledgements, use the a `receive` hook to bind to the server ack, ie:
   * channel.unsubscribe().receive("ok", () => alert("left!") )
   *
   * @category Realtime
   */
  async unsubscribe(e = this.timeout) {
    return new Promise((r) => {
      this.channelAdapter.unsubscribe(e).receive("ok", () => r("ok")).receive("timeout", () => r("timed out")).receive("error", () => r("error"));
    });
  }
  /**
   * Destroys and stops related timers.
   *
   * @category Realtime
   */
  teardown() {
    this.channelAdapter.teardown();
  }
  /** @internal */
  async _fetchWithTimeout(e, r, n) {
    const s = new AbortController(), i = setTimeout(() => s.abort(), n), a = await this.socket.fetch(e, Object.assign(Object.assign({}, r), { signal: s.signal }));
    return clearTimeout(i), a;
  }
  /** @internal */
  _on(e, r, n) {
    var s;
    const i = e.toLocaleLowerCase(), a = r == null ? void 0 : r.filter;
    if ((a instanceof na || typeof a == "object" && a !== null && typeof a.build == "function") && (r = Object.assign(Object.assign({}, r), { filter: a.build() })), i === Le.POSTGRES_CHANGES && ((s = this.bindings[i]) === null || s === void 0 ? void 0 : s.find((u) => we.isSamePostgresFilter(u.filter, r))))
      return this.socket.log("error", `duplicate \`postgres_changes\` binding for ${this.topic} ignored`, r), this;
    const l = this.channelAdapter.on(e, n), o = {
      type: i,
      filter: r,
      callback: n,
      ref: l
    };
    return this.bindings[i] ? this.bindings[i].push(o) : this.bindings[i] = [o], this._updateFilterMessage(), this;
  }
  /**
   * Registers a callback that will be executed when the channel closes.
   *
   * @internal
   */
  _onClose(e) {
    this.channelAdapter.onClose(e);
  }
  /**
   * Registers a callback that will be executed when the channel encounteres an error.
   *
   * @internal
   */
  _onError(e) {
    this.channelAdapter.onError(e);
  }
  /** @internal */
  _updateFilterMessage() {
    this.channelAdapter.updateFilterBindings((e, r, n) => {
      var s, i, a, l, o, c, u;
      const h = e.event.toLocaleLowerCase();
      if (this._notThisChannelEvent(h, n))
        return !1;
      const f = (s = this.bindings[h]) === null || s === void 0 ? void 0 : s.find((d) => d.ref === e.ref);
      if (!f)
        return !0;
      if (["broadcast", "presence", "postgres_changes"].includes(h))
        if ("id" in f) {
          const d = f.id, m = (i = f.filter) === null || i === void 0 ? void 0 : i.event;
          return d && ((a = r.ids) === null || a === void 0 ? void 0 : a.includes(d)) && (m === "*" || (m == null ? void 0 : m.toLocaleLowerCase()) === ((l = r.data) === null || l === void 0 ? void 0 : l.type.toLocaleLowerCase()));
        } else {
          const d = (c = (o = f == null ? void 0 : f.filter) === null || o === void 0 ? void 0 : o.event) === null || c === void 0 ? void 0 : c.toLocaleLowerCase();
          return d === "*" || d === ((u = r == null ? void 0 : r.event) === null || u === void 0 ? void 0 : u.toLocaleLowerCase());
        }
      else
        return f.type.toLocaleLowerCase() === h;
    });
  }
  /** @internal */
  _notThisChannelEvent(e, r) {
    const { close: n, error: s, leave: i, join: a } = fs;
    return r && [n, s, i, a].includes(e) && r !== this.joinPush.ref;
  }
  /** @internal */
  _updateFilterTransform() {
    this.channelAdapter.updatePayloadTransform((e, r, n) => {
      if (typeof r == "object" && "ids" in r) {
        const s = r.data, { schema: i, table: a, commit_timestamp: l, type: o, errors: c } = s;
        return Object.assign(Object.assign({}, {
          schema: i,
          table: a,
          commit_timestamp: l,
          eventType: o,
          new: {},
          old: {},
          errors: c
        }), this._getPayloadRecords(s));
      }
      return r;
    });
  }
  copyBindings(e) {
    if (this.joinedOnce)
      throw new Error("cannot copy bindings into joined channel");
    for (const r in e.bindings)
      for (const n of e.bindings[r])
        this._on(n.type, n.filter, n.callback);
  }
  /**
   * Compares two optional filter values for equality.
   * Treats undefined, null, and empty string as equivalent empty values.
   * @internal
   */
  static isFilterValueEqual(e, r) {
    return (e ?? void 0) === (r ?? void 0);
  }
  /**
   * Two `postgres_changes` filters are the same when the server would collapse them into a single
   * subscription.
   * @internal
   */
  static isSamePostgresFilter(e, r) {
    var n, s, i, a;
    const l = (s = (n = e == null ? void 0 : e.select) === null || n === void 0 ? void 0 : n.join()) !== null && s !== void 0 ? s : void 0, o = (a = (i = r == null ? void 0 : r.select) === null || i === void 0 ? void 0 : i.join()) !== null && a !== void 0 ? a : void 0;
    return (e == null ? void 0 : e.event) === (r == null ? void 0 : r.event) && we.isFilterValueEqual(e == null ? void 0 : e.schema, r == null ? void 0 : r.schema) && we.isFilterValueEqual(e == null ? void 0 : e.table, r == null ? void 0 : r.table) && we.isFilterValueEqual(e == null ? void 0 : e.filter, r == null ? void 0 : r.filter) && l === o;
  }
  /** @internal */
  _getPayloadRecords(e) {
    const r = {
      new: {},
      old: {}
    };
    return (e.type === "INSERT" || e.type === "UPDATE") && (r.new = en(e.columns, e.record)), (e.type === "UPDATE" || e.type === "DELETE") && (r.old = en(e.columns, e.old_record)), r;
  }
}
class sa {
  constructor(e, r) {
    this.socket = new qi(e, r);
  }
  get timeout() {
    return this.socket.timeout;
  }
  get endPoint() {
    return this.socket.endPoint;
  }
  get transport() {
    return this.socket.transport;
  }
  get heartbeatIntervalMs() {
    return this.socket.heartbeatIntervalMs;
  }
  get heartbeatCallback() {
    return this.socket.heartbeatCallback;
  }
  set heartbeatCallback(e) {
    this.socket.heartbeatCallback = e;
  }
  get heartbeatTimer() {
    return this.socket.heartbeatTimer;
  }
  get pendingHeartbeatRef() {
    return this.socket.pendingHeartbeatRef;
  }
  get reconnectTimer() {
    return this.socket.reconnectTimer;
  }
  get vsn() {
    return this.socket.vsn;
  }
  get encode() {
    return this.socket.encode;
  }
  get decode() {
    return this.socket.decode;
  }
  get reconnectAfterMs() {
    return this.socket.reconnectAfterMs;
  }
  get sendBuffer() {
    return this.socket.sendBuffer;
  }
  get stateChangeCallbacks() {
    return this.socket.stateChangeCallbacks;
  }
  connect() {
    this.socket.connect();
  }
  disconnect(e, r, n, s = 1e4) {
    return new Promise((i) => {
      setTimeout(() => i("timeout"), s), this.socket.disconnect(() => {
        e(), i("ok");
      }, r, n);
    });
  }
  push(e) {
    this.socket.push(e);
  }
  log(e, r, n) {
    this.socket.log(e, r, n);
  }
  hasLogger() {
    return this.socket.hasLogger();
  }
  makeRef() {
    return this.socket.makeRef();
  }
  onOpen(e) {
    this.socket.onOpen(e);
  }
  onClose(e) {
    this.socket.onClose(e);
  }
  onError(e) {
    this.socket.onError(e);
  }
  onMessage(e) {
    this.socket.onMessage(e);
  }
  isConnected() {
    return this.socket.isConnected();
  }
  isConnecting() {
    return this.socket.connectionState() == vr.connecting;
  }
  isDisconnecting() {
    return this.socket.connectionState() == vr.closing;
  }
  connectionState() {
    return this.socket.connectionState();
  }
  endPointURL() {
    return this.socket.endPointURL();
  }
  sendHeartbeat() {
    this.socket.sendHeartbeat();
  }
  /**
   * @internal
   */
  getSocket() {
    return this.socket;
  }
}
const an = {
  HEARTBEAT_INTERVAL: 25e3
}, ia = [1e3, 2e3, 5e3, 1e4], aa = 1e4;
function oa() {
  const t = /* @__PURE__ */ new Map();
  return {
    get length() {
      return t.size;
    },
    clear() {
      t.clear();
    },
    getItem(e) {
      return t.has(e) ? t.get(e) : null;
    },
    key(e) {
      var r;
      return (r = Array.from(t.keys())[e]) !== null && r !== void 0 ? r : null;
    },
    removeItem(e) {
      t.delete(e);
    },
    setItem(e, r) {
      t.set(e, String(r));
    }
  };
}
function la() {
  try {
    if (typeof globalThis < "u" && globalThis.sessionStorage)
      return globalThis.sessionStorage;
  } catch {
  }
  return oa();
}
const ca = `
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`;
class ua {
  get endPoint() {
    return this.socketAdapter.endPoint;
  }
  get timeout() {
    return this.socketAdapter.timeout;
  }
  get transport() {
    return this.socketAdapter.transport;
  }
  get heartbeatCallback() {
    return this.socketAdapter.heartbeatCallback;
  }
  get heartbeatIntervalMs() {
    return this.socketAdapter.heartbeatIntervalMs;
  }
  get heartbeatTimer() {
    return this.worker ? this._workerHeartbeatTimer : this.socketAdapter.heartbeatTimer;
  }
  get pendingHeartbeatRef() {
    return this.worker ? this._pendingWorkerHeartbeatRef : this.socketAdapter.pendingHeartbeatRef;
  }
  get reconnectTimer() {
    return this.socketAdapter.reconnectTimer;
  }
  get vsn() {
    return this.socketAdapter.vsn;
  }
  get encode() {
    return this.socketAdapter.encode;
  }
  get decode() {
    return this.socketAdapter.decode;
  }
  get reconnectAfterMs() {
    return this.socketAdapter.reconnectAfterMs;
  }
  get sendBuffer() {
    return this.socketAdapter.sendBuffer;
  }
  get stateChangeCallbacks() {
    return this.socketAdapter.stateChangeCallbacks;
  }
  /**
   * Initializes the Socket.
   *
   * @param endPoint The string WebSocket endpoint, ie, "ws://example.com/socket", "wss://example.com", "/socket" (inherited host & protocol)
   * @param options.transport The Websocket Transport, for example WebSocket. This can be a custom implementation
   * @param options.timeout The default timeout in milliseconds to trigger push timeouts.
   * @param options.params The optional params to pass when connecting.
   * @param options.headers Deprecated: headers cannot be set on websocket connections and this option will be removed in the future.
   * @param options.heartbeatIntervalMs The millisec interval to send a heartbeat message.
   * @param options.heartbeatCallback The optional function to handle heartbeat status and latency.
   * @param options.logger The optional function for specialized logging, ie: logger: (kind, msg, data) => { console.log(`${kind}: ${msg}`, data) }
   * @param options.logLevel Sets the log level for Realtime
   * @param options.encode The function to encode outgoing messages. Defaults to JSON: (payload, callback) => callback(JSON.stringify(payload))
   * @param options.decode The function to decode incoming messages. Defaults to Serializer's decode.
   * @param options.reconnectAfterMs he optional function that returns the millsec reconnect interval. Defaults to stepped backoff off.
   * @param options.worker Use Web Worker to set a side flow. Defaults to false.
   * @param options.workerUrl The URL of the worker script. Defaults to https://realtime.supabase.com/worker.js that includes a heartbeat event call to keep the connection alive.
   * @param options.vsn The protocol version to use when connecting. Supported versions are "1.0.0" and "2.0.0". Defaults to "2.0.0".
   *
   * @category Realtime
   *
   * @example Using supabase-js (recommended)
   * ```ts
   * import { createClient } from '@supabase/supabase-js'
   *
   * const supabase = createClient('https://xyzcompany.supabase.co', 'your-publishable-key')
   * const channel = supabase.channel('room1')
   * channel
   *   .on('broadcast', { event: 'cursor-pos' }, (payload) => console.log(payload))
   *   .subscribe()
   * ```
   *
   * @example Standalone import for bundle-sensitive environments
   * ```ts
   * import RealtimeClient from '@supabase/realtime-js'
   *
   * const client = new RealtimeClient('https://xyzcompany.supabase.co/realtime/v1', {
   *   params: { apikey: 'your-publishable-key' },
   * })
   * client.connect()
   * ```
   */
  constructor(e, r) {
    var n;
    if (this.channels = new Array(), this.accessTokenValue = null, this.accessToken = null, this.apiKey = null, this.httpEndpoint = "", this.headers = {}, this.params = {}, this.ref = 0, this.serializer = new Pi(), this._manuallySetToken = !1, this._authPromise = null, this._authGeneration = 0, this._workerHeartbeatTimer = void 0, this._pendingWorkerHeartbeatRef = null, this._pendingDisconnectTimer = null, this._disconnectOnEmptyChannelsAfterMs = 0, this._resolveFetch = (i) => i ? (...a) => i(...a) : (...a) => fetch(...a), !(!((n = r == null ? void 0 : r.params) === null || n === void 0) && n.apikey))
      throw new Error("API key is required to connect to Realtime");
    this.apiKey = r.params.apikey;
    const s = this._initializeOptions(r);
    this.socketAdapter = new sa(e, s), this.httpEndpoint = ms(e), this.fetch = this._resolveFetch(r == null ? void 0 : r.fetch);
  }
  /**
   * Connects the socket, unless already connected.
   *
   * @category Realtime
   */
  connect() {
    if (!(this.isConnecting() || this.isDisconnecting() || this.isConnected())) {
      this.accessToken && !this._authPromise && this._setAuthSafely("connect"), this._setupConnectionHandlers();
      try {
        this.socketAdapter.connect();
      } catch (e) {
        const r = e.message;
        throw new Error(`WebSocket not available: ${r}`);
      }
      this._handleNodeJsRaceCondition();
    }
  }
  /**
   * Returns the URL of the websocket.
   * @returns string The URL of the websocket.
   *
   * @category Realtime
   */
  endpointURL() {
    return this.socketAdapter.endPointURL();
  }
  /**
   * Disconnects the socket.
   *
   * @param code A numeric status code to send on disconnect.
   * @param reason A custom reason for the disconnect.
   *
   * @category Realtime
   */
  async disconnect(e, r) {
    return this._cancelPendingDisconnect(), this.isDisconnecting() ? "ok" : await this.socketAdapter.disconnect(() => {
      clearInterval(this._workerHeartbeatTimer), this._terminateWorker();
    }, e, r);
  }
  /**
   * Returns all created channels
   *
   * @category Realtime
   */
  getChannels() {
    return this.channels;
  }
  /**
   * Unsubscribes, removes and tears down a single channel
   * @param channel A RealtimeChannel instance
   *
   * @category Realtime
   */
  async removeChannel(e) {
    const r = await e.unsubscribe();
    return r === "ok" && e.teardown(), r;
  }
  /**
   * Unsubscribes, removes and tears down all channels
   *
   * @category Realtime
   */
  async removeAllChannels() {
    const e = this.channels.map(async (n) => {
      const s = await n.unsubscribe();
      return n.teardown(), s;
    }), r = await Promise.all(e);
    return await this.disconnect(), r;
  }
  /**
   * Logs the message.
   *
   * For customized logging, `this.logger` can be overridden in Client constructor.
   *
   * @category Realtime
   */
  log(e, r, n) {
    this.socketAdapter.log(e, r, n);
  }
  /**
   * Returns true if a custom `logger` has been configured on this client.
   *
   * @category Realtime
   */
  hasLogger() {
    return this.socketAdapter.hasLogger();
  }
  /**
   * Returns the current state of the socket.
   *
   * @category Realtime
   */
  connectionState() {
    return this.socketAdapter.connectionState() || vr.closed;
  }
  /**
   * Returns `true` is the connection is open.
   *
   * @category Realtime
   */
  isConnected() {
    return this.socketAdapter.isConnected();
  }
  /**
   * Returns `true` if the connection is currently connecting.
   *
   * @category Realtime
   */
  isConnecting() {
    return this.socketAdapter.isConnecting();
  }
  /**
   * Returns `true` if the connection is currently disconnecting.
   *
   * @category Realtime
   */
  isDisconnecting() {
    return this.socketAdapter.isDisconnecting();
  }
  /**
   * Creates (or reuses) a {@link RealtimeChannel} for the provided topic.
   *
   * Topics are automatically prefixed with `realtime:` to match the Realtime service.
   * If a channel with the same topic already exists it will be returned instead of creating
   * a duplicate connection.
   *
   * @category Realtime
   */
  channel(e, r = { config: {} }) {
    const n = `realtime:${e}`, s = this.getChannels().find((i) => i.topic === n);
    if (s)
      return s;
    {
      const i = new we(`realtime:${e}`, r, this);
      return this._cancelPendingDisconnect(), this.channels.push(i), i;
    }
  }
  /**
   * Push out a message if the socket is connected.
   *
   * If the socket is not connected, the message gets enqueued within a local buffer, and sent out when a connection is next established.
   *
   * @category Realtime
   */
  push(e) {
    this.socketAdapter.push(e);
  }
  /**
   * Sets the JWT access token used for channel subscription authorization and Realtime RLS.
   *
   * If param is null it will use the `accessToken` callback function or the token set on the client.
   *
   * On callback used, it will set the value of the token internal to the client.
   *
   * When a token is explicitly provided AND no `accessToken` callback is configured,
   * it will be preserved across channel operations (including removeChannel and
   * resubscribe) and the client stays in manual-token mode.
   *
   * When an `accessToken` callback IS configured, the callback is the source of truth:
   * the client remains in callback mode and continues to refresh from it on heartbeat,
   * even after a bootstrap/override `setAuth(token)` call.
   *
   * The callback is called on connect and on every heartbeat (`heartbeatIntervalMs`,
   * default 25000ms). Its token must stay valid past the next call, or the server closes
   * the channel at expiry with no automatic resubscribe.
   *
   * @param token A JWT string to override the token set on the client.
   *
   * @example Setting the authorization header
   * // Use a manual token (preserved across resubscribes when no accessToken callback is set)
   * client.realtime.setAuth('my-custom-jwt')
   *
   * // Switch back to using the accessToken callback
   * client.realtime.setAuth()
   *
   * @category Realtime
   */
  async setAuth(e = null) {
    const r = ++this._authGeneration, n = this._performAuth(e, r);
    r === this._authGeneration && (this._authPromise = n);
    try {
      await n;
    } finally {
      this._authPromise === n && (this._authPromise = null);
    }
  }
  /**
   * Returns true if the current access token was explicitly set via setAuth(token),
   * false if it was obtained via the accessToken callback.
   * @internal
   */
  _isManualToken() {
    return this._manuallySetToken;
  }
  /**
   * Sends a heartbeat message if the socket is connected.
   *
   * @category Realtime
   */
  async sendHeartbeat() {
    this.socketAdapter.sendHeartbeat();
  }
  /**
   * Sets a callback that receives lifecycle events for internal heartbeat messages.
   * Useful for instrumenting connection health (e.g. sent/ok/timeout).
   *
   * @category Realtime
   */
  onHeartbeat(e) {
    this.socketAdapter.heartbeatCallback = this._wrapHeartbeatCallback(e);
  }
  /**
   * Return the next message ref, accounting for overflows
   *
   * @internal
   */
  _makeRef() {
    return this.socketAdapter.makeRef();
  }
  /**
   * Removes a channel from RealtimeClient
   *
   * @param channel An open subscription.
   *
   * @internal
   */
  _remove(e) {
    this.channels = this.channels.filter((r) => r.topic !== e.topic), this.channels.length === 0 && (this.log("transport", "no channels remaining, scheduling disconnect"), this._schedulePendingDisconnect());
  }
  /** @internal */
  _schedulePendingDisconnect() {
    if (this._cancelPendingDisconnect(), this._disconnectOnEmptyChannelsAfterMs === 0) {
      this.log("transport", "disconnecting immediately - no channels"), this.disconnect();
      return;
    }
    this._pendingDisconnectTimer = setTimeout(() => {
      this._pendingDisconnectTimer = null, this.channels.length === 0 && (this.log("transport", "deferred disconnect fired - no channels, disconnecting"), this.disconnect());
    }, this._disconnectOnEmptyChannelsAfterMs), this.log("transport", `deferred disconnect scheduled in ${this._disconnectOnEmptyChannelsAfterMs}ms`);
  }
  /** @internal */
  _cancelPendingDisconnect() {
    this._pendingDisconnectTimer !== null && (this.log("transport", "pending disconnect cancelled - channel activity detected"), clearTimeout(this._pendingDisconnectTimer), this._pendingDisconnectTimer = null);
  }
  /**
   * Perform the actual auth operation
   * @internal
   */
  async _performAuth(e, r) {
    let n, s = !1;
    if (e)
      n = e, s = !0;
    else if (this.accessToken)
      try {
        n = await this.accessToken();
      } catch (i) {
        this.log("error", "Error fetching access token from callback", i), n = this.accessTokenValue;
      }
    else
      n = this.accessTokenValue;
    r === this._authGeneration && (this.accessToken ? this._manuallySetToken = !1 : s && (this._manuallySetToken = !0), this.accessTokenValue != n && (this.accessTokenValue = n, this.channels.forEach((i) => {
      const a = {
        access_token: n,
        version: wi
      };
      i.updateJoinPayload(a), i.joinedOnce && i.channelAdapter.isJoined() && i.channelAdapter.push(fs.access_token, {
        access_token: n
      });
    })));
  }
  /**
   * Wait for any in-flight auth operations to complete
   * @internal
   */
  async _waitForAuthIfNeeded() {
    this._authPromise && await this._authPromise;
  }
  /**
   * Safely call setAuth with standardized error handling
   * @internal
   */
  _setAuthSafely(e = "general") {
    this._isManualToken() || this.setAuth().catch((r) => {
      this.log("error", `Error setting auth in ${e}`, r);
    });
  }
  /** @internal */
  _setupConnectionHandlers() {
    this.socketAdapter.onOpen(() => {
      (this._authPromise || (this.accessToken && !this.accessTokenValue ? this.setAuth() : Promise.resolve())).catch((r) => {
        this.log("error", "error waiting for auth on connect", r);
      }), this.worker && !this.workerRef && this._startWorkerHeartbeat();
    }), this.socketAdapter.onClose(() => {
      this.worker && this.workerRef && this._terminateWorker();
    }), this.socketAdapter.onMessage((e) => {
      e.ref && e.ref === this._pendingWorkerHeartbeatRef && (this._pendingWorkerHeartbeatRef = null);
    });
  }
  /** @internal */
  _handleNodeJsRaceCondition() {
    this.socketAdapter.isConnected() && this.socketAdapter.getSocket().onConnOpen();
  }
  /** @internal */
  _wrapHeartbeatCallback(e) {
    return (r, n) => {
      r !== "disconnected" && (r == "sent" && this._setAuthSafely(), e && e(r, n));
    };
  }
  /** @internal */
  _startWorkerHeartbeat() {
    this.workerUrl ? this.log("worker", `starting worker for from ${this.workerUrl}`) : this.log("worker", "starting default worker");
    const e = this._workerObjectUrl(this.workerUrl);
    this.workerRef = new Worker(e), this.workerRef.onerror = (r) => {
      this.log("worker", "worker error", r.message), this._terminateWorker(), this.disconnect();
    }, this.workerRef.onmessage = (r) => {
      r.data.event === "keepAlive" && this.sendHeartbeat();
    }, this.workerRef.postMessage({
      event: "start",
      interval: this.heartbeatIntervalMs
    });
  }
  /**
   * Terminate the Web Worker and clear the reference
   * @internal
   */
  _terminateWorker() {
    this.workerRef && (this.log("worker", "terminating worker"), this.workerRef.terminate(), this.workerRef = void 0);
  }
  /** @internal */
  _workerObjectUrl(e) {
    let r;
    if (e)
      r = e;
    else {
      const n = new Blob([ca], { type: "application/javascript" });
      r = URL.createObjectURL(n);
    }
    return r;
  }
  /**
   * Initialize socket options with defaults
   * @internal
   */
  _initializeOptions(e) {
    var r, n, s, i, a, l, o, c, u, h, f, d;
    this.worker = (r = e == null ? void 0 : e.worker) !== null && r !== void 0 ? r : !1, this.accessToken = (n = e == null ? void 0 : e.accessToken) !== null && n !== void 0 ? n : null;
    const m = {};
    m.timeout = (s = e == null ? void 0 : e.timeout) !== null && s !== void 0 ? s : Ti, m.heartbeatIntervalMs = (i = e == null ? void 0 : e.heartbeatIntervalMs) !== null && i !== void 0 ? i : an.HEARTBEAT_INTERVAL, this._disconnectOnEmptyChannelsAfterMs = (a = e == null ? void 0 : e.disconnectOnEmptyChannelsAfterMs) !== null && a !== void 0 ? a : 2 * ((l = e == null ? void 0 : e.heartbeatIntervalMs) !== null && l !== void 0 ? l : an.HEARTBEAT_INTERVAL), m.transport = (o = e == null ? void 0 : e.transport) !== null && o !== void 0 ? o : _i.getWebSocketConstructor(), m.params = e == null ? void 0 : e.params, m.logger = e == null ? void 0 : e.logger, m.heartbeatCallback = this._wrapHeartbeatCallback(e == null ? void 0 : e.heartbeatCallback), m.sessionStorage = (c = e == null ? void 0 : e.sessionStorage) !== null && c !== void 0 ? c : la(), m.reconnectAfterMs = (u = e == null ? void 0 : e.reconnectAfterMs) !== null && u !== void 0 ? u : ((A) => ia[A - 1] || aa);
    let b, _;
    const T = (h = e == null ? void 0 : e.vsn) !== null && h !== void 0 ? h : Ei;
    switch (T) {
      case Si:
        b = (A, E) => E(JSON.stringify(A)), _ = (A, E) => E(JSON.parse(A));
        break;
      case ds:
        b = this.serializer.encode.bind(this.serializer), _ = this.serializer.decode.bind(this.serializer);
        break;
      default:
        throw new Error(`Unsupported serializer version: ${m.vsn}`);
    }
    if (m.vsn = T, m.encode = (f = e == null ? void 0 : e.encode) !== null && f !== void 0 ? f : b, m.decode = (d = e == null ? void 0 : e.decode) !== null && d !== void 0 ? d : _, m.beforeReconnect = this._reconnectAuth.bind(this), (e != null && e.logLevel || e != null && e.log_level) && (this.logLevel = e.logLevel || e.log_level, m.params = Object.assign(Object.assign({}, m.params), { log_level: this.logLevel })), this.worker) {
      if (typeof window < "u" && !window.Worker)
        throw new Error("Web Worker is not supported");
      this.workerUrl = e == null ? void 0 : e.workerUrl, m.autoSendHeartbeat = !this.worker;
    }
    return m;
  }
  /** @internal */
  async _reconnectAuth() {
    await this._waitForAuthIfNeeded(), this.isConnected() || this.connect();
  }
}
var mt = class extends Error {
  constructor(t, e) {
    var r;
    super(t), this.name = "IcebergError", this.status = e.status, this.icebergType = e.icebergType, this.icebergCode = e.icebergCode, this.details = e.details, this.isCommitStateUnknown = e.icebergType === "CommitStateUnknownException" || [500, 502, 504].includes(e.status) && ((r = e.icebergType) == null ? void 0 : r.includes("CommitState")) === !0;
  }
  /**
   * Returns true if the error is a 404 Not Found error.
   */
  isNotFound() {
    return this.status === 404;
  }
  /**
   * Returns true if the error is a 409 Conflict error.
   */
  isConflict() {
    return this.status === 409;
  }
  /**
   * Returns true if the error is a 419 Authentication Timeout error.
   */
  isAuthenticationTimeout() {
    return this.status === 419;
  }
};
function ha(t, e, r) {
  const n = new URL(e, t);
  if (r)
    for (const [s, i] of Object.entries(r))
      i !== void 0 && n.searchParams.set(s, i);
  return n.toString();
}
async function da(t) {
  return !t || t.type === "none" ? {} : t.type === "bearer" ? { Authorization: `Bearer ${t.token}` } : t.type === "header" ? { [t.name]: t.value } : t.type === "custom" ? await t.getHeaders() : {};
}
function fa(t) {
  const e = t.fetchImpl ?? globalThis.fetch;
  return {
    async request({
      method: r,
      path: n,
      query: s,
      body: i,
      headers: a
    }) {
      const l = ha(t.baseUrl, n, s), o = await da(t.auth), c = await e(l, {
        method: r,
        headers: {
          ...i ? { "Content-Type": "application/json" } : {},
          ...o,
          ...a
        },
        body: i ? JSON.stringify(i) : void 0
      }), u = await c.text(), h = (c.headers.get("content-type") || "").includes("application/json"), f = h && u ? JSON.parse(u) : u;
      if (!c.ok) {
        const d = h ? f : void 0, m = d == null ? void 0 : d.error;
        throw new mt(
          (m == null ? void 0 : m.message) ?? `Request failed with status ${c.status}`,
          {
            status: c.status,
            icebergType: m == null ? void 0 : m.type,
            icebergCode: m == null ? void 0 : m.code,
            details: d
          }
        );
      }
      return { status: c.status, headers: c.headers, data: f };
    }
  };
}
function Pt(t) {
  return t.join("");
}
var pa = class {
  constructor(t, e = "") {
    this.client = t, this.prefix = e;
  }
  async listNamespaces(t) {
    const e = t ? { parent: Pt(t.namespace) } : void 0;
    return (await this.client.request({
      method: "GET",
      path: `${this.prefix}/namespaces`,
      query: e
    })).data.namespaces.map((n) => ({ namespace: n }));
  }
  async createNamespace(t, e) {
    const r = {
      namespace: t.namespace,
      properties: e == null ? void 0 : e.properties
    };
    return (await this.client.request({
      method: "POST",
      path: `${this.prefix}/namespaces`,
      body: r
    })).data;
  }
  async dropNamespace(t) {
    await this.client.request({
      method: "DELETE",
      path: `${this.prefix}/namespaces/${Pt(t.namespace)}`
    });
  }
  async loadNamespaceMetadata(t) {
    return {
      properties: (await this.client.request({
        method: "GET",
        path: `${this.prefix}/namespaces/${Pt(t.namespace)}`
      })).data.properties
    };
  }
  async namespaceExists(t) {
    try {
      return await this.client.request({
        method: "HEAD",
        path: `${this.prefix}/namespaces/${Pt(t.namespace)}`
      }), !0;
    } catch (e) {
      if (e instanceof mt && e.status === 404)
        return !1;
      throw e;
    }
  }
  async createNamespaceIfNotExists(t, e) {
    try {
      return await this.createNamespace(t, e);
    } catch (r) {
      if (r instanceof mt && r.status === 409)
        return;
      throw r;
    }
  }
};
function ze(t) {
  return t.join("");
}
var ma = class {
  constructor(t, e = "", r) {
    this.client = t, this.prefix = e, this.accessDelegation = r;
  }
  async listTables(t) {
    return (await this.client.request({
      method: "GET",
      path: `${this.prefix}/namespaces/${ze(t.namespace)}/tables`
    })).data.identifiers;
  }
  async createTable(t, e) {
    const r = {};
    return this.accessDelegation && (r["X-Iceberg-Access-Delegation"] = this.accessDelegation), (await this.client.request({
      method: "POST",
      path: `${this.prefix}/namespaces/${ze(t.namespace)}/tables`,
      body: e,
      headers: r
    })).data.metadata;
  }
  async updateTable(t, e) {
    const r = await this.client.request({
      method: "POST",
      path: `${this.prefix}/namespaces/${ze(t.namespace)}/tables/${t.name}`,
      body: e
    });
    return {
      "metadata-location": r.data["metadata-location"],
      metadata: r.data.metadata
    };
  }
  async dropTable(t, e) {
    await this.client.request({
      method: "DELETE",
      path: `${this.prefix}/namespaces/${ze(t.namespace)}/tables/${t.name}`,
      query: { purgeRequested: String((e == null ? void 0 : e.purge) ?? !1) }
    });
  }
  async loadTable(t) {
    const e = {};
    return this.accessDelegation && (e["X-Iceberg-Access-Delegation"] = this.accessDelegation), (await this.client.request({
      method: "GET",
      path: `${this.prefix}/namespaces/${ze(t.namespace)}/tables/${t.name}`,
      headers: e
    })).data.metadata;
  }
  async tableExists(t) {
    const e = {};
    this.accessDelegation && (e["X-Iceberg-Access-Delegation"] = this.accessDelegation);
    try {
      return await this.client.request({
        method: "HEAD",
        path: `${this.prefix}/namespaces/${ze(t.namespace)}/tables/${t.name}`,
        headers: e
      }), !0;
    } catch (r) {
      if (r instanceof mt && r.status === 404)
        return !1;
      throw r;
    }
  }
  async createTableIfNotExists(t, e) {
    try {
      return await this.createTable(t, e);
    } catch (r) {
      if (r instanceof mt && r.status === 409)
        return await this.loadTable({ namespace: t.namespace, name: e.name });
      throw r;
    }
  }
}, ga = class {
  /**
   * Creates a new Iceberg REST Catalog client.
   *
   * @param options - Configuration options for the catalog client
   */
  constructor(t) {
    var n;
    let e = "v1";
    t.catalogName && (e += `/${t.catalogName}`);
    const r = t.baseUrl.endsWith("/") ? t.baseUrl : `${t.baseUrl}/`;
    this.client = fa({
      baseUrl: r,
      auth: t.auth,
      fetchImpl: t.fetch
    }), this.accessDelegation = (n = t.accessDelegation) == null ? void 0 : n.join(","), this.namespaceOps = new pa(this.client, e), this.tableOps = new ma(this.client, e, this.accessDelegation);
  }
  /**
   * Lists all namespaces in the catalog.
   *
   * @param parent - Optional parent namespace to list children under
   * @returns Array of namespace identifiers
   *
   * @example
   * ```typescript
   * // List all top-level namespaces
   * const namespaces = await catalog.listNamespaces();
   *
   * // List namespaces under a parent
   * const children = await catalog.listNamespaces({ namespace: ['analytics'] });
   * ```
   */
  async listNamespaces(t) {
    return this.namespaceOps.listNamespaces(t);
  }
  /**
   * Creates a new namespace in the catalog.
   *
   * @param id - Namespace identifier to create
   * @param metadata - Optional metadata properties for the namespace
   * @returns Response containing the created namespace and its properties
   *
   * @example
   * ```typescript
   * const response = await catalog.createNamespace(
   *   { namespace: ['analytics'] },
   *   { properties: { owner: 'data-team' } }
   * );
   * console.log(response.namespace); // ['analytics']
   * console.log(response.properties); // { owner: 'data-team', ... }
   * ```
   */
  async createNamespace(t, e) {
    return this.namespaceOps.createNamespace(t, e);
  }
  /**
   * Drops a namespace from the catalog.
   *
   * The namespace must be empty (contain no tables) before it can be dropped.
   *
   * @param id - Namespace identifier to drop
   *
   * @example
   * ```typescript
   * await catalog.dropNamespace({ namespace: ['analytics'] });
   * ```
   */
  async dropNamespace(t) {
    await this.namespaceOps.dropNamespace(t);
  }
  /**
   * Loads metadata for a namespace.
   *
   * @param id - Namespace identifier to load
   * @returns Namespace metadata including properties
   *
   * @example
   * ```typescript
   * const metadata = await catalog.loadNamespaceMetadata({ namespace: ['analytics'] });
   * console.log(metadata.properties);
   * ```
   */
  async loadNamespaceMetadata(t) {
    return this.namespaceOps.loadNamespaceMetadata(t);
  }
  /**
   * Lists all tables in a namespace.
   *
   * @param namespace - Namespace identifier to list tables from
   * @returns Array of table identifiers
   *
   * @example
   * ```typescript
   * const tables = await catalog.listTables({ namespace: ['analytics'] });
   * console.log(tables); // [{ namespace: ['analytics'], name: 'events' }, ...]
   * ```
   */
  async listTables(t) {
    return this.tableOps.listTables(t);
  }
  /**
   * Creates a new table in the catalog.
   *
   * @param namespace - Namespace to create the table in
   * @param request - Table creation request including name, schema, partition spec, etc.
   * @returns Table metadata for the created table
   *
   * @example
   * ```typescript
   * const metadata = await catalog.createTable(
   *   { namespace: ['analytics'] },
   *   {
   *     name: 'events',
   *     schema: {
   *       type: 'struct',
   *       fields: [
   *         { id: 1, name: 'id', type: 'long', required: true },
   *         { id: 2, name: 'timestamp', type: 'timestamp', required: true }
   *       ],
   *       'schema-id': 0
   *     },
   *     'partition-spec': {
   *       'spec-id': 0,
   *       fields: [
   *         { source_id: 2, field_id: 1000, name: 'ts_day', transform: 'day' }
   *       ]
   *     }
   *   }
   * );
   * ```
   */
  async createTable(t, e) {
    return this.tableOps.createTable(t, e);
  }
  /**
   * Updates an existing table's metadata.
   *
   * Can update the schema, partition spec, or properties of a table.
   *
   * @param id - Table identifier to update
   * @param request - Update request with fields to modify
   * @returns Response containing the metadata location and updated table metadata
   *
   * @example
   * ```typescript
   * const response = await catalog.updateTable(
   *   { namespace: ['analytics'], name: 'events' },
   *   {
   *     properties: { 'read.split.target-size': '134217728' }
   *   }
   * );
   * console.log(response['metadata-location']); // s3://...
   * console.log(response.metadata); // TableMetadata object
   * ```
   */
  async updateTable(t, e) {
    return this.tableOps.updateTable(t, e);
  }
  /**
   * Drops a table from the catalog.
   *
   * @param id - Table identifier to drop
   *
   * @example
   * ```typescript
   * await catalog.dropTable({ namespace: ['analytics'], name: 'events' });
   * ```
   */
  async dropTable(t, e) {
    await this.tableOps.dropTable(t, e);
  }
  /**
   * Loads metadata for a table.
   *
   * @param id - Table identifier to load
   * @returns Table metadata including schema, partition spec, location, etc.
   *
   * @example
   * ```typescript
   * const metadata = await catalog.loadTable({ namespace: ['analytics'], name: 'events' });
   * console.log(metadata.schema);
   * console.log(metadata.location);
   * ```
   */
  async loadTable(t) {
    return this.tableOps.loadTable(t);
  }
  /**
   * Checks if a namespace exists in the catalog.
   *
   * @param id - Namespace identifier to check
   * @returns True if the namespace exists, false otherwise
   *
   * @example
   * ```typescript
   * const exists = await catalog.namespaceExists({ namespace: ['analytics'] });
   * console.log(exists); // true or false
   * ```
   */
  async namespaceExists(t) {
    return this.namespaceOps.namespaceExists(t);
  }
  /**
   * Checks if a table exists in the catalog.
   *
   * @param id - Table identifier to check
   * @returns True if the table exists, false otherwise
   *
   * @example
   * ```typescript
   * const exists = await catalog.tableExists({ namespace: ['analytics'], name: 'events' });
   * console.log(exists); // true or false
   * ```
   */
  async tableExists(t) {
    return this.tableOps.tableExists(t);
  }
  /**
   * Creates a namespace if it does not exist.
   *
   * If the namespace already exists, returns void. If created, returns the response.
   *
   * @param id - Namespace identifier to create
   * @param metadata - Optional metadata properties for the namespace
   * @returns Response containing the created namespace and its properties, or void if it already exists
   *
   * @example
   * ```typescript
   * const response = await catalog.createNamespaceIfNotExists(
   *   { namespace: ['analytics'] },
   *   { properties: { owner: 'data-team' } }
   * );
   * if (response) {
   *   console.log('Created:', response.namespace);
   * } else {
   *   console.log('Already exists');
   * }
   * ```
   */
  async createNamespaceIfNotExists(t, e) {
    return this.namespaceOps.createNamespaceIfNotExists(t, e);
  }
  /**
   * Creates a table if it does not exist.
   *
   * If the table already exists, returns its metadata instead.
   *
   * @param namespace - Namespace to create the table in
   * @param request - Table creation request including name, schema, partition spec, etc.
   * @returns Table metadata for the created or existing table
   *
   * @example
   * ```typescript
   * const metadata = await catalog.createTableIfNotExists(
   *   { namespace: ['analytics'] },
   *   {
   *     name: 'events',
   *     schema: {
   *       type: 'struct',
   *       fields: [
   *         { id: 1, name: 'id', type: 'long', required: true },
   *         { id: 2, name: 'timestamp', type: 'timestamp', required: true }
   *       ],
   *       'schema-id': 0
   *     }
   *   }
   * );
   * ```
   */
  async createTableIfNotExists(t, e) {
    return this.tableOps.createTableIfNotExists(t, e);
  }
};
function gt(t) {
  "@babel/helpers - typeof";
  return gt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, gt(t);
}
function ya(t, e) {
  if (gt(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(t, e);
    if (gt(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
function ba(t) {
  var e = ya(t, "string");
  return gt(e) == "symbol" ? e : e + "";
}
function va(t, e, r) {
  return (e = ba(e)) in t ? Object.defineProperty(t, e, {
    value: r,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[e] = r, t;
}
function on(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(t);
    e && (n = n.filter(function(s) {
      return Object.getOwnPropertyDescriptor(t, s).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function R(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? on(Object(r), !0).forEach(function(n) {
      va(t, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : on(Object(r)).forEach(function(n) {
      Object.defineProperty(t, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return t;
}
var Jt = class extends Error {
  constructor(t, e = "storage", r, n) {
    super(t), this.__isStorageError = !0, this.namespace = e, this.name = e === "vectors" ? "StorageVectorsError" : "StorageError", this.status = r, this.statusCode = n;
  }
  toJSON() {
    return {
      name: this.name,
      message: this.message,
      status: this.status,
      statusCode: this.statusCode
    };
  }
};
function Yt(t) {
  return typeof t == "object" && t !== null && "__isStorageError" in t;
}
var Sr = class extends Jt {
  constructor(t, e, r, n = "storage", s) {
    super(t, n, e, r), this.name = n === "vectors" ? "StorageVectorsApiError" : "StorageApiError", this.status = e, this.statusCode = r, this.code = s;
  }
  toJSON() {
    return R(R({}, super.toJSON()), {}, { code: this.code });
  }
}, ys = class extends Jt {
  constructor(t, e, r = "storage") {
    super(t, r), this.name = r === "vectors" ? "StorageVectorsUnknownError" : "StorageUnknownError", this.originalError = e;
  }
};
function Bt(t, e, r) {
  const n = R({}, t), s = e.toLowerCase();
  for (const i of Object.keys(n)) i.toLowerCase() === s && delete n[i];
  return n[s] = r, n;
}
function _a(t) {
  const e = {};
  for (const [r, n] of Object.entries(t)) e[r.toLowerCase()] = n;
  return e;
}
const ka = (t) => t ? (...e) => t(...e) : (...e) => fetch(...e), wa = (t) => {
  if (typeof t != "object" || t === null) return !1;
  const e = Object.getPrototypeOf(t);
  return (e === null || e === Object.prototype || Object.getPrototypeOf(e) === null) && !(Symbol.toStringTag in t) && !(Symbol.iterator in t);
}, Er = (t) => {
  if (Array.isArray(t)) return t.map((r) => Er(r));
  if (typeof t == "function" || t !== Object(t)) return t;
  const e = {};
  return Object.entries(t).forEach(([r, n]) => {
    const s = r.replace(/([-_][a-z])/gi, (i) => i.toUpperCase().replace(/[-_]/g, ""));
    e[s] = Er(n);
  }), e;
}, Sa = (t) => !t || typeof t != "string" || t.length === 0 || t.length > 100 || t.trim() !== t || t.includes("/") || t.includes("\\") ? !1 : /^[\w!.\*'() &$@=;:+,?-]+$/.test(t), Tr = (t) => t.split("/").map(encodeURIComponent).join("/"), ln = (t) => {
  if (typeof t == "object" && t !== null) {
    const e = t;
    if (typeof e.msg == "string") return e.msg;
    if (typeof e.message == "string") return e.message;
    if (typeof e.error_description == "string") return e.error_description;
    if (typeof e.error == "string") return e.error;
    if (typeof e.error == "object" && e.error !== null) {
      const r = e.error;
      if (typeof r.message == "string") return r.message;
    }
  }
  return JSON.stringify(t);
}, Ea = async (t, e, r, n) => {
  if (t !== null && typeof t == "object" && "json" in t && typeof t.json == "function") {
    const s = t;
    let i = parseInt(String(s.status), 10);
    Number.isFinite(i) || (i = 500), s.json().then((a) => {
      const l = (a == null ? void 0 : a.statusCode) || (a == null ? void 0 : a.code) || i + "";
      e(new Sr(ln(a), i, l, n, a == null ? void 0 : a.code));
    }).catch(() => {
      const a = i + "";
      e(new Sr(s.statusText || `HTTP ${i} error`, i, a, n));
    });
  } else e(new ys(ln(t), t, n));
}, Ta = (t, e, r, n) => {
  const s = {
    method: t,
    headers: (e == null ? void 0 : e.headers) || {}
  };
  if (t === "GET" || t === "HEAD" || !n) return R(R({}, s), r);
  if (wa(n)) {
    var i;
    const a = (e == null ? void 0 : e.headers) || {};
    let l;
    for (const [o, c] of Object.entries(a)) o.toLowerCase() === "content-type" && (l = c);
    s.headers = Bt(a, "Content-Type", (i = l) !== null && i !== void 0 ? i : "application/json"), s.body = JSON.stringify(n);
  } else s.body = n;
  return e != null && e.duplex && (s.duplex = e.duplex), R(R({}, s), r);
};
async function at(t, e, r, n, s, i, a) {
  return new Promise((l, o) => {
    t(r, Ta(e, n, s, i)).then((c) => {
      if (!c.ok) throw c;
      if (n != null && n.noResolveJson) return c;
      if (a === "vectors") {
        const u = c.headers.get("content-type");
        if (c.headers.get("content-length") === "0" || c.status === 204) return {};
        if (!u || !u.includes("application/json")) return {};
      }
      return c.json();
    }).then((c) => l(c)).catch((c) => Ea(c, o, n, a));
  });
}
function bs(t = "storage") {
  return {
    get: async (e, r, n, s) => at(e, "GET", r, n, s, void 0, t),
    post: async (e, r, n, s, i) => at(e, "POST", r, s, i, n, t),
    put: async (e, r, n, s, i) => at(e, "PUT", r, s, i, n, t),
    head: async (e, r, n, s) => at(e, "HEAD", r, R(R({}, n), {}, { noResolveJson: !0 }), s, void 0, t),
    remove: async (e, r, n, s, i) => at(e, "DELETE", r, s, i, n, t)
  };
}
const Ca = bs("storage"), { get: Qe, post: ue, put: Mt, head: Aa, remove: et } = Ca, ne = bs("vectors");
var st = class {
  /**
  * Creates a new BaseApiClient instance
  * @param url - Base URL for API requests
  * @param headers - Default headers for API requests
  * @param fetch - Optional custom fetch implementation
  * @param namespace - Error namespace ('storage' or 'vectors')
  */
  constructor(t, e = {}, r, n = "storage") {
    this.shouldThrowOnError = !1, this.url = t, this.headers = _a(e), this.fetch = ka(r), this.namespace = n;
  }
  /**
  * Enable throwing errors instead of returning them.
  * When enabled, errors are thrown instead of returned in { data, error } format.
  *
  * @returns this - For method chaining
  */
  throwOnError() {
    return this.shouldThrowOnError = !0, this;
  }
  /**
  * Set an HTTP header for the request.
  * Creates a shallow copy of headers to avoid mutating shared state.
  *
  * @param name - Header name
  * @param value - Header value
  * @returns this - For method chaining
  */
  setHeader(t, e) {
    return this.headers = Bt(this.headers, t, e), this;
  }
  /**
  * Handles API operation with standardized error handling
  * Eliminates repetitive try-catch blocks across all API methods
  *
  * This wrapper:
  * 1. Executes the operation
  * 2. Returns { data, error: null } on success
  * 3. Returns { data: null, error } on failure (if shouldThrowOnError is false)
  * 4. Throws error on failure (if shouldThrowOnError is true)
  *
  * @typeParam T - The expected data type from the operation
  * @param operation - Async function that performs the API call
  * @returns Promise with { data, error } tuple
  *
  * @example Handling an operation
  * ```typescript
  * async listBuckets() {
  *   return this.handleOperation(async () => {
  *     return await get(this.fetch, `${this.url}/bucket`, {
  *       headers: this.headers,
  *     })
  *   })
  * }
  * ```
  */
  async handleOperation(t) {
    var e = this;
    try {
      return {
        data: await t(),
        error: null
      };
    } catch (r) {
      if (e.shouldThrowOnError) throw r;
      if (Yt(r)) return {
        data: null,
        error: r
      };
      throw r;
    }
  }
};
let vs;
vs = Symbol.toStringTag;
var Ra = class {
  constructor(t, e) {
    this.downloadFn = t, this.shouldThrowOnError = e, this[vs] = "StreamDownloadBuilder", this.promise = null;
  }
  then(t, e) {
    return this.getPromise().then(t, e);
  }
  catch(t) {
    return this.getPromise().catch(t);
  }
  finally(t) {
    return this.getPromise().finally(t);
  }
  getPromise() {
    return this.promise || (this.promise = this.execute()), this.promise;
  }
  async execute() {
    var t = this;
    try {
      return {
        data: (await t.downloadFn()).body,
        error: null
      };
    } catch (e) {
      if (t.shouldThrowOnError) throw e;
      if (Yt(e)) return {
        data: null,
        error: e
      };
      throw e;
    }
  }
};
let _s;
_s = Symbol.toStringTag;
var Pa = class {
  constructor(t, e) {
    this.downloadFn = t, this.shouldThrowOnError = e, this[_s] = "BlobDownloadBuilder", this.promise = null;
  }
  asStream() {
    return new Ra(this.downloadFn, this.shouldThrowOnError);
  }
  then(t, e) {
    return this.getPromise().then(t, e);
  }
  catch(t) {
    return this.getPromise().catch(t);
  }
  finally(t) {
    return this.getPromise().finally(t);
  }
  getPromise() {
    return this.promise || (this.promise = this.execute()), this.promise;
  }
  async execute() {
    var t = this;
    try {
      return {
        data: await (await t.downloadFn()).blob(),
        error: null
      };
    } catch (e) {
      if (t.shouldThrowOnError) throw e;
      if (Yt(e)) return {
        data: null,
        error: e
      };
      throw e;
    }
  }
};
const nr = {
  limit: 100,
  offset: 0,
  sortBy: {
    column: "name",
    order: "asc"
  }
}, cn = {
  cacheControl: "3600",
  contentType: "text/plain;charset=UTF-8",
  upsert: !1
};
var Oa = class extends st {
  constructor(t, e = {}, r, n) {
    super(t, e, n, "storage"), this.bucketId = r;
  }
  /**
  * Uploads a file to an existing bucket or replaces an existing file at the specified path with a new one.
  *
  * @param method HTTP method.
  * @param path The relative file path. Should be of the format `folder/subfolder/filename.png`. The bucket must already exist before attempting to upload.
  * @param fileBody The body of the file to be stored in the bucket.
  */
  async uploadOrUpdate(t, e, r, n) {
    var s = this;
    return s.handleOperation(async () => {
      let i;
      const a = R(R({}, cn), n);
      let l = R(R({}, s.headers), t === "POST" && { "x-upsert": String(a.upsert) });
      const o = a.metadata;
      if (typeof Blob < "u" && r instanceof Blob || typeof FormData < "u" && r instanceof FormData ? i = s.prepareUploadFormData(r, a) : (i = r, l["cache-control"] = `max-age=${a.cacheControl}`, l["content-type"] = a.contentType, a.contentEncoding && (l["content-encoding"] = a.contentEncoding), o && (l["x-metadata"] = s.toBase64(s.encodeMetadata(o))), (typeof ReadableStream < "u" && i instanceof ReadableStream || i && typeof i == "object" && "pipe" in i && typeof i.pipe == "function") && !a.duplex && (a.duplex = "half")), n != null && n.headers) for (const [f, d] of Object.entries(n.headers)) l = Bt(l, f, d);
      const c = s._removeEmptyFolders(e), u = s._getFinalPath(c), h = await (t == "PUT" ? Mt : ue)(s.fetch, `${s.url}/object/${u}`, i, R({ headers: l }, a != null && a.duplex ? { duplex: a.duplex } : {}));
      return {
        path: c,
        id: h.Id,
        fullPath: h.Key
      };
    });
  }
  /**
  * Uploads a file to an existing bucket.
  *
  * @category Storage
  * @subcategory File Buckets
  * @param path The file path, including the file name. Should be of the format `folder/subfolder/filename.png`. The bucket must already exist before attempting to upload.
  * @param fileBody The body of the file to be stored in the bucket.
  * @param fileOptions Optional file upload options including cacheControl, contentType, contentEncoding, upsert, and metadata.
  * @returns Promise with response containing file path, id, and fullPath or error
  *
  * @example Upload file
  * ```js
  * const avatarFile = event.target.files[0]
  * const { data, error } = await supabase
  *   .storage
  *   .from('avatars')
  *   .upload('public/avatar1.png', avatarFile, {
  *     cacheControl: '3600',
  *     upsert: false
  *   })
  * ```
  *
  * Response:
  * ```json
  * {
  *   "data": {
  *     "path": "public/avatar1.png",
  *     "fullPath": "avatars/public/avatar1.png"
  *   },
  *   "error": null
  * }
  * ```
  *
  * @example Upload file using `ArrayBuffer` from base64 file data
  * ```js
  * import { decode } from 'base64-arraybuffer'
  *
  * const { data, error } = await supabase
  *   .storage
  *   .from('avatars')
  *   .upload('public/avatar1.png', decode('base64FileData'), {
  *     contentType: 'image/png'
  *   })
  * ```
  *
  * @example Handling errors
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .from('avatars')
  *   .upload('public/avatar1.png', avatarFile)
  *
  * if (error) {
  *   // Log the full error so fields like `statusCode` and `error` (the
  *   // Storage error name, e.g. "Duplicate") aren't hidden behind `error.message`.
  *   console.error(error)
  *   return
  * }
  * ```
  *
  * @remarks
  * - RLS policy permissions required:
  *   - `buckets` table permissions: none
  *   - `objects` table permissions: only `insert` when you are uploading new files and `select`, `insert` and `update` when you are upserting files
  * - Refer to the [Storage guide](/docs/guides/storage/security/access-control) on how access control works
  * - For React Native, using either `Blob`, `File` or `FormData` does not work as intended. Upload file using `ArrayBuffer` from base64 file data instead, see example below.
  */
  async upload(t, e, r) {
    return this.uploadOrUpdate("POST", t, e, r);
  }
  /**
  * Upload a file with a token generated from `createSignedUploadUrl`.
  *
  * @category Storage
  * @subcategory File Buckets
  * @param path The file path, including the file name. Should be of the format `folder/subfolder/filename.png`. The bucket must already exist before attempting to upload.
  * @param token The token generated from `createSignedUploadUrl`
  * @param fileBody The body of the file to be stored in the bucket.
  * @param fileOptions HTTP headers (cacheControl, contentType, contentEncoding, etc.).
  * **Note:** The `upsert` option has no effect here. To enable upsert behavior,
  * pass `{ upsert: true }` when calling `createSignedUploadUrl()` instead.
  * @returns Promise with response containing file path and fullPath or error
  *
  * @example Upload to a signed URL
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .from('avatars')
  *   .uploadToSignedUrl('folder/cat.jpg', 'token-from-createSignedUploadUrl', file)
  * ```
  *
  * Response:
  * ```json
  * {
  *   "data": {
  *     "path": "folder/cat.jpg",
  *     "fullPath": "avatars/folder/cat.jpg"
  *   },
  *   "error": null
  * }
  * ```
  *
  * @remarks
  * - RLS policy permissions required:
  *   - `buckets` table permissions: none
  *   - `objects` table permissions: none
  * - Refer to the [Storage guide](/docs/guides/storage/security/access-control) on how access control works
  */
  async uploadToSignedUrl(t, e, r, n) {
    var s = this;
    const i = s._removeEmptyFolders(t), a = s._getFinalPath(i), l = new URL(s.url + `/object/upload/sign/${a}`);
    return l.searchParams.set("token", e), s.handleOperation(async () => {
      let o;
      const c = R(R({}, cn), n);
      let u = R(R({}, s.headers), { "x-upsert": String(c.upsert) });
      const h = c.metadata;
      if (typeof Blob < "u" && r instanceof Blob || typeof FormData < "u" && r instanceof FormData ? o = s.prepareUploadFormData(r, c) : (o = r, u["cache-control"] = `max-age=${c.cacheControl}`, u["content-type"] = c.contentType, c.contentEncoding && (u["content-encoding"] = c.contentEncoding), h && (u["x-metadata"] = s.toBase64(s.encodeMetadata(h))), (typeof ReadableStream < "u" && o instanceof ReadableStream || o && typeof o == "object" && "pipe" in o && typeof o.pipe == "function") && !c.duplex && (c.duplex = "half")), n != null && n.headers) for (const [f, d] of Object.entries(n.headers)) u = Bt(u, f, d);
      return {
        path: i,
        fullPath: (await Mt(s.fetch, l.toString(), o, R({ headers: u }, c != null && c.duplex ? { duplex: c.duplex } : {}))).Key
      };
    });
  }
  /**
  * Creates a signed upload URL.
  * Signed upload URLs can be used to upload files to the bucket without further authentication.
  * They are valid for 2 hours.
  *
  * @category Storage
  * @subcategory File Buckets
  * @param path The file path, including the current file name. For example `folder/image.png`.
  * @param options.upsert If set to true, allows the file to be overwritten if it already exists.
  * @returns Promise with response containing signed upload URL, token, and path or error
  *
  * @example Create Signed Upload URL
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .from('avatars')
  *   .createSignedUploadUrl('folder/cat.jpg')
  * ```
  *
  * Response:
  * ```json
  * {
  *   "data": {
  *     "signedUrl": "https://example.supabase.co/storage/v1/object/upload/sign/avatars/folder/cat.jpg?token=<TOKEN>",
  *     "path": "folder/cat.jpg",
  *     "token": "<TOKEN>"
  *   },
  *   "error": null
  * }
  * ```
  *
  * @remarks
  * - RLS policy permissions required:
  *   - `buckets` table permissions: none
  *   - `objects` table permissions: `insert`
  * - Refer to the [Storage guide](/docs/guides/storage/security/access-control) on how access control works
  */
  async createSignedUploadUrl(t, e) {
    var r = this;
    return r.handleOperation(async () => {
      let n = r._getFinalPath(t);
      const s = R({}, r.headers);
      e != null && e.upsert && (s["x-upsert"] = "true");
      const i = await ue(r.fetch, `${r.url}/object/upload/sign/${n}`, {}, { headers: s }), a = new URL(r.url + i.url), l = a.searchParams.get("token");
      if (!l) throw new Jt("No token returned by API");
      return {
        signedUrl: a.toString(),
        path: t,
        token: l
      };
    });
  }
  /**
  * Replaces an existing file at the specified path with a new one.
  *
  * @category Storage
  * @subcategory File Buckets
  * @param path The relative file path. Should be of the format `folder/subfolder/filename.png`. The bucket must already exist before attempting to update.
  * @param fileBody The body of the file to be stored in the bucket.
  * @param fileOptions Optional file upload options including cacheControl, contentType, contentEncoding, and metadata.
  * **Note:** The `upsert` option has no effect here. `update()` always replaces the
  * file at the given path, so the `x-upsert` header is not sent. To control upsert
  * behavior, use `upload()` instead.
  * @returns Promise with response containing file path, id, and fullPath or error
  *
  * @example Update file
  * ```js
  * const avatarFile = event.target.files[0]
  * const { data, error } = await supabase
  *   .storage
  *   .from('avatars')
  *   .update('public/avatar1.png', avatarFile, {
  *     cacheControl: '3600'
  *   })
  * ```
  *
  * Response:
  * ```json
  * {
  *   "data": {
  *     "path": "public/avatar1.png",
  *     "fullPath": "avatars/public/avatar1.png"
  *   },
  *   "error": null
  * }
  * ```
  *
  * @example Update file using `ArrayBuffer` from base64 file data
  * ```js
  * import {decode} from 'base64-arraybuffer'
  *
  * const { data, error } = await supabase
  *   .storage
  *   .from('avatars')
  *   .update('public/avatar1.png', decode('base64FileData'), {
  *     contentType: 'image/png'
  *   })
  * ```
  *
  * @remarks
  * - RLS policy permissions required:
  *   - `buckets` table permissions: none
  *   - `objects` table permissions: `update` and `select`
  * - `update()` always replaces the file at the given path regardless of the `upsert` option.
  * - Refer to the [Storage guide](/docs/guides/storage/security/access-control) on how access control works
  * - For React Native, using either `Blob`, `File` or `FormData` does not work as intended. Update file using `ArrayBuffer` from base64 file data instead, see example below.
  */
  async update(t, e, r) {
    return this.uploadOrUpdate("PUT", t, e, r);
  }
  /**
  * Moves an existing file to a new path in the same bucket.
  *
  * @category Storage
  * @subcategory File Buckets
  * @param fromPath The original file path, including the current file name. For example `folder/image.png`.
  * @param toPath The new file path, including the new file name. For example `folder/image-new.png`.
  * @param options The destination options.
  * @param options.sourceVersionId The version id of the source object to move.
  * @returns Promise with response containing success message or error
  *
  * @example Move file
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .from('avatars')
  *   .move('public/avatar1.png', 'private/avatar2.png')
  * ```
  *
  * Response:
  * ```json
  * {
  *   "data": {
  *     "message": "Successfully moved"
  *   },
  *   "error": null
  * }
  * ```
  *
  * @remarks
  * - RLS policy permissions required:
  *   - `buckets` table permissions: none
  *   - `objects` table permissions: `update` and `select`
  * - Refer to the [Storage guide](/docs/guides/storage/security/access-control) on how access control works
  */
  async move(t, e, r) {
    var n = this;
    return n.handleOperation(async () => await ue(n.fetch, `${n.url}/object/move`, {
      bucketId: n.bucketId,
      sourceKey: t,
      destinationKey: e,
      destinationBucket: r == null ? void 0 : r.destinationBucket,
      sourceVersionId: r == null ? void 0 : r.sourceVersionId
    }, { headers: n.headers }));
  }
  /**
  * Copies an existing file to a new path in the same bucket.
  *
  * @category Storage
  * @subcategory File Buckets
  * @param fromPath The original file path, including the current file name. For example `folder/image.png`.
  * @param toPath The new file path, including the new file name. For example `folder/image-copy.png`.
  * @param options The destination and metadata options.
  * @param options.sourceVersionId The version id of the source object to copy.
  * @param options.copyMetadata Whether to copy the source metadata. Defaults to true. Set to false to apply metadata overrides; custom user metadata is not copied when false.
  * @param options.metadata File metadata overrides, applied only when copyMetadata is false. Unspecified fields retain their source values.
  * @returns Promise with response containing copied file path or error
  *
  * @example Copy file
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .from('avatars')
  *   .copy('public/avatar1.png', 'private/avatar2.png')
  * ```
  *
  * Response:
  * ```json
  * {
  *   "data": {
  *     "path": "avatars/private/avatar2.png"
  *   },
  *   "error": null
  * }
  * ```
  *
  * @example Copy file with content encoding
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .from('documents')
  *   .copy('source.txt.gz', 'copy.txt.gz', {
  *     copyMetadata: false,
  *     metadata: { contentEncoding: 'gzip' },
  *   })
  * ```
  * The source must already contain gzip-encoded bytes. Copying changes metadata only.
  *
  * @remarks
  * - RLS policy permissions required:
  *   - `buckets` table permissions: none
  *   - `objects` table permissions: `insert` and `select`
  * - Refer to the [Storage guide](/docs/guides/storage/security/access-control) on how access control works
  */
  async copy(t, e, r) {
    var n = this;
    return n.handleOperation(async () => {
      const s = r;
      return { path: (await ue(n.fetch, `${n.url}/object/copy`, {
        bucketId: n.bucketId,
        sourceKey: t,
        destinationKey: e,
        destinationBucket: r == null ? void 0 : r.destinationBucket,
        sourceVersionId: r == null ? void 0 : r.sourceVersionId,
        copyMetadata: typeof (s == null ? void 0 : s.copyMetadata) == "boolean" ? s.copyMetadata : void 0,
        metadata: (s == null ? void 0 : s.copyMetadata) === !1 ? s.metadata : void 0
      }, { headers: n.headers })).Key };
    });
  }
  /**
  * Creates a signed URL. Use a signed URL to share a file for a fixed amount of time.
  *
  * @category Storage
  * @subcategory File Buckets
  * @param path The file path, including the current file name. For example `folder/image.png`.
  * @param expiresIn The number of seconds until the signed URL expires. For example, `60` for a URL which is valid for one minute.
  * @param options.download triggers the file as a download if set to true. Set this parameter as the name of the file if you want to trigger the download with a different filename.
  * @param options.transform Transform the asset before serving it to the client.
  * @param options.cacheNonce Append a cache nonce parameter to the URL to invalidate the cache.
  * @param options.versionId Create a signed URL for a specific object version rather than the current one.
  * @returns Promise with response containing signed URL or error
  *
  * @example Create Signed URL
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .from('avatars')
  *   .createSignedUrl('folder/avatar1.png', 60)
  * ```
  *
  * Response:
  * ```json
  * {
  *   "data": {
  *     "signedUrl": "https://example.supabase.co/storage/v1/object/sign/avatars/folder/avatar1.png?token=<TOKEN>"
  *   },
  *   "error": null
  * }
  * ```
  *
  * @example Create a signed URL for an asset with transformations
  * ```js
  * const { data } = await supabase
  *   .storage
  *   .from('avatars')
  *   .createSignedUrl('folder/avatar1.png', 60, {
  *     transform: {
  *       width: 100,
  *       height: 100,
  *     }
  *   })
  * ```
  *
  * @example Create a signed URL which triggers the download of the asset
  * ```js
  * const { data } = await supabase
  *   .storage
  *   .from('avatars')
  *   .createSignedUrl('folder/avatar1.png', 60, {
  *     download: true,
  *   })
  * ```
  *
  * @remarks
  * - RLS policy permissions required:
  *   - `buckets` table permissions: none
  *   - `objects` table permissions: `select`
  * - Refer to the [Storage guide](/docs/guides/storage/security/access-control) on how access control works
  */
  async createSignedUrl(t, e, r) {
    var n = this;
    return n.handleOperation(async () => {
      let s = n._getFinalPath(t);
      const i = typeof (r == null ? void 0 : r.transform) == "object" && r.transform !== null && Object.keys(r.transform).length > 0;
      let a = await ue(n.fetch, `${n.url}/object/sign/${s}`, R(R({ expiresIn: e }, i ? { transform: r.transform } : {}), (r == null ? void 0 : r.versionId) != null ? { versionId: r.versionId } : {}), { headers: n.headers });
      const l = new URLSearchParams();
      r != null && r.download && l.set("download", r.download === !0 ? "" : r.download), (r == null ? void 0 : r.cacheNonce) != null && l.set("cacheNonce", String(r.cacheNonce));
      const o = l.toString();
      return { signedUrl: encodeURI(`${n.url}${a.signedURL}${o ? `&${o}` : ""}`) };
    });
  }
  /**
  * Creates multiple signed URLs. Use a signed URL to share a file for a fixed amount of time.
  *
  * @category Storage
  * @subcategory File Buckets
  * @param paths The file paths to be downloaded, including the current file names. For example `['folder/image.png', 'folder2/image2.png']`.
  * @param expiresIn The number of seconds until the signed URLs expire. For example, `60` for URLs which are valid for one minute.
  * @param options.download triggers the file as a download if set to true. Set this parameter as the name of the file if you want to trigger the download with a different filename.
  * @param options.cacheNonce Append a cache nonce parameter to the URL to invalidate the cache.
  * @returns Promise with response containing array of objects with signedUrl, path, and error or error
  *
  * @example Create Signed URLs
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .from('avatars')
  *   .createSignedUrls(['folder/avatar1.png', 'folder/avatar2.png'], 60)
  * ```
  *
  * Response:
  * ```json
  * {
  *   "data": [
  *     {
  *       "error": null,
  *       "path": "folder/avatar1.png",
  *       "signedURL": "/object/sign/avatars/folder/avatar1.png?token=<TOKEN>",
  *       "signedUrl": "https://example.supabase.co/storage/v1/object/sign/avatars/folder/avatar1.png?token=<TOKEN>"
  *     },
  *     {
  *       "error": null,
  *       "path": "folder/avatar2.png",
  *       "signedURL": "/object/sign/avatars/folder/avatar2.png?token=<TOKEN>",
  *       "signedUrl": "https://example.supabase.co/storage/v1/object/sign/avatars/folder/avatar2.png?token=<TOKEN>"
  *     }
  *   ],
  *   "error": null
  * }
  * ```
  *
  * @remarks
  * - RLS policy permissions required:
  *   - `buckets` table permissions: none
  *   - `objects` table permissions: `select`
  * - Refer to the [Storage guide](/docs/guides/storage/security/access-control) on how access control works
  */
  async createSignedUrls(t, e, r) {
    var n = this;
    return n.handleOperation(async () => {
      const s = await ue(n.fetch, `${n.url}/object/sign/${n.bucketId}`, {
        expiresIn: e,
        paths: t
      }, { headers: n.headers }), i = new URLSearchParams();
      r != null && r.download && i.set("download", r.download === !0 ? "" : r.download), (r == null ? void 0 : r.cacheNonce) != null && i.set("cacheNonce", String(r.cacheNonce));
      const a = i.toString();
      return s.map((l) => R(R({}, l), {}, { signedUrl: l.signedURL ? encodeURI(`${n.url}${l.signedURL}${a ? `&${a}` : ""}`) : null }));
    });
  }
  /**
  * Downloads a file from a private bucket. For public buckets, make a request to the URL returned from `getPublicUrl` instead.
  *
  * @category Storage
  * @subcategory File Buckets
  * @param path The full path and file name of the file to be downloaded. For example `folder/image.png`.
  * @param options Optional settings: `transform` to transform the asset before serving it to the client, `cacheNonce` to append a cache nonce parameter to the URL to invalidate the cache, and `versionId` to download a specific object version.
  * @param parameters Additional fetch parameters like signal for cancellation. Supports standard fetch options including cache control.
  * @returns BlobDownloadBuilder instance for downloading the file
  *
  * @example Download file
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .from('avatars')
  *   .download('folder/avatar1.png')
  * ```
  *
  * Response:
  * ```json
  * {
  *   "data": <BLOB>,
  *   "error": null
  * }
  * ```
  *
  * @example Download file with transformations
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .from('avatars')
  *   .download('folder/avatar1.png', {
  *     transform: {
  *       width: 100,
  *       height: 100,
  *       quality: 80
  *     }
  *   })
  * ```
  *
  * @example Download with cache control (useful in Edge Functions)
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .from('avatars')
  *   .download('folder/avatar1.png', {}, { cache: 'no-store' })
  * ```
  *
  * @example Download with abort signal
  * ```js
  * const controller = new AbortController()
  * setTimeout(() => controller.abort(), 5000)
  *
  * const { data, error } = await supabase
  *   .storage
  *   .from('avatars')
  *   .download('folder/avatar1.png', {}, { signal: controller.signal })
  * ```
  *
  * @remarks
  * - RLS policy permissions required:
  *   - `buckets` table permissions: none
  *   - `objects` table permissions: `select`
  * - Refer to the [Storage guide](/docs/guides/storage/security/access-control) on how access control works
  */
  download(t, e, r) {
    const n = typeof (e == null ? void 0 : e.transform) == "object" && e.transform !== null && Object.keys(e.transform).length > 0 ? "render/image/authenticated" : "object", s = new URLSearchParams();
    e != null && e.transform && this.applyTransformOptsToQuery(s, e.transform), (e == null ? void 0 : e.cacheNonce) != null && s.set("cacheNonce", String(e.cacheNonce)), (e == null ? void 0 : e.versionId) != null && s.set("versionId", String(e.versionId));
    const i = s.toString(), a = this._getFinalPath(t), l = () => Qe(this.fetch, `${this.url}/${n}/${a}${i ? `?${i}` : ""}`, {
      headers: this.headers,
      noResolveJson: !0
    }, r);
    return new Pa(l, this.shouldThrowOnError);
  }
  /**
  * Retrieves the details of an existing file.
  *
  * Returns detailed file metadata including size, content type, and timestamps.
  * Note: The API returns `last_modified` field, not `updated_at`.
  *
  * @category Storage
  * @subcategory File Buckets
  * @param path The file path, including the file name. For example `folder/image.png`.
  * @param options Optional settings, including `versionId` to retrieve a specific object version.
  * @returns Promise with response containing file metadata or error
  *
  * @example Get file info
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .from('avatars')
  *   .info('folder/avatar1.png')
  *
  * if (data) {
  *   console.log('Last modified:', data.lastModified)
  *   console.log('Size:', data.size)
  * }
  * ```
  */
  async info(t, e) {
    var r = this;
    const n = r._getFinalPath(t), s = new URLSearchParams();
    (e == null ? void 0 : e.versionId) != null && s.set("versionId", String(e.versionId));
    const i = s.toString();
    return r.handleOperation(async () => Er(await Qe(r.fetch, `${r.url}/object/info/${n}${i ? `?${i}` : ""}`, { headers: r.headers })));
  }
  /**
  * Checks the existence of a file.
  *
  * @category Storage
  * @subcategory File Buckets
  * @param path The file path, including the file name. For example `folder/image.png`.
  * @returns Promise with response containing boolean indicating file existence or error
  *
  * @example Check file existence
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .from('avatars')
  *   .exists('folder/avatar1.png')
  * ```
  */
  async exists(t) {
    var e = this;
    const r = e._getFinalPath(t);
    try {
      return await Aa(e.fetch, `${e.url}/object/${r}`, { headers: e.headers }), {
        data: !0,
        error: null
      };
    } catch (s) {
      if (e.shouldThrowOnError) throw s;
      if (Yt(s)) {
        var n;
        const i = s instanceof Sr ? s.status : s instanceof ys ? (n = s.originalError) === null || n === void 0 ? void 0 : n.status : void 0;
        if (i !== void 0 && [400, 404].includes(i)) return {
          data: !1,
          error: s
        };
      }
      throw s;
    }
  }
  /**
  * A simple convenience function to get the URL for an asset in a public bucket. If you do not want to use this function, you can construct the public URL by concatenating the bucket URL with the path to the asset.
  * This function does not verify if the bucket is public. If a public URL is created for a bucket which is not public, you will not be able to download the asset.
  *
  * @category Storage
  * @subcategory File Buckets
  * @param path The path and name of the file to generate the public URL for. For example `folder/image.png`.
  * @param options.download Triggers the file as a download if set to true. Set this parameter as the name of the file if you want to trigger the download with a different filename.
  * @param options.transform Transform the asset before serving it to the client.
  * @param options.cacheNonce Append a cache nonce parameter to the URL to invalidate the cache.
  * @param options.versionId Return the URL for a specific object version rather than the current one.
  * @returns Object with public URL
  *
  * @example Returns the URL for an asset in a public bucket
  * ```js
  * const { data } = supabase
  *   .storage
  *   .from('public-bucket')
  *   .getPublicUrl('folder/avatar1.png')
  * ```
  *
  * Response:
  * ```json
  * {
  *   "data": {
  *     "publicUrl": "https://example.supabase.co/storage/v1/object/public/public-bucket/folder/avatar1.png"
  *   }
  * }
  * ```
  *
  * @example Returns the URL for an asset in a public bucket with transformations
  * ```js
  * const { data } = supabase
  *   .storage
  *   .from('public-bucket')
  *   .getPublicUrl('folder/avatar1.png', {
  *     transform: {
  *       width: 100,
  *       height: 100,
  *     }
  *   })
  * ```
  *
  * @example Returns the URL which triggers the download of an asset in a public bucket
  * ```js
  * const { data } = supabase
  *   .storage
  *   .from('public-bucket')
  *   .getPublicUrl('folder/avatar1.png', {
  *     download: true,
  *   })
  * ```
  *
  * @remarks
  * - The bucket needs to be set to public, either via [updateBucket()](/docs/reference/javascript/storage-updatebucket) or by going to Storage on [supabase.com/dashboard](https://supabase.com/dashboard), clicking the overflow menu on a bucket and choosing "Make public"
  * - RLS policy permissions required:
  *   - `buckets` table permissions: none
  *   - `objects` table permissions: none
  * - Refer to the [Storage guide](/docs/guides/storage/security/access-control) on how access control works
  */
  getPublicUrl(t, e) {
    const r = this._getFinalPath(t), n = new URLSearchParams();
    e != null && e.download && n.set("download", e.download === !0 ? "" : e.download), e != null && e.transform && this.applyTransformOptsToQuery(n, e.transform), (e == null ? void 0 : e.cacheNonce) != null && n.set("cacheNonce", String(e.cacheNonce)), (e == null ? void 0 : e.versionId) != null && n.set("versionId", String(e.versionId));
    const s = n.toString(), i = typeof (e == null ? void 0 : e.transform) == "object" && e.transform !== null && Object.keys(e.transform).length > 0 ? "render/image" : "object";
    return { data: { publicUrl: encodeURI(`${this.url}/${i}/public/${r}`) + (s ? `?${s}` : "") } };
  }
  /**
  * Deletes files within the same bucket
  *
  * Returns an array of FileObject entries for the deleted files. Note that deprecated
  * fields like `bucket_id` may or may not be present in the response - do not rely on them.
  *
  * @category Storage
  * @subcategory File Buckets
  * @param paths An array of files to delete. Each entry is either a path (deletes whichever
  * version is currently at that path, e.g. `'folder/image.png'`), or `{ path, versionId }` to
  * delete an exact version current or archived (e.g. `{ path: 'folder/image.png', versionId: '...' }`).
  * @returns Promise with response containing array of deleted file objects or error
  *
  * @example Delete file
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .from('avatars')
  *   .remove(['folder/avatar1.png'])
  * ```
  *
  * Response:
  * ```json
  * {
  *   "data": [],
  *   "error": null
  * }
  * ```
  *
  * @example Delete a specific object version
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .from('avatars')
  *   .remove([{ path: 'folder/avatar1.png', versionId: 'noncurrent-version-id' }])
  * ```
  *
  * @remarks
  * - RLS policy permissions required:
  *   - `buckets` table permissions: none
  *   - `objects` table permissions: `delete` and `select`
  * - Refer to the [Storage guide](/docs/guides/storage/security/access-control) on how access control works
  */
  async remove(t) {
    var e = this;
    return e.handleOperation(async () => await et(e.fetch, `${e.url}/object/${e.bucketId}`, { prefixes: t }, { headers: e.headers }));
  }
  /**
  * Purges the CDN cache for a single object in this bucket.
  *
  * Maps to `DELETE /cdn/{bucket}/{path}` on the Storage API. The server
  * issues a CDN invalidation for the object and returns `{ message: 'success' }`.
  *
  * **Requires the `service_role` key.** The underlying endpoint enforces
  * `service_role` JWT — calls made with the anon key or a user JWT will be
  * rejected by the server.
  *
  * **Hosted CDN feature.** On self-hosted Supabase, the Storage service must
  * have `CDN_PURGE_ENDPOINT_URL` configured and the `purgeCache` tenant
  * feature enabled, otherwise the server returns an error.
  *
  * Operates on a single object path. There is no wildcard or recursion: pass
  * the exact path of the object you want invalidated.
  *
  * @category Storage
  * @subcategory File Buckets
  * @param path The path (relative to the bucket) of the object to purge, e.g. `folder/avatar.png`.
  * @param options Optional purge cache options.
  * @param options.transformations If true, purges only transformations (resized/formatted variants), leaving the original cached file intact.
  * @param parameters Optional fetch parameters such as an `AbortController` signal.
  * @returns Promise with `{ data: { message }, error: null }` on success or `{ data: null, error }` on failure.
  *
  * @example Purge a single cached object
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .from('avatars')
  *   .purgeCache('folder/avatar1.png')
  * ```
  *
  * @example Purge only transformations for a single object
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .from('avatars')
  *   .purgeCache('folder/avatar1.png', { transformations: true })
  * ```
  */
  async purgeCache(t, e, r) {
    var n = this;
    return n.handleOperation(async () => {
      const s = Tr(n._getFinalPath(t)), i = new URLSearchParams();
      e != null && e.transformations && i.set("transformations", "true");
      const a = i.toString();
      return await et(n.fetch, `${n.url}/cdn/${s}${a ? `?${a}` : ""}`, {}, { headers: n.headers }, r);
    });
  }
  /**
  * Get file metadata
  * @param id the file id to retrieve metadata
  */
  /**
  * Update file metadata
  * @param id the file id to update metadata
  * @param meta the new file metadata
  */
  /**
  * Lists all the files and folders within a path of the bucket.
  *
  * **Important:** For folder entries, fields like `id`, `updated_at`, `created_at`,
  * `last_accessed_at`, and `metadata` will be `null`. Only files have these fields populated.
  * Additionally, deprecated fields like `bucket_id`, `owner`, and `buckets` are NOT returned
  * by this method.
  *
  * @category Storage
  * @subcategory File Buckets
  * @param path The folder path.
  * @param options Search options including limit (defaults to 100), offset, sortBy, and search
  * @param parameters Optional fetch parameters including signal for cancellation
  * @returns Promise with response containing array of files/folders or error
  *
  * @example List files in a bucket
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .from('avatars')
  *   .list('folder', {
  *     limit: 100,
  *     offset: 0,
  *     sortBy: { column: 'name', order: 'asc' },
  *   })
  *
  * // Handle files vs folders
  * data?.forEach(item => {
  *   if (item.id !== null) {
  *     // It's a file
  *     console.log('File:', item.name, 'Size:', item.metadata?.size)
  *   } else {
  *     // It's a folder
  *     console.log('Folder:', item.name)
  *   }
  * })
  * ```
  *
  * Response:
  * ```json
  * {
  *   "data": [
  *     {
  *       "name": "avatar1.png",
  *       "id": "e668cf7f-821b-4a2f-9dce-7dfa5dd1cfd2",
  *       "updated_at": "2024-05-22T23:06:05.580Z",
  *       "created_at": "2024-05-22T23:04:34.443Z",
  *       "last_accessed_at": "2024-05-22T23:04:34.443Z",
  *       "metadata": {
  *         "eTag": "\"c5e8c553235d9af30ef4f6e280790b92\"",
  *         "size": 32175,
  *         "mimetype": "image/png",
  *         "cacheControl": "max-age=3600",
  *         "lastModified": "2024-05-22T23:06:05.574Z",
  *         "contentLength": 32175,
  *         "httpStatusCode": 200
  *       }
  *     }
  *   ],
  *   "error": null
  * }
  * ```
  *
  * @example Search files in a bucket
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .from('avatars')
  *   .list('folder', {
  *     limit: 100,
  *     offset: 0,
  *     sortBy: { column: 'name', order: 'asc' },
  *     search: 'jon'
  *   })
  * ```
  *
  * @remarks
  * - RLS policy permissions required:
  *   - `buckets` table permissions: none
  *   - `objects` table permissions: `select`
  * - Refer to the [Storage guide](/docs/guides/storage/security/access-control) on how access control works
  */
  async list(t, e, r) {
    var n = this;
    return n.handleOperation(async () => {
      const s = e != null && e.sortBy ? R(R({}, nr.sortBy), e.sortBy) : nr.sortBy, i = R(R(R({}, nr), e), {}, {
        sortBy: s,
        prefix: t || ""
      });
      return await ue(n.fetch, `${n.url}/object/list/${n.bucketId}`, i, { headers: n.headers }, r);
    });
  }
  /**
  * Lists all the files and folders within a bucket using the V2 API with pagination support.
  *
  * **Important:** Folder entries in the `folders` array only contain `name` and optionally `key` —
  * they have no `id`, timestamps, or `metadata` fields. Full file metadata is only available
  * on entries in the `objects` array.
  *
  * @experimental this method signature might change in the future
  *
  * @category Storage
  * @subcategory File Buckets
  * @param options Search options including prefix, cursor for pagination, limit, with_delimiter
  * @param parameters Optional fetch parameters including signal for cancellation
  * @returns Promise with response containing folders/objects arrays with pagination info or error
  *
  * @example List files with pagination
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .from('avatars')
  *   .listV2({
  *     prefix: 'folder/',
  *     limit: 100,
  *   })
  *
  * // Handle pagination
  * if (data?.hasNext) {
  *   const nextPage = await supabase
  *     .storage
  *     .from('avatars')
  *     .listV2({
  *       prefix: 'folder/',
  *       cursor: data.nextCursor,
  *     })
  * }
  *
  * // Handle files vs folders
  * data?.objects.forEach(file => {
  *   if (file.id !== null) {
  *     console.log('File:', file.name, 'Size:', file.metadata?.size)
  *   }
  * })
  * data?.folders.forEach(folder => {
  *   console.log('Folder:', folder.name)
  * })
  * ```
  */
  async listV2(t, e) {
    var r = this;
    return r.handleOperation(async () => {
      const n = R({}, t);
      return await ue(r.fetch, `${r.url}/object/list-v2/${r.bucketId}`, n, { headers: r.headers }, e);
    });
  }
  prepareUploadFormData(t, e) {
    const r = new FormData(), n = [];
    t instanceof FormData ? t.forEach((s, i) => {
      typeof s == "string" ? r.append(i, s) : n.push([i, s]);
    }) : n.push(["", t]), r.has("cacheControl") || r.append("cacheControl", e.cacheControl), e.metadata && !r.has("metadata") && r.append("metadata", this.encodeMetadata(e.metadata)), e.contentEncoding && !r.has("contentEncoding") && r.append("contentEncoding", e.contentEncoding);
    for (const [s, i] of n) r.append(s, i);
    return r;
  }
  encodeMetadata(t) {
    return JSON.stringify(t);
  }
  toBase64(t) {
    return typeof Buffer < "u" ? Buffer.from(t).toString("base64") : btoa(t);
  }
  _getFinalPath(t) {
    return `${this.bucketId}/${t.replace(/^\/+/, "")}`;
  }
  _removeEmptyFolders(t) {
    return t.replace(/^\/|\/$/g, "").replace(/\/+/g, "/");
  }
  /** Modifies the `query`, appending values the from `transform` */
  applyTransformOptsToQuery(t, e) {
    return e.width && t.set("width", e.width.toString()), e.height && t.set("height", e.height.toString()), e.resize && t.set("resize", e.resize), e.format && t.set("format", e.format), e.quality && t.set("quality", e.quality.toString()), t;
  }
};
const $a = "2.118.0", wt = { "X-Client-Info": `storage-js/${$a}` };
var Ia = class extends st {
  constructor(t, e = {}, r, n) {
    const s = new URL(t);
    n != null && n.useNewHostname && /supabase\.(co|in|red)$/.test(s.hostname) && !s.hostname.includes("storage.supabase.") && (s.hostname = s.hostname.replace("supabase.", "storage.supabase."));
    const i = s.href.replace(/\/$/, ""), a = R(R({}, wt), e);
    super(i, a, r, "storage");
  }
  /**
  * Retrieves the details of all Storage buckets within an existing project.
  *
  * @category Storage
  * @subcategory File Buckets
  * @param options Query parameters for listing buckets
  * @param options.limit Maximum number of buckets to return
  * @param options.offset Number of buckets to skip
  * @param options.sortColumn Column to sort by ('id', 'name', 'created_at', 'updated_at')
  * @param options.sortOrder Sort order ('asc' or 'desc')
  * @param options.search Search term to filter bucket names
  * @returns Promise with response containing array of buckets or error
  *
  * @example List buckets
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .listBuckets()
  * ```
  *
  * @example List buckets with options
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .listBuckets({
  *     limit: 10,
  *     offset: 0,
  *     sortColumn: 'created_at',
  *     sortOrder: 'desc',
  *     search: 'prod'
  *   })
  * ```
  *
  * @remarks
  * - RLS policy permissions required:
  *   - `buckets` table permissions: `select`
  *   - `objects` table permissions: none
  * - Refer to the [Storage guide](/docs/guides/storage/security/access-control) on how access control works
  */
  async listBuckets(t) {
    var e = this;
    return e.handleOperation(async () => {
      const r = e.listBucketOptionsToQueryString(t);
      return await Qe(e.fetch, `${e.url}/bucket${r}`, { headers: e.headers });
    });
  }
  /**
  * Retrieves the details of an existing Storage bucket.
  *
  * @category Storage
  * @subcategory File Buckets
  * @param id The unique identifier of the bucket you would like to retrieve.
  * @returns Promise with response containing bucket details or error
  *
  * @example Get bucket
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .getBucket('avatars')
  * ```
  *
  * Response:
  * ```json
  * {
  *   "data": {
  *     "id": "avatars",
  *     "name": "avatars",
  *     "owner": "",
  *     "public": false,
  *     "file_size_limit": 1024,
  *     "allowed_mime_types": [
  *       "image/png"
  *     ],
  *     "created_at": "2024-05-22T22:26:05.100Z",
  *     "updated_at": "2024-05-22T22:26:05.100Z"
  *   },
  *   "error": null
  * }
  * ```
  *
  * @remarks
  * - RLS policy permissions required:
  *   - `buckets` table permissions: `select`
  *   - `objects` table permissions: none
  * - Refer to the [Storage guide](/docs/guides/storage/security/access-control) on how access control works
  */
  async getBucket(t) {
    var e = this;
    return e.handleOperation(async () => await Qe(e.fetch, `${e.url}/bucket/${t}`, { headers: e.headers }));
  }
  /**
  * Creates a new Storage bucket
  *
  * @category Storage
  * @subcategory File Buckets
  * @param id A unique identifier for the bucket you are creating.
  * @param options.public The visibility of the bucket. Public buckets don't require an authorization token to download objects, but still require a valid token for all other operations. By default, buckets are private.
  * @param options.fileSizeLimit specifies the max file size in bytes that can be uploaded to this bucket.
  * The global file size limit takes precedence over this value.
  * The default value is null, which doesn't set a per bucket file size limit.
  * @param options.allowedMimeTypes specifies the allowed mime types that this bucket can accept during upload.
  * The default value is null, which allows files with all mime types to be uploaded.
  * Each mime type specified can be a wildcard, e.g. image/*, or a specific mime type, e.g. image/png.
  * @param options.type (private-beta) specifies the bucket type. see `BucketType` for more details.
  *   - default bucket type is `STANDARD`
  * @param options.versioningStatus the bucket's initial object versioning status.
  * The default value is `DISABLED`
  * @returns Promise with response containing newly created bucket name or error
  *
  * @example Create bucket
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .createBucket('avatars', {
  *     public: false,
  *     allowedMimeTypes: ['image/png'],
  *     fileSizeLimit: 1024
  *   })
  * ```
  *
  * Response:
  * ```json
  * {
  *   "data": {
  *     "name": "avatars"
  *   },
  *   "error": null
  * }
  * ```
  *
  * @remarks
  * - RLS policy permissions required:
  *   - `buckets` table permissions: `insert`
  *   - `objects` table permissions: none
  * - Refer to the [Storage guide](/docs/guides/storage/security/access-control) on how access control works
  */
  async createBucket(t, e = { public: !1 }) {
    var r = this;
    return r.handleOperation(async () => await ue(r.fetch, `${r.url}/bucket`, {
      id: t,
      name: t,
      type: e.type,
      public: e.public,
      file_size_limit: e.fileSizeLimit,
      allowed_mime_types: e.allowedMimeTypes,
      versioning_status: e.versioningStatus
    }, { headers: r.headers }));
  }
  /**
  * Updates a Storage bucket
  *
  * @category Storage
  * @subcategory File Buckets
  * @param id A unique identifier for the bucket you are updating.
  * @param options.public The visibility of the bucket. Public buckets don't require an authorization token to download objects, but still require a valid token for all other operations.
  * @param options.fileSizeLimit specifies the max file size in bytes that can be uploaded to this bucket.
  * The global file size limit takes precedence over this value.
  * The default value is null, which doesn't set a per bucket file size limit.
  * @param options.allowedMimeTypes specifies the allowed mime types that this bucket can accept during upload.
  * The default value is null, which allows files with all mime types to be uploaded.
  * Each mime type specified can be a wildcard, e.g. image/*, or a specific mime type, e.g. image/png.
  * @param options.versioningStatus the bucket's new object versioning status. `DISABLED` is not
  * valid here, there's no transition back to it once versioning has been touched.
  * @returns Promise with response containing success message or error
  *
  * @example Update bucket
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .updateBucket('avatars', {
  *     public: false,
  *     allowedMimeTypes: ['image/png'],
  *     fileSizeLimit: 1024
  *   })
  * ```
  *
  * Response:
  * ```json
  * {
  *   "data": {
  *     "message": "Successfully updated"
  *   },
  *   "error": null
  * }
  * ```
  *
  * @remarks
  * - RLS policy permissions required:
  *   - `buckets` table permissions: `select` and `update`
  *   - `objects` table permissions: none
  * - Refer to the [Storage guide](/docs/guides/storage/security/access-control) on how access control works
  */
  async updateBucket(t, e) {
    var r = this;
    return r.handleOperation(async () => await Mt(r.fetch, `${r.url}/bucket/${t}`, {
      id: t,
      name: t,
      public: e.public,
      file_size_limit: e.fileSizeLimit,
      allowed_mime_types: e.allowedMimeTypes,
      versioning_status: e.versioningStatus
    }, { headers: r.headers }));
  }
  /**
  * Removes all objects inside a single bucket.
  *
  * @category Storage
  * @subcategory File Buckets
  * @param id The unique identifier of the bucket you would like to empty.
  * @returns Promise with success message or error
  *
  * @example Empty bucket
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .emptyBucket('avatars')
  * ```
  *
  * Response:
  * ```json
  * {
  *   "data": {
  *     "message": "Successfully emptied"
  *   },
  *   "error": null
  * }
  * ```
  *
  * @remarks
  * - RLS policy permissions required:
  *   - `buckets` table permissions: `select`
  *   - `objects` table permissions: `select` and `delete`
  * - Refer to the [Storage guide](/docs/guides/storage/security/access-control) on how access control works
  */
  async emptyBucket(t) {
    var e = this;
    return e.handleOperation(async () => await ue(e.fetch, `${e.url}/bucket/${t}/empty`, {}, { headers: e.headers }));
  }
  /**
  * Deletes an existing bucket. A bucket can't be deleted with existing objects inside it.
  * You must first `empty()` the bucket.
  *
  * @category Storage
  * @subcategory File Buckets
  * @param id The unique identifier of the bucket you would like to delete.
  * @returns Promise with success message or error
  *
  * @example Delete bucket
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .deleteBucket('avatars')
  * ```
  *
  * Response:
  * ```json
  * {
  *   "data": {
  *     "message": "Successfully deleted"
  *   },
  *   "error": null
  * }
  * ```
  *
  * @remarks
  * - RLS policy permissions required:
  *   - `buckets` table permissions: `select` and `delete`
  *   - `objects` table permissions: none
  * - Refer to the [Storage guide](/docs/guides/storage/security/access-control) on how access control works
  */
  async deleteBucket(t) {
    var e = this;
    return e.handleOperation(async () => await et(e.fetch, `${e.url}/bucket/${t}`, {}, { headers: e.headers }));
  }
  /**
  * Returns the lifecycle policy stored on a bucket.
  *
  * Fails with `NoSuchLifecycleConfiguration` when the bucket has no policy.
  *
  * These rules expire previous versions of objects, not the current one.
  * Turn versioning on or there is nothing for the policy to act on.
  * Standard buckets only. Returns `FeatureNotEnabled` if lifecycle is off
  * for the project.
  *
  * @category Storage
  * @subcategory File Buckets
  * @param id The unique identifier of the bucket.
  * @returns Promise with the lifecycle configuration or error
  *
  * @example Get lifecycle configuration
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .getBucketLifecycle('avatars')
  * ```
  *
  * Response:
  * ```json
  * {
  *   "data": {
  *     "rules": [
  *       {
  *         "id": "expire-history",
  *         "status": "Enabled",
  *         "filter": {},
  *         "noncurrentVersionExpiration": {
  *           "noncurrentDays": 30,
  *           "newerNoncurrentVersions": 2
  *         }
  *       }
  *     ]
  *   },
  *   "error": null
  * }
  * ```
  *
  * @remarks
  * - RLS policy permissions required:
  *   - `buckets` table permissions: `select`
  *   - `objects` table permissions: none
  * - Refer to the [Storage guide](/docs/guides/storage/security/access-control) on how access control works
  */
  async getBucketLifecycle(t) {
    var e = this;
    return e.handleOperation(async () => await Qe(e.fetch, e.bucketLifecycleUrl(t), { headers: e.headers }));
  }
  /**
  * Replaces the lifecycle policy on a bucket.
  *
  * The `rules` array you send is the whole policy. Anything previously stored
  * is overwritten. Send at least one rule. Call {@link deleteBucketLifecycle}
  * to remove the policy.
  *
  * Each rule currently supports only `noncurrentVersionExpiration`. `filter`
  * is required and must be `{}`. Prefix filters, tag filters, and current-object
  * expiration are rejected. Rule IDs must be unique. Omit `id` and the
  * server generates one.
  *
  * Standard buckets only. Returns `FeatureNotEnabled` if lifecycle is off
  * for the project.
  *
  * @category Storage
  * @subcategory File Buckets
  * @param id The unique identifier of the bucket.
  * @param configuration The full lifecycle configuration to store.
  * @returns Promise with the stored configuration or error
  *
  * @example Replace lifecycle configuration
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .updateBucketLifecycle('avatars', {
  *     rules: [
  *       {
  *         id: 'expire-history',
  *         status: 'Enabled',
  *         filter: {},
  *         noncurrentVersionExpiration: {
  *           noncurrentDays: 30,
  *           newerNoncurrentVersions: 2,
  *         },
  *       },
  *     ],
  *   })
  * ```
  *
  * @remarks
  * - RLS policy permissions required:
  *   - `buckets` table permissions: `select` and `update`
  *   - `objects` table permissions: none
  * - Refer to the [Storage guide](/docs/guides/storage/security/access-control) on how access control works
  */
  async updateBucketLifecycle(t, e) {
    var r = this;
    return r.handleOperation(async () => await Mt(r.fetch, r.bucketLifecycleUrl(t), e, { headers: r.headers }));
  }
  /**
  * Removes the lifecycle policy from a bucket.
  *
  * Safe to call when no policy is stored. The response is still success.
  * Standard buckets only. Returns `FeatureNotEnabled` if lifecycle is off
  * for the project.
  *
  * @category Storage
  * @subcategory File Buckets
  * @param id The unique identifier of the bucket.
  * @returns Promise with success message or error
  *
  * @example Delete lifecycle configuration
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .deleteBucketLifecycle('avatars')
  * ```
  *
  * Response:
  * ```json
  * {
  *   "data": {
  *     "message": "Successfully deleted"
  *   },
  *   "error": null
  * }
  * ```
  *
  * @remarks
  * - RLS policy permissions required:
  *   - `buckets` table permissions: `select` and `update`
  *   - `objects` table permissions: none
  * - Refer to the [Storage guide](/docs/guides/storage/security/access-control) on how access control works
  */
  async deleteBucketLifecycle(t) {
    var e = this;
    return e.handleOperation(async () => await et(e.fetch, e.bucketLifecycleUrl(t), {}, { headers: e.headers }));
  }
  /**
  * Purges the CDN cache for an entire bucket.
  *
  * Maps to `DELETE /cdn/{bucket}` on the Storage API. The server
  * issues a CDN invalidation for the bucket and returns `{ message: 'success' }`.
  *
  * **Requires the `service_role` key.** The underlying endpoint enforces
  * `service_role` JWT — calls made with the anon key or a user JWT will be
  * rejected by the server.
  *
  * **Hosted CDN feature.** On self-hosted Supabase, the Storage service must
  * have `CDN_PURGE_ENDPOINT_URL` configured and the `purgeCache` tenant
  * feature enabled, otherwise the server returns an error.
  *
  * @category Storage
  * @subcategory File Buckets
  * @param id The unique identifier of the bucket you would like to purge from cache.
  * @param options Optional purge cache options.
  * @param options.transformations If true, purges only transformations (resized/formatted variants), leaving original cached files intact.
  * @param parameters Optional fetch parameters such as an `AbortController` signal.
  * @returns Promise with `{ data: { message }, error: null }` on success or `{ data: null, error }` on failure.
  *
  * @example Purge cache for an entire bucket
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .purgeBucketCache('avatars')
  * ```
  *
  * @example Purge only transformations for an entire bucket
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .purgeBucketCache('avatars', { transformations: true })
  * ```
  */
  async purgeBucketCache(t, e, r) {
    var n = this;
    return n.handleOperation(async () => {
      const s = new URLSearchParams();
      e != null && e.transformations && s.set("transformations", "true");
      const i = s.toString();
      return await et(n.fetch, `${n.url}/cdn/${Tr(t)}${i ? `?${i}` : ""}`, {}, { headers: n.headers }, r);
    });
  }
  bucketLifecycleUrl(t) {
    return `${this.url}/bucket/${Tr(t)}/lifecycle`;
  }
  listBucketOptionsToQueryString(t) {
    const e = {};
    return t && ("limit" in t && (e.limit = String(t.limit)), "offset" in t && (e.offset = String(t.offset)), t.search && (e.search = t.search), t.sortColumn && (e.sortColumn = t.sortColumn), t.sortOrder && (e.sortOrder = t.sortOrder)), Object.keys(e).length > 0 ? "?" + new URLSearchParams(e).toString() : "";
  }
}, ja = class extends st {
  /**
  * @alpha
  *
  * Creates a new StorageAnalyticsClient instance
  *
  * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
  *
  * @category Storage
  * @subcategory Analytics Buckets
  * @param url - The base URL for the storage API
  * @param headers - HTTP headers to include in requests
  * @param fetch - Optional custom fetch implementation
  *
  * @example Using supabase-js (recommended)
  * ```typescript
  * import { createClient } from '@supabase/supabase-js'
  *
  * const supabase = createClient('https://xyzcompany.supabase.co', 'your-publishable-key')
  * const { data, error } = await supabase.storage.analytics.listBuckets()
  * ```
  *
  * @example Standalone import for bundle-sensitive environments
  * ```typescript
  * import { StorageAnalyticsClient } from '@supabase/storage-js'
  *
  * const client = new StorageAnalyticsClient(url, headers)
  * ```
  */
  constructor(t, e = {}, r) {
    const n = t.replace(/\/$/, ""), s = R(R({}, wt), e);
    super(n, s, r, "storage");
  }
  /**
  * @alpha
  *
  * Creates a new analytics bucket using Iceberg tables
  * Analytics buckets are optimized for analytical queries and data processing
  *
  * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
  *
  * @category Storage
  * @subcategory Analytics Buckets
  * @param name A unique name for the bucket you are creating
  * @returns Promise with response containing newly created analytics bucket or error
  *
  * @example Create analytics bucket
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .analytics
  *   .createBucket('analytics-data')
  * ```
  *
  * Response:
  * ```json
  * {
  *   "data": {
  *     "name": "analytics-data",
  *     "type": "ANALYTICS",
  *     "format": "iceberg",
  *     "created_at": "2024-05-22T22:26:05.100Z",
  *     "updated_at": "2024-05-22T22:26:05.100Z"
  *   },
  *   "error": null
  * }
  * ```
  *
  * @remarks
  * - Creates a new analytics bucket using Iceberg tables
  * - Analytics buckets are optimized for analytical queries and data processing
  */
  async createBucket(t) {
    var e = this;
    return e.handleOperation(async () => await ue(e.fetch, `${e.url}/bucket`, { name: t }, { headers: e.headers }));
  }
  /**
  * @alpha
  *
  * Retrieves the details of all Analytics Storage buckets within an existing project
  * Only returns buckets of type 'ANALYTICS'
  *
  * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
  *
  * @category Storage
  * @subcategory Analytics Buckets
  * @param options Query parameters for listing buckets
  * @param options.limit Maximum number of buckets to return
  * @param options.offset Number of buckets to skip
  * @param options.sortColumn Column to sort by ('name', 'created_at', 'updated_at')
  * @param options.sortOrder Sort order ('asc' or 'desc')
  * @param options.search Search term to filter bucket names
  * @returns Promise with response containing array of analytics buckets or error
  *
  * @example List analytics buckets
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .analytics
  *   .listBuckets({
  *     limit: 10,
  *     offset: 0,
  *     sortColumn: 'created_at',
  *     sortOrder: 'desc'
  *   })
  * ```
  *
  * Response:
  * ```json
  * {
  *   "data": [
  *     {
  *       "name": "analytics-data",
  *       "type": "ANALYTICS",
  *       "format": "iceberg",
  *       "created_at": "2024-05-22T22:26:05.100Z",
  *       "updated_at": "2024-05-22T22:26:05.100Z"
  *     }
  *   ],
  *   "error": null
  * }
  * ```
  *
  * @remarks
  * - Retrieves the details of all Analytics Storage buckets within an existing project
  * - Only returns buckets of type 'ANALYTICS'
  */
  async listBuckets(t) {
    var e = this;
    return e.handleOperation(async () => {
      const r = new URLSearchParams();
      (t == null ? void 0 : t.limit) !== void 0 && r.set("limit", t.limit.toString()), (t == null ? void 0 : t.offset) !== void 0 && r.set("offset", t.offset.toString()), t != null && t.sortColumn && r.set("sortColumn", t.sortColumn), t != null && t.sortOrder && r.set("sortOrder", t.sortOrder), t != null && t.search && r.set("search", t.search);
      const n = r.toString(), s = n ? `${e.url}/bucket?${n}` : `${e.url}/bucket`;
      return await Qe(e.fetch, s, { headers: e.headers });
    });
  }
  /**
  * @alpha
  *
  * Deletes an existing analytics bucket
  * A bucket can't be deleted with existing objects inside it
  * You must first empty the bucket before deletion
  *
  * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
  *
  * @category Storage
  * @subcategory Analytics Buckets
  * @param bucketName The unique identifier of the bucket you would like to delete
  * @returns Promise with response containing success message or error
  *
  * @example Delete analytics bucket
  * ```js
  * const { data, error } = await supabase
  *   .storage
  *   .analytics
  *   .deleteBucket('analytics-data')
  * ```
  *
  * Response:
  * ```json
  * {
  *   "data": {
  *     "message": "Successfully deleted"
  *   },
  *   "error": null
  * }
  * ```
  *
  * @remarks
  * - Deletes an analytics bucket
  */
  async deleteBucket(t) {
    var e = this;
    return e.handleOperation(async () => await et(e.fetch, `${e.url}/bucket/${t}`, {}, { headers: e.headers }));
  }
  /**
  * @alpha
  *
  * Get an Iceberg REST Catalog client configured for a specific analytics bucket
  * Use this to perform advanced table and namespace operations within the bucket
  * The returned client provides full access to the Apache Iceberg REST Catalog API
  * with the Supabase `{ data, error }` pattern for consistent error handling on all operations.
  *
  * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
  *
  * @category Storage
  * @subcategory Analytics Buckets
  * @param bucketName - The name of the analytics bucket (warehouse) to connect to
  * @returns The wrapped Iceberg catalog client
  * @throws {StorageError} If the bucket name is invalid
  *
  * @example Get catalog and create table
  * ```js
  * // First, create an analytics bucket
  * const { data: bucket, error: bucketError } = await supabase
  *   .storage
  *   .analytics
  *   .createBucket('analytics-data')
  *
  * // Get the Iceberg catalog for that bucket
  * const catalog = supabase.storage.analytics.from('analytics-data')
  *
  * // Create a namespace
  * const { error: nsError } = await catalog.createNamespace({ namespace: ['default'] })
  *
  * // Create a table with schema
  * const { data: tableMetadata, error: tableError } = await catalog.createTable(
  *   { namespace: ['default'] },
  *   {
  *     name: 'events',
  *     schema: {
  *       type: 'struct',
  *       fields: [
  *         { id: 1, name: 'id', type: 'long', required: true },
  *         { id: 2, name: 'timestamp', type: 'timestamp', required: true },
  *         { id: 3, name: 'user_id', type: 'string', required: false }
  *       ],
  *       'schema-id': 0,
  *       'identifier-field-ids': [1]
  *     },
  *     'partition-spec': {
  *       'spec-id': 0,
  *       fields: []
  *     },
  *     'write-order': {
  *       'order-id': 0,
  *       fields: []
  *     },
  *     properties: {
  *       'write.format.default': 'parquet'
  *     }
  *   }
  * )
  * ```
  *
  * @example List tables in namespace
  * ```js
  * const catalog = supabase.storage.analytics.from('analytics-data')
  *
  * // List all tables in the default namespace
  * const { data: tables, error: listError } = await catalog.listTables({ namespace: ['default'] })
  * if (listError) {
  *   if (listError.isNotFound()) {
  *     console.log('Namespace not found')
  *   }
  *   return
  * }
  * console.log(tables) // [{ namespace: ['default'], name: 'events' }]
  * ```
  *
  * @example Working with namespaces
  * ```js
  * const catalog = supabase.storage.analytics.from('analytics-data')
  *
  * // List all namespaces
  * const { data: namespaces } = await catalog.listNamespaces()
  *
  * // Create namespace with properties
  * await catalog.createNamespace(
  *   { namespace: ['production'] },
  *   { properties: { owner: 'data-team', env: 'prod' } }
  * )
  * ```
  *
  * @example Cleanup operations
  * ```js
  * const catalog = supabase.storage.analytics.from('analytics-data')
  *
  * // Drop table with purge option (removes all data)
  * const { error: dropError } = await catalog.dropTable(
  *   { namespace: ['default'], name: 'events' },
  *   { purge: true }
  * )
  *
  * if (dropError?.isNotFound()) {
  *   console.log('Table does not exist')
  * }
  *
  * // Drop namespace (must be empty)
  * await catalog.dropNamespace({ namespace: ['default'] })
  * ```
  *
  * @remarks
  * This method provides a bridge between Supabase's bucket management and the standard
  * Apache Iceberg REST Catalog API. The bucket name maps to the Iceberg warehouse parameter.
  * All authentication and configuration is handled automatically using your Supabase credentials.
  *
  * **Error Handling**: Invalid bucket names throw immediately. All catalog
  * operations return `{ data, error }` where errors are `IcebergError` instances from iceberg-js.
  * Use helper methods like `error.isNotFound()` or check `error.status` for specific error handling.
  * Use `.throwOnError()` on the analytics client if you prefer exceptions for catalog operations.
  *
  * **Cleanup Operations**: When using `dropTable`, the `purge: true` option permanently
  * deletes all table data. Without it, the table is marked as deleted but data remains.
  *
  * **Library Dependency**: The returned catalog wraps `IcebergRestCatalog` from iceberg-js.
  * For complete API documentation and advanced usage, refer to the
  * [iceberg-js documentation](https://supabase.github.io/iceberg-js/).
  */
  from(t) {
    var e = this;
    if (!Sa(t)) throw new Jt("Invalid bucket name: File, folder, and bucket names must follow AWS object key naming guidelines and should avoid the use of any other characters.");
    const r = new ga({
      baseUrl: this.url,
      catalogName: t,
      auth: {
        type: "custom",
        getHeaders: async () => e.headers
      },
      fetch: this.fetch
    }), n = this.shouldThrowOnError;
    return new Proxy(r, { get(s, i) {
      const a = s[i];
      return typeof a != "function" ? a : async (...l) => {
        try {
          return {
            data: await a.apply(s, l),
            error: null
          };
        } catch (o) {
          if (n) throw o;
          return {
            data: null,
            error: o
          };
        }
      };
    } });
  }
}, Na = class extends st {
  /** Creates a new VectorIndexApi instance */
  constructor(t, e = {}, r) {
    const n = t.replace(/\/$/, ""), s = R(R({}, wt), {}, { "Content-Type": "application/json" }, e);
    super(n, s, r, "vectors");
  }
  /** Creates a new vector index within a bucket */
  async createIndex(t) {
    var e = this;
    return e.handleOperation(async () => await ne.post(e.fetch, `${e.url}/CreateIndex`, t, { headers: e.headers }) || {});
  }
  /** Retrieves metadata for a specific vector index */
  async getIndex(t, e) {
    var r = this;
    return r.handleOperation(async () => await ne.post(r.fetch, `${r.url}/GetIndex`, {
      vectorBucketName: t,
      indexName: e
    }, { headers: r.headers }));
  }
  /** Lists vector indexes within a bucket with optional filtering and pagination */
  async listIndexes(t) {
    var e = this;
    return e.handleOperation(async () => await ne.post(e.fetch, `${e.url}/ListIndexes`, t, { headers: e.headers }));
  }
  /** Deletes a vector index and all its data */
  async deleteIndex(t, e) {
    var r = this;
    return r.handleOperation(async () => await ne.post(r.fetch, `${r.url}/DeleteIndex`, {
      vectorBucketName: t,
      indexName: e
    }, { headers: r.headers }) || {});
  }
}, xa = class extends st {
  /** Creates a new VectorDataApi instance */
  constructor(t, e = {}, r) {
    const n = t.replace(/\/$/, ""), s = R(R({}, wt), {}, { "Content-Type": "application/json" }, e);
    super(n, s, r, "vectors");
  }
  /** Inserts or updates vectors in batch (1-500 per request) */
  async putVectors(t) {
    var e = this;
    if (t.vectors.length < 1 || t.vectors.length > 500) throw new Error("Vector batch size must be between 1 and 500 items");
    return e.handleOperation(async () => await ne.post(e.fetch, `${e.url}/PutVectors`, t, { headers: e.headers }) || {});
  }
  /** Retrieves vectors by their keys in batch */
  async getVectors(t) {
    var e = this;
    return e.handleOperation(async () => await ne.post(e.fetch, `${e.url}/GetVectors`, t, { headers: e.headers }));
  }
  /** Lists vectors in an index with pagination */
  async listVectors(t) {
    var e = this;
    if (t.segmentCount !== void 0) {
      if (t.segmentCount < 1 || t.segmentCount > 16) throw new Error("segmentCount must be between 1 and 16");
      if (t.segmentIndex !== void 0 && (t.segmentIndex < 0 || t.segmentIndex >= t.segmentCount))
        throw new Error(`segmentIndex must be between 0 and ${t.segmentCount - 1}`);
    }
    return e.handleOperation(async () => await ne.post(e.fetch, `${e.url}/ListVectors`, t, { headers: e.headers }));
  }
  /** Queries for similar vectors using approximate nearest neighbor search */
  async queryVectors(t) {
    var e = this;
    return e.handleOperation(async () => await ne.post(e.fetch, `${e.url}/QueryVectors`, t, { headers: e.headers }));
  }
  /** Deletes vectors by their keys in batch (1-500 per request) */
  async deleteVectors(t) {
    var e = this;
    if (t.keys.length < 1 || t.keys.length > 500) throw new Error("Keys batch size must be between 1 and 500 items");
    return e.handleOperation(async () => await ne.post(e.fetch, `${e.url}/DeleteVectors`, t, { headers: e.headers }) || {});
  }
}, La = class extends st {
  /** Creates a new VectorBucketApi instance */
  constructor(t, e = {}, r) {
    const n = t.replace(/\/$/, ""), s = R(R({}, wt), {}, { "Content-Type": "application/json" }, e);
    super(n, s, r, "vectors");
  }
  /** Creates a new vector bucket */
  async createBucket(t) {
    var e = this;
    return e.handleOperation(async () => await ne.post(e.fetch, `${e.url}/CreateVectorBucket`, { vectorBucketName: t }, { headers: e.headers }) || {});
  }
  /** Retrieves metadata for a specific vector bucket */
  async getBucket(t) {
    var e = this;
    return e.handleOperation(async () => await ne.post(e.fetch, `${e.url}/GetVectorBucket`, { vectorBucketName: t }, { headers: e.headers }));
  }
  /** Lists vector buckets with optional filtering and pagination */
  async listBuckets(t = {}) {
    var e = this;
    return e.handleOperation(async () => await ne.post(e.fetch, `${e.url}/ListVectorBuckets`, t, { headers: e.headers }));
  }
  /** Deletes a vector bucket (must be empty first) */
  async deleteBucket(t) {
    var e = this;
    return e.handleOperation(async () => await ne.post(e.fetch, `${e.url}/DeleteVectorBucket`, { vectorBucketName: t }, { headers: e.headers }) || {});
  }
}, Ua = class extends La {
  /**
  * @alpha
  *
  * Creates a StorageVectorsClient that can manage buckets, indexes, and vectors.
  *
  * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
  *
  * @category Storage
  * @subcategory Vector Buckets
  * @param url - Base URL of the Storage Vectors REST API.
  * @param options.headers - Optional headers (for example `Authorization`) applied to every request.
  * @param options.fetch - Optional custom `fetch` implementation for non-browser runtimes.
  *
  * @example Using supabase-js (recommended)
  * ```typescript
  * import { createClient } from '@supabase/supabase-js'
  *
  * const supabase = createClient('https://xyzcompany.supabase.co', 'your-publishable-key')
  * const bucket = supabase.storage.vectors.from('embeddings-prod')
  * ```
  *
  * @example Standalone import for bundle-sensitive environments
  * ```typescript
  * import { StorageVectorsClient } from '@supabase/storage-js'
  *
  * const client = new StorageVectorsClient(url, options)
  * ```
  */
  constructor(t, e = {}) {
    super(t, e.headers || {}, e.fetch);
  }
  /**
  *
  * @alpha
  *
  * Access operations for a specific vector bucket
  * Returns a scoped client for index and vector operations within the bucket
  *
  * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
  *
  * @category Storage
  * @subcategory Vector Buckets
  * @param vectorBucketName - Name of the vector bucket
  * @returns Bucket-scoped client with index and vector operations
  *
  * @example Accessing a vector bucket
  * ```typescript
  * const bucket = supabase.storage.vectors.from('embeddings-prod')
  * ```
  */
  from(t) {
    return new Da(this.url, this.headers, t, this.fetch);
  }
  /**
  *
  * @alpha
  *
  * Creates a new vector bucket
  * Vector buckets are containers for vector indexes and their data
  *
  * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
  *
  * @category Storage
  * @subcategory Vector Buckets
  * @param vectorBucketName - Unique name for the vector bucket
  * @returns Promise with empty response on success or error
  *
  * @example Creating a vector bucket
  * ```typescript
  * const { data, error } = await supabase
  *   .storage
  *   .vectors
  *   .createBucket('embeddings-prod')
  * ```
  */
  async createBucket(t) {
    var e = () => super.createBucket, r = this;
    return e().call(r, t);
  }
  /**
  *
  * @alpha
  *
  * Retrieves metadata for a specific vector bucket
  *
  * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
  *
  * @category Storage
  * @subcategory Vector Buckets
  * @param vectorBucketName - Name of the vector bucket
  * @returns Promise with bucket metadata or error
  *
  * @example Get bucket metadata
  * ```typescript
  * const { data, error } = await supabase
  *   .storage
  *   .vectors
  *   .getBucket('embeddings-prod')
  *
  * console.log('Bucket created:', data?.vectorBucket.creationTime)
  * ```
  */
  async getBucket(t) {
    var e = () => super.getBucket, r = this;
    return e().call(r, t);
  }
  /**
  *
  * @alpha
  *
  * Lists all vector buckets with optional filtering and pagination
  *
  * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
  *
  * @category Storage
  * @subcategory Vector Buckets
  * @param options - Optional filters (prefix, maxResults, nextToken)
  * @returns Promise with list of buckets or error
  *
  * @example List vector buckets
  * ```typescript
  * const { data, error } = await supabase
  *   .storage
  *   .vectors
  *   .listBuckets({ prefix: 'embeddings-' })
  *
  * data?.vectorBuckets.forEach(bucket => {
  *   console.log(bucket.vectorBucketName)
  * })
  * ```
  */
  async listBuckets(t = {}) {
    var e = () => super.listBuckets, r = this;
    return e().call(r, t);
  }
  /**
  *
  * @alpha
  *
  * Deletes a vector bucket (bucket must be empty)
  * All indexes must be deleted before deleting the bucket
  *
  * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
  *
  * @category Storage
  * @subcategory Vector Buckets
  * @param vectorBucketName - Name of the vector bucket to delete
  * @returns Promise with empty response on success or error
  *
  * @example Delete a vector bucket
  * ```typescript
  * const { data, error } = await supabase
  *   .storage
  *   .vectors
  *   .deleteBucket('embeddings-old')
  * ```
  */
  async deleteBucket(t) {
    var e = () => super.deleteBucket, r = this;
    return e().call(r, t);
  }
}, Da = class extends Na {
  /**
  * @alpha
  *
  * Creates a helper that automatically scopes all index operations to the provided bucket.
  *
  * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
  *
  * @category Storage
  * @subcategory Vector Buckets
  * @example Creating a vector bucket scope
  * ```typescript
  * const bucket = supabase.storage.vectors.from('embeddings-prod')
  * ```
  */
  constructor(t, e, r, n) {
    super(t, e, n), this.vectorBucketName = r;
  }
  /**
  *
  * @alpha
  *
  * Creates a new vector index in this bucket
  * Convenience method that automatically includes the bucket name
  *
  * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
  *
  * @category Storage
  * @subcategory Vector Buckets
  * @param options - Index configuration (vectorBucketName is automatically set)
  * @returns Promise with empty response on success or error
  *
  * @example Creating a vector index
  * ```typescript
  * const bucket = supabase.storage.vectors.from('embeddings-prod')
  * await bucket.createIndex({
  *   indexName: 'documents-openai',
  *   dataType: 'float32',
  *   dimension: 1536,
  *   distanceMetric: 'cosine',
  *   metadataConfiguration: {
  *     nonFilterableMetadataKeys: ['raw_text']
  *   }
  * })
  * ```
  */
  async createIndex(t) {
    var e = () => super.createIndex, r = this;
    return e().call(r, R(R({}, t), {}, { vectorBucketName: r.vectorBucketName }));
  }
  /**
  *
  * @alpha
  *
  * Lists indexes in this bucket
  * Convenience method that automatically includes the bucket name
  *
  * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
  *
  * @category Storage
  * @subcategory Vector Buckets
  * @param options - Listing options (vectorBucketName is automatically set)
  * @returns Promise with response containing indexes array and pagination token or error
  *
  * @example List indexes
  * ```typescript
  * const bucket = supabase.storage.vectors.from('embeddings-prod')
  * const { data } = await bucket.listIndexes({ prefix: 'documents-' })
  * ```
  */
  async listIndexes(t = {}) {
    var e = () => super.listIndexes, r = this;
    return e().call(r, R(R({}, t), {}, { vectorBucketName: r.vectorBucketName }));
  }
  /**
  *
  * @alpha
  *
  * Retrieves metadata for a specific index in this bucket
  * Convenience method that automatically includes the bucket name
  *
  * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
  *
  * @category Storage
  * @subcategory Vector Buckets
  * @param indexName - Name of the index to retrieve
  * @returns Promise with index metadata or error
  *
  * @example Get index metadata
  * ```typescript
  * const bucket = supabase.storage.vectors.from('embeddings-prod')
  * const { data } = await bucket.getIndex('documents-openai')
  * console.log('Dimension:', data?.index.dimension)
  * ```
  */
  async getIndex(t) {
    var e = () => super.getIndex, r = this;
    return e().call(r, r.vectorBucketName, t);
  }
  /**
  *
  * @alpha
  *
  * Deletes an index from this bucket
  * Convenience method that automatically includes the bucket name
  *
  * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
  *
  * @category Storage
  * @subcategory Vector Buckets
  * @param indexName - Name of the index to delete
  * @returns Promise with empty response on success or error
  *
  * @example Delete an index
  * ```typescript
  * const bucket = supabase.storage.vectors.from('embeddings-prod')
  * await bucket.deleteIndex('old-index')
  * ```
  */
  async deleteIndex(t) {
    var e = () => super.deleteIndex, r = this;
    return e().call(r, r.vectorBucketName, t);
  }
  /**
  *
  * @alpha
  *
  * Access operations for a specific index within this bucket
  * Returns a scoped client for vector data operations
  *
  * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
  *
  * @category Storage
  * @subcategory Vector Buckets
  * @param indexName - Name of the index
  * @returns Index-scoped client with vector data operations
  *
  * @example Accessing an index
  * ```typescript
  * const index = supabase.storage.vectors.from('embeddings-prod').index('documents-openai')
  *
  * // Insert vectors
  * await index.putVectors({
  *   vectors: [
  *     { key: 'doc-1', data: { float32: [...] }, metadata: { title: 'Intro' } }
  *   ]
  * })
  *
  * // Query similar vectors
  * const { data } = await index.queryVectors({
  *   queryVector: { float32: [...] },
  *   topK: 5
  * })
  * ```
  */
  index(t) {
    return new Fa(this.url, this.headers, this.vectorBucketName, t, this.fetch);
  }
}, Fa = class extends xa {
  /**
  *
  * @alpha
  *
  * Creates a helper that automatically scopes all vector operations to the provided bucket/index names.
  *
  * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
  *
  * @category Storage
  * @subcategory Vector Buckets
  * @example Creating a vector index scope
  * ```typescript
  * const index = supabase.storage.vectors.from('embeddings-prod').index('documents-openai')
  * ```
  */
  constructor(t, e, r, n, s) {
    super(t, e, s), this.vectorBucketName = r, this.indexName = n;
  }
  /**
  *
  * @alpha
  *
  * Inserts or updates vectors in this index
  * Convenience method that automatically includes bucket and index names
  *
  * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
  *
  * @category Storage
  * @subcategory Vector Buckets
  * @param options - Vector insertion options (bucket and index names automatically set)
  * @returns Promise with empty response on success or error
  *
  * @example Insert vectors into an index
  * ```typescript
  * const index = supabase.storage.vectors.from('embeddings-prod').index('documents-openai')
  * await index.putVectors({
  *   vectors: [
  *     {
  *       key: 'doc-1',
  *       data: { float32: [0.1, 0.2, ...] },
  *       metadata: { title: 'Introduction', page: 1 }
  *     }
  *   ]
  * })
  * ```
  */
  async putVectors(t) {
    var e = () => super.putVectors, r = this;
    return e().call(r, R(R({}, t), {}, {
      vectorBucketName: r.vectorBucketName,
      indexName: r.indexName
    }));
  }
  /**
  *
  * @alpha
  *
  * Retrieves vectors by keys from this index
  * Convenience method that automatically includes bucket and index names
  *
  * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
  *
  * @category Storage
  * @subcategory Vector Buckets
  * @param options - Vector retrieval options (bucket and index names automatically set)
  * @returns Promise with response containing vectors array or error
  *
  * @example Get vectors by keys
  * ```typescript
  * const index = supabase.storage.vectors.from('embeddings-prod').index('documents-openai')
  * const { data } = await index.getVectors({
  *   keys: ['doc-1', 'doc-2'],
  *   returnMetadata: true
  * })
  * ```
  */
  async getVectors(t) {
    var e = () => super.getVectors, r = this;
    return e().call(r, R(R({}, t), {}, {
      vectorBucketName: r.vectorBucketName,
      indexName: r.indexName
    }));
  }
  /**
  *
  * @alpha
  *
  * Lists vectors in this index with pagination
  * Convenience method that automatically includes bucket and index names
  *
  * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
  *
  * @category Storage
  * @subcategory Vector Buckets
  * @param options - Listing options (bucket and index names automatically set)
  * @returns Promise with response containing vectors array and pagination token or error
  *
  * @example List vectors with pagination
  * ```typescript
  * const index = supabase.storage.vectors.from('embeddings-prod').index('documents-openai')
  * const { data } = await index.listVectors({
  *   maxResults: 500,
  *   returnMetadata: true
  * })
  * ```
  */
  async listVectors(t = {}) {
    var e = () => super.listVectors, r = this;
    return e().call(r, R(R({}, t), {}, {
      vectorBucketName: r.vectorBucketName,
      indexName: r.indexName
    }));
  }
  /**
  *
  * @alpha
  *
  * Queries for similar vectors in this index
  * Convenience method that automatically includes bucket and index names
  *
  * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
  *
  * @category Storage
  * @subcategory Vector Buckets
  * @param options - Query options (bucket and index names automatically set)
  * @returns Promise with response containing vectors ordered by distance, an optional pagination token, or an error
  *
  * @example Query similar vectors
  * ```typescript
  * const index = supabase.storage.vectors.from('embeddings-prod').index('documents-openai')
  * const { data } = await index.queryVectors({
  *   queryVector: { float32: [0.1, 0.2, ...] },
  *   topK: 5,
  *   filter: { category: 'technical' },
  *   returnDistance: true,
  *   returnMetadata: true
  * })
  * ```
  */
  async queryVectors(t) {
    var e = () => super.queryVectors, r = this;
    return e().call(r, R(R({}, t), {}, {
      vectorBucketName: r.vectorBucketName,
      indexName: r.indexName
    }));
  }
  /**
  *
  * @alpha
  *
  * Deletes vectors by keys from this index
  * Convenience method that automatically includes bucket and index names
  *
  * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
  *
  * @category Storage
  * @subcategory Vector Buckets
  * @param options - Deletion options (bucket and index names automatically set)
  * @returns Promise with empty response on success or error
  *
  * @example Delete vectors by keys
  * ```typescript
  * const index = supabase.storage.vectors.from('embeddings-prod').index('documents-openai')
  * await index.deleteVectors({
  *   keys: ['doc-1', 'doc-2', 'doc-3']
  * })
  * ```
  */
  async deleteVectors(t) {
    var e = () => super.deleteVectors, r = this;
    return e().call(r, R(R({}, t), {}, {
      vectorBucketName: r.vectorBucketName,
      indexName: r.indexName
    }));
  }
}, Ba = class extends Ia {
  /**
  * Creates a client for Storage buckets, files, analytics, and vectors.
  *
  * @category Storage
  * @subcategory File Buckets
  *
  * @example Using supabase-js (recommended)
  * ```ts
  * import { createClient } from '@supabase/supabase-js'
  *
  * const supabase = createClient('https://xyzcompany.supabase.co', 'your-publishable-key')
  * const avatars = supabase.storage.from('avatars')
  * ```
  *
  * @example Standalone import for bundle-sensitive environments
  * ```ts
  * import { StorageClient } from '@supabase/storage-js'
  *
  * const storage = new StorageClient('https://xyzcompany.supabase.co/storage/v1', {
  *   apikey: 'your-publishable-key',
  * })
  * const avatars = storage.from('avatars')
  * ```
  */
  constructor(t, e = {}, r, n) {
    super(t, e, r, n);
  }
  /**
  * Perform file operation in a bucket.
  *
  * @category Storage
  * @subcategory File Buckets
  *
  * @param id The bucket id to operate on.
  *
  * @example Accessing a bucket
  * ```typescript
  * const avatars = supabase.storage.from('avatars')
  * ```
  */
  from(t) {
    return new Oa(this.url, this.headers, t, this.fetch);
  }
  /**
  *
  * @alpha
  *
  * Access vector storage operations.
  *
  * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
  *
  * @category Storage
  * @subcategory Vector Buckets
  *
  * @returns A StorageVectorsClient instance configured with the current storage settings.
  */
  get vectors() {
    return new Ua(this.url + "/vector", {
      headers: this.headers,
      fetch: this.fetch
    });
  }
  /**
  *
  * @alpha
  *
  * Access analytics storage operations using Iceberg tables.
  *
  * **Public alpha:** This API is part of a public alpha release and may not be available to your account type.
  *
  * @category Storage
  * @subcategory Analytics Buckets
  *
  * @returns A StorageAnalyticsClient instance configured with the current storage settings.
  */
  get analytics() {
    return new ja(this.url + "/iceberg", this.headers, this.fetch);
  }
};
const ks = "2.118.0", Se = 30 * 1e3, ut = 3, sr = ut * Se, Ma = 2 * Se, Ha = "http://localhost:9999", Wa = "supabase.auth.token", za = { "X-Client-Info": `gotrue-js/${ks}` }, Cr = "X-Supabase-Api-Version", ws = {
  "2024-01-01": {
    timestamp: Date.parse("2024-01-01T00:00:00.0Z"),
    name: "2024-01-01"
  }
}, qa = /^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}$|[a-z0-9_-]{2}$)$/i, De = "sb_flow_id", Va = 5, Ka = 600 * 1e3;
class yt extends Error {
  constructor(e, r, n) {
    super(e), this.__isAuthError = !0, this.name = "AuthError", this.status = r, this.code = n;
  }
  toJSON() {
    return {
      name: this.name,
      message: this.message,
      status: this.status,
      code: this.code
    };
  }
}
function S(t) {
  return typeof t == "object" && t !== null && "__isAuthError" in t;
}
class Ga extends yt {
  constructor(e, r, n) {
    super(e, r, n), this.name = "AuthApiError", this.status = r, this.code = n;
  }
}
function un(t) {
  return S(t) && t.name === "AuthApiError";
}
class de extends yt {
  constructor(e, r) {
    super(e), this.name = "AuthUnknownError", this.originalError = r;
  }
}
class ge extends yt {
  constructor(e, r, n, s) {
    super(e, n, s), this.name = r, this.status = n;
  }
}
class K extends ge {
  constructor() {
    super("Auth session missing!", "AuthSessionMissingError", 400, void 0);
  }
}
function Ot(t) {
  return S(t) && t.name === "AuthSessionMissingError";
}
class qe extends ge {
  constructor() {
    super("Auth session or user missing", "AuthInvalidTokenResponseError", 500, void 0);
  }
}
class $t extends ge {
  constructor(e) {
    super(e, "AuthInvalidCredentialsError", 400, void 0);
  }
}
class It extends ge {
  constructor(e, r = null) {
    super(e, "AuthImplicitGrantRedirectError", 500, void 0), this.details = null, this.details = r;
  }
  toJSON() {
    return Object.assign(Object.assign({}, super.toJSON()), { details: this.details });
  }
}
function Ja(t) {
  return S(t) && t.name === "AuthImplicitGrantRedirectError";
}
class hn extends ge {
  constructor(e, r = null) {
    super(e, "AuthPKCEGrantCodeExchangeError", 500, void 0), this.details = null, this.details = r;
  }
  toJSON() {
    return Object.assign(Object.assign({}, super.toJSON()), { details: this.details });
  }
}
class Ya extends ge {
  constructor() {
    super("PKCE code verifier not found in storage. This can happen if the auth flow was initiated in a different browser or device, or if the storage was cleared. For SSR frameworks (Next.js, SvelteKit, etc.), use @supabase/ssr on both the server and client to store the code verifier in cookies.", "AuthPKCECodeVerifierMissingError", 400, "pkce_code_verifier_not_found");
  }
}
class Lt extends ge {
  constructor(e, r) {
    super(e, "AuthRetryableFetchError", r, void 0);
  }
}
function jt(t) {
  return S(t) && t.name === "AuthRetryableFetchError";
}
class dn extends ge {
  constructor(e = "Refresh result discarded: session state changed mid-flight (e.g., concurrent signOut)") {
    super(e, "AuthRefreshDiscardedError", 409, void 0);
  }
}
function fn(t) {
  return S(t) && t.name === "AuthRefreshDiscardedError";
}
class pn extends ge {
  constructor(e, r, n) {
    super(e, "AuthWeakPasswordError", r, "weak_password"), this.reasons = n;
  }
  toJSON() {
    return Object.assign(Object.assign({}, super.toJSON()), { reasons: this.reasons });
  }
}
class Ht extends ge {
  constructor(e) {
    super(e, "AuthInvalidJwtError", 400, "invalid_jwt");
  }
}
const Wt = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".split(""), mn = ` 	
\r=`.split(""), Xa = (() => {
  const t = new Array(128);
  for (let e = 0; e < t.length; e += 1)
    t[e] = -1;
  for (let e = 0; e < mn.length; e += 1)
    t[mn[e].charCodeAt(0)] = -2;
  for (let e = 0; e < Wt.length; e += 1)
    t[Wt[e].charCodeAt(0)] = e;
  return t;
})();
function gn(t, e, r) {
  if (t !== null)
    for (e.queue = e.queue << 8 | t, e.queuedBits += 8; e.queuedBits >= 6; ) {
      const n = e.queue >> e.queuedBits - 6 & 63;
      r(Wt[n]), e.queuedBits -= 6;
    }
  else if (e.queuedBits > 0)
    for (e.queue = e.queue << 6 - e.queuedBits, e.queuedBits = 6; e.queuedBits >= 6; ) {
      const n = e.queue >> e.queuedBits - 6 & 63;
      r(Wt[n]), e.queuedBits -= 6;
    }
}
function Ss(t, e, r) {
  const n = Xa[t];
  if (n > -1)
    for (e.queue = e.queue << 6 | n, e.queuedBits += 6; e.queuedBits >= 8; )
      r(e.queue >> e.queuedBits - 8 & 255), e.queuedBits -= 8;
  else {
    if (n === -2)
      return;
    throw new Error(`Invalid Base64-URL character "${String.fromCharCode(t)}"`);
  }
}
function yn(t) {
  const e = [], r = (a) => {
    e.push(String.fromCodePoint(a));
  }, n = {
    utf8seq: 0,
    codepoint: 0
  }, s = { queue: 0, queuedBits: 0 }, i = (a) => {
    eo(a, n, r);
  };
  for (let a = 0; a < t.length; a += 1)
    Ss(t.charCodeAt(a), s, i);
  return e.join("");
}
function Za(t, e) {
  if (t <= 127) {
    e(t);
    return;
  } else if (t <= 2047) {
    e(192 | t >> 6), e(128 | t & 63);
    return;
  } else if (t <= 65535) {
    e(224 | t >> 12), e(128 | t >> 6 & 63), e(128 | t & 63);
    return;
  } else if (t <= 1114111) {
    e(240 | t >> 18), e(128 | t >> 12 & 63), e(128 | t >> 6 & 63), e(128 | t & 63);
    return;
  }
  throw new Error(`Unrecognized Unicode codepoint: ${t.toString(16)}`);
}
function Qa(t, e) {
  for (let r = 0; r < t.length; r += 1) {
    let n = t.charCodeAt(r);
    if (n > 55295 && n <= 56319) {
      const s = (n - 55296) * 1024 & 65535;
      n = (t.charCodeAt(r + 1) - 56320 & 65535 | s) + 65536, r += 1;
    }
    Za(n, e);
  }
}
function eo(t, e, r) {
  if (e.utf8seq === 0) {
    if (t <= 127) {
      r(t);
      return;
    }
    for (let n = 1; n < 6; n += 1)
      if ((t >> 7 - n & 1) === 0) {
        e.utf8seq = n;
        break;
      }
    if (e.utf8seq === 2)
      e.codepoint = t & 31;
    else if (e.utf8seq === 3)
      e.codepoint = t & 15;
    else if (e.utf8seq === 4)
      e.codepoint = t & 7;
    else
      throw new Error("Invalid UTF-8 sequence");
    e.utf8seq -= 1;
  } else if (e.utf8seq > 0) {
    if (t <= 127)
      throw new Error("Invalid UTF-8 sequence");
    e.codepoint = e.codepoint << 6 | t & 63, e.utf8seq -= 1, e.utf8seq === 0 && r(e.codepoint);
  }
}
function tt(t) {
  const e = [], r = { queue: 0, queuedBits: 0 }, n = (s) => {
    e.push(s);
  };
  for (let s = 0; s < t.length; s += 1)
    Ss(t.charCodeAt(s), r, n);
  return new Uint8Array(e);
}
function to(t) {
  const e = [];
  return Qa(t, (r) => e.push(r)), new Uint8Array(e);
}
function Fe(t) {
  const e = [], r = { queue: 0, queuedBits: 0 }, n = (s) => {
    e.push(s);
  };
  return t.forEach((s) => gn(s, r, n)), gn(null, r, n), e.join("");
}
function Es(t) {
  return Math.round(Date.now() / 1e3) + t;
}
function ro() {
  return Symbol("auth-callback");
}
const J = () => typeof window < "u" && typeof document < "u", je = {
  tested: !1,
  writable: !1
}, Ts = () => {
  if (!J())
    return !1;
  try {
    if (typeof globalThis.localStorage != "object")
      return !1;
  } catch {
    return !1;
  }
  if (je.tested)
    return je.writable;
  const t = `lswt-${Math.random()}${Math.random()}`;
  try {
    globalThis.localStorage.setItem(t, t), globalThis.localStorage.removeItem(t), je.tested = !0, je.writable = !0;
  } catch {
    je.tested = !0, je.writable = !1;
  }
  return je.writable;
};
function bn(t) {
  const e = {}, r = new URL(t);
  if (r.hash && r.hash[0] === "#")
    try {
      new URLSearchParams(r.hash.substring(1)).forEach((s, i) => {
        e[i] = s;
      });
    } catch {
    }
  return r.searchParams.forEach((n, s) => {
    e[s] = n;
  }), e;
}
const Cs = (t) => t ? (...e) => t(...e) : (...e) => fetch(...e), no = (t) => typeof t == "object" && t !== null && "status" in t && "ok" in t && "json" in t && typeof t.json == "function", Ee = async (t, e, r) => {
  await t.setItem(e, JSON.stringify(r));
}, X = async (t, e) => {
  const r = await t.getItem(e);
  if (!r)
    return null;
  try {
    return JSON.parse(r);
  } catch {
    return null;
  }
}, ee = async (t, e) => {
  await t.removeItem(e);
};
class Xt {
  constructor() {
    this.promise = new Xt.promiseConstructor((e, r) => {
      this.resolve = e, this.reject = r;
    });
  }
}
Xt.promiseConstructor = Promise;
function Nt(t) {
  const e = t.split(".");
  if (e.length !== 3)
    throw new Ht("Invalid JWT structure");
  for (let n = 0; n < e.length; n++)
    if (!qa.test(e[n]))
      throw new Ht("JWT not in base64url format");
  return {
    // using base64url lib
    header: JSON.parse(yn(e[0])),
    payload: JSON.parse(yn(e[1])),
    signature: tt(e[2]),
    raw: {
      header: e[0],
      payload: e[1]
    }
  };
}
async function so(t) {
  return await new Promise((e) => {
    setTimeout(() => e(null), t);
  });
}
function io(t, e) {
  return new Promise((n, s) => {
    (async () => {
      for (let i = 0; i < 1 / 0; i++)
        try {
          const a = await t(i);
          if (!e(i, null, a)) {
            n(a);
            return;
          }
        } catch (a) {
          if (!e(i, a)) {
            s(a);
            return;
          }
        }
    })();
  });
}
function As(t) {
  return ("0" + t.toString(16)).substr(-2);
}
function ao() {
  const e = new Uint32Array(56);
  if (typeof crypto > "u") {
    const r = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~", n = r.length;
    let s = "";
    for (let i = 0; i < 56; i++)
      s += r.charAt(Math.floor(Math.random() * n));
    return s;
  }
  return crypto.getRandomValues(e), Array.from(e, As).join("");
}
async function oo(t) {
  const r = new TextEncoder().encode(t), n = await crypto.subtle.digest("SHA-256", r), s = new Uint8Array(n);
  return Array.from(s).map((i) => String.fromCharCode(i)).join("");
}
async function lo(t) {
  if (!(typeof crypto < "u" && typeof crypto.subtle < "u" && typeof TextEncoder < "u"))
    return console.warn("WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256."), t;
  const r = await oo(t);
  return btoa(r).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
const co = /^[a-zA-Z0-9_-]{8,64}$/;
function Ut(t) {
  return typeof t == "string" && co.test(t) ? t : null;
}
function uo() {
  if (typeof crypto < "u" && typeof crypto.getRandomValues == "function") {
    const e = new Uint8Array(16);
    return crypto.getRandomValues(e), Array.from(e, As).join("");
  }
  let t = "";
  for (let e = 0; e < 32; e++)
    t += Math.floor(Math.random() * 16).toString(16);
  return t;
}
const rt = (t, e) => `${t}-flow-${e}-code-verifier`, bt = (t) => `${t}-flows-code-verifier`;
async function Nr(t, e) {
  const r = await X(t, bt(e));
  return Array.isArray(r) ? r.filter((n) => Ut(n) !== null) : [];
}
async function ho(t, e, r, n, s) {
  await Ee(t, rt(e, r), n);
  const i = (await Nr(t, e)).filter((a) => a !== r);
  for (i.push(r); i.length > Va; ) {
    const a = i.shift();
    await ee(t, rt(e, a)), s == null || s(a);
  }
  await Ee(t, bt(e), i), await Ee(t, `${e}-code-verifier`, n);
}
async function fo(t, e, r) {
  if (r) {
    const s = await X(t, rt(e, r));
    return { verifier: typeof s == "string" ? s : null, flowId: r };
  }
  const n = await X(t, `${e}-code-verifier`);
  return { verifier: typeof n == "string" ? n : null, flowId: null };
}
async function ce(t, e, r) {
  const n = `${e}-code-verifier`;
  if (!r) {
    await ee(t, n);
    return;
  }
  const s = rt(e, r), i = await X(t, s);
  await ee(t, s);
  const a = await Nr(t, e), l = a.filter((o) => o !== r);
  l.length !== a.length && (l.length > 0 ? await Ee(t, bt(e), l) : await ee(t, bt(e))), i != null && i === await X(t, n) && await ee(t, n);
}
async function po(t, e) {
  const r = await Nr(t, e);
  for (const n of r)
    await ee(t, rt(e, n));
  await ee(t, bt(e)), await ee(t, `${e}-code-verifier`);
}
function mo(t, e) {
  const r = t.indexOf("#");
  let n = r === -1 ? t : t.slice(0, r);
  const s = r === -1 ? "" : t.slice(r), i = n.indexOf("?");
  if (i !== -1) {
    const l = n.slice(0, i), o = n.slice(i + 1).split("&").filter((c) => c !== "" && c !== De && !c.startsWith(`${De}=`));
    n = o.length > 0 ? `${l}?${o.join("&")}` : l;
  }
  const a = n.includes("?") ? "&" : "?";
  return `${n}${a}${De}=${encodeURIComponent(e)}${s}`;
}
async function go(t, e, r = !1, n) {
  const s = ao();
  let i = s;
  r && (i += "/recovery");
  const a = uo();
  await ho(t, e, a, i, n);
  const l = await lo(s);
  return [l, s === l ? "plain" : "s256", a];
}
const yo = /^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;
function bo(t) {
  const e = t.headers.get(Cr);
  if (!e || !e.match(yo))
    return null;
  try {
    return /* @__PURE__ */ new Date(`${e}T00:00:00.0Z`);
  } catch {
    return null;
  }
}
function vo(t) {
  if (!t)
    throw new Error("Missing exp claim");
  const e = Math.floor(Date.now() / 1e3);
  if (t <= e)
    throw new Error("JWT has expired");
}
function _o(t) {
  switch (t) {
    case "RS256":
      return {
        name: "RSASSA-PKCS1-v1_5",
        hash: { name: "SHA-256" }
      };
    case "ES256":
      return {
        name: "ECDSA",
        namedCurve: "P-256",
        hash: { name: "SHA-256" }
      };
    default:
      throw new Error("Invalid alg claim");
  }
}
const ko = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function be(t) {
  if (!ko.test(t))
    throw new Error("@supabase/auth-js: Expected parameter to be UUID but is not");
}
function ot(t) {
  if (!t.recoveryCodes)
    throw new Error("@supabase/auth-js: the MFA recovery codes API is experimental and disabled by default. Enable it by passing `auth: { experimental: { recoveryCodes: true } }` to createClient (or to the GoTrueClient constructor).");
}
function ir() {
  const t = {};
  return new Proxy(t, {
    get: (e, r) => {
      if (r === "__isUserNotAvailableProxy")
        return !0;
      if (typeof r == "symbol") {
        const n = r.toString();
        if (n === "Symbol(Symbol.toPrimitive)" || n === "Symbol(Symbol.toStringTag)" || n === "Symbol(util.inspect.custom)")
          return;
      }
      throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Accessing the "${r}" property of the session object is not supported. Please use getUser() instead.`);
    },
    set: (e, r) => {
      throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Setting the "${r}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`);
    },
    deleteProperty: (e, r) => {
      throw new Error(`@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Deleting the "${r}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`);
    }
  });
}
function wo(t, e) {
  return new Proxy(t, {
    get: (r, n, s) => {
      if (n === "__isInsecureUserWarningProxy")
        return !0;
      if (typeof n == "symbol") {
        const i = n.toString();
        if (i === "Symbol(Symbol.toPrimitive)" || i === "Symbol(Symbol.toStringTag)" || i === "Symbol(util.inspect.custom)" || i === "Symbol(nodejs.util.inspect.custom)")
          return Reflect.get(r, n, s);
      }
      return !e.value && typeof n == "string" && (console.warn("Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and may not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server."), e.value = !0), Reflect.get(r, n, s);
    }
  });
}
function vn(t) {
  return JSON.parse(JSON.stringify(t));
}
const xe = (t) => {
  if (typeof t == "object" && t !== null) {
    const e = t;
    if (typeof e.msg == "string")
      return e.msg;
    if (typeof e.message == "string")
      return e.message;
    if (typeof e.error_description == "string")
      return e.error_description;
    if (typeof e.error == "string")
      return e.error;
  }
  return JSON.stringify(t);
}, _n = [
  500,
  501,
  502,
  503,
  504,
  520,
  521,
  522,
  523,
  524,
  525,
  526,
  527,
  528,
  529,
  530
];
async function kn(t) {
  var e;
  if (!no(t))
    throw new Lt(xe(t), 0);
  let r;
  try {
    r = await t.json();
  } catch (i) {
    throw _n.includes(t.status) ? new Lt(t.statusText || `HTTP ${t.status}`, t.status) : new de(xe(i), i);
  }
  if (_n.includes(t.status))
    throw new Lt(xe(r), t.status);
  let n;
  const s = bo(t);
  if (s && s.getTime() >= ws["2024-01-01"].timestamp && typeof r == "object" && r && typeof r.code == "string" ? n = r.code : typeof r == "object" && r && typeof r.error_code == "string" && (n = r.error_code), n) {
    if (n === "weak_password")
      throw new pn(xe(r), t.status, ((e = r.weak_password) === null || e === void 0 ? void 0 : e.reasons) || []);
    if (n === "session_not_found")
      throw new K();
  } else if (typeof r == "object" && r && typeof r.weak_password == "object" && r.weak_password && Array.isArray(r.weak_password.reasons) && r.weak_password.reasons.length && r.weak_password.reasons.reduce((i, a) => i && typeof a == "string", !0))
    throw new pn(xe(r), t.status, r.weak_password.reasons);
  throw new Ga(xe(r), t.status || 500, n);
}
const So = (t, e, r, n) => {
  const s = { method: t, headers: (e == null ? void 0 : e.headers) || {} };
  return t === "GET" ? s : (s.headers = Object.assign({ "Content-Type": "application/json;charset=UTF-8" }, e == null ? void 0 : e.headers), s.body = JSON.stringify(n), Object.assign(Object.assign({}, s), r));
};
async function C(t, e, r, n) {
  var s;
  const i = Object.assign({}, n == null ? void 0 : n.headers);
  i[Cr] || (i[Cr] = ws["2024-01-01"].name), n != null && n.jwt && (i.Authorization = `Bearer ${n.jwt}`);
  const a = (s = n == null ? void 0 : n.query) !== null && s !== void 0 ? s : {};
  n != null && n.redirectTo && (a.redirect_to = n.redirectTo);
  const l = Object.keys(a).length ? "?" + new URLSearchParams(a).toString() : "", o = await Eo(t, e, r + l, {
    headers: i,
    noResolveJson: n == null ? void 0 : n.noResolveJson
  }, {}, n == null ? void 0 : n.body);
  return n != null && n.xform ? n == null ? void 0 : n.xform(o) : { data: Object.assign({}, o), error: null };
}
async function Eo(t, e, r, n, s, i) {
  const a = So(e, n, s, i);
  let l;
  try {
    l = await t(r, Object.assign({}, a));
  } catch (o) {
    throw new Lt(xe(o), 0);
  }
  if (l.ok || await kn(l), n != null && n.noResolveJson)
    return l;
  try {
    return await l.json();
  } catch (o) {
    await kn(o);
  }
}
function oe(t) {
  var e;
  let r = null;
  Ao(t) && (r = Object.assign({}, t), t.expires_at || (r.expires_at = Es(t.expires_in)));
  const n = (e = t.user) !== null && e !== void 0 ? e : typeof (t == null ? void 0 : t.id) == "string" ? t : null;
  return { data: { session: r, user: n }, error: null };
}
function wn(t) {
  const e = oe(t);
  return !e.error && t.weak_password && typeof t.weak_password == "object" && Array.isArray(t.weak_password.reasons) && t.weak_password.reasons.length && t.weak_password.message && typeof t.weak_password.message == "string" && t.weak_password.reasons.reduce((r, n) => r && typeof n == "string", !0) && (e.data.weak_password = t.weak_password), e;
}
function Pe(t) {
  var e;
  return { data: { user: (e = t.user) !== null && e !== void 0 ? e : t }, error: null };
}
function To(t) {
  return { data: t, error: null };
}
function Co(t) {
  const { action_link: e, email_otp: r, hashed_token: n, redirect_to: s, verification_type: i } = t, a = Gt(t, ["action_link", "email_otp", "hashed_token", "redirect_to", "verification_type"]), l = {
    action_link: e,
    email_otp: r,
    hashed_token: n,
    redirect_to: s,
    verification_type: i
  }, o = Object.assign({}, a);
  return {
    data: {
      properties: l,
      user: o
    },
    error: null
  };
}
function Sn(t) {
  return t;
}
function Ao(t) {
  return !!t.access_token && !!t.refresh_token && !!t.expires_in;
}
const ar = ["global", "local", "others"];
class Ro {
  /**
   * Creates an admin API client that can be used to manage users and OAuth clients.
   *
   * @example Using supabase-js (recommended)
   * ```ts
   * import { createClient } from '@supabase/supabase-js'
   *
   * const supabase = createClient('https://xyzcompany.supabase.co', 'your-secret-key')
   * const { data, error } = await supabase.auth.admin.listUsers()
   * ```
   *
   * @example Standalone import for bundle-sensitive environments
   * ```ts
   * import { GoTrueAdminApi } from '@supabase/auth-js'
   *
   * const admin = new GoTrueAdminApi({
   *   url: 'https://xyzcompany.supabase.co/auth/v1',
   *   headers: { Authorization: `Bearer ${process.env.SUPABASE_SECRET_KEY}` },
   * })
   * ```
   */
  constructor({ url: e = "", headers: r = {}, fetch: n, experimental: s }) {
    this.url = e, this.headers = r, this.fetch = Cs(n), this.experimental = s ?? {}, this.mfa = {
      listFactors: this._listFactors.bind(this),
      deleteFactor: this._deleteFactor.bind(this)
    }, this.oauth = {
      listClients: this._listOAuthClients.bind(this),
      createClient: this._createOAuthClient.bind(this),
      getClient: this._getOAuthClient.bind(this),
      updateClient: this._updateOAuthClient.bind(this),
      deleteClient: this._deleteOAuthClient.bind(this),
      regenerateClientSecret: this._regenerateOAuthClientSecret.bind(this)
    }, this.customProviders = {
      listProviders: this._listCustomProviders.bind(this),
      createProvider: this._createCustomProvider.bind(this),
      getProvider: this._getCustomProvider.bind(this),
      updateProvider: this._updateCustomProvider.bind(this),
      deleteProvider: this._deleteCustomProvider.bind(this)
    }, this.passkey = {
      listPasskeys: this._adminListPasskeys.bind(this),
      deletePasskey: this._adminDeletePasskey.bind(this)
    };
  }
  /**
   * Removes a logged-in session.
   * @param jwt A valid, logged-in JWT.
   * @param scope The logout sope.
   *
   * @category Auth
   * @subcategory Auth Admin
   */
  async signOut(e, r = ar[0]) {
    if (ar.indexOf(r) < 0)
      throw new Error(`@supabase/auth-js: Parameter scope must be one of ${ar.join(", ")}`);
    try {
      return await C(this.fetch, "POST", `${this.url}/logout?scope=${r}`, {
        headers: this.headers,
        jwt: e,
        noResolveJson: !0
      }), { data: null, error: null };
    } catch (n) {
      if (S(n))
        return { data: null, error: n };
      throw n;
    }
  }
  /**
   * Sends an invite link to an email address.
   * @param email The email address of the user.
   * @param options Additional options to be included when inviting.
   *
   * @category Auth
   * @subcategory Auth Admin
   *
   * @remarks
   * - Sends an invite link to the user's email address.
   * - The `inviteUserByEmail()` method is typically used by administrators to invite users to join the application.
   * - Note that PKCE is not supported when using `inviteUserByEmail`. This is because the browser initiating the invite is often different from the browser accepting the invite which makes it difficult to provide the security guarantees required of the PKCE flow.
   *
   * @example Invite a user
   * ```js
   * const { data, error } = await supabase.auth.admin.inviteUserByEmail('email@example.com')
   * ```
   *
   * @exampleResponse Invite a user
   * ```json
   * {
   *   "data": {
   *     "user": {
   *       "id": "11111111-1111-1111-1111-111111111111",
   *       "aud": "authenticated",
   *       "role": "authenticated",
   *       "email": "example@email.com",
   *       "invited_at": "2024-01-01T00:00:00Z",
   *       "phone": "",
   *       "confirmation_sent_at": "2024-01-01T00:00:00Z",
   *       "app_metadata": {
   *         "provider": "email",
   *         "providers": [
   *           "email"
   *         ]
   *       },
   *       "user_metadata": {},
   *       "identities": [
   *         {
   *           "identity_id": "22222222-2222-2222-2222-222222222222",
   *           "id": "11111111-1111-1111-1111-111111111111",
   *           "user_id": "11111111-1111-1111-1111-111111111111",
   *           "identity_data": {
   *             "email": "example@email.com",
   *             "email_verified": false,
   *             "phone_verified": false,
   *             "sub": "11111111-1111-1111-1111-111111111111"
   *           },
   *           "provider": "email",
   *           "last_sign_in_at": "2024-01-01T00:00:00Z",
   *           "created_at": "2024-01-01T00:00:00Z",
   *           "updated_at": "2024-01-01T00:00:00Z",
   *           "email": "example@email.com"
   *         }
   *       ],
   *       "created_at": "2024-01-01T00:00:00Z",
   *       "updated_at": "2024-01-01T00:00:00Z",
   *       "is_anonymous": false
   *     }
   *   },
   *   "error": null
   * }
   * ```
   */
  async inviteUserByEmail(e, r = {}) {
    try {
      return await C(this.fetch, "POST", `${this.url}/invite`, {
        body: { email: e, data: r.data },
        headers: this.headers,
        redirectTo: r.redirectTo,
        xform: Pe
      });
    } catch (n) {
      if (S(n))
        return { data: { user: null }, error: n };
      throw n;
    }
  }
  /**
   * Generates email links and OTPs to be sent via a custom email provider.
   * @param params The parameters for generating the link, including the link `type`, the user's `email`, and type-specific options such as `password`, `data`, and `redirectTo`.
   *
   * @category Auth
   * @subcategory Auth Admin
   *
   * @remarks
   * - The following types can be passed into `generateLink()`: `signup`, `magiclink`, `invite`, `recovery`, `email_change_current`, `email_change_new`, `phone_change`.
   * - `generateLink()` only generates the email link for `email_change_email` if the **Secure email change** is enabled in your project's [email auth provider settings](/dashboard/project/_/auth/providers).
   * - `generateLink()` handles the creation of the user for `signup`, `invite` and `magiclink`.
   *
   * @example Generate a signup link
   * ```js
   * const { data, error } = await supabase.auth.admin.generateLink({
   *   type: 'signup',
   *   email: 'email@example.com',
   *   password: 'secret'
   * })
   * ```
   *
   * @exampleResponse Generate a signup link
   * ```json
   * {
   *   "data": {
   *     "properties": {
   *       "action_link": "<LINK_TO_SEND_TO_USER>",
   *       "email_otp": "999999",
   *       "hashed_token": "<HASHED_TOKEN",
   *       "redirect_to": "<REDIRECT_URL>",
   *       "verification_type": "signup"
   *     },
   *     "user": {
   *       "id": "11111111-1111-1111-1111-111111111111",
   *       "aud": "authenticated",
   *       "role": "authenticated",
   *       "email": "email@example.com",
   *       "phone": "",
   *       "confirmation_sent_at": "2024-01-01T00:00:00Z",
   *       "app_metadata": {
   *         "provider": "email",
   *         "providers": [
   *           "email"
   *         ]
   *       },
   *       "user_metadata": {},
   *       "identities": [
   *         {
   *           "identity_id": "22222222-2222-2222-2222-222222222222",
   *           "id": "11111111-1111-1111-1111-111111111111",
   *           "user_id": "11111111-1111-1111-1111-111111111111",
   *           "identity_data": {
   *             "email": "email@example.com",
   *             "email_verified": false,
   *             "phone_verified": false,
   *             "sub": "11111111-1111-1111-1111-111111111111"
   *           },
   *           "provider": "email",
   *           "last_sign_in_at": "2024-01-01T00:00:00Z",
   *           "created_at": "2024-01-01T00:00:00Z",
   *           "updated_at": "2024-01-01T00:00:00Z",
   *           "email": "email@example.com"
   *         }
   *       ],
   *       "created_at": "2024-01-01T00:00:00Z",
   *       "updated_at": "2024-01-01T00:00:00Z",
   *       "is_anonymous": false
   *     }
   *   },
   *   "error": null
   * }
   * ```
   *
   * @example Generate an invite link
   * ```js
   * const { data, error } = await supabase.auth.admin.generateLink({
   *   type: 'invite',
   *   email: 'email@example.com'
   * })
   * ```
   *
   * @example Generate a magic link
   * ```js
   * const { data, error } = await supabase.auth.admin.generateLink({
   *   type: 'magiclink',
   *   email: 'email@example.com'
   * })
   * ```
   *
   * @example Generate a recovery link
   * ```js
   * const { data, error } = await supabase.auth.admin.generateLink({
   *   type: 'recovery',
   *   email: 'email@example.com'
   * })
   * ```
   *
   * @example Generate links to change current email address
   * ```js
   * // generate an email change link to be sent to the current email address
   * const { data, error } = await supabase.auth.admin.generateLink({
   *   type: 'email_change_current',
   *   email: 'current.email@example.com',
   *   newEmail: 'new.email@example.com'
   * })
   *
   * // generate an email change link to be sent to the new email address
   * const { data, error } = await supabase.auth.admin.generateLink({
   *   type: 'email_change_new',
   *   email: 'current.email@example.com',
   *   newEmail: 'new.email@example.com'
   * })
   * ```
   */
  async generateLink(e) {
    try {
      const { options: r } = e, n = Gt(e, ["options"]), s = Object.assign(Object.assign({}, n), r);
      return "newEmail" in n && (s.new_email = n == null ? void 0 : n.newEmail, delete s.newEmail), await C(this.fetch, "POST", `${this.url}/admin/generate_link`, {
        body: s,
        headers: this.headers,
        xform: Co,
        redirectTo: r == null ? void 0 : r.redirectTo
      });
    } catch (r) {
      if (S(r))
        return {
          data: {
            properties: null,
            user: null
          },
          error: r
        };
      throw r;
    }
  }
  // User Admin API
  /**
   * Creates a new user.
   * This function should only be called on a server. Never expose your `service_role` key in the browser.
   *
   * @category Auth
   * @subcategory Auth Admin
   *
   * @remarks
   * - To confirm the user's email address or phone number, set `email_confirm` or `phone_confirm` to true. Both arguments default to false.
   * - `createUser()` will not send a confirmation email to the user. You can use [`inviteUserByEmail()`](/docs/reference/javascript/auth-admin-inviteuserbyemail) if you want to send them an email invite instead.
   * - If you are sure that the created user's email or phone number is legitimate and verified, you can set the `email_confirm` or `phone_confirm` param to `true`.
   *
   * @example With custom user metadata
   * ```js
   * const { data, error } = await supabase.auth.admin.createUser({
   *   email: 'user@email.com',
   *   password: 'password',
   *   user_metadata: { name: 'Yoda' }
   * })
   * ```
   *
   * @exampleResponse With custom user metadata
   * ```json
   * {
   *   data: {
   *     user: {
   *       id: '1',
   *       aud: 'authenticated',
   *       role: 'authenticated',
   *       email: 'example@email.com',
   *       email_confirmed_at: '2024-01-01T00:00:00Z',
   *       phone: '',
   *       confirmation_sent_at: '2024-01-01T00:00:00Z',
   *       confirmed_at: '2024-01-01T00:00:00Z',
   *       last_sign_in_at: '2024-01-01T00:00:00Z',
   *       app_metadata: {},
   *       user_metadata: {},
   *       identities: [
   *         {
   *           "identity_id": "22222222-2222-2222-2222-222222222222",
   *           "id": "1",
   *           "user_id": "1",
   *           "identity_data": {
   *             "email": "example@email.com",
   *             "email_verified": true,
   *             "phone_verified": false,
   *             "sub": "1"
   *           },
   *           "provider": "email",
   *           "last_sign_in_at": "2024-01-01T00:00:00Z",
   *           "created_at": "2024-01-01T00:00:00Z",
   *           "updated_at": "2024-01-01T00:00:00Z",
   *           "email": "email@example.com"
   *         },
   *       ],
   *       created_at: '2024-01-01T00:00:00Z',
   *       updated_at: '2024-01-01T00:00:00Z',
   *       is_anonymous: false,
   *     }
   *   }
   *   error: null
   * }
   * ```
   *
   * @example Auto-confirm the user's email
   * ```js
   * const { data, error } = await supabase.auth.admin.createUser({
   *   email: 'user@email.com',
   *   email_confirm: true
   * })
   * ```
   *
   * @example Auto-confirm the user's phone number
   * ```js
   * const { data, error } = await supabase.auth.admin.createUser({
   *   phone: '1234567890',
   *   phone_confirm: true
   * })
   * ```
   */
  async createUser(e) {
    try {
      return await C(this.fetch, "POST", `${this.url}/admin/users`, {
        body: e,
        headers: this.headers,
        xform: Pe
      });
    } catch (r) {
      if (S(r))
        return { data: { user: null }, error: r };
      throw r;
    }
  }
  /**
   * Get a list of users.
   *
   * This function should only be called on a server. Never expose your `service_role` key in the browser.
   * @param params An object which supports `page` and `perPage` as numbers, to alter the paginated results.
   *
   * @category Auth
   * @subcategory Auth Admin
   *
   * @remarks
   * - Defaults to return 50 users per page.
   *
   * @example Get a page of users
   * ```js
   * const { data: { users }, error } = await supabase.auth.admin.listUsers()
   * ```
   *
   * @example Paginated list of users
   * ```js
   * const { data: { users }, error } = await supabase.auth.admin.listUsers({
   *   page: 1,
   *   perPage: 1000
   * })
   * ```
   */
  async listUsers(e) {
    var r, n, s, i, a, l, o;
    try {
      const c = { nextPage: null, lastPage: 0, total: 0 }, u = await C(this.fetch, "GET", `${this.url}/admin/users`, {
        headers: this.headers,
        noResolveJson: !0,
        query: {
          page: (n = (r = e == null ? void 0 : e.page) === null || r === void 0 ? void 0 : r.toString()) !== null && n !== void 0 ? n : "",
          per_page: (i = (s = e == null ? void 0 : e.perPage) === null || s === void 0 ? void 0 : s.toString()) !== null && i !== void 0 ? i : ""
        },
        xform: Sn
      });
      if (u.error)
        throw u.error;
      const h = await u.json(), f = (a = u.headers.get("x-total-count")) !== null && a !== void 0 ? a : 0, d = (o = (l = u.headers.get("link")) === null || l === void 0 ? void 0 : l.split(",")) !== null && o !== void 0 ? o : [];
      return d.length > 0 && (d.forEach((m) => {
        const b = parseInt(m.split(";")[0].split("=")[1].substring(0, 1)), _ = JSON.parse(m.split(";")[1].split("=")[1]);
        c[`${_}Page`] = b;
      }), c.total = parseInt(f)), { data: Object.assign(Object.assign({}, h), c), error: null };
    } catch (c) {
      if (S(c))
        return { data: { users: [] }, error: c };
      throw c;
    }
  }
  /**
   * Get user by id.
   *
   * @param uid The user's unique identifier
   *
   * This function should only be called on a server. Never expose your `service_role` key in the browser.
   *
   * @category Auth
   * @subcategory Auth Admin
   *
   * @remarks
   * - Fetches the user object from the database based on the user's id.
   * - The `getUserById()` method requires the user's id which maps to the `auth.users.id` column.
   *
   * @example Fetch the user object using the access_token jwt
   * ```js
   * const { data, error } = await supabase.auth.admin.getUserById(1)
   * ```
   *
   * @exampleResponse Fetch the user object using the access_token jwt
   * ```json
   * {
   *   data: {
   *     user: {
   *       id: '1',
   *       aud: 'authenticated',
   *       role: 'authenticated',
   *       email: 'example@email.com',
   *       email_confirmed_at: '2024-01-01T00:00:00Z',
   *       phone: '',
   *       confirmation_sent_at: '2024-01-01T00:00:00Z',
   *       confirmed_at: '2024-01-01T00:00:00Z',
   *       last_sign_in_at: '2024-01-01T00:00:00Z',
   *       app_metadata: {},
   *       user_metadata: {},
   *       identities: [
   *         {
   *           "identity_id": "22222222-2222-2222-2222-222222222222",
   *           "id": "1",
   *           "user_id": "1",
   *           "identity_data": {
   *             "email": "example@email.com",
   *             "email_verified": true,
   *             "phone_verified": false,
   *             "sub": "1"
   *           },
   *           "provider": "email",
   *           "last_sign_in_at": "2024-01-01T00:00:00Z",
   *           "created_at": "2024-01-01T00:00:00Z",
   *           "updated_at": "2024-01-01T00:00:00Z",
   *           "email": "email@example.com"
   *         },
   *       ],
   *       created_at: '2024-01-01T00:00:00Z',
   *       updated_at: '2024-01-01T00:00:00Z',
   *       is_anonymous: false,
   *     }
   *   }
   *   error: null
   * }
   * ```
   */
  async getUserById(e) {
    be(e);
    try {
      return await C(this.fetch, "GET", `${this.url}/admin/users/${e}`, {
        headers: this.headers,
        xform: Pe
      });
    } catch (r) {
      if (S(r))
        return { data: { user: null }, error: r };
      throw r;
    }
  }
  /**
   * Updates the user data. Changes are applied directly without confirmation flows.
   *
   * @param uid The user's unique identifier
   * @param attributes The data you want to update.
   *
   * This function should only be called on a server. Never expose your `service_role` key in the browser.
   *
   * @remarks
   * **Important:** This is a server-side operation and does **not** trigger client-side
   * `onAuthStateChange` listeners. The admin API has no connection to client state.
   *
   * To sync changes to the client after calling this method:
   * 1. On the client, call `supabase.auth.refreshSession()` to fetch the updated user data
   * 2. This will trigger the `TOKEN_REFRESHED` event and notify all listeners
   *
   * @example
   * ```typescript
   * // Server-side (Edge Function)
   * const { data, error } = await supabase.auth.admin.updateUserById(
   *   userId,
   *   { user_metadata: { preferences: { theme: 'dark' } } }
   * )
   *
   * // Client-side (to sync the changes)
   * const { data, error } = await supabase.auth.refreshSession()
   * // onAuthStateChange listeners will now be notified with updated user
   * ```
   *
   * @see {@link GoTrueClient.refreshSession} for syncing admin changes to the client
   * @see {@link GoTrueClient.updateUser} for client-side user updates (triggers listeners automatically)
   *
   * @category Auth
   * @subcategory Auth Admin
   *
   * @example Updates a user's email
   * ```js
   * const { data: user, error } = await supabase.auth.admin.updateUserById(
   *   '11111111-1111-1111-1111-111111111111',
   *   { email: 'new@email.com' }
   * )
   * ```
   *
   * @exampleResponse Updates a user's email
   * ```json
   * {
   *   "data": {
   *     "user": {
   *       "id": "11111111-1111-1111-1111-111111111111",
   *       "aud": "authenticated",
   *       "role": "authenticated",
   *       "email": "new@email.com",
   *       "email_confirmed_at": "2024-01-01T00:00:00Z",
   *       "phone": "",
   *       "confirmed_at": "2024-01-01T00:00:00Z",
   *       "recovery_sent_at": "2024-01-01T00:00:00Z",
   *       "last_sign_in_at": "2024-01-01T00:00:00Z",
   *       "app_metadata": {
   *         "provider": "email",
   *         "providers": [
   *           "email"
   *         ]
   *       },
   *       "user_metadata": {
   *         "email": "example@email.com",
   *         "email_verified": false,
   *         "phone_verified": false,
   *         "sub": "11111111-1111-1111-1111-111111111111"
   *       },
   *       "identities": [
   *         {
   *           "identity_id": "22222222-2222-2222-2222-222222222222",
   *           "id": "11111111-1111-1111-1111-111111111111",
   *           "user_id": "11111111-1111-1111-1111-111111111111",
   *           "identity_data": {
   *             "email": "example@email.com",
   *             "email_verified": false,
   *             "phone_verified": false,
   *             "sub": "11111111-1111-1111-1111-111111111111"
   *           },
   *           "provider": "email",
   *           "last_sign_in_at": "2024-01-01T00:00:00Z",
   *           "created_at": "2024-01-01T00:00:00Z",
   *           "updated_at": "2024-01-01T00:00:00Z",
   *           "email": "example@email.com"
   *         }
   *       ],
   *       "created_at": "2024-01-01T00:00:00Z",
   *       "updated_at": "2024-01-01T00:00:00Z",
   *       "is_anonymous": false
   *     }
   *   },
   *   "error": null
   * }
   * ```
   *
   * @example Updates a user's password
   * ```js
   * const { data: user, error } = await supabase.auth.admin.updateUserById(
   *   '6aa5d0d4-2a9f-4483-b6c8-0cf4c6c98ac4',
   *   { password: 'new_password' }
   * )
   * ```
   *
   * @example Updates a user's metadata
   * ```js
   * const { data: user, error } = await supabase.auth.admin.updateUserById(
   *   '6aa5d0d4-2a9f-4483-b6c8-0cf4c6c98ac4',
   *   { user_metadata: { hello: 'world' } }
   * )
   * ```
   *
   * @example Updates a user's app_metadata
   * ```js
   * const { data: user, error } = await supabase.auth.admin.updateUserById(
   *   '6aa5d0d4-2a9f-4483-b6c8-0cf4c6c98ac4',
   *   { app_metadata: { plan: 'trial' } }
   * )
   * ```
   *
   * @example Confirms a user's email address
   * ```js
   * const { data: user, error } = await supabase.auth.admin.updateUserById(
   *   '6aa5d0d4-2a9f-4483-b6c8-0cf4c6c98ac4',
   *   { email_confirm: true }
   * )
   * ```
   *
   * @example Confirms a user's phone number
   * ```js
   * const { data: user, error } = await supabase.auth.admin.updateUserById(
   *   '6aa5d0d4-2a9f-4483-b6c8-0cf4c6c98ac4',
   *   { phone_confirm: true }
   * )
   * ```
   *
   * @example Ban a user for 100 years
   * ```js
   * const { data: user, error } = await supabase.auth.admin.updateUserById(
   *   '6aa5d0d4-2a9f-4483-b6c8-0cf4c6c98ac4',
   *   { ban_duration: '876000h' }
   * )
   * ```
   */
  async updateUserById(e, r) {
    be(e);
    try {
      return await C(this.fetch, "PUT", `${this.url}/admin/users/${e}`, {
        body: r,
        headers: this.headers,
        xform: Pe
      });
    } catch (n) {
      if (S(n))
        return { data: { user: null }, error: n };
      throw n;
    }
  }
  /**
   * Delete a user. Requires a `service_role` key.
   *
   * @param id The user id you want to remove.
   * @param shouldSoftDelete If true, then the user will be soft-deleted from the auth schema. Soft deletion allows user identification from the hashed user ID but is not reversible.
   * Defaults to false for backward compatibility.
   *
   * This function should only be called on a server. Never expose your `service_role` key in the browser.
   *
   * @category Auth
   * @subcategory Auth Admin
   *
   * @remarks
   * - The `deleteUser()` method requires the user's ID, which maps to the `auth.users.id` column.
   *
   * @example Removes a user
   * ```js
   * const { data, error } = await supabase.auth.admin.deleteUser(
   *   '715ed5db-f090-4b8c-a067-640ecee36aa0'
   * )
   * ```
   *
   * @exampleResponse Removes a user
   * ```json
   * {
   *   "data": {
   *     "user": {}
   *   },
   *   "error": null
   * }
   * ```
   */
  async deleteUser(e, r = !1) {
    be(e);
    try {
      return await C(this.fetch, "DELETE", `${this.url}/admin/users/${e}`, {
        headers: this.headers,
        body: {
          should_soft_delete: r
        },
        xform: Pe
      });
    } catch (n) {
      if (S(n))
        return { data: { user: null }, error: n };
      throw n;
    }
  }
  async _listFactors(e) {
    be(e.userId);
    try {
      const { data: r, error: n } = await C(this.fetch, "GET", `${this.url}/admin/users/${e.userId}/factors`, {
        headers: this.headers,
        xform: (s) => ({ data: { factors: s }, error: null })
      });
      return { data: r, error: n };
    } catch (r) {
      if (S(r))
        return { data: null, error: r };
      throw r;
    }
  }
  async _deleteFactor(e) {
    be(e.userId), be(e.id);
    try {
      return { data: await C(this.fetch, "DELETE", `${this.url}/admin/users/${e.userId}/factors/${e.id}`, {
        headers: this.headers
      }), error: null };
    } catch (r) {
      if (S(r))
        return { data: null, error: r };
      throw r;
    }
  }
  /**
   * Lists all OAuth clients with optional pagination.
   * Only relevant when the OAuth 2.1 server is enabled in Supabase Auth.
   *
   * This function should only be called on a server. Never expose your `service_role` key in the browser.
   */
  async _listOAuthClients(e) {
    var r, n, s, i, a, l, o;
    try {
      const c = { nextPage: null, lastPage: 0, total: 0 }, u = await C(this.fetch, "GET", `${this.url}/admin/oauth/clients`, {
        headers: this.headers,
        noResolveJson: !0,
        query: {
          page: (n = (r = e == null ? void 0 : e.page) === null || r === void 0 ? void 0 : r.toString()) !== null && n !== void 0 ? n : "",
          per_page: (i = (s = e == null ? void 0 : e.perPage) === null || s === void 0 ? void 0 : s.toString()) !== null && i !== void 0 ? i : ""
        },
        xform: Sn
      });
      if (u.error)
        throw u.error;
      const h = await u.json(), f = (a = u.headers.get("x-total-count")) !== null && a !== void 0 ? a : 0, d = (o = (l = u.headers.get("link")) === null || l === void 0 ? void 0 : l.split(",")) !== null && o !== void 0 ? o : [];
      return d.length > 0 && (d.forEach((m) => {
        const b = parseInt(m.split(";")[0].split("=")[1].substring(0, 1)), _ = JSON.parse(m.split(";")[1].split("=")[1]);
        c[`${_}Page`] = b;
      }), c.total = parseInt(f)), { data: Object.assign(Object.assign({}, h), c), error: null };
    } catch (c) {
      if (S(c))
        return { data: { clients: [] }, error: c };
      throw c;
    }
  }
  /**
   * Creates a new OAuth client.
   * Only relevant when the OAuth 2.1 server is enabled in Supabase Auth.
   *
   * This function should only be called on a server. Never expose your `service_role` key in the browser.
   */
  async _createOAuthClient(e) {
    try {
      return await C(this.fetch, "POST", `${this.url}/admin/oauth/clients`, {
        body: e,
        headers: this.headers,
        xform: (r) => ({ data: r, error: null })
      });
    } catch (r) {
      if (S(r))
        return { data: null, error: r };
      throw r;
    }
  }
  /**
   * Gets details of a specific OAuth client.
   * Only relevant when the OAuth 2.1 server is enabled in Supabase Auth.
   *
   * This function should only be called on a server. Never expose your `service_role` key in the browser.
   */
  async _getOAuthClient(e) {
    try {
      return await C(this.fetch, "GET", `${this.url}/admin/oauth/clients/${e}`, {
        headers: this.headers,
        xform: (r) => ({ data: r, error: null })
      });
    } catch (r) {
      if (S(r))
        return { data: null, error: r };
      throw r;
    }
  }
  /**
   * Updates an existing OAuth client.
   * Only relevant when the OAuth 2.1 server is enabled in Supabase Auth.
   *
   * This function should only be called on a server. Never expose your `service_role` key in the browser.
   */
  async _updateOAuthClient(e, r) {
    try {
      return await C(this.fetch, "PUT", `${this.url}/admin/oauth/clients/${e}`, {
        body: r,
        headers: this.headers,
        xform: (n) => ({ data: n, error: null })
      });
    } catch (n) {
      if (S(n))
        return { data: null, error: n };
      throw n;
    }
  }
  /**
   * Deletes an OAuth client.
   * Only relevant when the OAuth 2.1 server is enabled in Supabase Auth.
   *
   * This function should only be called on a server. Never expose your `service_role` key in the browser.
   */
  async _deleteOAuthClient(e) {
    try {
      return await C(this.fetch, "DELETE", `${this.url}/admin/oauth/clients/${e}`, {
        headers: this.headers,
        noResolveJson: !0
      }), { data: null, error: null };
    } catch (r) {
      if (S(r))
        return { data: null, error: r };
      throw r;
    }
  }
  /**
   * Regenerates the secret for an OAuth client.
   * Only relevant when the OAuth 2.1 server is enabled in Supabase Auth.
   *
   * This function should only be called on a server. Never expose your `service_role` key in the browser.
   */
  async _regenerateOAuthClientSecret(e) {
    try {
      return await C(this.fetch, "POST", `${this.url}/admin/oauth/clients/${e}/regenerate_secret`, {
        headers: this.headers,
        xform: (r) => ({ data: r, error: null })
      });
    } catch (r) {
      if (S(r))
        return { data: null, error: r };
      throw r;
    }
  }
  /**
   * Lists all custom providers with optional type filter.
   *
   * This function should only be called on a server. Never expose your `service_role` key in the browser.
   */
  async _listCustomProviders(e) {
    try {
      const r = {};
      return e != null && e.type && (r.type = e.type), await C(this.fetch, "GET", `${this.url}/admin/custom-providers`, {
        headers: this.headers,
        query: r,
        xform: (n) => {
          var s;
          return { data: { providers: (s = n == null ? void 0 : n.providers) !== null && s !== void 0 ? s : [] }, error: null };
        }
      });
    } catch (r) {
      if (S(r))
        return { data: { providers: [] }, error: r };
      throw r;
    }
  }
  /**
   * Creates a new custom OIDC/OAuth provider.
   *
   * For OIDC providers, the server fetches and validates the OpenID Connect discovery document
   * from the issuer's well-known endpoint (or the provided `discovery_url`) at creation time.
   * This may return a validation error (`error_code: "validation_failed"`) if the discovery
   * document is unreachable, not valid JSON, missing required fields, or if the issuer
   * in the document does not match the expected issuer.
   *
   * This function should only be called on a server. Never expose your `service_role` key in the browser.
   */
  async _createCustomProvider(e) {
    try {
      return await C(this.fetch, "POST", `${this.url}/admin/custom-providers`, {
        body: e,
        headers: this.headers,
        xform: (r) => ({ data: r, error: null })
      });
    } catch (r) {
      if (S(r))
        return { data: null, error: r };
      throw r;
    }
  }
  /**
   * Gets details of a specific custom provider by identifier.
   *
   * This function should only be called on a server. Never expose your `service_role` key in the browser.
   */
  async _getCustomProvider(e) {
    try {
      return await C(this.fetch, "GET", `${this.url}/admin/custom-providers/${e}`, {
        headers: this.headers,
        xform: (r) => ({ data: r, error: null })
      });
    } catch (r) {
      if (S(r))
        return { data: null, error: r };
      throw r;
    }
  }
  /**
   * Updates an existing custom provider.
   *
   * When `issuer` or `discovery_url` is changed on an OIDC provider, the server re-fetches and
   * validates the discovery document before persisting. This may return a validation error
   * (`error_code: "validation_failed"`) if the discovery document is unreachable, invalid, or
   * the issuer does not match.
   *
   * This function should only be called on a server. Never expose your `service_role` key in the browser.
   */
  async _updateCustomProvider(e, r) {
    try {
      return await C(this.fetch, "PUT", `${this.url}/admin/custom-providers/${e}`, {
        body: r,
        headers: this.headers,
        xform: (n) => ({ data: n, error: null })
      });
    } catch (n) {
      if (S(n))
        return { data: null, error: n };
      throw n;
    }
  }
  /**
   * Deletes a custom provider.
   *
   * This function should only be called on a server. Never expose your `service_role` key in the browser.
   */
  async _deleteCustomProvider(e) {
    try {
      return await C(this.fetch, "DELETE", `${this.url}/admin/custom-providers/${e}`, {
        headers: this.headers,
        noResolveJson: !0
      }), { data: null, error: null };
    } catch (r) {
      if (S(r))
        return { data: null, error: r };
      throw r;
    }
  }
  /**
   * Lists all passkeys for a user.
   *
   * This function should only be called on a server. Never expose your secret key in the browser.
   */
  async _adminListPasskeys(e) {
    be(e.userId);
    try {
      return await C(this.fetch, "GET", `${this.url}/admin/users/${e.userId}/passkeys`, { headers: this.headers, xform: (r) => ({ data: r, error: null }) });
    } catch (r) {
      if (S(r))
        return { data: null, error: r };
      throw r;
    }
  }
  /**
   * Deletes a user's passkey.
   *
   * This function should only be called on a server. Never expose your secret key in the browser.
   */
  async _adminDeletePasskey(e) {
    be(e.userId), be(e.passkeyId);
    try {
      return await C(this.fetch, "DELETE", `${this.url}/admin/users/${e.userId}/passkeys/${e.passkeyId}`, { headers: this.headers, noResolveJson: !0 }), { data: null, error: null };
    } catch (r) {
      if (S(r))
        return { data: null, error: r };
      throw r;
    }
  }
}
function En(t = {}) {
  return {
    getItem: (e) => t[e] || null,
    setItem: (e, r) => {
      t[e] = r;
    },
    removeItem: (e) => {
      delete t[e];
    }
  };
}
globalThis && Ts() && globalThis.localStorage && globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug");
class Po extends Error {
  constructor(e) {
    super(e), this.isAcquireTimeout = !0;
  }
}
function Oo() {
  if (typeof globalThis != "object")
    try {
      Object.defineProperty(Object.prototype, "__magic__", {
        get: function() {
          return this;
        },
        configurable: !0
      }), __magic__.globalThis = __magic__, delete Object.prototype.__magic__;
    } catch {
      typeof self < "u" && (self.globalThis = self);
    }
}
function Rs(t) {
  if (!/^0x[a-fA-F0-9]{40}$/.test(t))
    throw new Error(`@supabase/auth-js: Address "${t}" is invalid.`);
  return t.toLowerCase();
}
function $o(t) {
  return parseInt(t, 16);
}
function Io(t) {
  const e = new TextEncoder().encode(t);
  return "0x" + Array.from(e, (n) => n.toString(16).padStart(2, "0")).join("");
}
function jo(t) {
  var e;
  const { chainId: r, domain: n, expirationTime: s, issuedAt: i = /* @__PURE__ */ new Date(), nonce: a, notBefore: l, requestId: o, resources: c, scheme: u, uri: h, version: f } = t;
  {
    if (!Number.isInteger(r))
      throw new Error(`@supabase/auth-js: Invalid SIWE message field "chainId". Chain ID must be a EIP-155 chain ID. Provided value: ${r}`);
    if (!n)
      throw new Error('@supabase/auth-js: Invalid SIWE message field "domain". Domain must be provided.');
    if (a && a.length < 8)
      throw new Error(`@supabase/auth-js: Invalid SIWE message field "nonce". Nonce must be at least 8 characters. Provided value: ${a}`);
    if (!h)
      throw new Error('@supabase/auth-js: Invalid SIWE message field "uri". URI must be provided.');
    if (f !== "1")
      throw new Error(`@supabase/auth-js: Invalid SIWE message field "version". Version must be '1'. Provided value: ${f}`);
    if (!((e = t.statement) === null || e === void 0) && e.includes(`
`))
      throw new Error(`@supabase/auth-js: Invalid SIWE message field "statement". Statement must not include '\\n'. Provided value: ${t.statement}`);
  }
  const d = Rs(t.address), m = u ? `${u}://${n}` : n, b = t.statement ? `${t.statement}
` : "", _ = `${m} wants you to sign in with your Ethereum account:
${d}

${b}`;
  let T = `URI: ${h}
Version: ${f}
Chain ID: ${r}${a ? `
Nonce: ${a}` : ""}
Issued At: ${i.toISOString()}`;
  if (s && (T += `
Expiration Time: ${s.toISOString()}`), l && (T += `
Not Before: ${l.toISOString()}`), o && (T += `
Request ID: ${o}`), c) {
    let A = `
Resources:`;
    for (const E of c) {
      if (!E || typeof E != "string")
        throw new Error(`@supabase/auth-js: Invalid SIWE message field "resources". Every resource must be a valid string. Provided value: ${E}`);
      A += `
- ${E}`;
    }
    T += A;
  }
  return `${_}
${T}`;
}
class z extends Error {
  constructor({ message: e, code: r, cause: n, name: s }) {
    var i;
    super(e, { cause: n }), this.__isWebAuthnError = !0, this.name = (i = s ?? (n instanceof Error ? n.name : void 0)) !== null && i !== void 0 ? i : "Unknown Error", this.code = r;
  }
  toJSON() {
    return {
      name: this.name,
      message: this.message,
      code: this.code
    };
  }
}
class zt extends z {
  constructor(e, r) {
    super({
      code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
      cause: r,
      message: e
    }), this.name = "WebAuthnUnknownError", this.originalError = r;
  }
}
function No({ error: t, options: e }) {
  var r, n, s;
  const { publicKey: i } = e;
  if (!i)
    throw Error("options was missing required publicKey property");
  if (t.name === "AbortError") {
    if (e.signal instanceof AbortSignal)
      return new z({
        message: "Registration ceremony was sent an abort signal",
        code: "ERROR_CEREMONY_ABORTED",
        cause: t
      });
  } else if (t.name === "ConstraintError") {
    if (((r = i.authenticatorSelection) === null || r === void 0 ? void 0 : r.requireResidentKey) === !0)
      return new z({
        message: "Discoverable credentials were required but no available authenticator supported it",
        code: "ERROR_AUTHENTICATOR_MISSING_DISCOVERABLE_CREDENTIAL_SUPPORT",
        cause: t
      });
    if (
      // @ts-ignore: `mediation` doesn't yet exist on CredentialCreationOptions but it's possible as of Sept 2024
      e.mediation === "conditional" && ((n = i.authenticatorSelection) === null || n === void 0 ? void 0 : n.userVerification) === "required"
    )
      return new z({
        message: "User verification was required during automatic registration but it could not be performed",
        code: "ERROR_AUTO_REGISTER_USER_VERIFICATION_FAILURE",
        cause: t
      });
    if (((s = i.authenticatorSelection) === null || s === void 0 ? void 0 : s.userVerification) === "required")
      return new z({
        message: "User verification was required but no available authenticator supported it",
        code: "ERROR_AUTHENTICATOR_MISSING_USER_VERIFICATION_SUPPORT",
        cause: t
      });
  } else {
    if (t.name === "InvalidStateError")
      return new z({
        message: "The authenticator was previously registered",
        code: "ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED",
        cause: t
      });
    if (t.name === "NotAllowedError")
      return new z({
        message: t.message,
        code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
        cause: t
      });
    if (t.name === "NotSupportedError")
      return i.pubKeyCredParams.filter((l) => l.type === "public-key").length === 0 ? new z({
        message: 'No entry in pubKeyCredParams was of type "public-key"',
        code: "ERROR_MALFORMED_PUBKEYCREDPARAMS",
        cause: t
      }) : new z({
        message: "No available authenticator supported any of the specified pubKeyCredParams algorithms",
        code: "ERROR_AUTHENTICATOR_NO_SUPPORTED_PUBKEYCREDPARAMS_ALG",
        cause: t
      });
    if (t.name === "SecurityError") {
      const a = window.location.hostname;
      if (Ps(a)) {
        if (i.rp.id !== a)
          return new z({
            message: `The RP ID "${i.rp.id}" is invalid for this domain`,
            code: "ERROR_INVALID_RP_ID",
            cause: t
          });
      } else return new z({
        message: `${window.location.hostname} is an invalid domain`,
        code: "ERROR_INVALID_DOMAIN",
        cause: t
      });
    } else if (t.name === "TypeError") {
      if (i.user.id.byteLength < 1 || i.user.id.byteLength > 64)
        return new z({
          message: "User ID was not between 1 and 64 characters",
          code: "ERROR_INVALID_USER_ID_LENGTH",
          cause: t
        });
    } else if (t.name === "UnknownError")
      return new z({
        message: "The authenticator was unable to process the specified options, or could not create a new credential",
        code: "ERROR_AUTHENTICATOR_GENERAL_ERROR",
        cause: t
      });
  }
  return new z({
    message: "a Non-Webauthn related error has occurred",
    code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
    cause: t
  });
}
function xo({ error: t, options: e }) {
  const { publicKey: r } = e;
  if (!r)
    throw Error("options was missing required publicKey property");
  if (t.name === "AbortError") {
    if (e.signal instanceof AbortSignal)
      return new z({
        message: "Authentication ceremony was sent an abort signal",
        code: "ERROR_CEREMONY_ABORTED",
        cause: t
      });
  } else {
    if (t.name === "NotAllowedError")
      return new z({
        message: t.message,
        code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
        cause: t
      });
    if (t.name === "SecurityError") {
      const n = window.location.hostname;
      if (Ps(n)) {
        if (r.rpId !== n)
          return new z({
            message: `The RP ID "${r.rpId}" is invalid for this domain`,
            code: "ERROR_INVALID_RP_ID",
            cause: t
          });
      } else return new z({
        message: `${window.location.hostname} is an invalid domain`,
        code: "ERROR_INVALID_DOMAIN",
        cause: t
      });
    } else if (t.name === "UnknownError")
      return new z({
        message: "The authenticator was unable to process the specified options, or could not create a new assertion signature",
        code: "ERROR_AUTHENTICATOR_GENERAL_ERROR",
        cause: t
      });
  }
  return new z({
    message: "a Non-Webauthn related error has occurred",
    code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
    cause: t
  });
}
class Lo {
  /**
   * Create an abort signal for a new WebAuthn operation.
   * Automatically cancels any existing operation.
   *
   * @returns {AbortSignal} Signal to pass to navigator.credentials.create() or .get()
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal MDN - AbortSignal}
   */
  createNewAbortSignal() {
    if (this.controller) {
      const r = new Error("Cancelling existing WebAuthn API call for new one");
      r.name = "AbortError", this.controller.abort(r);
    }
    const e = new AbortController();
    return this.controller = e, e.signal;
  }
  /**
   * Manually cancel the current WebAuthn operation.
   * Useful for cleaning up when user cancels or navigates away.
   *
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/AbortController/abort MDN - AbortController.abort}
   */
  cancelCeremony() {
    if (this.controller) {
      const e = new Error("Manually cancelling existing WebAuthn API call");
      e.name = "AbortError", this.controller.abort(e), this.controller = void 0;
    }
  }
}
const Ar = new Lo();
function Tn(t) {
  if (!t)
    throw new Error("Credential creation options are required");
  if (typeof PublicKeyCredential < "u" && "parseCreationOptionsFromJSON" in PublicKeyCredential && typeof PublicKeyCredential.parseCreationOptionsFromJSON == "function")
    return PublicKeyCredential.parseCreationOptionsFromJSON(
      /** we assert the options here as typescript still doesn't know about future webauthn types */
      t
    );
  const { challenge: e, user: r, excludeCredentials: n } = t, s = Gt(
    t,
    ["challenge", "user", "excludeCredentials"]
  ), i = tt(e).buffer, a = Object.assign(Object.assign({}, r), { id: tt(r.id).buffer }), l = Object.assign(Object.assign({}, s), {
    challenge: i,
    user: a
  });
  if (n && n.length > 0) {
    l.excludeCredentials = new Array(n.length);
    for (let o = 0; o < n.length; o++) {
      const c = n[o];
      l.excludeCredentials[o] = Object.assign(Object.assign({}, c), {
        id: tt(c.id).buffer,
        type: c.type || "public-key",
        // Cast transports to handle future transport types like "cable"
        transports: c.transports
      });
    }
  }
  return l;
}
function Cn(t) {
  if (!t)
    throw new Error("Credential request options are required");
  if (typeof PublicKeyCredential < "u" && "parseRequestOptionsFromJSON" in PublicKeyCredential && typeof PublicKeyCredential.parseRequestOptionsFromJSON == "function")
    return PublicKeyCredential.parseRequestOptionsFromJSON(t);
  const { challenge: e, allowCredentials: r } = t, n = Gt(
    t,
    ["challenge", "allowCredentials"]
  ), s = tt(e).buffer, i = Object.assign(Object.assign({}, n), { challenge: s });
  if (r && r.length > 0) {
    i.allowCredentials = new Array(r.length);
    for (let a = 0; a < r.length; a++) {
      const l = r[a];
      i.allowCredentials[a] = Object.assign(Object.assign({}, l), {
        id: tt(l.id).buffer,
        type: l.type || "public-key",
        // Cast transports to handle future transport types like "cable"
        transports: l.transports
      });
    }
  }
  return i;
}
function An(t) {
  var e;
  if ("toJSON" in t && typeof t.toJSON == "function")
    return t.toJSON();
  const r = t;
  return {
    id: t.id,
    rawId: t.id,
    response: {
      attestationObject: Fe(new Uint8Array(t.response.attestationObject)),
      clientDataJSON: Fe(new Uint8Array(t.response.clientDataJSON))
    },
    type: "public-key",
    clientExtensionResults: t.getClientExtensionResults(),
    // Convert null to undefined and cast to AuthenticatorAttachment type
    authenticatorAttachment: (e = r.authenticatorAttachment) !== null && e !== void 0 ? e : void 0
  };
}
function Rn(t) {
  var e;
  if ("toJSON" in t && typeof t.toJSON == "function")
    return t.toJSON();
  const r = t, n = t.getClientExtensionResults(), s = t.response;
  return {
    id: t.id,
    rawId: t.id,
    // W3C spec expects rawId to match id for JSON format
    response: {
      authenticatorData: Fe(new Uint8Array(s.authenticatorData)),
      clientDataJSON: Fe(new Uint8Array(s.clientDataJSON)),
      signature: Fe(new Uint8Array(s.signature)),
      userHandle: s.userHandle ? Fe(new Uint8Array(s.userHandle)) : void 0
    },
    type: "public-key",
    clientExtensionResults: n,
    // Convert null to undefined and cast to AuthenticatorAttachment type
    authenticatorAttachment: (e = r.authenticatorAttachment) !== null && e !== void 0 ? e : void 0
  };
}
function Ps(t) {
  return (
    // Consider localhost valid as well since it's okay wrt Secure Contexts
    t === "localhost" || /^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i.test(t)
  );
}
function qt() {
  var t, e;
  return !!(J() && "PublicKeyCredential" in window && window.PublicKeyCredential && "credentials" in navigator && typeof ((t = navigator == null ? void 0 : navigator.credentials) === null || t === void 0 ? void 0 : t.create) == "function" && typeof ((e = navigator == null ? void 0 : navigator.credentials) === null || e === void 0 ? void 0 : e.get) == "function");
}
async function Os(t) {
  try {
    const e = await navigator.credentials.create(
      /** we assert the type here until typescript types are updated */
      t
    );
    return e ? e instanceof PublicKeyCredential ? { data: e, error: null } : {
      data: null,
      error: new zt("Browser returned unexpected credential type", e)
    } : {
      data: null,
      error: new zt("Empty credential response", e)
    };
  } catch (e) {
    return {
      data: null,
      error: No({
        error: e,
        options: t
      })
    };
  }
}
async function $s(t) {
  try {
    const e = await navigator.credentials.get(
      /** we assert the type here until typescript types are updated */
      t
    );
    return e ? e instanceof PublicKeyCredential ? { data: e, error: null } : {
      data: null,
      error: new zt("Browser returned unexpected credential type", e)
    } : {
      data: null,
      error: new zt("Empty credential response", e)
    };
  } catch (e) {
    return {
      data: null,
      error: xo({
        error: e,
        options: t
      })
    };
  }
}
const Uo = {
  hints: ["security-key"],
  authenticatorSelection: {
    authenticatorAttachment: "cross-platform",
    requireResidentKey: !1,
    /** set to preferred because older yubikeys don't have PIN/Biometric */
    userVerification: "preferred",
    residentKey: "discouraged"
  },
  attestation: "direct"
}, Do = {
  /** set to preferred because older yubikeys don't have PIN/Biometric */
  userVerification: "preferred",
  hints: ["security-key"],
  attestation: "direct"
};
function Vt(...t) {
  const e = (s) => s !== null && typeof s == "object" && !Array.isArray(s), r = (s) => s instanceof ArrayBuffer || ArrayBuffer.isView(s), n = {};
  for (const s of t)
    if (s)
      for (const i in s) {
        const a = s[i];
        if (a !== void 0)
          if (Array.isArray(a))
            n[i] = a;
          else if (r(a))
            n[i] = a;
          else if (e(a)) {
            const l = n[i];
            e(l) ? n[i] = Vt(l, a) : n[i] = Vt(a);
          } else
            n[i] = a;
      }
  return n;
}
function Fo(t, e) {
  return Vt(Uo, t, e || {});
}
function Bo(t, e) {
  return Vt(Do, t, e || {});
}
class Mo {
  constructor(e) {
    this.client = e, this.enroll = this._enroll.bind(this), this.challenge = this._challenge.bind(this), this.verify = this._verify.bind(this), this.authenticate = this._authenticate.bind(this), this.register = this._register.bind(this);
  }
  /**
   * Enroll a new WebAuthn factor.
   * Creates an unverified WebAuthn factor that must be verified with a credential.
   *
   * @experimental This method is experimental and may change in future releases
   * @param {Omit<MFAEnrollWebauthnParams, 'factorType'>} params - Enrollment parameters (friendlyName required)
   * @returns {Promise<AuthMFAEnrollWebauthnResponse>} Enrolled factor details or error
   * @see {@link https://w3c.github.io/webauthn/#sctn-registering-a-new-credential W3C WebAuthn Spec - Registering a New Credential}
   */
  async _enroll(e) {
    return this.client.mfa.enroll(Object.assign(Object.assign({}, e), { factorType: "webauthn" }));
  }
  /**
   * Challenge for WebAuthn credential creation or authentication.
   * Combines server challenge with browser credential operations.
   * Handles both registration (create) and authentication (request) flows.
   *
   * @experimental This method is experimental and may change in future releases
   * @param {MFAChallengeWebauthnParams & { friendlyName?: string; signal?: AbortSignal }} params - Challenge parameters including factorId
   * @param {Object} overrides - Allows you to override the parameters passed to navigator.credentials
   * @param {PublicKeyCredentialCreationOptionsFuture} overrides.create - Override options for credential creation
   * @param {PublicKeyCredentialRequestOptionsFuture} overrides.request - Override options for credential request
   * @returns {Promise<RequestResult>} Challenge response with credential or error
   * @see {@link https://w3c.github.io/webauthn/#sctn-credential-creation W3C WebAuthn Spec - Credential Creation}
   * @see {@link https://w3c.github.io/webauthn/#sctn-verifying-assertion W3C WebAuthn Spec - Verifying Assertion}
   */
  async _challenge({ factorId: e, webauthn: r, friendlyName: n, signal: s }, i) {
    var a;
    try {
      const { data: l, error: o } = await this.client.mfa.challenge({
        factorId: e,
        webauthn: r
      });
      if (!l)
        return { data: null, error: o };
      const c = s ?? Ar.createNewAbortSignal();
      if (l.webauthn.type === "create") {
        const { user: u } = l.webauthn.credential_options.publicKey;
        if (!u.name) {
          const h = n;
          if (h)
            u.name = `${u.id}:${h}`;
          else {
            const d = (await this.client.getUser()).data.user, m = ((a = d == null ? void 0 : d.user_metadata) === null || a === void 0 ? void 0 : a.name) || (d == null ? void 0 : d.email) || (d == null ? void 0 : d.id) || "User";
            u.name = `${u.id}:${m}`;
          }
        }
        u.displayName || (u.displayName = u.name);
      }
      switch (l.webauthn.type) {
        case "create": {
          const u = Fo(l.webauthn.credential_options.publicKey, i == null ? void 0 : i.create), { data: h, error: f } = await Os({
            publicKey: u,
            signal: c
          });
          return h ? {
            data: {
              factorId: e,
              challengeId: l.id,
              webauthn: {
                type: l.webauthn.type,
                credential_response: h
              }
            },
            error: null
          } : { data: null, error: f };
        }
        case "request": {
          const u = Bo(l.webauthn.credential_options.publicKey, i == null ? void 0 : i.request), { data: h, error: f } = await $s(Object.assign(Object.assign({}, l.webauthn.credential_options), { publicKey: u, signal: c }));
          return h ? {
            data: {
              factorId: e,
              challengeId: l.id,
              webauthn: {
                type: l.webauthn.type,
                credential_response: h
              }
            },
            error: null
          } : { data: null, error: f };
        }
      }
    } catch (l) {
      return S(l) ? { data: null, error: l } : {
        data: null,
        error: new de("Unexpected error in challenge", l)
      };
    }
  }
  /**
   * Verify a WebAuthn credential with the server.
   * Completes the WebAuthn ceremony by sending the credential to the server for verification.
   *
   * @experimental This method is experimental and may change in future releases
   * @param {Object} params - Verification parameters
   * @param {string} params.challengeId - ID of the challenge being verified
   * @param {string} params.factorId - ID of the WebAuthn factor
   * @param {MFAVerifyWebauthnParams<T>['webauthn']} params.webauthn - WebAuthn credential response
   * @returns {Promise<AuthMFAVerifyResponse>} Verification result with session or error
   * @see {@link https://w3c.github.io/webauthn/#sctn-verifying-assertion W3C WebAuthn Spec - Verifying an Authentication Assertion}
   * */
  async _verify({ challengeId: e, factorId: r, webauthn: n }) {
    return this.client.mfa.verify({
      factorId: r,
      challengeId: e,
      webauthn: n
    });
  }
  /**
   * Complete WebAuthn authentication flow.
   * Performs challenge and verification in a single operation for existing credentials.
   *
   * @experimental This method is experimental and may change in future releases
   * @param {Object} params - Authentication parameters
   * @param {string} params.factorId - ID of the WebAuthn factor to authenticate with
   * @param {Object} params.webauthn - WebAuthn configuration
   * @param {string} params.webauthn.rpId - Relying Party ID (defaults to current hostname)
   * @param {string[]} params.webauthn.rpOrigins - Allowed origins (defaults to current origin)
   * @param {AbortSignal} params.webauthn.signal - Optional abort signal
   * @param {PublicKeyCredentialRequestOptionsFuture} overrides - Override options for navigator.credentials.get
   * @returns {Promise<RequestResult<AuthMFAVerifyResponseData, WebAuthnError | AuthError>>} Authentication result
   * @see {@link https://w3c.github.io/webauthn/#sctn-authentication W3C WebAuthn Spec - Authentication Ceremony}
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/PublicKeyCredentialRequestOptions MDN - PublicKeyCredentialRequestOptions}
   */
  async _authenticate({ factorId: e, webauthn: { rpId: r = typeof window < "u" ? window.location.hostname : void 0, rpOrigins: n = typeof window < "u" ? [window.location.origin] : void 0, signal: s } = {} }, i) {
    if (!r)
      return {
        data: null,
        error: new yt("rpId is required for WebAuthn authentication")
      };
    try {
      if (!qt())
        return {
          data: null,
          error: new de("Browser does not support WebAuthn", null)
        };
      const { data: a, error: l } = await this.challenge({
        factorId: e,
        webauthn: { rpId: r, rpOrigins: n },
        signal: s
      }, { request: i });
      if (!a)
        return { data: null, error: l };
      const { webauthn: o } = a;
      return this._verify({
        factorId: e,
        challengeId: a.challengeId,
        webauthn: {
          type: o.type,
          rpId: r,
          rpOrigins: n,
          credential_response: o.credential_response
        }
      });
    } catch (a) {
      return S(a) ? { data: null, error: a } : {
        data: null,
        error: new de("Unexpected error in authenticate", a)
      };
    }
  }
  /**
   * Complete WebAuthn registration flow.
   * Performs enrollment, challenge, and verification in a single operation for new credentials.
   *
   * @experimental This method is experimental and may change in future releases
   * @param {Object} params - Registration parameters
   * @param {string} params.friendlyName - User-friendly name for the credential
   * @param {string} params.rpId - Relying Party ID (defaults to current hostname)
   * @param {string[]} params.rpOrigins - Allowed origins (defaults to current origin)
   * @param {AbortSignal} params.signal - Optional abort signal
   * @param {PublicKeyCredentialCreationOptionsFuture} overrides - Override options for navigator.credentials.create
   * @returns {Promise<RequestResult<AuthMFAVerifyResponseData, WebAuthnError | AuthError>>} Registration result
   * @see {@link https://w3c.github.io/webauthn/#sctn-registering-a-new-credential W3C WebAuthn Spec - Registration Ceremony}
   * @see {@link https://developer.mozilla.org/en-US/docs/Web/API/PublicKeyCredentialCreationOptions MDN - PublicKeyCredentialCreationOptions}
   */
  async _register({ friendlyName: e, webauthn: { rpId: r = typeof window < "u" ? window.location.hostname : void 0, rpOrigins: n = typeof window < "u" ? [window.location.origin] : void 0, signal: s } = {} }, i) {
    if (!r)
      return {
        data: null,
        error: new yt("rpId is required for WebAuthn registration")
      };
    try {
      if (!qt())
        return {
          data: null,
          error: new de("Browser does not support WebAuthn", null)
        };
      const { data: a, error: l } = await this._enroll({
        friendlyName: e
      });
      if (!a)
        return await this.client.mfa.listFactors().then((u) => {
          var h;
          return (h = u.data) === null || h === void 0 ? void 0 : h.all.find((f) => f.factor_type === "webauthn" && f.friendly_name === e && f.status === "unverified");
        }).then((u) => u ? this.client.mfa.unenroll({ factorId: u == null ? void 0 : u.id }) : void 0), { data: null, error: l };
      const { data: o, error: c } = await this._challenge({
        factorId: a.id,
        friendlyName: a.friendly_name,
        webauthn: { rpId: r, rpOrigins: n },
        signal: s
      }, {
        create: i
      });
      return o ? this._verify({
        factorId: a.id,
        challengeId: o.challengeId,
        webauthn: {
          rpId: r,
          rpOrigins: n,
          type: o.webauthn.type,
          credential_response: o.webauthn.credential_response
        }
      }) : { data: null, error: c };
    } catch (a) {
      return S(a) ? { data: null, error: a } : {
        data: null,
        error: new de("Unexpected error in register", a)
      };
    }
  }
}
Oo();
const Ho = {
  url: Ha,
  storageKey: Wa,
  autoRefreshToken: !0,
  persistSession: !0,
  detectSessionInUrl: !0,
  headers: za,
  flowType: "implicit",
  debug: !1,
  hasCustomAuthorizationHeader: !1,
  throwOnError: !1,
  lockAcquireTimeout: 5e3,
  // 5 seconds. Only used when a custom `lock` is supplied. TODO(v3): remove.
  skipAutoInitialize: !1,
  experimental: {}
}, Ve = {};
let Pn = !1;
class vt {
  /**
   * The JWKS used for verifying asymmetric JWTs
   */
  get jwks() {
    var e, r;
    return (r = (e = Ve[this.storageKey]) === null || e === void 0 ? void 0 : e.jwks) !== null && r !== void 0 ? r : { keys: [] };
  }
  set jwks(e) {
    Ve[this.storageKey] = Object.assign(Object.assign({}, Ve[this.storageKey]), { jwks: e });
  }
  get jwks_cached_at() {
    var e, r;
    return (r = (e = Ve[this.storageKey]) === null || e === void 0 ? void 0 : e.cachedAt) !== null && r !== void 0 ? r : Number.MIN_SAFE_INTEGER;
  }
  set jwks_cached_at(e) {
    Ve[this.storageKey] = Object.assign(Object.assign({}, Ve[this.storageKey]), { cachedAt: e });
  }
  /**
   * Create a new client for use in the browser.
   *
   * @example Using supabase-js (recommended)
   * ```ts
   * import { createClient } from '@supabase/supabase-js'
   *
   * const supabase = createClient('https://xyzcompany.supabase.co', 'your-publishable-key')
   * const { data, error } = await supabase.auth.getUser()
   * ```
   *
   * @example Standalone import for bundle-sensitive environments
   * ```ts
   * import { GoTrueClient } from '@supabase/auth-js'
   *
   * const auth = new GoTrueClient({
   *   url: 'https://xyzcompany.supabase.co/auth/v1',
   *   headers: { apikey: 'your-publishable-key' },
   *   storageKey: 'supabase-auth',
   * })
   * ```
   */
  constructor(e) {
    var r, n, s;
    this.userStorage = null, this.memoryStorage = null, this.stateChangeEmitters = /* @__PURE__ */ new Map(), this.autoRefreshTicker = null, this.autoRefreshTickTimeout = null, this.visibilityChangedCallback = null, this.refreshingDeferred = null, this.lastRefreshFailure = null, this._sessionRemovalEpoch = 0, this.initializePromise = null, this._pendingInitNotifications = null, this.detectSessionInUrl = !0, this.hasCustomAuthorizationHeader = !1, this.suppressGetSessionWarning = !1, this.lock = null, this.lockAcquired = !1, this.pendingInLock = [], this.broadcastChannel = null, this.logger = console.log;
    const i = Object.assign(Object.assign({}, Ho), e);
    if (this.storageKey = i.storageKey, this.instanceID = (r = vt.nextInstanceID[this.storageKey]) !== null && r !== void 0 ? r : 0, vt.nextInstanceID[this.storageKey] = this.instanceID + 1, this.logDebugMessages = !!i.debug, typeof i.debug == "function" && (this.logger = i.debug), this.instanceID > 0 && J()) {
      const a = `${this._logPrefix()} Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.`;
      console.warn(a), this.logDebugMessages && console.trace(a);
    }
    if (this.persistSession = i.persistSession, this.autoRefreshToken = i.autoRefreshToken, this.experimental = (n = i.experimental) !== null && n !== void 0 ? n : {}, this.admin = new Ro({
      url: i.url,
      headers: i.headers,
      fetch: i.fetch,
      experimental: this.experimental
    }), this.url = i.url, this.headers = i.headers, this.fetch = Cs(i.fetch), this.detectSessionInUrl = i.detectSessionInUrl, this.flowType = i.flowType, this.hasCustomAuthorizationHeader = i.hasCustomAuthorizationHeader, this.throwOnError = i.throwOnError, this.lockAcquireTimeout = i.lockAcquireTimeout, i.lock != null && (this.lock = i.lock, Pn || (Pn = !0, console.warn(`${this._logPrefix()} The "lock" option is deprecated and will be removed in v3. The client now coordinates session refreshes without a lock, so most apps can drop the option. See https://github.com/supabase/supabase-js/blob/master/packages/core/auth-js/migrations/lockless-coordination.md`))), this.jwks || (this.jwks = { keys: [] }, this.jwks_cached_at = Number.MIN_SAFE_INTEGER), this.mfa = {
      verify: this._verify.bind(this),
      enroll: this._enroll.bind(this),
      unenroll: this._unenroll.bind(this),
      challenge: this._challenge.bind(this),
      listFactors: this._listFactors.bind(this),
      challengeAndVerify: this._challengeAndVerify.bind(this),
      getAuthenticatorAssuranceLevel: this._getAuthenticatorAssuranceLevel.bind(this),
      webauthn: new Mo(this),
      recoveryCodes: {
        getStatus: this._getRecoveryCodesStatus.bind(this),
        generate: this._generateRecoveryCodes.bind(this),
        verify: this._verifyRecoveryCode.bind(this),
        regenerate: this._regenerateRecoveryCodes.bind(this),
        unenroll: this._unenrollRecoveryCodes.bind(this)
      }
    }, this.oauth = {
      getAuthorizationDetails: this._getAuthorizationDetails.bind(this),
      approveAuthorization: this._approveAuthorization.bind(this),
      denyAuthorization: this._denyAuthorization.bind(this),
      listGrants: this._listOAuthGrants.bind(this),
      revokeGrant: this._revokeOAuthGrant.bind(this)
    }, this.passkey = {
      startRegistration: this._startPasskeyRegistration.bind(this),
      verifyRegistration: this._verifyPasskeyRegistration.bind(this),
      startAuthentication: this._startPasskeyAuthentication.bind(this),
      verifyAuthentication: this._verifyPasskeyAuthentication.bind(this),
      list: this._listPasskeys.bind(this),
      update: this._updatePasskey.bind(this),
      delete: this._deletePasskey.bind(this)
    }, this.persistSession ? (i.storage ? this.storage = i.storage : Ts() ? this.storage = globalThis.localStorage : (this.memoryStorage = {}, this.storage = En(this.memoryStorage)), i.userStorage && (this.userStorage = i.userStorage)) : (this.memoryStorage = {}, this.storage = En(this.memoryStorage)), J() && globalThis.BroadcastChannel && this.persistSession && this.storageKey) {
      try {
        this.broadcastChannel = new globalThis.BroadcastChannel(this.storageKey);
      } catch (a) {
        console.error("Failed to create a new BroadcastChannel, multi-tab state changes will not be available", a);
      }
      (s = this.broadcastChannel) === null || s === void 0 || s.addEventListener("message", async (a) => {
        this._debug("received broadcast notification from other tab or client", a), (a.data.event === "TOKEN_REFRESHED" || a.data.event === "SIGNED_IN") && (this.lastRefreshFailure = null);
        try {
          await this._notifyAllSubscribers(a.data.event, a.data.session, !1);
        } catch (l) {
          this._debug("#broadcastChannel", "error", l);
        }
      });
    }
    i.skipAutoInitialize || this.initialize().catch((a) => {
      this._debug("#initialize()", "error", a);
    });
  }
  /**
   * Returns whether error throwing mode is enabled for this client.
   */
  isThrowOnErrorEnabled() {
    return this.throwOnError;
  }
  /**
   * Centralizes return handling with optional error throwing. When `throwOnError` is enabled
   * and the provided result contains a non-nullish error, the error is thrown instead of
   * being returned. This ensures consistent behavior across all public API methods.
   */
  _returnResult(e) {
    if (this.throwOnError && e && e.error)
      throw e.error;
    return e;
  }
  _logPrefix() {
    return `GoTrueClient@${this.storageKey}:${this.instanceID} (${ks}) ${(/* @__PURE__ */ new Date()).toISOString()}`;
  }
  _debug(...e) {
    return this.logDebugMessages && this.logger(this._logPrefix(), ...e), this;
  }
  /**
   * Initialize the auth client by loading the session from storage or
   * detecting it from the URL after an OAuth, magic-link, or password-recovery
   * redirect.
   *
   * **Most callers do not need to invoke this directly.** The client calls it
   * automatically during construction, and to react to sign-in events (including
   * post-redirect events) you should subscribe to `onAuthStateChange` rather
   * than awaiting `initialize()`.
   *
   * You only need to call it manually when you have opted out of the automatic
   * call by passing `skipAutoInitialize: true` — for example, in an SSR context
   * where you need to control initialization timing. In that case, awaiting
   * `initialize()` returns the resolved session result (or any error encountered
   * while detecting it from the URL).
   *
   * @category Auth
   */
  async initialize() {
    var e;
    if (this.initializePromise)
      return await this.initializePromise;
    this._pendingInitNotifications = [], this.initializePromise = (async () => this.lock != null ? await this._acquireLock(this.lockAcquireTimeout, async () => await this._initialize()) : await this._initialize())();
    const r = await this.initializePromise, n = (e = this._pendingInitNotifications) !== null && e !== void 0 ? e : [];
    this._pendingInitNotifications = null;
    for (const s of n)
      await this._notifyAllSubscribers(s.event, s.session, s.broadcast);
    return r;
  }
  /**
   * IMPORTANT:
   * 1. Never throw in this method, as it is called from the constructor
   * 2. Never return a session from this method as it would be cached over
   *    the whole lifetime of the client
   */
  async _initialize() {
    var e;
    try {
      let r = {}, n = "none";
      if (J() && (r = bn(window.location.href), this._isImplicitGrantCallback(r) ? n = "implicit" : await this._isPKCECallback(r) && (n = "pkce")), J() && this.detectSessionInUrl && n !== "none") {
        const { data: s, error: i } = await this._getSessionFromURL(r, n);
        if (i) {
          if (this._debug("#_initialize()", "error detecting session from URL", i), Ja(i)) {
            const o = (e = i.details) === null || e === void 0 ? void 0 : e.code;
            if (o === "identity_already_exists" || o === "identity_not_found" || o === "single_identity_not_deletable")
              return { error: i };
          }
          return { error: i };
        }
        const { session: a, redirectType: l } = s;
        return this._debug("#_initialize()", "detected session in URL", a, "redirect type", l), await this._saveSession(a), setTimeout(async () => {
          l === "recovery" ? await this._notifyAllSubscribers("PASSWORD_RECOVERY", a) : await this._notifyAllSubscribers("SIGNED_IN", a);
        }, 0), { error: null };
      }
      return await this._recoverAndRefresh(), { error: null };
    } catch (r) {
      return S(r) ? this._returnResult({ error: r }) : this._returnResult({
        error: new de("Unexpected error during initialization", r)
      });
    } finally {
      await this._handleVisibilityChange(), this._debug("#_initialize()", "end");
    }
  }
  /**
   * Creates a new anonymous user.
   *
   * @returns A session where the is_anonymous claim in the access token JWT set to true
   *
   * @category Auth
   *
   * @remarks
   * - Returns an anonymous user
   * - It is recommended to set up captcha for anonymous sign-ins to prevent abuse. You can pass in the captcha token in the `options` param.
   *
   * @example Create an anonymous user
   * ```js
   * const { data, error } = await supabase.auth.signInAnonymously({
   *   options: {
   *     captchaToken
   *   }
   * });
   * ```
   *
   * @exampleResponse Create an anonymous user
   * ```json
   * {
   *   "data": {
   *     "user": {
   *       "id": "11111111-1111-1111-1111-111111111111",
   *       "aud": "authenticated",
   *       "role": "authenticated",
   *       "email": "",
   *       "phone": "",
   *       "last_sign_in_at": "2024-01-01T00:00:00Z",
   *       "app_metadata": {},
   *       "user_metadata": {},
   *       "identities": [],
   *       "created_at": "2024-01-01T00:00:00Z",
   *       "updated_at": "2024-01-01T00:00:00Z",
   *       "is_anonymous": true
   *     },
   *     "session": {
   *       "access_token": "<ACCESS_TOKEN>",
   *       "token_type": "bearer",
   *       "expires_in": 3600,
   *       "expires_at": 1700000000,
   *       "refresh_token": "<REFRESH_TOKEN>",
   *       "user": {
   *         "id": "11111111-1111-1111-1111-111111111111",
   *         "aud": "authenticated",
   *         "role": "authenticated",
   *         "email": "",
   *         "phone": "",
   *         "last_sign_in_at": "2024-01-01T00:00:00Z",
   *         "app_metadata": {},
   *         "user_metadata": {},
   *         "identities": [],
   *         "created_at": "2024-01-01T00:00:00Z",
   *         "updated_at": "2024-01-01T00:00:00Z",
   *         "is_anonymous": true
   *       }
   *     }
   *   },
   *   "error": null
   * }
   * ```
   *
   * @example Create an anonymous user with custom user metadata
   * ```js
   * const { data, error } = await supabase.auth.signInAnonymously({
   *   options: {
   *     data
   *   }
   * })
   * ```
   */
  async signInAnonymously(e) {
    var r, n, s;
    try {
      const i = await C(this.fetch, "POST", `${this.url}/signup`, {
        headers: this.headers,
        body: {
          data: (n = (r = e == null ? void 0 : e.options) === null || r === void 0 ? void 0 : r.data) !== null && n !== void 0 ? n : {},
          gotrue_meta_security: { captcha_token: (s = e == null ? void 0 : e.options) === null || s === void 0 ? void 0 : s.captchaToken }
        },
        xform: oe
      }), { data: a, error: l } = i;
      if (l || !a)
        return this._returnResult({ data: { user: null, session: null }, error: l });
      const o = a.session, c = a.user;
      return a.session && (await this._saveSession(a.session), await this._notifyAllSubscribers("SIGNED_IN", o)), this._returnResult({ data: { user: c, session: o }, error: null });
    } catch (i) {
      if (S(i))
        return this._returnResult({ data: { user: null, session: null }, error: i });
      throw i;
    }
  }
  /**
   * Creates a new user.
   *
   * Be aware that if a user account exists in the system you may get back an
   * error message that attempts to hide this information from the user.
   * This method has support for PKCE via email signups. The PKCE flow cannot be used when autoconfirm is enabled.
   *
   * @returns A logged-in session if the server has "autoconfirm" ON
   * @returns A user if the server has "autoconfirm" OFF
   *
   * @category Auth
   *
   * @remarks
   * - By default, the user needs to verify their email address before logging in. To turn this off, disable **Confirm email** in [your project](/dashboard/project/_/auth/providers).
   * - **Confirm email** determines if users need to confirm their email address after signing up.
   *   - If **Confirm email** is enabled, a `user` is returned but `session` is null.
   *   - If **Confirm email** is disabled, both a `user` and a `session` are returned.
   * - When the user confirms their email address, they are redirected to the [`SITE_URL`](/docs/guides/auth/redirect-urls#use-wildcards-in-redirect-urls) by default. You can modify your `SITE_URL` or add additional redirect URLs in [your project](/dashboard/project/_/auth/url-configuration).
   * - If signUp() is called for an existing confirmed user:
   *   - When both **Confirm email** and **Confirm phone** (even when phone provider is disabled) are enabled in [your project](/dashboard/project/_/auth/providers), an obfuscated/fake user object is returned.
   *   - When either **Confirm email** or **Confirm phone** (even when phone provider is disabled) is disabled, the error message, `User already registered` is returned.
   * - To fetch the currently logged-in user, refer to [`getUser()`](/docs/reference/javascript/auth-getuser).
   *
   * @example Sign up with an email and password
   * ```js
   * const { data, error } = await supabase.auth.signUp({
   *   email: 'example@email.com',
   *   password: 'example-password',
   * })
   * ```
   *
   * @exampleResponse Sign up with an email and password
   * ```json
   * // Some fields may be null if "confirm email" is enabled.
   * {
   *   "data": {
   *     "user": {
   *       "id": "11111111-1111-1111-1111-111111111111",
   *       "aud": "authenticated",
   *       "role": "authenticated",
   *       "email": "example@email.com",
   *       "email_confirmed_at": "2024-01-01T00:00:00Z",
   *       "phone": "",
   *       "last_sign_in_at": "2024-01-01T00:00:00Z",
   *       "app_metadata": {
   *         "provider": "email",
   *         "providers": [
   *           "email"
   *         ]
   *       },
   *       "user_metadata": {},
   *       "identities": [
   *         {
   *           "identity_id": "22222222-2222-2222-2222-222222222222",
   *           "id": "11111111-1111-1111-1111-111111111111",
   *           "user_id": "11111111-1111-1111-1111-111111111111",
   *           "identity_data": {
   *             "email": "example@email.com",
   *             "email_verified": false,
   *             "phone_verified": false,
   *             "sub": "11111111-1111-1111-1111-111111111111"
   *           },
   *           "provider": "email",
   *           "last_sign_in_at": "2024-01-01T00:00:00Z",
   *           "created_at": "2024-01-01T00:00:00Z",
   *           "updated_at": "2024-01-01T00:00:00Z",
   *           "email": "example@email.com"
   *         }
   *       ],
   *       "created_at": "2024-01-01T00:00:00Z",
   *       "updated_at": "2024-01-01T00:00:00Z"
   *     },
   *     "session": {
   *       "access_token": "<ACCESS_TOKEN>",
   *       "token_type": "bearer",
   *       "expires_in": 3600,
   *       "expires_at": 1700000000,
   *       "refresh_token": "<REFRESH_TOKEN>",
   *       "user": {
   *         "id": "11111111-1111-1111-1111-111111111111",
   *         "aud": "authenticated",
   *         "role": "authenticated",
   *         "email": "example@email.com",
   *         "email_confirmed_at": "2024-01-01T00:00:00Z",
   *         "phone": "",
   *         "last_sign_in_at": "2024-01-01T00:00:00Z",
   *         "app_metadata": {
   *           "provider": "email",
   *           "providers": [
   *             "email"
   *           ]
   *         },
   *         "user_metadata": {},
   *         "identities": [
   *           {
   *             "identity_id": "22222222-2222-2222-2222-222222222222",
   *             "id": "11111111-1111-1111-1111-111111111111",
   *             "user_id": "11111111-1111-1111-1111-111111111111",
   *             "identity_data": {
   *               "email": "example@email.com",
   *               "email_verified": false,
   *               "phone_verified": false,
   *               "sub": "11111111-1111-1111-1111-111111111111"
   *             },
   *             "provider": "email",
   *             "last_sign_in_at": "2024-01-01T00:00:00Z",
   *             "created_at": "2024-01-01T00:00:00Z",
   *             "updated_at": "2024-01-01T00:00:00Z",
   *             "email": "example@email.com"
   *           }
   *         ],
   *         "created_at": "2024-01-01T00:00:00Z",
   *         "updated_at": "2024-01-01T00:00:00Z"
   *       }
   *     }
   *   },
   *   "error": null
   * }
   * ```
   *
   * @example Sign up with a phone number and password (SMS)
   * ```js
   * const { data, error } = await supabase.auth.signUp({
   *   phone: '123456789',
   *   password: 'example-password',
   *   options: {
   *     channel: 'sms'
   *   }
   * })
   * ```
   *
   * @exampleDescription Sign up with a phone number and password (whatsapp)
   * The user will be sent a WhatsApp message which contains a OTP. By default, a given user can only request a OTP once every 60 seconds. Note that a user will need to have a valid WhatsApp account that is linked to Twilio in order to use this feature.
   *
   * @example Sign up with a phone number and password (whatsapp)
   * ```js
   * const { data, error } = await supabase.auth.signUp({
   *   phone: '123456789',
   *   password: 'example-password',
   *   options: {
   *     channel: 'whatsapp'
   *   }
   * })
   * ```
   *
   * @example Sign up with additional user metadata
   * ```js
   * const { data, error } = await supabase.auth.signUp(
   *   {
   *     email: 'example@email.com',
   *     password: 'example-password',
   *     options: {
   *       data: {
   *         first_name: 'John',
   *         age: 27,
   *       }
   *     }
   *   }
   * )
   * ```
   *
   * @exampleDescription Sign up with a redirect URL
   * - See [redirect URLs and wildcards](/docs/guides/auth/redirect-urls#use-wildcards-in-redirect-urls) to add additional redirect URLs to your project.
   *
   * @example Sign up with a redirect URL
   * ```js
   * const { data, error } = await supabase.auth.signUp(
   *   {
   *     email: 'example@email.com',
   *     password: 'example-password',
   *     options: {
   *       emailRedirectTo: 'https://example.com/welcome'
   *     }
   *   }
   * )
   * ```
   */
  async signUp(e) {
    var r, n, s;
    let i = null;
    try {
      let a;
      if ("email" in e) {
        const { email: h, password: f, options: d } = e;
        let m = null, b = null;
        this.flowType === "pkce" && ([m, b, i] = await this._getCodeChallengeAndMethod()), a = await C(this.fetch, "POST", `${this.url}/signup`, {
          headers: this.headers,
          redirectTo: this._maybeAppendFlowIdToRedirect(d == null ? void 0 : d.emailRedirectTo, i),
          body: {
            email: h,
            password: f,
            data: (r = d == null ? void 0 : d.data) !== null && r !== void 0 ? r : {},
            gotrue_meta_security: { captcha_token: d == null ? void 0 : d.captchaToken },
            code_challenge: m,
            code_challenge_method: b
          },
          xform: oe
        });
      } else if ("phone" in e) {
        const { phone: h, password: f, options: d } = e;
        a = await C(this.fetch, "POST", `${this.url}/signup`, {
          headers: this.headers,
          body: {
            phone: h,
            password: f,
            data: (n = d == null ? void 0 : d.data) !== null && n !== void 0 ? n : {},
            channel: (s = d == null ? void 0 : d.channel) !== null && s !== void 0 ? s : "sms",
            gotrue_meta_security: { captcha_token: d == null ? void 0 : d.captchaToken }
          },
          xform: oe
        });
      } else
        throw new $t("You must provide either an email or phone number and a password");
      const { data: l, error: o } = a;
      if (o || !l)
        return await ce(this.storage, this.storageKey, i), this._returnResult({ data: { user: null, session: null }, error: o });
      const c = l.session, u = l.user;
      return l.session && (await this._saveSession(l.session), await this._notifyAllSubscribers("SIGNED_IN", c)), this._returnResult({ data: { user: u, session: c }, error: null });
    } catch (a) {
      if (await ce(this.storage, this.storageKey, i), S(a))
        return this._returnResult({ data: { user: null, session: null }, error: a });
      throw a;
    }
  }
  /**
   * Log in an existing user with an email and password or phone and password.
   *
   * Be aware that you may get back an error message that will not distinguish
   * between the cases where the account does not exist or that the
   * email/phone and password combination is wrong or that the account can only
   * be accessed via social login.
   *
   * @category Auth
   *
   * @remarks
   * - Requires either an email and password or a phone number and password.
   *
   * @example Sign in with email and password
   * ```js
   * const { data, error } = await supabase.auth.signInWithPassword({
   *   email: 'example@email.com',
   *   password: 'example-password',
   * })
   * ```
   *
   * @exampleResponse Sign in with email and password
   * ```json
   * {
   *   "data": {
   *     "user": {
   *       "id": "11111111-1111-1111-1111-111111111111",
   *       "aud": "authenticated",
   *       "role": "authenticated",
   *       "email": "example@email.com",
   *       "email_confirmed_at": "2024-01-01T00:00:00Z",
   *       "phone": "",
   *       "last_sign_in_at": "2024-01-01T00:00:00Z",
   *       "app_metadata": {
   *         "provider": "email",
   *         "providers": [
   *           "email"
   *         ]
   *       },
   *       "user_metadata": {},
   *       "identities": [
   *         {
   *           "identity_id": "22222222-2222-2222-2222-222222222222",
   *           "id": "11111111-1111-1111-1111-111111111111",
   *           "user_id": "11111111-1111-1111-1111-111111111111",
   *           "identity_data": {
   *             "email": "example@email.com",
   *             "email_verified": false,
   *             "phone_verified": false,
   *             "sub": "11111111-1111-1111-1111-111111111111"
   *           },
   *           "provider": "email",
   *           "last_sign_in_at": "2024-01-01T00:00:00Z",
   *           "created_at": "2024-01-01T00:00:00Z",
   *           "updated_at": "2024-01-01T00:00:00Z",
   *           "email": "example@email.com"
   *         }
   *       ],
   *       "created_at": "2024-01-01T00:00:00Z",
   *       "updated_at": "2024-01-01T00:00:00Z"
   *     },
   *     "session": {
   *       "access_token": "<ACCESS_TOKEN>",
   *       "token_type": "bearer",
   *       "expires_in": 3600,
   *       "expires_at": 1700000000,
   *       "refresh_token": "<REFRESH_TOKEN>",
   *       "user": {
   *         "id": "11111111-1111-1111-1111-111111111111",
   *         "aud": "authenticated",
   *         "role": "authenticated",
   *         "email": "example@email.com",
   *         "email_confirmed_at": "2024-01-01T00:00:00Z",
   *         "phone": "",
   *         "last_sign_in_at": "2024-01-01T00:00:00Z",
   *         "app_metadata": {
   *           "provider": "email",
   *           "providers": [
   *             "email"
   *           ]
   *         },
   *         "user_metadata": {},
   *         "identities": [
   *           {
   *             "identity_id": "22222222-2222-2222-2222-222222222222",
   *             "id": "11111111-1111-1111-1111-111111111111",
   *             "user_id": "11111111-1111-1111-1111-111111111111",
   *             "identity_data": {
   *               "email": "example@email.com",
   *               "email_verified": false,
   *               "phone_verified": false,
   *               "sub": "11111111-1111-1111-1111-111111111111"
   *             },
   *             "provider": "email",
   *             "last_sign_in_at": "2024-01-01T00:00:00Z",
   *             "created_at": "2024-01-01T00:00:00Z",
   *             "updated_at": "2024-01-01T00:00:00Z",
   *             "email": "example@email.com"
   *           }
   *         ],
   *         "created_at": "2024-01-01T00:00:00Z",
   *         "updated_at": "2024-01-01T00:00:00Z"
   *       }
   *     }
   *   },
   *   "error": null
   * }
   * ```
   *
   * @example Sign in with phone and password
   * ```js
   * const { data, error } = await supabase.auth.signInWithPassword({
   *   phone: '+13334445555',
   *   password: 'some-password',
   * })
   * ```
   *
   * @exampleDescription Handling errors
   * Log the full `error` object so fields like `code`, `status`, and `name` aren't hidden. The `error.code` (e.g. `'invalid_credentials'`, `'email_not_confirmed'`) is often more useful for branching than `error.message`, and the full object surfaces both.
   *
   * @example Handling errors
   * ```js
   * const { data, error } = await supabase.auth.signInWithPassword({
   *   email: 'example@email.com',
   *   password: 'example-password',
   * })
   * if (error) {
   *   console.error(error)
   *   return
   * }
   * ```
   */
  async signInWithPassword(e) {
    try {
      let r;
      if ("email" in e) {
        const { email: i, password: a, options: l } = e;
        r = await C(this.fetch, "POST", `${this.url}/token?grant_type=password`, {
          headers: this.headers,
          body: {
            email: i,
            password: a,
            gotrue_meta_security: { captcha_token: l == null ? void 0 : l.captchaToken }
          },
          xform: wn
        });
      } else if ("phone" in e) {
        const { phone: i, password: a, options: l } = e;
        r = await C(this.fetch, "POST", `${this.url}/token?grant_type=password`, {
          headers: this.headers,
          body: {
            phone: i,
            password: a,
            gotrue_meta_security: { captcha_token: l == null ? void 0 : l.captchaToken }
          },
          xform: wn
        });
      } else
        throw new $t("You must provide either an email or phone number and a password");
      const { data: n, error: s } = r;
      if (s)
        return this._returnResult({ data: { user: null, session: null }, error: s });
      if (!n || !n.session || !n.user) {
        const i = new qe();
        return this._returnResult({ data: { user: null, session: null }, error: i });
      }
      return n.session && (await this._saveSession(n.session), await this._notifyAllSubscribers("SIGNED_IN", n.session)), this._returnResult({
        data: Object.assign({ user: n.user, session: n.session }, n.weak_password ? { weakPassword: n.weak_password } : null),
        error: s
      });
    } catch (r) {
      if (S(r))
        return this._returnResult({ data: { user: null, session: null }, error: r });
      throw r;
    }
  }
  /**
   * Log in an existing user via a third-party provider.
   * This method supports the PKCE flow.
   *
   * @category Auth
   *
   * @remarks
   * - This method is used for signing in using [Social Login (OAuth) providers](/docs/guides/auth#configure-third-party-providers).
   * - It works by redirecting your application to the provider's authorization screen, before bringing back the user to your app.
   *
   * @example Sign in using a third-party provider
   * ```js
   * const { data, error } = await supabase.auth.signInWithOAuth({
   *   provider: 'github'
   * })
   * ```
   *
   * @exampleResponse Sign in using a third-party provider
   * ```json
   * {
   *   data: {
   *     provider: 'github',
   *     url: <PROVIDER_URL_TO_REDIRECT_TO>,
   *     flowId: <PKCE_FLOW_ID_OR_NULL>
   *   },
   *   error: null
   * }
   * ```
   *
   * @exampleDescription Sign in using a third-party provider with redirect
   * - When the OAuth provider successfully authenticates the user, they are redirected to the URL specified in the `redirectTo` parameter. This parameter defaults to the [`SITE_URL`](/docs/guides/auth/redirect-urls#use-wildcards-in-redirect-urls). It does not redirect the user immediately after invoking this method.
   * - See [redirect URLs and wildcards](/docs/guides/auth/redirect-urls#use-wildcards-in-redirect-urls) to add additional redirect URLs to your project.
   *
   * @example Sign in using a third-party provider with redirect
   * ```js
   * const { data, error } = await supabase.auth.signInWithOAuth({
   *   provider: 'github',
   *   options: {
   *     redirectTo: 'https://example.com/welcome'
   *   }
   * })
   * ```
   *
   * @exampleDescription Sign in with scopes and access provider tokens
   * If you need additional access from an OAuth provider, in order to access provider specific APIs in the name of the user, you can do this by passing in the scopes the user should authorize for your application. Note that the `scopes` option takes in **a space-separated list** of scopes.
   *
   * Because OAuth sign-in often includes redirects, you should register an `onAuthStateChange` callback immediately after you create the Supabase client. This callback will listen for the presence of `provider_token` and `provider_refresh_token` properties on the `session` object and store them in local storage. The client library will emit these values **only once** immediately after the user signs in. You can then access them by looking them up in local storage, or send them to your backend servers for further processing.
   *
   * Finally, make sure you remove them from local storage on the `SIGNED_OUT` event. If the OAuth provider supports token revocation, make sure you call those APIs either from the frontend or schedule them to be called on the backend.
   *
   * @example Sign in with scopes and access provider tokens
   * ```js
   * // Register this immediately after calling createClient!
   * // Because signInWithOAuth causes a redirect, you need to fetch the
   * // provider tokens from the callback.
   * supabase.auth.onAuthStateChange((event, session) => {
   *   if (session && session.provider_token) {
   *     window.localStorage.setItem('oauth_provider_token', session.provider_token)
   *   }
   *
   *   if (session && session.provider_refresh_token) {
   *     window.localStorage.setItem('oauth_provider_refresh_token', session.provider_refresh_token)
   *   }
   *
   *   if (event === 'SIGNED_OUT') {
   *     window.localStorage.removeItem('oauth_provider_token')
   *     window.localStorage.removeItem('oauth_provider_refresh_token')
   *   }
   * })
   *
   * // Call this on your Sign in with GitHub button to initiate OAuth
   * // with GitHub with the requested elevated scopes.
   * await supabase.auth.signInWithOAuth({
   *   provider: 'github',
   *   options: {
   *     scopes: 'repo gist notifications'
   *   }
   * })
   * ```
   */
  async signInWithOAuth(e) {
    var r, n, s, i;
    return await this._handleProviderSignIn(e.provider, {
      redirectTo: (r = e.options) === null || r === void 0 ? void 0 : r.redirectTo,
      scopes: (n = e.options) === null || n === void 0 ? void 0 : n.scopes,
      queryParams: (s = e.options) === null || s === void 0 ? void 0 : s.queryParams,
      skipBrowserRedirect: (i = e.options) === null || i === void 0 ? void 0 : i.skipBrowserRedirect
    });
  }
  /**
   * Log in an existing user by exchanging an Auth Code issued during the PKCE flow.
   *
   * @category Auth
   *
   * @remarks
   * - Used when `flowType` is set to `pkce` in client options.
   * - When several PKCE flows are in flight at once, pass `options.flowId` so
   *   the code is exchanged with the verifier created by that specific flow.
   *   The flow id is returned by `signInWithOAuth`, and with
   *   `experimental.appendPkceFlowIdToRedirects` enabled it also arrives on
   *   your callback URL as the reserved `sb_flow_id` query parameter (read
   *   automatically in a browser).
   * - When a flow id is present but its stored verifier is gone (evicted,
   *   already used, or from another device), the call fails with a verifier
   *   missing error instead of trying another flow's verifier — a mismatched
   *   verifier would consume the single-use code. Without any flow id the
   *   most recently stored verifier is used, as before.
   *
   * @example Exchange Auth Code
   * ```js
   * supabase.auth.exchangeCodeForSession('34e770dd-9ff9-416c-87fa-43b31d7ef225')
   * ```
   *
   * @example Exchange Auth Code for a specific flow (e.g. in a server-side callback handler)
   * ```js
   * const flowId = requestUrl.searchParams.get('sb_flow_id')
   * supabase.auth.exchangeCodeForSession(code, flowId ? { flowId } : undefined)
   * ```
   *
   * @exampleResponse Exchange Auth Code
   * ```json
   * {
   *   "data": {
   *     session: {
   *       access_token: '<ACCESS_TOKEN>',
   *       token_type: 'bearer',
   *       expires_in: 3600,
   *       expires_at: 1700000000,
   *       refresh_token: '<REFRESH_TOKEN>',
   *       user: {
   *         id: '11111111-1111-1111-1111-111111111111',
   *         aud: 'authenticated',
   *         role: 'authenticated',
   *         email: 'example@email.com'
   *         email_confirmed_at: '2024-01-01T00:00:00Z',
   *         phone: '',
   *         confirmation_sent_at: '2024-01-01T00:00:00Z',
   *         confirmed_at: '2024-01-01T00:00:00Z',
   *         last_sign_in_at: '2024-01-01T00:00:00Z',
   *         app_metadata: {
   *           "provider": "email",
   *           "providers": [
   *             "email",
   *             "<OTHER_PROVIDER>"
   *           ]
   *         },
   *         user_metadata: {
   *           email: 'email@email.com',
   *           email_verified: true,
   *           full_name: 'User Name',
   *           iss: '<ISS>',
   *           name: 'User Name',
   *           phone_verified: false,
   *           provider_id: '<PROVIDER_ID>',
   *           sub: '<SUB>'
   *         },
   *         identities: [
   *           {
   *             "identity_id": "22222222-2222-2222-2222-222222222222",
   *             "id": "11111111-1111-1111-1111-111111111111",
   *             "user_id": "11111111-1111-1111-1111-111111111111",
   *             "identity_data": {
   *               "email": "example@email.com",
   *               "email_verified": false,
   *               "phone_verified": false,
   *               "sub": "11111111-1111-1111-1111-111111111111"
   *             },
   *             "provider": "email",
   *             "last_sign_in_at": "2024-01-01T00:00:00Z",
   *             "created_at": "2024-01-01T00:00:00Z",
   *             "updated_at": "2024-01-01T00:00:00Z",
   *             "email": "email@example.com"
   *           },
   *           {
   *             "identity_id": "33333333-3333-3333-3333-333333333333",
   *             "id": "<ID>",
   *             "user_id": "<USER_ID>",
   *             "identity_data": {
   *               "email": "example@email.com",
   *               "email_verified": true,
   *               "full_name": "User Name",
   *               "iss": "<ISS>",
   *               "name": "User Name",
   *               "phone_verified": false,
   *               "provider_id": "<PROVIDER_ID>",
   *               "sub": "<SUB>"
   *             },
   *             "provider": "<PROVIDER>",
   *             "last_sign_in_at": "2024-01-01T00:00:00Z",
   *             "created_at": "2024-01-01T00:00:00Z",
   *             "updated_at": "2024-01-01T00:00:00Z",
   *             "email": "example@email.com"
   *           }
   *         ],
   *         created_at: '2024-01-01T00:00:00Z',
   *         updated_at: '2024-01-01T00:00:00Z',
   *         is_anonymous: false
   *       },
   *       provider_token: '<PROVIDER_TOKEN>',
   *       provider_refresh_token: '<PROVIDER_REFRESH_TOKEN>'
   *     },
   *     user: {
   *       id: '11111111-1111-1111-1111-111111111111',
   *       aud: 'authenticated',
   *       role: 'authenticated',
   *       email: 'example@email.com',
   *       email_confirmed_at: '2024-01-01T00:00:00Z',
   *       phone: '',
   *       confirmation_sent_at: '2024-01-01T00:00:00Z',
   *       confirmed_at: '2024-01-01T00:00:00Z',
   *       last_sign_in_at: '2024-01-01T00:00:00Z',
   *       app_metadata: {
   *         provider: 'email',
   *         providers: [
   *           "email",
   *           "<OTHER_PROVIDER>"
   *         ]
   *       },
   *       user_metadata: {
   *         email: 'email@email.com',
   *         email_verified: true,
   *         full_name: 'User Name',
   *         iss: '<ISS>',
   *         name: 'User Name',
   *         phone_verified: false,
   *         provider_id: '<PROVIDER_ID>',
   *         sub: '<SUB>'
   *       },
   *       identities: [
   *         {
   *           "identity_id": "22222222-2222-2222-2222-222222222222",
   *           "id": "11111111-1111-1111-1111-111111111111",
   *           "user_id": "11111111-1111-1111-1111-111111111111",
   *           "identity_data": {
   *             "email": "example@email.com",
   *             "email_verified": false,
   *             "phone_verified": false,
   *             "sub": "11111111-1111-1111-1111-111111111111"
   *           },
   *           "provider": "email",
   *           "last_sign_in_at": "2024-01-01T00:00:00Z",
   *           "created_at": "2024-01-01T00:00:00Z",
   *           "updated_at": "2024-01-01T00:00:00Z",
   *           "email": "email@example.com"
   *         },
   *         {
   *           "identity_id": "33333333-3333-3333-3333-333333333333",
   *           "id": "<ID>",
   *           "user_id": "<USER_ID>",
   *           "identity_data": {
   *             "email": "example@email.com",
   *             "email_verified": true,
   *             "full_name": "User Name",
   *             "iss": "<ISS>",
   *             "name": "User Name",
   *             "phone_verified": false,
   *             "provider_id": "<PROVIDER_ID>",
   *             "sub": "<SUB>"
   *           },
   *           "provider": "<PROVIDER>",
   *           "last_sign_in_at": "2024-01-01T00:00:00Z",
   *           "created_at": "2024-01-01T00:00:00Z",
   *           "updated_at": "2024-01-01T00:00:00Z",
   *           "email": "example@email.com"
   *         }
   *       ],
   *       created_at: '2024-01-01T00:00:00Z',
   *       updated_at: '2024-01-01T00:00:00Z',
   *       is_anonymous: false
   *     },
   *     redirectType: null
   *   },
   *   "error": null
   * }
   * ```
   */
  async exchangeCodeForSession(e, r) {
    return await this.initializePromise, this.lock != null ? this._acquireLock(this.lockAcquireTimeout, async () => this._exchangeCodeForSession(e, r)) : this._exchangeCodeForSession(e, r);
  }
  /**
   * Signs in a user by verifying a message signed by the user's private key.
   * Supports Ethereum (via Sign-In-With-Ethereum) & Solana (Sign-In-With-Solana) standards,
   * both of which derive from the EIP-4361 standard
   * With slight variation on Solana's side.
   * @reference https://eips.ethereum.org/EIPS/eip-4361
   *
   * @category Auth
   *
   * @remarks
   * - Uses a Web3 (Ethereum, Solana) wallet to sign a user in.
   * - Read up on the [potential for abuse](/docs/guides/auth/auth-web3#potential-for-abuse) before using it.
   *
   * @example Sign in with Solana or Ethereum (Window API)
   * ```js
   *   // uses window.ethereum for the wallet
   *   const { data, error } = await supabase.auth.signInWithWeb3({
   *     chain: 'ethereum',
   *     statement: 'I accept the Terms of Service at https://example.com/tos'
   *   })
   *
   *   // uses window.solana for the wallet
   *   const { data, error } = await supabase.auth.signInWithWeb3({
   *     chain: 'solana',
   *     statement: 'I accept the Terms of Service at https://example.com/tos'
   *   })
   * ```
   *
   * @example Sign in with Ethereum (Message and Signature)
   * ```js
   *   const { data, error } = await supabase.auth.signInWithWeb3({
   *     chain: 'ethereum',
   *     message: '<sign in with ethereum message>',
   *     signature: '<hex of the ethereum signature over the message>',
   *   })
   * ```
   *
   * @example Sign in with Solana (Brave)
   * ```js
   *   const { data, error } = await supabase.auth.signInWithWeb3({
   *     chain: 'solana',
   *     statement: 'I accept the Terms of Service at https://example.com/tos',
   *     wallet: window.braveSolana
   *   })
   * ```
   *
   * @example Sign in with Solana (Wallet Adapter)
   * ```jsx
   *   function SignInButton() {
   *   const wallet = useWallet()
   *
   *   return (
   *     <>
   *       {wallet.connected ? (
   *         <button
   *           onClick={() => {
   *             supabase.auth.signInWithWeb3({
   *               chain: 'solana',
   *               statement: 'I accept the Terms of Service at https://example.com/tos',
   *               wallet,
   *             })
   *           }}
   *         >
   *           Sign in with Solana
   *         </button>
   *       ) : (
   *         <WalletMultiButton />
   *       )}
   *     </>
   *   )
   * }
   *
   * function App() {
   *   const endpoint = clusterApiUrl('devnet')
   *   const wallets = useMemo(() => [], [])
   *
   *   return (
   *     <ConnectionProvider endpoint={endpoint}>
   *       <WalletProvider wallets={wallets}>
   *         <WalletModalProvider>
   *           <SignInButton />
   *         </WalletModalProvider>
   *       </WalletProvider>
   *     </ConnectionProvider>
   *   )
   * }
   * ```
   */
  async signInWithWeb3(e) {
    const { chain: r } = e;
    switch (r) {
      case "ethereum":
        return await this.signInWithEthereum(e);
      case "solana":
        return await this.signInWithSolana(e);
      default:
        throw new Error(`@supabase/auth-js: Unsupported chain "${r}"`);
    }
  }
  async signInWithEthereum(e) {
    var r, n, s, i, a, l, o, c, u, h, f;
    let d, m;
    if ("message" in e)
      d = e.message, m = e.signature;
    else {
      const { chain: b, wallet: _, statement: T, options: A } = e;
      let E;
      if (J())
        if (typeof _ == "object")
          E = _;
        else {
          const ae = window;
          if ("ethereum" in ae && typeof ae.ethereum == "object" && "request" in ae.ethereum && typeof ae.ethereum.request == "function")
            E = ae.ethereum;
          else
            throw new Error("@supabase/auth-js: No compatible Ethereum wallet interface on the window object (window.ethereum) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'ethereum', wallet: resolvedUserWallet }) instead.");
        }
      else {
        if (typeof _ != "object" || !(A != null && A.url))
          throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");
        E = _;
      }
      const $ = new URL((r = A == null ? void 0 : A.url) !== null && r !== void 0 ? r : window.location.href), V = await E.request({
        method: "eth_requestAccounts"
      }).then((ae) => ae).catch(() => {
        throw new Error("@supabase/auth-js: Wallet method eth_requestAccounts is missing or invalid");
      });
      if (!V || V.length === 0)
        throw new Error("@supabase/auth-js: No accounts available. Please ensure the wallet is connected.");
      const j = Rs(V[0]);
      let x = (n = A == null ? void 0 : A.signInWithEthereum) === null || n === void 0 ? void 0 : n.chainId;
      if (!x) {
        const ae = await E.request({
          method: "eth_chainId"
        });
        x = $o(ae);
      }
      const Te = {
        domain: $.host,
        address: j,
        statement: T,
        uri: $.href,
        version: "1",
        chainId: x,
        nonce: (s = A == null ? void 0 : A.signInWithEthereum) === null || s === void 0 ? void 0 : s.nonce,
        issuedAt: (a = (i = A == null ? void 0 : A.signInWithEthereum) === null || i === void 0 ? void 0 : i.issuedAt) !== null && a !== void 0 ? a : /* @__PURE__ */ new Date(),
        expirationTime: (l = A == null ? void 0 : A.signInWithEthereum) === null || l === void 0 ? void 0 : l.expirationTime,
        notBefore: (o = A == null ? void 0 : A.signInWithEthereum) === null || o === void 0 ? void 0 : o.notBefore,
        requestId: (c = A == null ? void 0 : A.signInWithEthereum) === null || c === void 0 ? void 0 : c.requestId,
        resources: (u = A == null ? void 0 : A.signInWithEthereum) === null || u === void 0 ? void 0 : u.resources
      };
      d = jo(Te), m = await E.request({
        method: "personal_sign",
        params: [Io(d), j]
      });
    }
    try {
      const { data: b, error: _ } = await C(this.fetch, "POST", `${this.url}/token?grant_type=web3`, {
        headers: this.headers,
        body: Object.assign({
          chain: "ethereum",
          message: d,
          signature: m
        }, !((h = e.options) === null || h === void 0) && h.captchaToken ? { gotrue_meta_security: { captcha_token: (f = e.options) === null || f === void 0 ? void 0 : f.captchaToken } } : null),
        xform: oe
      });
      if (_)
        throw _;
      if (!b || !b.session || !b.user) {
        const T = new qe();
        return this._returnResult({ data: { user: null, session: null }, error: T });
      }
      return b.session && (await this._saveSession(b.session), await this._notifyAllSubscribers("SIGNED_IN", b.session)), this._returnResult({ data: Object.assign({}, b), error: _ });
    } catch (b) {
      if (S(b))
        return this._returnResult({ data: { user: null, session: null }, error: b });
      throw b;
    }
  }
  async signInWithSolana(e) {
    var r, n, s, i, a, l, o, c, u, h, f, d;
    let m, b;
    if ("message" in e)
      m = e.message, b = e.signature;
    else {
      const { chain: _, wallet: T, statement: A, options: E } = e;
      let $;
      if (J())
        if (typeof T == "object")
          $ = T;
        else {
          const j = window;
          if ("solana" in j && typeof j.solana == "object" && ("signIn" in j.solana && typeof j.solana.signIn == "function" || "signMessage" in j.solana && typeof j.solana.signMessage == "function"))
            $ = j.solana;
          else
            throw new Error("@supabase/auth-js: No compatible Solana wallet interface on the window object (window.solana) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'solana', wallet: resolvedUserWallet }) instead.");
        }
      else {
        if (typeof T != "object" || !(E != null && E.url))
          throw new Error("@supabase/auth-js: Both wallet and url must be specified in non-browser environments.");
        $ = T;
      }
      const V = new URL((r = E == null ? void 0 : E.url) !== null && r !== void 0 ? r : window.location.href);
      if ("signIn" in $ && $.signIn) {
        const j = await $.signIn(Object.assign(Object.assign(Object.assign({ issuedAt: (/* @__PURE__ */ new Date()).toISOString() }, E == null ? void 0 : E.signInWithSolana), {
          // non-overridable properties
          version: "1",
          domain: V.host,
          uri: V.href
        }), A ? { statement: A } : null));
        let x;
        if (Array.isArray(j) && j[0] && typeof j[0] == "object")
          x = j[0];
        else if (j && typeof j == "object" && "signedMessage" in j && "signature" in j)
          x = j;
        else
          throw new Error("@supabase/auth-js: Wallet method signIn() returned unrecognized value");
        if ("signedMessage" in x && "signature" in x && (typeof x.signedMessage == "string" || x.signedMessage instanceof Uint8Array) && x.signature instanceof Uint8Array)
          m = typeof x.signedMessage == "string" ? x.signedMessage : new TextDecoder().decode(x.signedMessage), b = x.signature;
        else
          throw new Error("@supabase/auth-js: Wallet method signIn() API returned object without signedMessage and signature fields");
      } else {
        if (!("signMessage" in $) || typeof $.signMessage != "function" || !("publicKey" in $) || typeof $ != "object" || !$.publicKey || !("toBase58" in $.publicKey) || typeof $.publicKey.toBase58 != "function")
          throw new Error("@supabase/auth-js: Wallet does not have a compatible signMessage() and publicKey.toBase58() API");
        m = [
          `${V.host} wants you to sign in with your Solana account:`,
          $.publicKey.toBase58(),
          ...A ? ["", A, ""] : [""],
          "Version: 1",
          `URI: ${V.href}`,
          `Issued At: ${(s = (n = E == null ? void 0 : E.signInWithSolana) === null || n === void 0 ? void 0 : n.issuedAt) !== null && s !== void 0 ? s : (/* @__PURE__ */ new Date()).toISOString()}`,
          ...!((i = E == null ? void 0 : E.signInWithSolana) === null || i === void 0) && i.notBefore ? [`Not Before: ${E.signInWithSolana.notBefore}`] : [],
          ...!((a = E == null ? void 0 : E.signInWithSolana) === null || a === void 0) && a.expirationTime ? [`Expiration Time: ${E.signInWithSolana.expirationTime}`] : [],
          ...!((l = E == null ? void 0 : E.signInWithSolana) === null || l === void 0) && l.chainId ? [`Chain ID: ${E.signInWithSolana.chainId}`] : [],
          ...!((o = E == null ? void 0 : E.signInWithSolana) === null || o === void 0) && o.nonce ? [`Nonce: ${E.signInWithSolana.nonce}`] : [],
          ...!((c = E == null ? void 0 : E.signInWithSolana) === null || c === void 0) && c.requestId ? [`Request ID: ${E.signInWithSolana.requestId}`] : [],
          ...!((h = (u = E == null ? void 0 : E.signInWithSolana) === null || u === void 0 ? void 0 : u.resources) === null || h === void 0) && h.length ? [
            "Resources",
            ...E.signInWithSolana.resources.map((x) => `- ${x}`)
          ] : []
        ].join(`
`);
        const j = await $.signMessage(new TextEncoder().encode(m), "utf8");
        if (!j || !(j instanceof Uint8Array))
          throw new Error("@supabase/auth-js: Wallet signMessage() API returned an recognized value");
        b = j;
      }
    }
    try {
      const { data: _, error: T } = await C(this.fetch, "POST", `${this.url}/token?grant_type=web3`, {
        headers: this.headers,
        body: Object.assign({ chain: "solana", message: m, signature: Fe(b) }, !((f = e.options) === null || f === void 0) && f.captchaToken ? { gotrue_meta_security: { captcha_token: (d = e.options) === null || d === void 0 ? void 0 : d.captchaToken } } : null),
        xform: oe
      });
      if (T)
        throw T;
      if (!_ || !_.session || !_.user) {
        const A = new qe();
        return this._returnResult({ data: { user: null, session: null }, error: A });
      }
      return _.session && (await this._saveSession(_.session), await this._notifyAllSubscribers("SIGNED_IN", _.session)), this._returnResult({ data: Object.assign({}, _), error: T });
    } catch (_) {
      if (S(_))
        return this._returnResult({ data: { user: null, session: null }, error: _ });
      throw _;
    }
  }
  async _exchangeCodeForSession(e, r) {
    const n = (r == null ? void 0 : r.flowId) != null, s = n ? Ut(r == null ? void 0 : r.flowId) : J() ? Ut(bn(window.location.href)[De]) : null;
    n && !s && this._debug("#_exchangeCodeForSession()", "provided flowId is not a valid flow id", r == null ? void 0 : r.flowId);
    const { verifier: i, flowId: a } = n && !s ? { verifier: null, flowId: null } : await fo(this.storage, this.storageKey, s), [l, o] = (i ?? "").split("/");
    try {
      if (!l && this.flowType === "pkce")
        throw new Ya();
      const { data: c, error: u } = await C(this.fetch, "POST", `${this.url}/token?grant_type=pkce`, {
        headers: this.headers,
        body: {
          auth_code: e,
          code_verifier: l
        },
        xform: oe
      });
      if (await ce(this.storage, this.storageKey, a), u)
        throw u;
      if (!c || !c.session || !c.user) {
        const h = new qe();
        return this._returnResult({
          data: { user: null, session: null, redirectType: null },
          error: h
        });
      }
      return c.session && (await this._saveSession(c.session), await this._notifyAllSubscribers(o === "recovery" ? "PASSWORD_RECOVERY" : "SIGNED_IN", c.session)), this._returnResult({ data: Object.assign(Object.assign({}, c), { redirectType: o ?? null }), error: u });
    } catch (c) {
      if (await ce(this.storage, this.storageKey, a), S(c))
        return this._returnResult({
          data: { user: null, session: null, redirectType: null },
          error: c
        });
      throw c;
    }
  }
  /**
   * Allows signing in with an OIDC ID token. The authentication provider used
   * should be enabled and configured.
   *
   * @category Auth
   *
   * @remarks
   * - Use an ID token to sign in.
   * - Especially useful when implementing sign in using native platform dialogs in mobile or desktop apps using Sign in with Apple or Sign in with Google on iOS and Android.
   * - You can also use Google's [One Tap](https://developers.google.com/identity/gsi/web/guides/display-google-one-tap) and [Automatic sign-in](https://developers.google.com/identity/gsi/web/guides/automatic-sign-in-sign-out) via this API.
   *
   * @example Sign In using ID Token
   * ```js
   * const { data, error } = await supabase.auth.signInWithIdToken({
   *   provider: 'google',
   *   token: 'your-id-token'
   * })
   * ```
   *
   * @exampleResponse Sign In using ID Token
   * ```json
   * {
   *   "data": {
   *     "user": {
   *       "id": "11111111-1111-1111-1111-111111111111",
   *       "aud": "authenticated",
   *       "role": "authenticated",
   *       "last_sign_in_at": "2024-01-01T00:00:00Z",
   *       "app_metadata": {
   *         ...
   *       },
   *       "user_metadata": {
   *         ...
   *       },
   *       "identities": [
   *         {
   *           "identity_id": "22222222-2222-2222-2222-222222222222",
   *           "provider": "google",
   *         }
   *       ],
   *       "created_at": "2024-01-01T00:00:00Z",
   *       "updated_at": "2024-01-01T00:00:00Z",
   *     },
   *     "session": {
   *       "access_token": "<ACCESS_TOKEN>",
   *       "token_type": "bearer",
   *       "expires_in": 3600,
   *       "expires_at": 1700000000,
   *       "refresh_token": "<REFRESH_TOKEN>",
   *       "user": {
   *         "id": "11111111-1111-1111-1111-111111111111",
   *         "aud": "authenticated",
   *         "role": "authenticated",
   *         "last_sign_in_at": "2024-01-01T00:00:00Z",
   *         "app_metadata": {
   *           ...
   *         },
   *         "user_metadata": {
   *           ...
   *         },
   *         "identities": [
   *           {
   *             "identity_id": "22222222-2222-2222-2222-222222222222",
   *             "provider": "google",
   *           }
   *         ],
   *         "created_at": "2024-01-01T00:00:00Z",
   *         "updated_at": "2024-01-01T00:00:00Z",
   *       }
   *     }
   *   },
   *   "error": null
   * }
   * ```
   */
  async signInWithIdToken(e) {
    try {
      const { options: r, provider: n, token: s, access_token: i, nonce: a } = e, l = await C(this.fetch, "POST", `${this.url}/token?grant_type=id_token`, {
        headers: this.headers,
        body: {
          provider: n,
          id_token: s,
          access_token: i,
          nonce: a,
          gotrue_meta_security: { captcha_token: r == null ? void 0 : r.captchaToken }
        },
        xform: oe
      }), { data: o, error: c } = l;
      if (c)
        return this._returnResult({ data: { user: null, session: null }, error: c });
      if (!o || !o.session || !o.user) {
        const u = new qe();
        return this._returnResult({ data: { user: null, session: null }, error: u });
      }
      return o.session && (await this._saveSession(o.session), await this._notifyAllSubscribers("SIGNED_IN", o.session)), this._returnResult({ data: o, error: c });
    } catch (r) {
      if (S(r))
        return this._returnResult({ data: { user: null, session: null }, error: r });
      throw r;
    }
  }
  /**
   * Log in a user using magiclink or a one-time password (OTP).
   *
   * If the `{{ .ConfirmationURL }}` variable is specified in the email template, a magiclink will be sent.
   * If the `{{ .Token }}` variable is specified in the email template, an OTP will be sent.
   * If you're using phone sign-ins, only an OTP will be sent. You won't be able to send a magiclink for phone sign-ins.
   *
   * Be aware that you may get back an error message that will not distinguish
   * between the cases where the account does not exist or, that the account
   * can only be accessed via social login.
   *
   * Do note that you will need to configure a Whatsapp sender on Twilio
   * if you are using phone sign in with the 'whatsapp' channel. The whatsapp
   * channel is not supported on other providers
   * at this time.
   * This method supports PKCE when an email is passed.
   *
   * @category Auth
   *
   * @remarks
   * - Requires either an email or phone number.
   * - This method is used for passwordless sign-ins where a OTP is sent to the user's email or phone number.
   * - If the user doesn't exist, `signInWithOtp()` will signup the user instead. To restrict this behavior, you can set `shouldCreateUser` in `SignInWithPasswordlessCredentials.options` to `false`.
   * - If you're using an email, you can configure whether you want the user to receive a magiclink or a OTP.
   * - If you're using phone, you can configure whether you want the user to receive a OTP.
   * - The magic link's destination URL is determined by the [`SITE_URL`](/docs/guides/auth/redirect-urls#use-wildcards-in-redirect-urls).
   * - See [redirect URLs and wildcards](/docs/guides/auth/redirect-urls#use-wildcards-in-redirect-urls) to add additional redirect URLs to your project.
   * - Magic links and OTPs share the same implementation. To send users a one-time code instead of a magic link, [modify the magic link email template](/dashboard/project/_/auth/templates) to include `{{ .Token }}` instead of `{{ .ConfirmationURL }}`.
   * - See our [Twilio Phone Auth Guide](/docs/guides/auth/phone-login?showSMSProvider=Twilio) for details about configuring WhatsApp sign in.
   *
   * @exampleDescription Sign in with email
   * The user will be sent an email which contains either a magiclink or a OTP or both. By default, a given user can only request a OTP once every 60 seconds.
   *
   * @example Sign in with email
   * ```js
   * const { data, error } = await supabase.auth.signInWithOtp({
   *   email: 'example@email.com',
   *   options: {
   *     emailRedirectTo: 'https://example.com/welcome'
   *   }
   * })
   * ```
   *
   * @exampleResponse Sign in with email
   * ```json
   * {
   *   "data": {
   *     "user": null,
   *     "session": null
   *   },
   *   "error": null
   * }
   * ```
   *
   * @exampleDescription Sign in with SMS OTP
   * The user will be sent a SMS which contains a OTP. By default, a given user can only request a OTP once every 60 seconds.
   *
   * @example Sign in with SMS OTP
   * ```js
   * const { data, error } = await supabase.auth.signInWithOtp({
   *   phone: '+13334445555',
   * })
   * ```
   *
   * @exampleDescription Sign in with WhatsApp OTP
   * The user will be sent a WhatsApp message which contains a OTP. By default, a given user can only request a OTP once every 60 seconds. Note that a user will need to have a valid WhatsApp account that is linked to Twilio in order to use this feature.
   *
   * @example Sign in with WhatsApp OTP
   * ```js
   * const { data, error } = await supabase.auth.signInWithOtp({
   *   phone: '+13334445555',
   *   options: {
   *     channel:'whatsapp',
   *   }
   * })
   * ```
   */
  async signInWithOtp(e) {
    var r, n, s, i, a;
    let l = null;
    try {
      if ("email" in e) {
        const { email: o, options: c } = e;
        let u = null, h = null;
        this.flowType === "pkce" && ([u, h, l] = await this._getCodeChallengeAndMethod());
        const { error: f } = await C(this.fetch, "POST", `${this.url}/otp`, {
          headers: this.headers,
          body: {
            email: o,
            data: (r = c == null ? void 0 : c.data) !== null && r !== void 0 ? r : {},
            create_user: (n = c == null ? void 0 : c.shouldCreateUser) !== null && n !== void 0 ? n : !0,
            gotrue_meta_security: { captcha_token: c == null ? void 0 : c.captchaToken },
            code_challenge: u,
            code_challenge_method: h
          },
          redirectTo: this._maybeAppendFlowIdToRedirect(c == null ? void 0 : c.emailRedirectTo, l)
        });
        return this._returnResult({ data: { user: null, session: null }, error: f });
      }
      if ("phone" in e) {
        const { phone: o, options: c } = e, { data: u, error: h } = await C(this.fetch, "POST", `${this.url}/otp`, {
          headers: this.headers,
          body: {
            phone: o,
            data: (s = c == null ? void 0 : c.data) !== null && s !== void 0 ? s : {},
            create_user: (i = c == null ? void 0 : c.shouldCreateUser) !== null && i !== void 0 ? i : !0,
            gotrue_meta_security: { captcha_token: c == null ? void 0 : c.captchaToken },
            channel: (a = c == null ? void 0 : c.channel) !== null && a !== void 0 ? a : "sms"
          }
        });
        return this._returnResult({
          data: { user: null, session: null, messageId: u == null ? void 0 : u.message_id },
          error: h
        });
      }
      throw new $t("You must provide either an email or phone number.");
    } catch (o) {
      if (await ce(this.storage, this.storageKey, l), S(o))
        return this._returnResult({ data: { user: null, session: null }, error: o });
      throw o;
    }
  }
  /**
   * Log in a user given a User supplied OTP or TokenHash received through mobile or email.
   *
   * @category Auth
   *
   * @remarks
   * - The `verifyOtp` method takes in different verification types.
   * - If a phone number is used, the type can either be:
   *   1. `sms` – Used when verifying a one-time password (OTP) sent via SMS during sign-up or sign-in.
   *   2. `phone_change` – Used when verifying an OTP sent to a new phone number during a phone number update process.
   * - If an email address is used, the type can be one of the following (note: `signup` and `magiclink` types are deprecated):
   *   1. `email` – Used when verifying an OTP sent to the user's email during sign-up or sign-in.
   *   2. `recovery` – Used when verifying an OTP sent for account recovery, typically after a password reset request.
   *   3. `invite` – Used when verifying an OTP sent as part of an invitation to join a project or organization.
   *   4. `email_change` – Used when verifying an OTP sent to a new email address during an email update process.
   * - The verification type used should be determined based on the corresponding auth method called before `verifyOtp` to sign up / sign-in a user.
   * - The `TokenHash` is contained in the [email templates](/docs/guides/auth/auth-email-templates) and can be used to sign in.  You may wish to use the hash for the PKCE flow for Server Side Auth. Read [the Password-based Auth guide](/docs/guides/auth/passwords) for more details.
   *
   * @example Verify Signup One-Time Password (OTP)
   * ```js
   * const { data, error } = await supabase.auth.verifyOtp({ email, token, type: 'email'})
   * ```
   *
   * @exampleResponse Verify Signup One-Time Password (OTP)
   * ```json
   * {
   *   "data": {
   *     "user": {
   *       "id": "11111111-1111-1111-1111-111111111111",
   *       "aud": "authenticated",
   *       "role": "authenticated",
   *       "email": "example@email.com",
   *       "email_confirmed_at": "2024-01-01T00:00:00Z",
   *       "phone": "",
   *       "confirmed_at": "2024-01-01T00:00:00Z",
   *       "recovery_sent_at": "2024-01-01T00:00:00Z",
   *       "last_sign_in_at": "2024-01-01T00:00:00Z",
   *       "app_metadata": {
   *         "provider": "email",
   *         "providers": [
   *           "email"
   *         ]
   *       },
   *       "user_metadata": {
   *         "email": "example@email.com",
   *         "email_verified": false,
   *         "phone_verified": false,
   *         "sub": "11111111-1111-1111-1111-111111111111"
   *       },
   *       "identities": [
   *         {
   *           "identity_id": "22222222-2222-2222-2222-222222222222",
   *           "id": "11111111-1111-1111-1111-111111111111",
   *           "user_id": "11111111-1111-1111-1111-111111111111",
   *           "identity_data": {
   *             "email": "example@email.com",
   *             "email_verified": false,
   *             "phone_verified": false,
   *             "sub": "11111111-1111-1111-1111-111111111111"
   *           },
   *           "provider": "email",
   *           "last_sign_in_at": "2024-01-01T00:00:00Z",
   *           "created_at": "2024-01-01T00:00:00Z",
   *           "updated_at": "2024-01-01T00:00:00Z",
   *           "email": "example@email.com"
   *         }
   *       ],
   *       "created_at": "2024-01-01T00:00:00Z",
   *       "updated_at": "2024-01-01T00:00:00Z",
   *       "is_anonymous": false
   *     },
   *     "session": {
   *       "access_token": "<ACCESS_TOKEN>",
   *       "token_type": "bearer",
   *       "expires_in": 3600,
   *       "expires_at": 1700000000,
   *       "refresh_token": "<REFRESH_TOKEN>",
   *       "user": {
   *         "id": "11111111-1111-1111-1111-111111111111",
   *         "aud": "authenticated",
   *         "role": "authenticated",
   *         "email": "example@email.com",
   *         "email_confirmed_at": "2024-01-01T00:00:00Z",
   *         "phone": "",
   *         "confirmed_at": "2024-01-01T00:00:00Z",
   *         "recovery_sent_at": "2024-01-01T00:00:00Z",
   *         "last_sign_in_at": "2024-01-01T00:00:00Z",
   *         "app_metadata": {
   *           "provider": "email",
   *           "providers": [
   *             "email"
   *           ]
   *         },
   *         "user_metadata": {
   *           "email": "example@email.com",
   *           "email_verified": false,
   *           "phone_verified": false,
   *           "sub": "11111111-1111-1111-1111-111111111111"
   *         },
   *         "identities": [
   *           {
   *             "identity_id": "22222222-2222-2222-2222-222222222222",
   *             "id": "11111111-1111-1111-1111-111111111111",
   *             "user_id": "11111111-1111-1111-1111-111111111111",
   *             "identity_data": {
   *               "email": "example@email.com",
   *               "email_verified": false,
   *               "phone_verified": false,
   *               "sub": "11111111-1111-1111-1111-111111111111"
   *             },
   *             "provider": "email",
   *             "last_sign_in_at": "2024-01-01T00:00:00Z",
   *             "created_at": "2024-01-01T00:00:00Z",
   *             "updated_at": "2024-01-01T00:00:00Z",
   *             "email": "example@email.com"
   *           }
   *         ],
   *         "created_at": "2024-01-01T00:00:00Z",
   *         "updated_at": "2024-01-01T00:00:00Z",
   *         "is_anonymous": false
   *       }
   *     }
   *   },
   *   "error": null
   * }
   * ```
   *
   * @example Verify SMS One-Time Password (OTP)
   * ```js
   * const { data, error } = await supabase.auth.verifyOtp({ phone, token, type: 'sms'})
   * ```
   *
   * @example Verify Email Auth (Token Hash)
   * ```js
   * const { data, error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type: 'email'})
   * ```
   */
  async verifyOtp(e) {
    var r, n;
    try {
      let s, i;
      "options" in e && (s = (r = e.options) === null || r === void 0 ? void 0 : r.redirectTo, i = (n = e.options) === null || n === void 0 ? void 0 : n.captchaToken);
      const { data: a, error: l } = await C(this.fetch, "POST", `${this.url}/verify`, {
        headers: this.headers,
        body: Object.assign(Object.assign({}, e), { gotrue_meta_security: { captcha_token: i } }),
        redirectTo: s,
        xform: oe
      });
      if (l)
        throw l;
      if (!a)
        throw new Error("An error occurred on token verification.");
      const o = a.session, c = a.user;
      return o != null && o.access_token && (await this._saveSession(o), await this._notifyAllSubscribers(e.type == "recovery" ? "PASSWORD_RECOVERY" : "SIGNED_IN", o)), this._returnResult({ data: { user: c, session: o }, error: null });
    } catch (s) {
      if (S(s))
        return this._returnResult({ data: { user: null, session: null }, error: s });
      throw s;
    }
  }
  /**
   * Attempts a single-sign on using an enterprise Identity Provider. A
   * successful SSO attempt will redirect the current page to the identity
   * provider authorization page. The redirect URL is implementation and SSO
   * protocol specific.
   *
   * You can use it by providing a SSO domain. Typically you can extract this
   * domain by asking users for their email address. If this domain is
   * registered on the Auth instance the redirect will use that organization's
   * currently active SSO Identity Provider for the login.
   *
   * If you have built an organization-specific login page, you can use the
   * organization's SSO Identity Provider UUID directly instead.
   *
   * @category Auth
   *
   * @remarks
   * - Before you can call this method you need to [establish a connection](/docs/guides/auth/sso/auth-sso-saml#managing-saml-20-connections) to an identity provider. Use the [CLI commands](/docs/reference/cli/supabase-sso) to do this.
   * - If you've associated an email domain to the identity provider, you can use the `domain` property to start a sign-in flow.
   * - In case you need to use a different way to start the authentication flow with an identity provider, you can use the `providerId` property. For example:
   *     - Mapping specific user email addresses with an identity provider.
   *     - Using different hints to identity the identity provider to be used by the user, like a company-specific page, IP address or other tracking information.
   *
   * @example Sign in with email domain
   * ```js
   *   // You can extract the user's email domain and use it to trigger the
   *   // authentication flow with the correct identity provider.
   *
   *   const { data, error } = await supabase.auth.signInWithSSO({
   *     domain: 'company.com'
   *   })
   *
   *   if (data?.url) {
   *     // redirect the user to the identity provider's authentication flow
   *     window.location.href = data.url
   *   }
   * ```
   *
   * @example Sign in with provider UUID
   * ```js
   *   // Useful when you need to map a user's sign in request according
   *   // to different rules that can't use email domains.
   *
   *   const { data, error } = await supabase.auth.signInWithSSO({
   *     providerId: '21648a9d-8d5a-4555-a9d1-d6375dc14e92'
   *   })
   *
   *   if (data?.url) {
   *     // redirect the user to the identity provider's authentication flow
   *     window.location.href = data.url
   *   }
   * ```
   */
  async signInWithSSO(e) {
    var r, n, s, i;
    let a = null;
    try {
      let l = null, o = null;
      this.flowType === "pkce" && ([l, o, a] = await this._getCodeChallengeAndMethod());
      const c = await C(this.fetch, "POST", `${this.url}/sso`, {
        body: Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, "providerId" in e ? { provider_id: e.providerId } : null), "domain" in e ? { domain: e.domain } : null), { redirect_to: this._maybeAppendFlowIdToRedirect((r = e.options) === null || r === void 0 ? void 0 : r.redirectTo, a) }), !((n = e == null ? void 0 : e.options) === null || n === void 0) && n.captchaToken ? { gotrue_meta_security: { captcha_token: e.options.captchaToken } } : null), { skip_http_redirect: !0, code_challenge: l, code_challenge_method: o }),
        headers: this.headers,
        xform: To
      });
      return !((s = c.data) === null || s === void 0) && s.url && J() && !(!((i = e.options) === null || i === void 0) && i.skipBrowserRedirect) && window.location.assign(c.data.url), this._returnResult(c);
    } catch (l) {
      if (await ce(this.storage, this.storageKey, a), S(l))
        return this._returnResult({ data: null, error: l });
      throw l;
    }
  }
  /**
   * Sends a reauthentication OTP to the user's email or phone number.
   * Requires the user to be signed-in.
   *
   * @category Auth
   *
   * @remarks
   * - This method is used together with `updateUser()` when a user's password needs to be updated.
   * - If you require your user to reauthenticate before updating their password, you need to enable the **Secure password change** option in your [project's email provider settings](/dashboard/project/_/auth/providers).
   * - A user is only require to reauthenticate before updating their password if **Secure password change** is enabled and the user **hasn't recently signed in**. A user is deemed recently signed in if the session was created in the last 24 hours.
   * - This method will send a nonce to the user's email. If the user doesn't have a confirmed email address, the method will send the nonce to the user's confirmed phone number instead.
   * - After receiving the OTP, include it as the `nonce` in your `updateUser()` call to finalize the password change.
   *
   * @exampleDescription Send reauthentication nonce
   * Sends a reauthentication nonce to the user's email or phone number.
   *
   * @example Send reauthentication nonce
   * ```js
   * const { error } = await supabase.auth.reauthenticate()
   * ```
   */
  async reauthenticate() {
    return await this.initializePromise, this.lock != null ? await this._acquireLock(this.lockAcquireTimeout, async () => await this._reauthenticate()) : await this._reauthenticate();
  }
  async _reauthenticate() {
    try {
      return await this._useSession(async (e) => {
        const { data: { session: r }, error: n } = e;
        if (n)
          throw n;
        if (!r)
          throw new K();
        const { error: s } = await C(this.fetch, "GET", `${this.url}/reauthenticate`, {
          headers: this.headers,
          jwt: r.access_token
        });
        return this._returnResult({ data: { user: null, session: null }, error: s });
      });
    } catch (e) {
      if (S(e))
        return this._returnResult({ data: { user: null, session: null }, error: e });
      throw e;
    }
  }
  /**
   * Resends an existing signup confirmation email, email change email, SMS OTP or phone change OTP.
   *
   * @category Auth
   *
   * @remarks
   * - Resends a signup confirmation, email change or phone change email to the user.
   * - Passwordless sign-ins can be resent by calling the `signInWithOtp()` method again.
   * - Password recovery emails can be resent by calling the `resetPasswordForEmail()` method again.
   * - This method will only resend an email or phone OTP to the user if there was an initial signup, email change or phone change request being made(note: For existing users signing in with OTP, you should use `signInWithOtp()` again to resend the OTP).
   * - You can specify a redirect url when you resend an email link using the `emailRedirectTo` option.
   *
   * @exampleDescription Resend an email signup confirmation
   * Resends the email signup confirmation to the user
   *
   * @example Resend an email signup confirmation
   * ```js
   * const { error } = await supabase.auth.resend({
   *   type: 'signup',
   *   email: 'email@example.com',
   *   options: {
   *     emailRedirectTo: 'https://example.com/welcome'
   *   }
   * })
   * ```
   *
   * @exampleDescription Resend a phone signup confirmation
   * Resends the phone signup confirmation email to the user
   *
   * @example Resend a phone signup confirmation
   * ```js
   * const { error } = await supabase.auth.resend({
   *   type: 'sms',
   *   phone: '1234567890'
   * })
   * ```
   *
   * @exampleDescription Resend email change email
   * Resends the email change email to the user
   *
   * @example Resend email change email
   * ```js
   * const { error } = await supabase.auth.resend({
   *   type: 'email_change',
   *   email: 'email@example.com'
   * })
   * ```
   *
   * @exampleDescription Resend phone change OTP
   * Resends the phone change OTP to the user
   *
   * @example Resend phone change OTP
   * ```js
   * const { error } = await supabase.auth.resend({
   *   type: 'phone_change',
   *   phone: '1234567890'
   * })
   * ```
   */
  async resend(e) {
    let r = null;
    try {
      const n = `${this.url}/resend`;
      if ("email" in e) {
        const { email: s, type: i, options: a } = e;
        let l = null, o = null;
        this.flowType === "pkce" && ([l, o, r] = await this._getCodeChallengeAndMethod());
        const { error: c } = await C(this.fetch, "POST", n, {
          headers: this.headers,
          body: {
            email: s,
            type: i,
            gotrue_meta_security: { captcha_token: a == null ? void 0 : a.captchaToken },
            code_challenge: l,
            code_challenge_method: o
          },
          redirectTo: this._maybeAppendFlowIdToRedirect(a == null ? void 0 : a.emailRedirectTo, r)
        });
        return c && await ce(this.storage, this.storageKey, r), this._returnResult({ data: { user: null, session: null }, error: c });
      } else if ("phone" in e) {
        const { phone: s, type: i, options: a } = e, { data: l, error: o } = await C(this.fetch, "POST", n, {
          headers: this.headers,
          body: {
            phone: s,
            type: i,
            gotrue_meta_security: { captcha_token: a == null ? void 0 : a.captchaToken }
          }
        });
        return this._returnResult({
          data: { user: null, session: null, messageId: l == null ? void 0 : l.message_id },
          error: o
        });
      }
      throw new $t("You must provide either an email or phone number and a type");
    } catch (n) {
      if (await ce(this.storage, this.storageKey, r), S(n))
        return this._returnResult({ data: { user: null, session: null }, error: n });
      throw n;
    }
  }
  /**
   * Returns the session, refreshing it if necessary.
   *
   * The session returned can be null if the session is not detected which can happen in the event a user is not signed-in or has logged out.
   *
   * **IMPORTANT:** This method loads values directly from the storage attached
   * to the client. If that storage is based on request cookies for example,
   * the values in it may not be authentic and therefore it's strongly advised
   * against using this method and its results in such circumstances. A warning
   * will be emitted if this is detected. Use {@link GoTrueClient.getUser} instead.
   *
   * @category Auth
   *
   * @remarks
   * - Since the introduction of [asymmetric JWT signing keys](/docs/guides/auth/signing-keys), this method is considered low-level and we encourage you to use `getClaims()` or `getUser()` instead.
   * - Retrieves the current [user session](/docs/guides/auth/sessions) from the storage medium (local storage, cookies).
   * - The session contains an access token (signed JWT), a refresh token and the user object.
   * - If the session's access token is expired or is about to expire, this method will use the refresh token to refresh the session.
   * - When using in a browser, or you've called `startAutoRefresh()` in your environment (React Native, etc.) this function always returns a valid access token without refreshing the session itself, as this is done in the background. This function returns very fast.
   * - **IMPORTANT SECURITY NOTICE:** If using an insecure storage medium, such as cookies or request headers, the user object returned by this function **must not be trusted**. Always verify the JWT using `getClaims()` or your own JWT verification library to securely establish the user's identity and access. You can also use `getUser()` to fetch the user object directly from the Auth server for this purpose.
   * - Cross-tab refresh races are handled by the GoTrue server (the rotated token from the first tab is returned to subsequent tabs via the parent-of-active mechanism), so no client-side serialization is needed.
   *
   * @example Get the session data
   * ```js
   * const { data, error } = await supabase.auth.getSession()
   * ```
   *
   * @exampleResponse Get the session data
   * ```json
   * {
   *   "data": {
   *     "session": {
   *       "access_token": "<ACCESS_TOKEN>",
   *       "token_type": "bearer",
   *       "expires_in": 3600,
   *       "expires_at": 1700000000,
   *       "refresh_token": "<REFRESH_TOKEN>",
   *       "user": {
   *         "id": "11111111-1111-1111-1111-111111111111",
   *         "aud": "authenticated",
   *         "role": "authenticated",
   *         "email": "example@email.com",
   *         "email_confirmed_at": "2024-01-01T00:00:00Z",
   *         "phone": "",
   *         "last_sign_in_at": "2024-01-01T00:00:00Z",
   *         "app_metadata": {
   *           "provider": "email",
   *           "providers": [
   *             "email"
   *           ]
   *         },
   *         "user_metadata": {
   *           "email": "example@email.com",
   *           "email_verified": false,
   *           "phone_verified": false,
   *           "sub": "11111111-1111-1111-1111-111111111111"
   *         },
   *         "identities": [
   *           {
   *             "identity_id": "22222222-2222-2222-2222-222222222222",
   *             "id": "11111111-1111-1111-1111-111111111111",
   *             "user_id": "11111111-1111-1111-1111-111111111111",
   *             "identity_data": {
   *               "email": "example@email.com",
   *               "email_verified": false,
   *               "phone_verified": false,
   *               "sub": "11111111-1111-1111-1111-111111111111"
   *             },
   *             "provider": "email",
   *             "last_sign_in_at": "2024-01-01T00:00:00Z",
   *             "created_at": "2024-01-01T00:00:00Z",
   *             "updated_at": "2024-01-01T00:00:00Z",
   *             "email": "example@email.com"
   *           }
   *         ],
   *         "created_at": "2024-01-01T00:00:00Z",
   *         "updated_at": "2024-01-01T00:00:00Z",
   *         "is_anonymous": false
   *       }
   *     }
   *   },
   *   "error": null
   * }
   * ```
   */
  async getSession() {
    return await this.initializePromise, this.lock != null ? await this._acquireLock(this.lockAcquireTimeout, async () => this._useSession(async (e) => e)) : await this._useSession(async (e) => e);
  }
  /**
   * Acquires a global lock based on the storage key.
   *
   * TODO(v3): remove along with the legacy lock path. Only called when
   * `this.lock` is non-null (custom lock supplied via constructor). The
   * default lockless path bypasses this entirely.
   */
  async _acquireLock(e, r) {
    this._debug("#_acquireLock", "begin", e);
    try {
      if (this.lockAcquired) {
        const n = this.pendingInLock.length ? this.pendingInLock[this.pendingInLock.length - 1] : Promise.resolve(), s = (async () => (await n, await r()))();
        return this.pendingInLock.push((async () => {
          try {
            await s;
          } catch {
          }
        })()), s;
      }
      return await this.lock(`lock:${this.storageKey}`, e, async () => {
        this._debug("#_acquireLock", "lock acquired for storage key", this.storageKey);
        try {
          this.lockAcquired = !0;
          const n = r();
          for (this.pendingInLock.push((async () => {
            try {
              await n;
            } catch {
            }
          })()), await n; this.pendingInLock.length; ) {
            const s = [...this.pendingInLock];
            await Promise.all(s), this.pendingInLock.splice(0, s.length);
          }
          return await n;
        } finally {
          this._debug("#_acquireLock", "lock released for storage key", this.storageKey), this.lockAcquired = !1;
        }
      });
    } finally {
      this._debug("#_acquireLock", "end");
    }
  }
  /**
   * Use instead of {@link GoTrueClient.getSession} inside the library. Loads the session
   * via `__loadSession` (which may trigger a refresh if the access token is
   * within the expiry margin) and runs `fn` with the result.
   */
  async _useSession(e) {
    this._debug("#_useSession", "begin");
    try {
      const r = await this.__loadSession();
      return await e(r);
    } finally {
      this._debug("#_useSession", "end");
    }
  }
  /**
   * NEVER USE DIRECTLY!
   *
   * Always use `_useSession`.
   */
  async __loadSession() {
    this._debug("#__loadSession()", "begin"), this.lock != null && !this.lockAcquired && this._debug("#__loadSession()", "used outside of an acquired lock!", new Error().stack);
    try {
      let e = null;
      const r = await X(this.storage, this.storageKey);
      if (this._debug("#getSession()", "session from storage", r), r !== null && (this._isValidSession(r) ? e = r : (this._debug("#getSession()", "session from storage is not valid"), await this._removeSession())), !e)
        return { data: { session: null }, error: null };
      const n = e.expires_at ? e.expires_at * 1e3 - Date.now() < sr : !1;
      if (this._debug("#__loadSession()", `session has${n ? "" : " not"} expired`, "expires_at", e.expires_at), !n)
        return { data: { session: await this._hydrateSessionUser(e) }, error: null };
      const { data: s, error: i } = await this._callRefreshToken(e.refresh_token);
      if (i) {
        const a = await X(this.storage, this.storageKey);
        return a && this._isValidSession(a) && a.expires_at && a.expires_at * 1e3 > Date.now() ? this._returnResult({
          data: { session: await this._hydrateSessionUser(a) },
          error: null
        }) : this._returnResult({ data: { session: null }, error: i });
      }
      return this._returnResult({ data: { session: s }, error: null });
    } finally {
      this._debug("#__loadSession()", "end");
    }
  }
  /**
   * Completes a session read back from storage so it matches what callers of
   * `getSession()` expect: fills in `session.user` from `userStorage` when the
   * client keeps the user in split storage, and wraps the user in the
   * insecure-access warning proxy on the server.
   */
  async _hydrateSessionUser(e) {
    if (this.userStorage) {
      const r = await X(this.userStorage, this.storageKey + "-user");
      e.user = r != null && r.user ? r.user : ir();
    }
    if (this.storage.isServer && e.user && !e.user.__isUserNotAvailableProxy) {
      const r = { value: this.suppressGetSessionWarning };
      e.user = wo(e.user, r), r.value && (this.suppressGetSessionWarning = !0);
    }
    return e;
  }
  /**
   * Gets the current user details if there is an existing session. This method
   * performs a network request to the Supabase Auth server, so the returned
   * value is authentic and can be used to base authorization rules on.
   *
   * @param jwt Takes in an optional access token JWT. If no JWT is provided, the JWT from the current session is used.
   *
   * @category Auth
   *
   * @remarks
   * - This method fetches the user object from the database instead of local session.
   * - This method is useful for checking if the user is authorized because it validates the user's access token JWT on the server.
   * - Should always be used when checking for user authorization on the server. On the client, you can instead use `getSession().session.user` for faster results. `getSession` is insecure on the server.
   *
   * @example Get the logged in user with the current existing session
   * ```js
   * const { data: { user } } = await supabase.auth.getUser()
   * ```
   *
   * @exampleResponse Get the logged in user with the current existing session
   * ```json
   * {
   *   "data": {
   *     "user": {
   *       "id": "11111111-1111-1111-1111-111111111111",
   *       "aud": "authenticated",
   *       "role": "authenticated",
   *       "email": "example@email.com",
   *       "email_confirmed_at": "2024-01-01T00:00:00Z",
   *       "phone": "",
   *       "confirmed_at": "2024-01-01T00:00:00Z",
   *       "last_sign_in_at": "2024-01-01T00:00:00Z",
   *       "app_metadata": {
   *         "provider": "email",
   *         "providers": [
   *           "email"
   *         ]
   *       },
   *       "user_metadata": {
   *         "email": "example@email.com",
   *         "email_verified": false,
   *         "phone_verified": false,
   *         "sub": "11111111-1111-1111-1111-111111111111"
   *       },
   *       "identities": [
   *         {
   *           "identity_id": "22222222-2222-2222-2222-222222222222",
   *           "id": "11111111-1111-1111-1111-111111111111",
   *           "user_id": "11111111-1111-1111-1111-111111111111",
   *           "identity_data": {
   *             "email": "example@email.com",
   *             "email_verified": false,
   *             "phone_verified": false,
   *             "sub": "11111111-1111-1111-1111-111111111111"
   *           },
   *           "provider": "email",
   *           "last_sign_in_at": "2024-01-01T00:00:00Z",
   *           "created_at": "2024-01-01T00:00:00Z",
   *           "updated_at": "2024-01-01T00:00:00Z",
   *           "email": "example@email.com"
   *         }
   *       ],
   *       "created_at": "2024-01-01T00:00:00Z",
   *       "updated_at": "2024-01-01T00:00:00Z",
   *       "is_anonymous": false
   *     }
   *   },
   *   "error": null
   * }
   * ```
   *
   * @example Get the logged in user with a custom access token jwt
   * ```js
   * const { data: { user } } = await supabase.auth.getUser(jwt)
   * ```
   */
  async getUser(e) {
    if (e)
      return await this._getUser(e);
    await this.initializePromise;
    let r;
    return this.lock != null ? r = await this._acquireLock(this.lockAcquireTimeout, async () => await this._getUser()) : r = await this._getUser(), r.data.user && (this.suppressGetSessionWarning = !0), r;
  }
  async _getUser(e) {
    try {
      return e ? await C(this.fetch, "GET", `${this.url}/user`, {
        headers: this.headers,
        jwt: e,
        xform: Pe
      }) : await this._useSession(async (r) => {
        var n, s, i;
        const { data: a, error: l } = r;
        if (l)
          throw l;
        return !(!((n = a.session) === null || n === void 0) && n.access_token) && !this.hasCustomAuthorizationHeader ? { data: { user: null }, error: new K() } : await C(this.fetch, "GET", `${this.url}/user`, {
          headers: this.headers,
          jwt: (i = (s = a.session) === null || s === void 0 ? void 0 : s.access_token) !== null && i !== void 0 ? i : void 0,
          xform: Pe
        });
      });
    } catch (r) {
      if (S(r))
        return Ot(r) && await this._removeSession(), this._returnResult({ data: { user: null }, error: r });
      throw r;
    }
  }
  /**
   * Updates user data for a logged in user.
   *
   * @category Auth
   *
   * @remarks
   * - In order to use the `updateUser()` method, the user needs to be signed in first.
   * - By default, email updates sends a confirmation link to both the user's current and new email.
   * To only send a confirmation link to the user's new email, disable **Secure email change** in your project's [email auth provider settings](/dashboard/project/_/auth/providers).
   *
   * @exampleDescription Update the email for an authenticated user
   * Sends a "Confirm Email Change" email to the new address. If **Secure Email Change** is enabled (default), confirmation is also required from the **old email** before the change is applied. To skip dual confirmation and apply the change after only the new email is verified, disable **Secure Email Change** in the [Email Auth Provider settings](/dashboard/project/_/auth/providers?provider=Email).
   *
   * @example Update the email for an authenticated user
   * ```js
   * const { data, error } = await supabase.auth.updateUser({
   *   email: 'new@email.com'
   * })
   * ```
   *
   * @exampleResponse Update the email for an authenticated user
   * ```json
   * {
   *   "data": {
   *     "user": {
   *       "id": "11111111-1111-1111-1111-111111111111",
   *       "aud": "authenticated",
   *       "role": "authenticated",
   *       "email": "example@email.com",
   *       "email_confirmed_at": "2024-01-01T00:00:00Z",
   *       "phone": "",
   *       "confirmed_at": "2024-01-01T00:00:00Z",
   *       "new_email": "new@email.com",
   *       "email_change_sent_at": "2024-01-01T00:00:00Z",
   *       "last_sign_in_at": "2024-01-01T00:00:00Z",
   *       "app_metadata": {
   *         "provider": "email",
   *         "providers": [
   *           "email"
   *         ]
   *       },
   *       "user_metadata": {
   *         "email": "example@email.com",
   *         "email_verified": false,
   *         "phone_verified": false,
   *         "sub": "11111111-1111-1111-1111-111111111111"
   *       },
   *       "identities": [
   *         {
   *           "identity_id": "22222222-2222-2222-2222-222222222222",
   *           "id": "11111111-1111-1111-1111-111111111111",
   *           "user_id": "11111111-1111-1111-1111-111111111111",
   *           "identity_data": {
   *             "email": "example@email.com",
   *             "email_verified": false,
   *             "phone_verified": false,
   *             "sub": "11111111-1111-1111-1111-111111111111"
   *           },
   *           "provider": "email",
   *           "last_sign_in_at": "2024-01-01T00:00:00Z",
   *           "created_at": "2024-01-01T00:00:00Z",
   *           "updated_at": "2024-01-01T00:00:00Z",
   *           "email": "example@email.com"
   *         }
   *       ],
   *       "created_at": "2024-01-01T00:00:00Z",
   *       "updated_at": "2024-01-01T00:00:00Z",
   *       "is_anonymous": false
   *     }
   *   },
   *   "error": null
   * }
   * ```
   *
   * @exampleDescription Update the phone number for an authenticated user
   * Sends a one-time password (OTP) to the new phone number.
   *
   * @example Update the phone number for an authenticated user
   * ```js
   * const { data, error } = await supabase.auth.updateUser({
   *   phone: '123456789'
   * })
   * ```
   *
   * @example Update the password for an authenticated user
   * ```js
   * const { data, error } = await supabase.auth.updateUser({
   *   password: 'new password'
   * })
   * ```
   *
   * @exampleDescription Update the user's metadata
   * Updates the user's custom metadata.
   *
   * **Note**: The `data` field maps to the `auth.users.raw_user_meta_data` column in your Supabase database. When calling `getUser()`, the data will be available as `user.user_metadata`.
   *
   * @example Update the user's metadata
   * ```js
   * const { data, error } = await supabase.auth.updateUser({
   *   data: { hello: 'world' }
   * })
   * ```
   *
   * @exampleDescription Update the user's password with a nonce
   * If **Secure password change** is enabled in your [project's email provider settings](/dashboard/project/_/auth/providers), updating the user's password would require a nonce if the user **hasn't recently signed in**. The nonce is sent to the user's email or phone number. A user is deemed recently signed in if the session was created in the last 24 hours.
   *
   * @example Update the user's password with a nonce
   * ```js
   * const { data, error } = await supabase.auth.updateUser({
   *   password: 'new password',
   *   nonce: '123456'
   * })
   * ```
   */
  async updateUser(e, r = {}) {
    return await this.initializePromise, this.lock != null ? await this._acquireLock(this.lockAcquireTimeout, async () => await this._updateUser(e, r)) : await this._updateUser(e, r);
  }
  async _updateUser(e, r = {}) {
    let n = null;
    try {
      return await this._useSession(async (s) => {
        const { data: i, error: a } = s;
        if (a)
          throw a;
        if (!i.session)
          throw new K();
        const l = i.session;
        let o = null, c = null;
        this.flowType === "pkce" && e.email != null && ([o, c, n] = await this._getCodeChallengeAndMethod());
        const { data: u, error: h } = await C(this.fetch, "PUT", `${this.url}/user`, {
          headers: this.headers,
          redirectTo: this._maybeAppendFlowIdToRedirect(r == null ? void 0 : r.emailRedirectTo, n),
          body: Object.assign(Object.assign({}, e), { code_challenge: o, code_challenge_method: c }),
          jwt: l.access_token,
          xform: Pe
        });
        if (h)
          throw h;
        return l.user = u.user, await this._saveSession(l), await this._notifyAllSubscribers("USER_UPDATED", l), this._returnResult({ data: { user: l.user }, error: null });
      });
    } catch (s) {
      if (await ce(this.storage, this.storageKey, n), S(s))
        return this._returnResult({ data: { user: null }, error: s });
      throw s;
    }
  }
  /**
   * Sets the session data from the current session. If the current session is expired, setSession will take care of refreshing it to obtain a new session.
   * If the refresh token or access token in the current session is invalid, an error will be thrown.
   * @param currentSession The current session that minimally contains an access token and refresh token.
   *
   * @category Auth
   *
   * @remarks
   * - This method sets the session using an `access_token` and `refresh_token`.
   * - If successful, a `SIGNED_IN` event is emitted.
   *
   * @exampleDescription Set the session
   * Sets the session data from an access_token and refresh_token, then returns an auth response or error.
   *
   * @example Set the session
   * ```js
   *   const { data, error } = await supabase.auth.setSession({
   *     access_token,
   *     refresh_token
   *   })
   * ```
   *
   * @exampleResponse Set the session
   * ```json
   * {
   *   "data": {
   *     "user": {
   *       "id": "11111111-1111-1111-1111-111111111111",
   *       "aud": "authenticated",
   *       "role": "authenticated",
   *       "email": "example@email.com",
   *       "email_confirmed_at": "2024-01-01T00:00:00Z",
   *       "phone": "",
   *       "confirmed_at": "2024-01-01T00:00:00Z",
   *       "last_sign_in_at": "2024-01-01T00:00:00Z",
   *       "app_metadata": {
   *         "provider": "email",
   *         "providers": [
   *           "email"
   *         ]
   *       },
   *       "user_metadata": {
   *         "email": "example@email.com",
   *         "email_verified": false,
   *         "phone_verified": false,
   *         "sub": "11111111-1111-1111-1111-111111111111"
   *       },
   *       "identities": [
   *         {
   *           "identity_id": "22222222-2222-2222-2222-222222222222",
   *           "id": "11111111-1111-1111-1111-111111111111",
   *           "user_id": "11111111-1111-1111-1111-111111111111",
   *           "identity_data": {
   *             "email": "example@email.com",
   *             "email_verified": false,
   *             "phone_verified": false,
   *             "sub": "11111111-1111-1111-1111-111111111111"
   *           },
   *           "provider": "email",
   *           "last_sign_in_at": "2024-01-01T00:00:00Z",
   *           "created_at": "2024-01-01T00:00:00Z",
   *           "updated_at": "2024-01-01T00:00:00Z",
   *           "email": "example@email.com"
   *         }
   *       ],
   *       "created_at": "2024-01-01T00:00:00Z",
   *       "updated_at": "2024-01-01T00:00:00Z",
   *       "is_anonymous": false
   *     },
   *     "session": {
   *       "access_token": "<ACCESS_TOKEN>",
   *       "refresh_token": "<REFRESH_TOKEN>",
   *       "user": {
   *         "id": "11111111-1111-1111-1111-111111111111",
   *         "aud": "authenticated",
   *         "role": "authenticated",
   *         "email": "example@email.com",
   *         "email_confirmed_at": "2024-01-01T00:00:00Z",
   *         "phone": "",
   *         "confirmed_at": "2024-01-01T00:00:00Z",
   *         "last_sign_in_at": "11111111-1111-1111-1111-111111111111",
   *         "app_metadata": {
   *           "provider": "email",
   *           "providers": [
   *             "email"
   *           ]
   *         },
   *         "user_metadata": {
   *           "email": "example@email.com",
   *           "email_verified": false,
   *           "phone_verified": false,
   *           "sub": "11111111-1111-1111-1111-111111111111"
   *         },
   *         "identities": [
   *           {
   *             "identity_id": "2024-01-01T00:00:00Z",
   *             "id": "11111111-1111-1111-1111-111111111111",
   *             "user_id": "11111111-1111-1111-1111-111111111111",
   *             "identity_data": {
   *               "email": "example@email.com",
   *               "email_verified": false,
   *               "phone_verified": false,
   *               "sub": "11111111-1111-1111-1111-111111111111"
   *             },
   *             "provider": "email",
   *             "last_sign_in_at": "2024-01-01T00:00:00Z",
   *             "created_at": "2024-01-01T00:00:00Z",
   *             "updated_at": "2024-01-01T00:00:00Z",
   *             "email": "example@email.com"
   *           }
   *         ],
   *         "created_at": "2024-01-01T00:00:00Z",
   *         "updated_at": "2024-01-01T00:00:00Z",
   *         "is_anonymous": false
   *       },
   *       "token_type": "bearer",
   *       "expires_in": 3500,
   *       "expires_at": 1700000000
   *     }
   *   },
   *   "error": null
   * }
   * ```
   */
  async setSession(e) {
    return await this.initializePromise, this.lock != null ? await this._acquireLock(this.lockAcquireTimeout, async () => await this._setSession(e)) : await this._setSession(e);
  }
  async _setSession(e) {
    try {
      if (!e.access_token || !e.refresh_token)
        throw new K();
      const r = Date.now() / 1e3;
      let n = r, s = !0, i = null;
      const { payload: a } = Nt(e.access_token);
      if (a.exp && (n = a.exp, s = n <= r), s) {
        const { data: l, error: o } = await this._callRefreshToken(e.refresh_token);
        if (o)
          return this._returnResult({ data: { user: null, session: null }, error: o });
        if (!l)
          return { data: { user: null, session: null }, error: null };
        i = l;
      } else {
        const { data: l, error: o } = await this._getUser(e.access_token);
        if (o)
          return this._returnResult({ data: { user: null, session: null }, error: o });
        i = {
          access_token: e.access_token,
          refresh_token: e.refresh_token,
          user: l.user,
          token_type: "bearer",
          expires_in: n - r,
          expires_at: n
        }, await this._saveSession(i), await this._notifyAllSubscribers("SIGNED_IN", i);
      }
      return this._returnResult({ data: { user: i.user, session: i }, error: null });
    } catch (r) {
      if (S(r))
        return this._returnResult({ data: { session: null, user: null }, error: r });
      throw r;
    }
  }
  /**
   * Returns a new session, regardless of expiry status.
   * Takes in an optional current session. If not passed in, then refreshSession() will attempt to retrieve it from getSession().
   * If the current session's refresh token is invalid, an error will be thrown.
   * @param currentSession The current session. If passed in, it must contain a refresh token.
   *
   * @category Auth
   *
   * @remarks
   * - This method will refresh and return a new session whether the current one is expired or not.
   *
   * @example Refresh session using the current session
   * ```js
   * const { data, error } = await supabase.auth.refreshSession()
   * const { session, user } = data
   * ```
   *
   * @exampleResponse Refresh session using the current session
   * ```json
   * {
   *   "data": {
   *     "user": {
   *       "id": "11111111-1111-1111-1111-111111111111",
   *       "aud": "authenticated",
   *       "role": "authenticated",
   *       "email": "example@email.com",
   *       "email_confirmed_at": "2024-01-01T00:00:00Z",
   *       "phone": "",
   *       "confirmed_at": "2024-01-01T00:00:00Z",
   *       "last_sign_in_at": "2024-01-01T00:00:00Z",
   *       "app_metadata": {
   *         "provider": "email",
   *         "providers": [
   *           "email"
   *         ]
   *       },
   *       "user_metadata": {
   *         "email": "example@email.com",
   *         "email_verified": false,
   *         "phone_verified": false,
   *         "sub": "11111111-1111-1111-1111-111111111111"
   *       },
   *       "identities": [
   *         {
   *           "identity_id": "22222222-2222-2222-2222-222222222222",
   *           "id": "11111111-1111-1111-1111-111111111111",
   *           "user_id": "11111111-1111-1111-1111-111111111111",
   *           "identity_data": {
   *             "email": "example@email.com",
   *             "email_verified": false,
   *             "phone_verified": false,
   *             "sub": "11111111-1111-1111-1111-111111111111"
   *           },
   *           "provider": "email",
   *           "last_sign_in_at": "2024-01-01T00:00:00Z",
   *           "created_at": "2024-01-01T00:00:00Z",
   *           "updated_at": "2024-01-01T00:00:00Z",
   *           "email": "example@email.com"
   *         }
   *       ],
   *       "created_at": "2024-01-01T00:00:00Z",
   *       "updated_at": "2024-01-01T00:00:00Z",
   *       "is_anonymous": false
   *     },
   *     "session": {
   *       "access_token": "<ACCESS_TOKEN>",
   *       "token_type": "bearer",
   *       "expires_in": 3600,
   *       "expires_at": 1700000000,
   *       "refresh_token": "<REFRESH_TOKEN>",
   *       "user": {
   *         "id": "11111111-1111-1111-1111-111111111111",
   *         "aud": "authenticated",
   *         "role": "authenticated",
   *         "email": "example@email.com",
   *         "email_confirmed_at": "2024-01-01T00:00:00Z",
   *         "phone": "",
   *         "confirmed_at": "2024-01-01T00:00:00Z",
   *         "last_sign_in_at": "2024-01-01T00:00:00Z",
   *         "app_metadata": {
   *           "provider": "email",
   *           "providers": [
   *             "email"
   *           ]
   *         },
   *         "user_metadata": {
   *           "email": "example@email.com",
   *           "email_verified": false,
   *           "phone_verified": false,
   *           "sub": "11111111-1111-1111-1111-111111111111"
   *         },
   *         "identities": [
   *           {
   *             "identity_id": "22222222-2222-2222-2222-222222222222",
   *             "id": "11111111-1111-1111-1111-111111111111",
   *             "user_id": "11111111-1111-1111-1111-111111111111",
   *             "identity_data": {
   *               "email": "example@email.com",
   *               "email_verified": false,
   *               "phone_verified": false,
   *               "sub": "11111111-1111-1111-1111-111111111111"
   *             },
   *             "provider": "email",
   *             "last_sign_in_at": "2024-01-01T00:00:00Z",
   *             "created_at": "2024-01-01T00:00:00Z",
   *             "updated_at": "2024-01-01T00:00:00Z",
   *             "email": "example@email.com"
   *           }
   *         ],
   *         "created_at": "2024-01-01T00:00:00Z",
   *         "updated_at": "2024-01-01T00:00:00Z",
   *         "is_anonymous": false
   *       }
   *     }
   *   },
   *   "error": null
   * }
   * ```
   *
   * @example Refresh session using a refresh token
   * ```js
   * const { data, error } = await supabase.auth.refreshSession({ refresh_token })
   * const { session, user } = data
   * ```
   */
  async refreshSession(e) {
    return await this.initializePromise, this.lock != null ? await this._acquireLock(this.lockAcquireTimeout, async () => await this._refreshSession(e)) : await this._refreshSession(e);
  }
  async _refreshSession(e) {
    try {
      return await this._useSession(async (r) => {
        var n;
        if (!e) {
          const { data: a, error: l } = r;
          if (l)
            throw l;
          e = (n = a.session) !== null && n !== void 0 ? n : void 0;
        }
        if (!(e != null && e.refresh_token))
          throw new K();
        const { data: s, error: i } = await this._callRefreshToken(e.refresh_token);
        return i ? this._returnResult({ data: { user: null, session: null }, error: i }) : s ? this._returnResult({ data: { user: s.user, session: s }, error: null }) : this._returnResult({ data: { user: null, session: null }, error: null });
      });
    } catch (r) {
      if (S(r))
        return this._returnResult({ data: { user: null, session: null }, error: r });
      throw r;
    }
  }
  /**
   * Gets the session data from a URL string
   */
  async _getSessionFromURL(e, r) {
    var n;
    try {
      if (!J())
        throw new It("No browser detected.");
      if (e.error || e.error_description || e.error_code)
        throw new It(e.error_description || "Error in URL with unspecified error_description", {
          error: e.error || "unspecified_error",
          code: e.error_code || "unspecified_code"
        });
      switch (r) {
        case "implicit":
          if (this.flowType === "pkce")
            throw new hn("Not a valid PKCE flow url.");
          break;
        case "pkce":
          if (this.flowType === "implicit")
            throw new It("Not a valid implicit grant flow url.");
          break;
        default:
      }
      if (r === "pkce") {
        if (this._debug("#_initialize()", "begin", "is PKCE flow", !0), !e.code)
          throw new hn("No code detected.");
        const { data: E, error: $ } = await this._exchangeCodeForSession(e.code, {
          flowId: e[De]
        });
        if ($)
          throw $;
        const V = new URL(window.location.href);
        return V.searchParams.delete("code"), V.searchParams.delete(De), window.history.replaceState(window.history.state, "", V.toString()), {
          data: { session: E.session, redirectType: (n = E.redirectType) !== null && n !== void 0 ? n : null },
          error: null
        };
      }
      const { provider_token: s, provider_refresh_token: i, access_token: a, refresh_token: l, expires_in: o, expires_at: c, token_type: u } = e;
      if (!a || !o || !l || !u)
        throw new It("No session defined in URL");
      const h = Math.round(Date.now() / 1e3), f = parseInt(o);
      let d = h + f;
      c && (d = parseInt(c));
      const m = d - h;
      m * 1e3 <= Se && console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${m}s, should have been closer to ${f}s`);
      const b = d - f;
      h - b >= 120 ? console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale", b, d, h) : h - b < 0 && console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew", b, d, h);
      const { data: _, error: T } = await this._getUser(a);
      if (T)
        throw T;
      const A = {
        provider_token: s,
        provider_refresh_token: i,
        access_token: a,
        expires_in: f,
        expires_at: d,
        refresh_token: l,
        token_type: u,
        user: _.user
      };
      return window.location.hash = "", this._debug("#_getSessionFromURL()", "clearing window.location.hash"), this._returnResult({ data: { session: A, redirectType: e.type }, error: null });
    } catch (s) {
      if (S(s))
        return this._returnResult({ data: { session: null, redirectType: null }, error: s });
      throw s;
    }
  }
  /**
   * Checks if the current URL contains parameters given by an implicit oauth grant flow (https://www.rfc-editor.org/rfc/rfc6749.html#section-4.2)
   *
   * If `detectSessionInUrl` is a function, it will be called with the URL and params to determine
   * if the URL should be processed as a Supabase auth callback. This allows users to exclude
   * URLs from other OAuth providers (e.g., Facebook Login) that also return access_token in the fragment.
   */
  _isImplicitGrantCallback(e) {
    return typeof this.detectSessionInUrl == "function" ? this.detectSessionInUrl(new URL(window.location.href), e) : !!(e.access_token || e.error || e.error_description || e.error_code);
  }
  /**
   * Checks if the current URL and backing storage contain parameters given by a PKCE flow
   */
  async _isPKCECallback(e) {
    if (!e.code)
      return !1;
    const r = Ut(e[De]);
    return r && await X(this.storage, rt(this.storageKey, r)) ? !0 : !!await X(this.storage, `${this.storageKey}-code-verifier`);
  }
  /**
   * Inside a browser context, `signOut()` will remove the logged in user from the browser session and log them out - removing all items from localstorage and then trigger a `"SIGNED_OUT"` event.
   *
   * For server-side management, you can revoke all refresh tokens for a user by passing a user's JWT through to `auth.api.signOut(JWT: string)`.
   * There is no way to revoke a user's access token jwt until it expires. It is recommended to set a shorter expiry on the jwt for this reason.
   *
   * If using `others` scope, no `SIGNED_OUT` event is fired!
   *
   * **Warning:** the default `scope` is `'global'`. This signs the user out of
   * **every device they are currently signed in on**, not just the current
   * tab/session. If you only want to sign the user out of the current session
   * (the behavior most other auth libraries default to), pass
   * `{ scope: 'local' }` explicitly.
   *
   * @category Auth
   *
   * @remarks
   * - In order to use the `signOut()` method, the user needs to be signed in first.
   * - By default, `signOut()` uses the **global** scope, which signs out the user
   *   on every device they are signed in on (not just the current one). Pass
   *   `{ scope: 'local' }` to only sign out the current session. This is
   *   usually what apps want on a "Sign out" button, especially when users
   *   sign in from multiple devices and do not expect signing out of one to
   *   terminate the others.
   * - Since Supabase Auth uses JWTs for authentication, the access token JWT will be valid until it's expired. When the user signs out, Supabase revokes the refresh token and deletes the JWT from the client-side. This does not revoke the JWT and it will still be valid until it expires.
   *
   * @example Sign out of every device (global – default)
   * ```js
   * const { error } = await supabase.auth.signOut()
   * ```
   *
   * @example Sign out only the current session (recommended for most apps)
   * ```js
   * const { error } = await supabase.auth.signOut({ scope: 'local' })
   * ```
   *
   * @example Sign out of all other sessions, keep the current one
   * ```js
   * const { error } = await supabase.auth.signOut({ scope: 'others' })
   * ```
   */
  async signOut(e = { scope: "global" }) {
    return await this.initializePromise, this.lock != null ? await this._acquireLock(this.lockAcquireTimeout, async () => await this._signOut(e)) : await this._signOut(e);
  }
  async _signOut({ scope: e } = { scope: "global" }) {
    return await this._useSession(async (r) => {
      var n;
      const s = async () => {
        await this._removeSession();
      }, { data: i, error: a } = r;
      if (a && !Ot(a))
        return this._returnResult({ error: a });
      const l = (n = i.session) === null || n === void 0 ? void 0 : n.access_token;
      if (l) {
        const { error: o } = await this.admin.signOut(l, e);
        if (o && !(un(o) && (o.status === 404 || o.status === 401 || o.status === 403) || Ot(o)))
          return e !== "others" && await s(), this._returnResult({ error: o });
      }
      return e !== "others" && await s(), this._returnResult({ error: null });
    });
  }
  /**  *
   * @category Auth
   *
   * @remarks
   * - Subscribes to important events occurring on the user's session.
   * - Use on the frontend/client. It is less useful on the server.
   * - Events are emitted across tabs to keep your application's UI up-to-date. Some events can fire very frequently, based on the number of tabs open. Use a quick and efficient callback function, and defer or debounce as many operations as you can to be performed outside of the callback.
   * - Callbacks can be `async` and can safely call other Supabase auth methods (`getUser`, `setSession`, etc.) from inside the callback.
   * - Keep callbacks quick. Events are awaited in order, so a slow callback delays subsequent events to subscribers in this tab.
   * - Emitted events:
   *   - `INITIAL_SESSION`
   *     - Emitted right after the Supabase client is constructed and the initial session from storage is loaded.
   *   - `SIGNED_IN`
   *     - Emitted each time a user session is confirmed or re-established, including on user sign in and when refocusing a tab.
   *     - Avoid making assumptions as to when this event is fired, this may occur even when the user is already signed in. Instead, check the user object attached to the event to see if a new user has signed in and update your application's UI.
   *     - This event can fire very frequently depending on the number of tabs open in your application.
   *   - `SIGNED_OUT`
   *     - Emitted when the user signs out. This can be after:
   *       - A call to `supabase.auth.signOut()`.
   *       - After the user's session has expired for any reason:
   *         - User has signed out on another device.
   *         - The session has reached its timebox limit or inactivity timeout.
   *         - User has signed in on another device with single session per user enabled.
   *         - Check the [User Sessions](/docs/guides/auth/sessions) docs for more information.
   *     - Use this to clean up any local storage your application has associated with the user.
   *   - `TOKEN_REFRESHED`
   *     - Emitted each time a new access and refresh token are fetched for the signed in user.
   *     - It's best practice and highly recommended to extract the access token (JWT) and store it in memory for further use in your application.
   *       - Avoid frequent calls to `supabase.auth.getSession()` for the same purpose.
   *     - There is a background process that keeps track of when the session should be refreshed so you will always receive valid tokens by listening to this event.
   *     - The frequency of this event is related to the JWT expiry limit configured on your project.
   *   - `USER_UPDATED`
   *     - Emitted each time the `supabase.auth.updateUser()` method finishes successfully. Listen to it to update your application's UI based on new profile information.
   *   - `PASSWORD_RECOVERY`
   *     - Emitted instead of the `SIGNED_IN` event when the user lands on a page that includes a password recovery link in the URL.
   *     - Use it to show a UI to the user where they can [reset their password](/docs/guides/auth/passwords#resetting-a-users-password-forgot-password).
   *
   * @example Listen to auth changes
   * ```js
   * const { data } = supabase.auth.onAuthStateChange((event, session) => {
   *   console.log(event, session)
   *
   *   if (event === 'INITIAL_SESSION') {
   *     // handle initial session
   *   } else if (event === 'SIGNED_IN') {
   *     // handle sign in event
   *   } else if (event === 'SIGNED_OUT') {
   *     // handle sign out event
   *   } else if (event === 'PASSWORD_RECOVERY') {
   *     // handle password recovery event
   *   } else if (event === 'TOKEN_REFRESHED') {
   *     // handle token refreshed event
   *   } else if (event === 'USER_UPDATED') {
   *     // handle user updated event
   *   }
   * })
   *
   * // call unsubscribe to remove the callback
   * data.subscription.unsubscribe()
   * ```
   *
   * @exampleDescription Listen to sign out
   * Make sure you clear out any local data, such as local and session storage, after the client library has detected the user's sign out.
   *
   * @example Listen to sign out
   * ```js
   * supabase.auth.onAuthStateChange((event, session) => {
   *   if (event === 'SIGNED_OUT') {
   *     console.log('SIGNED_OUT', session)
   *
   *     // clear local and session storage
   *     [
   *       window.localStorage,
   *       window.sessionStorage,
   *     ].forEach((storage) => {
   *       Object.entries(storage)
   *         .forEach(([key]) => {
   *           storage.removeItem(key)
   *         })
   *     })
   *   }
   * })
   * ```
   *
   * @exampleDescription Store OAuth provider tokens on sign in
   * When using [OAuth (Social Login)](/docs/guides/auth/social-login) you sometimes wish to get access to the provider's access token and refresh token, in order to call provider APIs in the name of the user.
   *
   * For example, if you are using [Sign in with Google](/docs/guides/auth/social-login/auth-google) you may want to use the provider token to call Google APIs on behalf of the user. Supabase Auth does not keep track of the provider access and refresh token, but does return them for you once, immediately after sign in. You can use the `onAuthStateChange` method to listen for the presence of the provider tokens and store them in local storage. You can further send them to your server's APIs for use on the backend.
   *
   * Finally, make sure you remove them from local storage on the `SIGNED_OUT` event. If the OAuth provider supports token revocation, make sure you call those APIs either from the frontend or schedule them to be called on the backend.
   *
   * @example Store OAuth provider tokens on sign in
   * ```js
   * // Register this immediately after calling createClient!
   * // Because signInWithOAuth causes a redirect, you need to fetch the
   * // provider tokens from the callback.
   * supabase.auth.onAuthStateChange((event, session) => {
   *   if (session && session.provider_token) {
   *     window.localStorage.setItem('oauth_provider_token', session.provider_token)
   *   }
   *
   *   if (session && session.provider_refresh_token) {
   *     window.localStorage.setItem('oauth_provider_refresh_token', session.provider_refresh_token)
   *   }
   *
   *   if (event === 'SIGNED_OUT') {
   *     window.localStorage.removeItem('oauth_provider_token')
   *     window.localStorage.removeItem('oauth_provider_refresh_token')
   *   }
   * })
   * ```
   *
   * @exampleDescription Use React Context for the User's session
   * Instead of relying on `supabase.auth.getSession()` within your React components, you can use a [React Context](https://react.dev/reference/react/createContext) to store the latest session information from the `onAuthStateChange` callback and access it that way.
   *
   * @example Use React Context for the User's session
   * ```js
   * const SessionContext = React.createContext(null)
   *
   * function main() {
   *   const [session, setSession] = React.useState(null)
   *
   *   React.useEffect(() => {
   *     const {data: { subscription }} = supabase.auth.onAuthStateChange(
   *       (event, session) => {
   *         if (event === 'SIGNED_OUT') {
   *           setSession(null)
   *         } else if (session) {
   *           setSession(session)
   *         }
   *       })
   *
   *     return () => {
   *       subscription.unsubscribe()
   *     }
   *   }, [])
   *
   *   return (
   *     <SessionContext.Provider value={session}>
   *       <App />
   *     </SessionContext.Provider>
   *   )
   * }
   * ```
   *
   * @example Listen to password recovery events
   * ```js
   * supabase.auth.onAuthStateChange((event, session) => {
   *   if (event === 'PASSWORD_RECOVERY') {
   *     console.log('PASSWORD_RECOVERY', session)
   *     // show screen to update user's password
   *     showPasswordResetScreen(true)
   *   }
   * })
   * ```
   *
   * @example Listen to sign in
   * ```js
   * supabase.auth.onAuthStateChange((event, session) => {
   *   if (event === 'SIGNED_IN') console.log('SIGNED_IN', session)
   * })
   * ```
   *
   * @example Listen to token refresh
   * ```js
   * supabase.auth.onAuthStateChange((event, session) => {
   *   if (event === 'TOKEN_REFRESHED') console.log('TOKEN_REFRESHED', session)
   * })
   * ```
   *
   * @example Listen to user updates
   * ```js
   * supabase.auth.onAuthStateChange((event, session) => {
   *   if (event === 'USER_UPDATED') console.log('USER_UPDATED', session)
   * })
   * ```
   */
  onAuthStateChange(e) {
    const r = ro(), n = {
      id: r,
      callback: e,
      unsubscribe: () => {
        this._debug("#unsubscribe()", "state change callback with id removed", r), this.stateChangeEmitters.delete(r);
      }
    };
    return this._debug("#onAuthStateChange()", "registered callback with id", r), this.stateChangeEmitters.set(r, n), (async () => (await this.initializePromise, this.lock != null ? await this._acquireLock(this.lockAcquireTimeout, async () => {
      this._emitInitialSession(r);
    }) : await this._emitInitialSession(r)))(), { data: { subscription: n } };
  }
  async _emitInitialSession(e) {
    return await this._useSession(async (r) => {
      var n, s;
      try {
        const { data: { session: i }, error: a } = r;
        if (a)
          throw a;
        await ((n = this.stateChangeEmitters.get(e)) === null || n === void 0 ? void 0 : n.callback("INITIAL_SESSION", i)), this._debug("INITIAL_SESSION", "callback id", e, "session", i);
      } catch (i) {
        if (await ((s = this.stateChangeEmitters.get(e)) === null || s === void 0 ? void 0 : s.callback("INITIAL_SESSION", null)), this._debug("INITIAL_SESSION", "callback id", e, "error", i), fn(i))
          return;
        Ot(i) || jt(i) || un(i) && (i.code === "refresh_token_not_found" || i.code === "refresh_token_already_used" || i.code === "session_expired") ? console.warn(i) : console.error(i);
      }
    });
  }
  /**
   * Sends a password reset request to an email address. This method supports the PKCE flow.
   *
   * @param email The email address of the user.
   * @param options.redirectTo The URL to send the user to after they click the password reset link.
   * @param options.captchaToken Verification token received when the user completes the captcha on the site.
   *
   * @category Auth
   *
   * @remarks
   * - The password reset flow consist of 2 broad steps: (i) Allow the user to login via the password reset link; (ii) Update the user's password.
   * - The `resetPasswordForEmail()` only sends a password reset link to the user's email.
   * To update the user's password, see [`updateUser()`](/docs/reference/javascript/auth-updateuser).
   * - A `PASSWORD_RECOVERY` event will be emitted when the password recovery link is clicked.
   * You can use [`onAuthStateChange()`](/docs/reference/javascript/auth-onauthstatechange) to listen and invoke a callback function on these events.
   * - When the user clicks the reset link in the email they are redirected back to your application.
   * You can configure the URL that the user is redirected to with the `redirectTo` parameter.
   * See [redirect URLs and wildcards](/docs/guides/auth/redirect-urls#use-wildcards-in-redirect-urls) to add additional redirect URLs to your project.
   * - After the user has been redirected successfully, prompt them for a new password and call `updateUser()`:
   * ```js
   * const { data, error } = await supabase.auth.updateUser({
   *   password: new_password
   * })
   * ```
   *
   * @example Reset password
   * ```js
   * const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
   *   redirectTo: 'https://example.com/update-password',
   * })
   * ```
   *
   * @exampleResponse Reset password
   * ```json
   * {
   *   data: {}
   *   error: null
   * }
   * ```
   *
   * @example Reset password (React)
   * ```js
   * /**
   *  * Step 1: Send the user an email to get a password reset token.
   *  * This email contains a link which sends the user back to your application.
   *  *\/
   * const { data, error } = await supabase.auth
   *   .resetPasswordForEmail('user@email.com')
   *
   * /**
   *  * Step 2: Once the user is redirected back to your application,
   *  * ask the user to reset their password.
   *  *\/
   *  useEffect(() => {
   *    supabase.auth.onAuthStateChange(async (event, session) => {
   *      if (event == "PASSWORD_RECOVERY") {
   *        const newPassword = prompt("What would you like your new password to be?");
   *        const { data, error } = await supabase.auth
   *          .updateUser({ password: newPassword })
   *
   *        if (data) alert("Password updated successfully!")
   *        if (error) alert("There was an error updating your password.")
   *      }
   *    })
   *  }, [])
   * ```
   */
  async resetPasswordForEmail(e, r = {}) {
    let n = null, s = null, i = null;
    this.flowType === "pkce" && ([n, s, i] = await this._getCodeChallengeAndMethod(
      !0
      // isPasswordRecovery
    ));
    try {
      return await C(this.fetch, "POST", `${this.url}/recover`, {
        body: {
          email: e,
          code_challenge: n,
          code_challenge_method: s,
          gotrue_meta_security: { captcha_token: r.captchaToken }
        },
        headers: this.headers,
        redirectTo: this._maybeAppendFlowIdToRedirect(r.redirectTo, i)
      });
    } catch (a) {
      if (await ce(this.storage, this.storageKey, i), S(a))
        return this._returnResult({ data: null, error: a });
      throw a;
    }
  }
  /**
   * Gets all the identities linked to a user.
   *
   * @category Auth
   *
   * @remarks
   * - The user needs to be signed in to call `getUserIdentities()`.
   *
   * @example Returns a list of identities linked to the user
   * ```js
   * const { data, error } = await supabase.auth.getUserIdentities()
   * ```
   *
   * @exampleResponse Returns a list of identities linked to the user
   * ```json
   * {
   *   "data": {
   *     "identities": [
   *       {
   *         "identity_id": "22222222-2222-2222-2222-222222222222",
   *         "id": "2024-01-01T00:00:00Z",
   *         "user_id": "2024-01-01T00:00:00Z",
   *         "identity_data": {
   *           "email": "example@email.com",
   *           "email_verified": false,
   *           "phone_verified": false,
   *           "sub": "11111111-1111-1111-1111-111111111111"
   *         },
   *         "provider": "email",
   *         "last_sign_in_at": "2024-01-01T00:00:00Z",
   *         "created_at": "2024-01-01T00:00:00Z",
   *         "updated_at": "2024-01-01T00:00:00Z",
   *         "email": "example@email.com"
   *       }
   *     ]
   *   },
   *   "error": null
   * }
   * ```
   */
  async getUserIdentities() {
    var e;
    try {
      const { data: r, error: n } = await this.getUser();
      if (n)
        throw n;
      return this._returnResult({ data: { identities: (e = r.user.identities) !== null && e !== void 0 ? e : [] }, error: null });
    } catch (r) {
      if (S(r))
        return this._returnResult({ data: null, error: r });
      throw r;
    }
  }
  /**  *
   * @category Auth
   *
   * @remarks
   * - The **Enable Manual Linking** option must be enabled from your [project's authentication settings](/dashboard/project/_/auth/providers).
   * - The user needs to be signed in to call `linkIdentity()`.
   * - If the candidate identity is already linked to the existing user or another user, `linkIdentity()` will fail.
   * - If `linkIdentity` is run in the browser, the user is automatically redirected to the returned URL. On the server, you should handle the redirect.
   *
   * @example Link an identity to a user
   * ```js
   * const { data, error } = await supabase.auth.linkIdentity({
   *   provider: 'github'
   * })
   * ```
   *
   * @exampleResponse Link an identity to a user
   * ```json
   * {
   *   data: {
   *     provider: 'github',
   *     url: <PROVIDER_URL_TO_REDIRECT_TO>,
   *     flowId: <PKCE_FLOW_ID_OR_NULL>
   *   },
   *   error: null
   * }
   * ```
   */
  async linkIdentity(e) {
    return "token" in e ? this.linkIdentityIdToken(e) : this.linkIdentityOAuth(e);
  }
  async linkIdentityOAuth(e) {
    var r;
    let n = null;
    try {
      const { data: s, error: i } = await this._useSession(async (a) => {
        var l, o, c, u, h;
        const { data: f, error: d } = a;
        if (d)
          throw d;
        const { url: m, flowId: b } = await this._getUrlForProvider(`${this.url}/user/identities/authorize`, e.provider, {
          redirectTo: (l = e.options) === null || l === void 0 ? void 0 : l.redirectTo,
          scopes: (o = e.options) === null || o === void 0 ? void 0 : o.scopes,
          queryParams: (c = e.options) === null || c === void 0 ? void 0 : c.queryParams,
          skipBrowserRedirect: !0
        });
        return n = b, await C(this.fetch, "GET", m, {
          headers: this.headers,
          jwt: (h = (u = f.session) === null || u === void 0 ? void 0 : u.access_token) !== null && h !== void 0 ? h : void 0
        });
      });
      if (i)
        throw i;
      return J() && !(!((r = e.options) === null || r === void 0) && r.skipBrowserRedirect) && window.location.assign(s == null ? void 0 : s.url), this._returnResult({
        data: { provider: e.provider, url: s == null ? void 0 : s.url, flowId: n },
        error: null
      });
    } catch (s) {
      if (S(s))
        return this._returnResult({
          data: { provider: e.provider, url: null, flowId: n },
          error: s
        });
      throw s;
    }
  }
  async linkIdentityIdToken(e) {
    return await this._useSession(async (r) => {
      var n;
      try {
        const { error: s, data: { session: i } } = r;
        if (s)
          throw s;
        const { options: a, provider: l, token: o, access_token: c, nonce: u } = e, h = await C(this.fetch, "POST", `${this.url}/token?grant_type=id_token`, {
          headers: this.headers,
          jwt: (n = i == null ? void 0 : i.access_token) !== null && n !== void 0 ? n : void 0,
          body: {
            provider: l,
            id_token: o,
            access_token: c,
            nonce: u,
            link_identity: !0,
            gotrue_meta_security: { captcha_token: a == null ? void 0 : a.captchaToken }
          },
          xform: oe
        }), { data: f, error: d } = h;
        return d ? this._returnResult({ data: { user: null, session: null }, error: d }) : !f || !f.session || !f.user ? this._returnResult({
          data: { user: null, session: null },
          error: new qe()
        }) : (f.session && (await this._saveSession(f.session), await this._notifyAllSubscribers("USER_UPDATED", f.session)), this._returnResult({ data: f, error: d }));
      } catch (s) {
        if (await ce(this.storage, this.storageKey, null), S(s))
          return this._returnResult({ data: { user: null, session: null }, error: s });
        throw s;
      }
    });
  }
  /**
   * Unlinks an identity from a user by deleting it. The user will no longer be able to sign in with that identity once it's unlinked.
   *
   * @category Auth
   *
   * @remarks
   * - The **Enable Manual Linking** option must be enabled from your [project's authentication settings](/dashboard/project/_/auth/providers).
   * - The user needs to be signed in to call `unlinkIdentity()`.
   * - The user must have at least 2 identities in order to unlink an identity.
   * - The identity to be unlinked must belong to the user.
   *
   * @example Unlink an identity
   * ```js
   * // retrieve all identities linked to a user
   * const identities = await supabase.auth.getUserIdentities()
   *
   * // find the google identity
   * const googleIdentity = identities.find(
   *   identity => identity.provider === 'google'
   * )
   *
   * // unlink the google identity
   * const { error } = await supabase.auth.unlinkIdentity(googleIdentity)
   * ```
   */
  async unlinkIdentity(e) {
    try {
      return await this._useSession(async (r) => {
        var n, s;
        const { data: i, error: a } = r;
        if (a)
          throw a;
        return await C(this.fetch, "DELETE", `${this.url}/user/identities/${e.identity_id}`, {
          headers: this.headers,
          jwt: (s = (n = i.session) === null || n === void 0 ? void 0 : n.access_token) !== null && s !== void 0 ? s : void 0
        });
      });
    } catch (r) {
      if (S(r))
        return this._returnResult({ data: null, error: r });
      throw r;
    }
  }
  /**
   * Generates a new JWT.
   * @param refreshToken A valid refresh token that was returned on login.
   */
  async _refreshAccessToken(e) {
    const r = "#_refreshAccessToken()";
    this._debug(r, "begin");
    try {
      const n = Date.now();
      return await io(async (s) => (s > 0 && await so(200 * Math.pow(2, s - 1)), this._debug(r, "refreshing attempt", s), await C(this.fetch, "POST", `${this.url}/token?grant_type=refresh_token`, {
        body: { refresh_token: e },
        headers: this.headers,
        xform: oe
      })), (s, i) => {
        const a = 200 * Math.pow(2, s);
        return i && jt(i) && // retryable only if the request can be sent before the backoff overflows the tick duration
        Date.now() + a - n < Se;
      });
    } catch (n) {
      if (this._debug(r, "error", n), S(n))
        return this._returnResult({ data: { session: null, user: null }, error: n });
      throw n;
    } finally {
      this._debug(r, "end");
    }
  }
  _isValidSession(e) {
    return typeof e == "object" && e !== null && "access_token" in e && "refresh_token" in e && "expires_at" in e;
  }
  async _handleProviderSignIn(e, r) {
    const { url: n, flowId: s } = await this._getUrlForProvider(`${this.url}/authorize`, e, {
      redirectTo: r.redirectTo,
      scopes: r.scopes,
      queryParams: r.queryParams
    });
    return this._debug("#_handleProviderSignIn()", "provider", e, "options", r, "url", n), J() && !r.skipBrowserRedirect && window.location.assign(n), { data: { provider: e, url: n, flowId: s }, error: null };
  }
  /**
   * Recovers the session from LocalStorage and refreshes the token
   * Note: this method is async to accommodate for AsyncStorage e.g. in React native.
   */
  async _recoverAndRefresh() {
    var e, r;
    const n = "#_recoverAndRefresh()";
    this._debug(n, "begin");
    try {
      const s = await X(this.storage, this.storageKey);
      if (s && this.userStorage) {
        let a = await X(this.userStorage, this.storageKey + "-user");
        !this.storage.isServer && Object.is(this.storage, this.userStorage) && !a && (a = { user: s.user }, await Ee(this.userStorage, this.storageKey + "-user", a)), s.user = (e = a == null ? void 0 : a.user) !== null && e !== void 0 ? e : ir();
      } else if (s && !s.user && !s.user) {
        const a = await X(this.storage, this.storageKey + "-user");
        a && (a != null && a.user) ? (s.user = a.user, await ee(this.storage, this.storageKey + "-user"), await Ee(this.storage, this.storageKey, s)) : s.user = ir();
      }
      if (this._debug(n, "session from storage", s), !this._isValidSession(s)) {
        this._debug(n, "session is not valid"), s !== null && await this._removeSession();
        return;
      }
      const i = ((r = s.expires_at) !== null && r !== void 0 ? r : 1 / 0) * 1e3 - Date.now() < sr;
      if (this._debug(n, `session has${i ? "" : " not"} expired with margin of ${sr}s`), i) {
        if (this.autoRefreshToken && s.refresh_token) {
          const { error: a } = await this._callRefreshToken(s.refresh_token);
          a && (fn(a) ? this._debug(n, "refresh discarded by commit guard", a) : this._debug(n, "refresh failed", a));
        }
      } else if (s.user && s.user.__isUserNotAvailableProxy === !0)
        try {
          const { data: a, error: l } = await this._getUser(s.access_token);
          !l && (a != null && a.user) ? (s.user = a.user, await this._saveSession(s), await this._notifyAllSubscribers("SIGNED_IN", s)) : this._debug(n, "could not get user data, skipping SIGNED_IN notification");
        } catch (a) {
          console.error("Error getting user data:", a), this._debug(n, "error getting user data, skipping SIGNED_IN notification", a);
        }
      else
        await this._notifyAllSubscribers("SIGNED_IN", s);
    } catch (s) {
      this._debug(n, "error", s), jt(s) ? console.warn(s) : console.error(s);
      return;
    } finally {
      this._debug(n, "end");
    }
  }
  async _callRefreshToken(e) {
    var r, n;
    if (!e)
      throw new K();
    if (this.refreshingDeferred)
      return this.refreshingDeferred.promise;
    if (this.lastRefreshFailure && this.lastRefreshFailure.refreshToken === e && Date.now() < this.lastRefreshFailure.expiresAt)
      return this._debug("#_callRefreshToken()", "returning cached failure (cooldown active)"), this.lastRefreshFailure.result;
    const s = "#_callRefreshToken()";
    this._debug(s, "begin");
    try {
      this.refreshingDeferred = new Xt(), this.refreshingDeferred.promise.then(void 0, () => {
      });
      const i = await X(this.storage, this.storageKey), { data: a, error: l } = await this._refreshAccessToken(e);
      if (l)
        throw l;
      if (!a.session)
        throw new K();
      const o = await X(this.storage, this.storageKey);
      if (i !== null && (o === null || o.refresh_token !== i.refresh_token)) {
        this._debug(s, "commit guard: storage changed since refresh started, discarding rotated tokens", {
          // Presence indicators only — never log refresh token fragments,
          // even partial. Logs may be forwarded to third-party services.
          startedWith: "present",
          nowHolds: o ? "replaced" : "cleared"
        });
        const f = {
          data: null,
          error: new dn()
        };
        return this.refreshingDeferred.resolve(f), f;
      }
      const u = this._sessionRemovalEpoch;
      if (await this._saveSession(a.session), this._sessionRemovalEpoch !== u) {
        this._debug(s, "commit guard (post-save): _removeSession ran during _saveSession, undoing write"), await ee(this.storage, this.storageKey), this.userStorage && await ee(this.userStorage, this.storageKey + "-user");
        const f = {
          data: null,
          error: new dn()
        };
        return this.refreshingDeferred.resolve(f), f;
      }
      await this._notifyAllSubscribers("TOKEN_REFRESHED", a.session);
      const h = { data: a.session, error: null };
      return this.lastRefreshFailure = null, this.refreshingDeferred.resolve(h), h;
    } catch (i) {
      if (this._debug(s, "error", i), S(i)) {
        const a = { data: null, error: i };
        if (!jt(i)) {
          const l = await X(this.storage, this.storageKey);
          !!(l != null && l.expires_at && l.expires_at * 1e3 > Date.now()) ? this._debug(s, "proactive refresh failed, access token still valid — preserving session") : await this._removeSession();
        }
        return this.lastRefreshFailure = {
          refreshToken: e,
          result: a,
          expiresAt: Date.now() + Ma
        }, (r = this.refreshingDeferred) === null || r === void 0 || r.resolve(a), a;
      }
      throw (n = this.refreshingDeferred) === null || n === void 0 || n.reject(i), i;
    } finally {
      this.refreshingDeferred = null, this._debug(s, "end");
    }
  }
  async _notifyAllSubscribers(e, r, n = !0) {
    if (this._pendingInitNotifications !== null && n) {
      this._pendingInitNotifications.push({ event: e, session: r, broadcast: n });
      return;
    }
    const s = `#_notifyAllSubscribers(${e})`;
    this._debug(s, "begin", r, `broadcast = ${n}`);
    try {
      this.broadcastChannel && n && this.broadcastChannel.postMessage({ event: e, session: r });
      const i = [], a = Array.from(this.stateChangeEmitters.values()).map(async (l) => {
        try {
          await l.callback(e, r);
        } catch (o) {
          i.push(o);
        }
      });
      if (await Promise.all(a), i.length > 0) {
        for (let l = 0; l < i.length; l += 1)
          console.error(i[l]);
        throw i[0];
      }
    } finally {
      this._debug(s, "end");
    }
  }
  /**
   * set currentSession and currentUser
   * process to _startAutoRefreshToken if possible
   */
  async _saveSession(e) {
    this._debug("#_saveSession()", e), this.suppressGetSessionWarning = !0;
    const r = Object.assign({}, e), n = r.user && r.user.__isUserNotAvailableProxy === !0;
    if (this.userStorage) {
      !n && r.user && await Ee(this.userStorage, this.storageKey + "-user", {
        user: r.user
      });
      const s = Object.assign({}, r);
      delete s.user;
      const i = vn(s);
      await Ee(this.storage, this.storageKey, i);
    } else {
      const s = vn(r);
      await Ee(this.storage, this.storageKey, s);
    }
  }
  async _removeSession() {
    this._sessionRemovalEpoch += 1, this._debug("#_removeSession()"), this.lastRefreshFailure = null, this.suppressGetSessionWarning = !1, await ee(this.storage, this.storageKey), await po(this.storage, this.storageKey), await ee(this.storage, this.storageKey + "-user"), this.userStorage && await ee(this.userStorage, this.storageKey + "-user"), await this._notifyAllSubscribers("SIGNED_OUT", null);
  }
  /**
   * Removes any registered visibilitychange callback.
   *
   * {@link GoTrueClient.startAutoRefresh}
   * {@link GoTrueClient.stopAutoRefresh}
   */
  _removeVisibilityChangedCallback() {
    this._debug("#_removeVisibilityChangedCallback()");
    const e = this.visibilityChangedCallback;
    this.visibilityChangedCallback = null;
    try {
      e && J() && (window != null && window.removeEventListener) && window.removeEventListener("visibilitychange", e);
    } catch (r) {
      console.error("removing visibilitychange callback failed", r);
    }
  }
  /**
   * This is the private implementation of {@link GoTrueClient.startAutoRefresh}. Use this
   * within the library.
   */
  async _startAutoRefresh() {
    await this._stopAutoRefresh(), this._debug("#_startAutoRefresh()");
    const e = setInterval(() => this._autoRefreshTokenTick(), Se);
    this.autoRefreshTicker = e, e && typeof e == "object" && typeof e.unref == "function" ? e.unref() : typeof Deno < "u" && typeof Deno.unrefTimer == "function" && Deno.unrefTimer(e);
    const r = setTimeout(async () => {
      await this.initializePromise, await this._autoRefreshTokenTick();
    }, 0);
    this.autoRefreshTickTimeout = r, r && typeof r == "object" && typeof r.unref == "function" ? r.unref() : typeof Deno < "u" && typeof Deno.unrefTimer == "function" && Deno.unrefTimer(r);
  }
  /**
   * This is the private implementation of {@link GoTrueClient.stopAutoRefresh}. Use this
   * within the library.
   */
  async _stopAutoRefresh() {
    this._debug("#_stopAutoRefresh()");
    const e = this.autoRefreshTicker;
    this.autoRefreshTicker = null, e && clearInterval(e);
    const r = this.autoRefreshTickTimeout;
    this.autoRefreshTickTimeout = null, r && clearTimeout(r);
  }
  /**
   * Starts an auto-refresh process in the background. The session is checked
   * every few seconds. Close to the time of expiration a process is started to
   * refresh the session. If refreshing fails it will be retried for as long as
   * necessary.
   *
   * If you set the {@link GoTrueClientOptions#autoRefreshToken} you don't need
   * to call this function, it will be called for you.
   *
   * On browsers the refresh process works only when the tab/window is in the
   * foreground to conserve resources as well as prevent race conditions and
   * flooding auth with requests. If you call this method any managed
   * visibility change callback will be removed and you must manage visibility
   * changes on your own.
   *
   * On non-browser platforms the refresh process works *continuously* in the
   * background, which may not be desirable. You should hook into your
   * platform's foreground indication mechanism and call these methods
   * appropriately to conserve resources.
   *
   * {@link GoTrueClient.stopAutoRefresh}
   *
   * @category Auth
   *
   * @remarks
   * - Only useful in non-browser environments such as React Native or Electron.
   * - The Supabase Auth library automatically starts and stops proactively refreshing the session when a tab is focused or not.
   * - On non-browser platforms, such as mobile or desktop apps built with web technologies, the library is not able to effectively determine whether the application is _focused_ or not.
   * - To give this hint to the application, you should be calling this method when the app is in focus and calling `supabase.auth.stopAutoRefresh()` when it's out of focus.
   *
   * @example Start and stop auto refresh in React Native
   * ```js
   * import { AppState } from 'react-native'
   *
   * // make sure you register this only once!
   * AppState.addEventListener('change', (state) => {
   *   if (state === 'active') {
   *     supabase.auth.startAutoRefresh()
   *   } else {
   *     supabase.auth.stopAutoRefresh()
   *   }
   * })
   * ```
   */
  async startAutoRefresh() {
    this._removeVisibilityChangedCallback(), await this._startAutoRefresh();
  }
  /**
   * Stops an active auto refresh process running in the background (if any).
   *
   * If you call this method any managed visibility change callback will be
   * removed and you must manage visibility changes on your own.
   *
   * See {@link GoTrueClient.startAutoRefresh} for more details.
   *
   * @category Auth
   *
   * @remarks
   * - Only useful in non-browser environments such as React Native or Electron.
   * - The Supabase Auth library automatically starts and stops proactively refreshing the session when a tab is focused or not.
   * - On non-browser platforms, such as mobile or desktop apps built with web technologies, the library is not able to effectively determine whether the application is _focused_ or not.
   * - When your application goes in the background or out of focus, call this method to stop the proactive refreshing of the session.
   *
   * @example Start and stop auto refresh in React Native
   * ```js
   * import { AppState } from 'react-native'
   *
   * // make sure you register this only once!
   * AppState.addEventListener('change', (state) => {
   *   if (state === 'active') {
   *     supabase.auth.startAutoRefresh()
   *   } else {
   *     supabase.auth.stopAutoRefresh()
   *   }
   * })
   * ```
   */
  async stopAutoRefresh() {
    this._removeVisibilityChangedCallback(), await this._stopAutoRefresh();
  }
  /**
   * Tears down the client's background work: stops the auto-refresh interval,
   * removes the `visibilitychange` listener, closes the cross-tab
   * `BroadcastChannel`, and clears registered `onAuthStateChange` subscribers.
   *
   * Call this from cleanup hooks when the client is being replaced before
   * its JS realm is destroyed. React Strict Mode and HMR are the common
   * cases. Any in-flight `fetch` calls continue to completion and may still
   * write to storage; dispose doesn't abort them or erase storage.
   *
   * Lifecycle caveat: because in-flight refreshes are not aborted, a
   * disposed instance can still persist a rotated session to storage after
   * `dispose()` returns. A subsequent `createClient` against the same
   * `storageKey` will pick up that session on its next read. If you need
   * strict isolation between client lifecycles, await any pending auth
   * operation before calling `dispose()` (or change the `storageKey` for
   * the replacement client).
   *
   * Safe to call repeatedly.
   *
   * @category Auth
   *
   * @example Cleanup on React unmount
   * ```ts
   * useEffect(() => {
   *   const client = createClient(...)
   *   return () => { client.auth.dispose() }
   * }, [])
   * ```
   */
  async dispose() {
    var e;
    this._removeVisibilityChangedCallback(), await this._stopAutoRefresh(), (e = this.broadcastChannel) === null || e === void 0 || e.close(), this.broadcastChannel = null, this.stateChangeEmitters.clear();
  }
  /**
   * Runs the auto refresh token tick.
   */
  async _autoRefreshTokenTick() {
    if (this._debug("#_autoRefreshTokenTick()", "begin"), this.lock != null) {
      try {
        await this._acquireLock(0, async () => {
          try {
            const e = Date.now();
            try {
              return await this._useSession(async (r) => {
                const { data: { session: n } } = r;
                if (!n || !n.refresh_token || !n.expires_at) {
                  this._debug("#_autoRefreshTokenTick()", "no session");
                  return;
                }
                const s = Math.floor((n.expires_at * 1e3 - e) / Se);
                this._debug("#_autoRefreshTokenTick()", `access token expires in ${s} ticks, a tick lasts ${Se}ms, refresh threshold is ${ut} ticks`), s <= ut && await this._callRefreshToken(n.refresh_token);
              });
            } catch (r) {
              console.error("Auto refresh tick failed with error. This is likely a transient error.", r);
            }
          } finally {
            this._debug("#_autoRefreshTokenTick()", "end");
          }
        });
      } catch (e) {
        if (e instanceof Po)
          this._debug("auto refresh token tick lock not available");
        else
          throw e;
      }
      return;
    }
    if (this.refreshingDeferred !== null) {
      this._debug("#_autoRefreshTokenTick()", "refresh already in flight, skipping");
      return;
    }
    try {
      const e = Date.now();
      try {
        await this._useSession(async (r) => {
          const { data: { session: n } } = r;
          if (!n || !n.refresh_token || !n.expires_at) {
            this._debug("#_autoRefreshTokenTick()", "no session");
            return;
          }
          const s = Math.floor((n.expires_at * 1e3 - e) / Se);
          this._debug("#_autoRefreshTokenTick()", `access token expires in ${s} ticks, a tick lasts ${Se}ms, refresh threshold is ${ut} ticks`), s <= ut && await this._callRefreshToken(n.refresh_token);
        });
      } catch (r) {
        console.error("Auto refresh tick failed with error. This is likely a transient error.", r);
      }
    } finally {
      this._debug("#_autoRefreshTokenTick()", "end");
    }
  }
  /**
   * Registers callbacks on the browser / platform, which in-turn run
   * algorithms when the browser window/tab are in foreground. On non-browser
   * platforms it assumes always foreground.
   */
  async _handleVisibilityChange() {
    if (this._debug("#_handleVisibilityChange()"), !J() || !(window != null && window.addEventListener))
      return this.autoRefreshToken && this.startAutoRefresh(), !1;
    try {
      this.visibilityChangedCallback = async () => {
        try {
          await this._onVisibilityChanged(!1);
        } catch (e) {
          this._debug("#visibilityChangedCallback", "error", e);
        }
      }, window == null || window.addEventListener("visibilitychange", this.visibilityChangedCallback), await this._onVisibilityChanged(!0);
    } catch (e) {
      console.error("_handleVisibilityChange", e);
    }
  }
  /**
   * Callback registered with `window.addEventListener('visibilitychange')`.
   */
  async _onVisibilityChanged(e) {
    const r = `#_onVisibilityChanged(${e})`;
    if (this._debug(r, "visibilityState", document.visibilityState), document.visibilityState === "visible") {
      if (this.autoRefreshToken && this._startAutoRefresh(), !e)
        if (await this.initializePromise, this.lock != null)
          await this._acquireLock(this.lockAcquireTimeout, async () => {
            if (document.visibilityState !== "visible") {
              this._debug(r, "acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting");
              return;
            }
            await this._recoverAndRefresh();
          });
        else {
          if (document.visibilityState !== "visible") {
            this._debug(r, "visibilityState is no longer visible, skipping recovery");
            return;
          }
          await this._recoverAndRefresh();
        }
    } else document.visibilityState === "hidden" && this.autoRefreshToken && this._stopAutoRefresh();
  }
  /**
   * Generates the relevant login URL for a third-party provider.
   * @param options.redirectTo A URL or mobile address to send the user to after they are confirmed.
   * @param options.scopes A space-separated list of scopes granted to the OAuth application.
   * @param options.queryParams An object of key-value pairs containing query parameters granted to the OAuth application.
   */
  async _getUrlForProvider(e, r, n) {
    let s = n == null ? void 0 : n.redirectTo, i = null, a = null, l = null;
    this.flowType === "pkce" && ([i, a, l] = await this._getCodeChallengeAndMethod(), s = this._maybeAppendFlowIdToRedirect(s, l));
    const o = [`provider=${encodeURIComponent(r)}`];
    if (s && o.push(`redirect_to=${encodeURIComponent(s)}`), n != null && n.scopes && o.push(`scopes=${encodeURIComponent(n.scopes)}`), i != null && a != null) {
      const c = new URLSearchParams({
        code_challenge: `${encodeURIComponent(i)}`,
        code_challenge_method: `${encodeURIComponent(a)}`
      });
      o.push(c.toString());
    }
    if (n != null && n.queryParams) {
      const c = new URLSearchParams(n.queryParams);
      o.push(c.toString());
    }
    return n != null && n.skipBrowserRedirect && o.push(`skip_http_redirect=${n.skipBrowserRedirect}`), { url: `${e}?${o.join("&")}`, flowId: l };
  }
  /**
   * Appends the reserved flow id parameter to a redirect URL so the callback
   * can be matched to the verifier stored for its flow. Opt-in via
   * `experimental.appendPkceFlowIdToRedirects`: redirect URLs are validated
   * against the project's allow list including the query string, so an extra
   * parameter can stop exact (non-wildcard) entries from matching.
   */
  _maybeAppendFlowIdToRedirect(e, r) {
    return !e || !r || !this.experimental.appendPkceFlowIdToRedirects ? e ?? void 0 : mo(e, r);
  }
  /**
   * Generates and stores a PKCE challenge/verifier pair for a new flow,
   * logging any pending verifier the bounded slot ring evicts.
   */
  async _getCodeChallengeAndMethod(e = !1) {
    return go(this.storage, this.storageKey, e, (r) => this._debug("#_getCodeChallengeAndMethod()", "evicted oldest pending PKCE verifier slot", r));
  }
  async _unenroll(e) {
    try {
      return await this._useSession(async (r) => {
        var n;
        const { data: s, error: i } = r;
        return i ? this._returnResult({ data: null, error: i }) : await C(this.fetch, "DELETE", `${this.url}/factors/${e.factorId}`, {
          headers: this.headers,
          jwt: (n = s == null ? void 0 : s.session) === null || n === void 0 ? void 0 : n.access_token
        });
      });
    } catch (r) {
      if (S(r))
        return this._returnResult({ data: null, error: r });
      throw r;
    }
  }
  async _enroll(e) {
    try {
      return await this._useSession(async (r) => {
        var n, s;
        const { data: i, error: a } = r;
        if (a)
          return this._returnResult({ data: null, error: a });
        const l = Object.assign({ friendly_name: e.friendlyName, factor_type: e.factorType }, e.factorType === "phone" ? { phone: e.phone } : e.factorType === "totp" ? { issuer: e.issuer } : {}), { data: o, error: c } = await C(this.fetch, "POST", `${this.url}/factors`, {
          body: l,
          headers: this.headers,
          jwt: (n = i == null ? void 0 : i.session) === null || n === void 0 ? void 0 : n.access_token
        });
        return c ? this._returnResult({ data: null, error: c }) : (e.factorType === "totp" && o.type === "totp" && (!((s = o == null ? void 0 : o.totp) === null || s === void 0) && s.qr_code) && (o.totp.qr_code = `data:image/svg+xml;utf-8,${o.totp.qr_code}`), this._returnResult({ data: o, error: null }));
      });
    } catch (r) {
      if (S(r))
        return this._returnResult({ data: null, error: r });
      throw r;
    }
  }
  async _verify(e) {
    const r = async () => {
      try {
        return await this._useSession(async (n) => {
          var s;
          const { data: i, error: a } = n;
          if (a)
            return this._returnResult({ data: null, error: a });
          const l = Object.assign({ challenge_id: e.challengeId }, "webauthn" in e ? {
            webauthn: Object.assign(Object.assign({}, e.webauthn), { credential_response: e.webauthn.type === "create" ? An(e.webauthn.credential_response) : Rn(e.webauthn.credential_response) })
          } : { code: e.code }), { data: o, error: c } = await C(this.fetch, "POST", `${this.url}/factors/${e.factorId}/verify`, {
            body: l,
            headers: this.headers,
            jwt: (s = i == null ? void 0 : i.session) === null || s === void 0 ? void 0 : s.access_token
          });
          return c ? this._returnResult({ data: null, error: c }) : (await this._saveSession(Object.assign({ expires_at: Math.round(Date.now() / 1e3) + o.expires_in }, o)), await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED", o), this._returnResult({ data: o, error: c }));
        });
      } catch (n) {
        if (S(n))
          return this._returnResult({ data: null, error: n });
        throw n;
      }
    };
    return this.lock != null ? this._acquireLock(this.lockAcquireTimeout, r) : r();
  }
  async _challenge(e) {
    const r = async () => {
      try {
        return await this._useSession(async (n) => {
          var s;
          const { data: i, error: a } = n;
          if (a)
            return this._returnResult({ data: null, error: a });
          const l = await C(this.fetch, "POST", `${this.url}/factors/${e.factorId}/challenge`, {
            body: e,
            headers: this.headers,
            jwt: (s = i == null ? void 0 : i.session) === null || s === void 0 ? void 0 : s.access_token
          });
          if (l.error)
            return l;
          const { data: o } = l;
          if (o.type !== "webauthn")
            return { data: o, error: null };
          switch (o.webauthn.type) {
            case "create":
              return {
                data: Object.assign(Object.assign({}, o), { webauthn: Object.assign(Object.assign({}, o.webauthn), { credential_options: Object.assign(Object.assign({}, o.webauthn.credential_options), { publicKey: Tn(o.webauthn.credential_options.publicKey) }) }) }),
                error: null
              };
            case "request":
              return {
                data: Object.assign(Object.assign({}, o), { webauthn: Object.assign(Object.assign({}, o.webauthn), { credential_options: Object.assign(Object.assign({}, o.webauthn.credential_options), { publicKey: Cn(o.webauthn.credential_options.publicKey) }) }) }),
                error: null
              };
          }
        });
      } catch (n) {
        if (S(n))
          return this._returnResult({ data: null, error: n });
        throw n;
      }
    };
    return this.lock != null ? this._acquireLock(this.lockAcquireTimeout, r) : r();
  }
  /**
   * {@link GoTrueMFAApi#challengeAndVerify}
   */
  async _challengeAndVerify(e) {
    const { data: r, error: n } = await this._challenge({
      factorId: e.factorId
    });
    return n ? this._returnResult({ data: null, error: n }) : await this._verify({
      factorId: e.factorId,
      challengeId: r.id,
      code: e.code
    });
  }
  /**
   * {@link GoTrueMFAApi#listFactors}
   */
  async _listFactors() {
    var e;
    const { data: { user: r }, error: n } = await this.getUser();
    if (n)
      return { data: null, error: n };
    const s = {
      all: [],
      phone: [],
      totp: [],
      webauthn: [],
      recovery_code: []
    };
    for (const i of (e = r == null ? void 0 : r.factors) !== null && e !== void 0 ? e : [])
      s.all.push(i), i.status === "verified" && i.factor_type in s && Array.isArray(s[i.factor_type]) && s[i.factor_type].push(i);
    return {
      data: s,
      error: null
    };
  }
  /**
   * {@link GoTrueMFAApi#getAuthenticatorAssuranceLevel}
   */
  async _getAuthenticatorAssuranceLevel(e) {
    var r, n, s, i;
    if (e)
      try {
        const { payload: d } = Nt(e);
        let m = null;
        d.aal && (m = d.aal);
        let b = m;
        const { data: { user: _ }, error: T } = await this.getUser(e);
        if (T)
          return this._returnResult({ data: null, error: T });
        ((n = (r = _ == null ? void 0 : _.factors) === null || r === void 0 ? void 0 : r.filter(($) => $.status === "verified")) !== null && n !== void 0 ? n : []).length > 0 && (b = "aal2");
        const E = d.amr || [];
        return { data: { currentLevel: m, nextLevel: b, currentAuthenticationMethods: E }, error: null };
      } catch (d) {
        if (S(d))
          return this._returnResult({ data: null, error: d });
        throw d;
      }
    const { data: { session: a }, error: l } = await this.getSession();
    if (l)
      return this._returnResult({ data: null, error: l });
    if (!a)
      return {
        data: { currentLevel: null, nextLevel: null, currentAuthenticationMethods: [] },
        error: null
      };
    const { payload: o } = Nt(a.access_token);
    let c = null;
    o.aal && (c = o.aal);
    let u = c;
    ((i = (s = a.user.factors) === null || s === void 0 ? void 0 : s.filter((d) => d.status === "verified")) !== null && i !== void 0 ? i : []).length > 0 && (u = "aal2");
    const f = o.amr || [];
    return { data: { currentLevel: c, nextLevel: u, currentAuthenticationMethods: f }, error: null };
  }
  /**
   * {@link AuthMFARecoveryCodesApi#getStatus}
   */
  async _getRecoveryCodesStatus() {
    ot(this.experimental);
    try {
      return await this._useSession(async (e) => {
        var r;
        const { data: n, error: s } = e;
        if (s)
          return this._returnResult({ data: null, error: s });
        const { data: i, error: a } = await C(this.fetch, "GET", `${this.url}/factors/recovery-codes`, {
          headers: this.headers,
          jwt: (r = n == null ? void 0 : n.session) === null || r === void 0 ? void 0 : r.access_token
        });
        return a ? this._returnResult({ data: null, error: a }) : this._returnResult({ data: i, error: null });
      });
    } catch (e) {
      if (S(e))
        return this._returnResult({ data: null, error: e });
      throw e;
    }
  }
  /**
   * {@link AuthMFARecoveryCodesApi#generate}
   */
  async _generateRecoveryCodes(e) {
    ot(this.experimental);
    try {
      return await this._useSession(async (r) => {
        var n;
        const { data: s, error: i } = r;
        if (i)
          return this._returnResult({ data: null, error: i });
        const { data: a, error: l } = await C(this.fetch, "POST", `${this.url}/factors/recovery-codes`, {
          // The body is optional server-side; only send one when a name was given.
          body: e != null && e.friendlyName ? { friendly_name: e.friendlyName } : void 0,
          headers: this.headers,
          jwt: (n = s == null ? void 0 : s.session) === null || n === void 0 ? void 0 : n.access_token
        });
        return l ? this._returnResult({ data: null, error: l }) : this._returnResult({ data: a, error: null });
      });
    } catch (r) {
      if (S(r))
        return this._returnResult({ data: null, error: r });
      throw r;
    }
  }
  /**
   * {@link AuthMFARecoveryCodesApi#verify}
   */
  async _verifyRecoveryCode(e) {
    ot(this.experimental);
    const r = async () => {
      try {
        return await this._useSession(async (n) => {
          var s;
          const { data: i, error: a } = n;
          if (a)
            return this._returnResult({ data: null, error: a });
          const { data: l, error: o } = await C(this.fetch, "POST", `${this.url}/factors/recovery-codes/verify`, {
            body: { code: e.code },
            headers: this.headers,
            jwt: (s = i == null ? void 0 : i.session) === null || s === void 0 ? void 0 : s.access_token
          });
          if (o)
            return this._returnResult({ data: null, error: o });
          const c = Object.assign({ expires_at: Es(l.expires_in) }, l);
          return await this._saveSession(c), await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED", c), this._returnResult({ data: l, error: null });
        });
      } catch (n) {
        if (S(n))
          return this._returnResult({ data: null, error: n });
        throw n;
      }
    };
    return this.lock != null ? this._acquireLock(this.lockAcquireTimeout, r) : r();
  }
  /**
   * {@link AuthMFARecoveryCodesApi#regenerate}
   */
  async _regenerateRecoveryCodes() {
    ot(this.experimental);
    try {
      return await this._useSession(async (e) => {
        var r;
        const { data: n, error: s } = e;
        if (s)
          return this._returnResult({ data: null, error: s });
        const { data: i, error: a } = await C(this.fetch, "POST", `${this.url}/factors/recovery-codes/regenerate`, {
          headers: this.headers,
          jwt: (r = n == null ? void 0 : n.session) === null || r === void 0 ? void 0 : r.access_token
        });
        return a ? this._returnResult({ data: null, error: a }) : this._returnResult({ data: i, error: null });
      });
    } catch (e) {
      if (S(e))
        return this._returnResult({ data: null, error: e });
      throw e;
    }
  }
  /**
   * {@link AuthMFARecoveryCodesApi#unenroll}
   */
  async _unenrollRecoveryCodes() {
    ot(this.experimental);
    try {
      return await this._useSession(async (e) => {
        var r;
        const { data: n, error: s } = e;
        if (s)
          return this._returnResult({ data: null, error: s });
        const { data: i, error: a } = await C(this.fetch, "DELETE", `${this.url}/factors/recovery-codes`, {
          headers: this.headers,
          jwt: (r = n == null ? void 0 : n.session) === null || r === void 0 ? void 0 : r.access_token
        });
        return a ? this._returnResult({ data: null, error: a }) : this._returnResult({ data: i, error: null });
      });
    } catch (e) {
      if (S(e))
        return this._returnResult({ data: null, error: e });
      throw e;
    }
  }
  /**
   * Retrieves details about an OAuth authorization request.
   * Only relevant when the OAuth 2.1 server is enabled in Supabase Auth.
   *
   * Returns authorization details including client info, scopes, and user information.
   * If the response includes only a redirect_url field, it means consent was already given - the caller
   * should handle the redirect manually if needed.
   */
  async _getAuthorizationDetails(e) {
    try {
      return await this._useSession(async (r) => {
        const { data: { session: n }, error: s } = r;
        return s ? this._returnResult({ data: null, error: s }) : n ? await C(this.fetch, "GET", `${this.url}/oauth/authorizations/${e}`, {
          headers: this.headers,
          jwt: n.access_token,
          xform: (i) => ({ data: i, error: null })
        }) : this._returnResult({ data: null, error: new K() });
      });
    } catch (r) {
      if (S(r))
        return this._returnResult({ data: null, error: r });
      throw r;
    }
  }
  /**
   * Approves an OAuth authorization request.
   * Only relevant when the OAuth 2.1 server is enabled in Supabase Auth.
   */
  async _approveAuthorization(e, r) {
    try {
      return await this._useSession(async (n) => {
        const { data: { session: s }, error: i } = n;
        if (i)
          return this._returnResult({ data: null, error: i });
        if (!s)
          return this._returnResult({ data: null, error: new K() });
        const a = await C(this.fetch, "POST", `${this.url}/oauth/authorizations/${e}/consent`, {
          headers: this.headers,
          jwt: s.access_token,
          body: { action: "approve" },
          xform: (l) => ({ data: l, error: null })
        });
        return a.data && a.data.redirect_url && J() && !(r != null && r.skipBrowserRedirect) && window.location.assign(a.data.redirect_url), a;
      });
    } catch (n) {
      if (S(n))
        return this._returnResult({ data: null, error: n });
      throw n;
    }
  }
  /**
   * Denies an OAuth authorization request.
   * Only relevant when the OAuth 2.1 server is enabled in Supabase Auth.
   */
  async _denyAuthorization(e, r) {
    try {
      return await this._useSession(async (n) => {
        const { data: { session: s }, error: i } = n;
        if (i)
          return this._returnResult({ data: null, error: i });
        if (!s)
          return this._returnResult({ data: null, error: new K() });
        const a = await C(this.fetch, "POST", `${this.url}/oauth/authorizations/${e}/consent`, {
          headers: this.headers,
          jwt: s.access_token,
          body: { action: "deny" },
          xform: (l) => ({ data: l, error: null })
        });
        return a.data && a.data.redirect_url && J() && !(r != null && r.skipBrowserRedirect) && window.location.assign(a.data.redirect_url), a;
      });
    } catch (n) {
      if (S(n))
        return this._returnResult({ data: null, error: n });
      throw n;
    }
  }
  /**
   * Lists all OAuth grants that the authenticated user has authorized.
   * Only relevant when the OAuth 2.1 server is enabled in Supabase Auth.
   */
  async _listOAuthGrants() {
    try {
      return await this._useSession(async (e) => {
        const { data: { session: r }, error: n } = e;
        return n ? this._returnResult({ data: null, error: n }) : r ? await C(this.fetch, "GET", `${this.url}/user/oauth/grants`, {
          headers: this.headers,
          jwt: r.access_token,
          xform: (s) => ({ data: s, error: null })
        }) : this._returnResult({ data: null, error: new K() });
      });
    } catch (e) {
      if (S(e))
        return this._returnResult({ data: null, error: e });
      throw e;
    }
  }
  /**
   * Revokes a user's OAuth grant for a specific client.
   * Only relevant when the OAuth 2.1 server is enabled in Supabase Auth.
   */
  async _revokeOAuthGrant(e) {
    try {
      return await this._useSession(async (r) => {
        const { data: { session: n }, error: s } = r;
        return s ? this._returnResult({ data: null, error: s }) : n ? (await C(this.fetch, "DELETE", `${this.url}/user/oauth/grants`, {
          headers: this.headers,
          jwt: n.access_token,
          query: { client_id: e.clientId },
          noResolveJson: !0
        }), { data: {}, error: null }) : this._returnResult({ data: null, error: new K() });
      });
    } catch (r) {
      if (S(r))
        return this._returnResult({ data: null, error: r });
      throw r;
    }
  }
  async fetchJwk(e, r = { keys: [] }) {
    let n = r.keys.find((l) => l.kid === e);
    if (n)
      return n;
    const s = Date.now();
    if (n = this.jwks.keys.find((l) => l.kid === e), n && this.jwks_cached_at + Ka > s)
      return n;
    const { data: i, error: a } = await C(this.fetch, "GET", `${this.url}/.well-known/jwks.json`, {
      headers: this.headers
    });
    if (a)
      throw a;
    return !i.keys || i.keys.length === 0 || (this.jwks = i, this.jwks_cached_at = s, n = i.keys.find((l) => l.kid === e), !n) ? null : n;
  }
  /**
   * Extracts the JWT claims present in the access token by first verifying the
   * JWT against the server's JSON Web Key Set endpoint
   * `/.well-known/jwks.json` which is often cached, resulting in significantly
   * faster responses. Prefer this method over {@link GoTrueClient.getUser} which always
   * sends a request to the Auth server for each JWT.
   *
   * If the project is not using an asymmetric JWT signing key (like ECC or
   * RSA) it always sends a request to the Auth server (similar to
   * {@link GoTrueClient.getUser}) to verify the JWT.
   *
   * @param jwt An optional specific JWT you wish to verify, not the one you
   *            can obtain from {@link GoTrueClient.getSession}.
   * @param options Various additional options that allow you to customize the
   *                behavior of this method.
   *
   * @category Auth
   *
   * @remarks
   * - Parses the user's [access token](/docs/guides/auth/sessions#access-token-jwt-claims) as a [JSON Web Token (JWT)](/docs/guides/auth/jwts) and returns its components if valid and not expired.
   * - If your project is using asymmetric JWT signing keys, then the verification is done locally usually without a network request using the [WebCrypto API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API).
   * - A network request is sent to your project's JWT signing key discovery endpoint `https://project-id.supabase.co/auth/v1/.well-known/jwks.json`, which is cached locally. If your environment is ephemeral, such as a Lambda function that is destroyed after every request, a network request will be sent for each new invocation. Supabase provides a network-edge cache providing fast responses for these situations.
   * - If the user's access token is about to expire when calling this function, the user's session will first be refreshed before validating the JWT.
   * - If your project is using a symmetric secret to sign the JWT, it always sends a request similar to `getUser()` to validate the JWT at the server before returning the decoded token. This is also used if the WebCrypto API is not available in the environment. Make sure you polyfill it in such situations.
   * - The returned claims can be customized per project using the [Custom Access Token Hook](/docs/guides/auth/auth-hooks/custom-access-token-hook).
   *
   * @example Get JWT claims, header and signature
   * ```js
   * const { data, error } = await supabase.auth.getClaims()
   * ```
   *
   * @exampleResponse Get JWT claims, header and signature
   * ```json
   * {
   *   "data": {
   *     "claims": {
   *       "aal": "aal1",
   *       "amr": [{
   *         "method": "email",
   *         "timestamp": 1715766000
   *       }],
   *       "app_metadata": {},
   *       "aud": "authenticated",
   *       "email": "example@email.com",
   *       "exp": 1715769600,
   *       "iat": 1715766000,
   *       "is_anonymous": false,
   *       "iss": "https://project-id.supabase.co/auth/v1",
   *       "phone": "+13334445555",
   *       "role": "authenticated",
   *       "session_id": "11111111-1111-1111-1111-111111111111",
   *       "sub": "11111111-1111-1111-1111-111111111111",
   *       "user_metadata": {}
   *     },
   *     "header": {
   *       "alg": "RS256",
   *       "typ": "JWT",
   *       "kid": "11111111-1111-1111-1111-111111111111"
   *     },
   *     "signature": [/** Uint8Array *\/],
   *   },
   *   "error": null
   * }
   * ```
   */
  async getClaims(e, r = {}) {
    try {
      let n = e;
      if (!n) {
        const { data: d, error: m } = await this.getSession();
        if (m || !d.session)
          return this._returnResult({ data: null, error: m });
        n = d.session.access_token;
      }
      const { header: s, payload: i, signature: a, raw: { header: l, payload: o } } = Nt(n);
      if (!(r != null && r.allowExpired))
        try {
          vo(i.exp);
        } catch (d) {
          throw new Ht(d instanceof Error ? d.message : "JWT validation failed");
        }
      const c = !s.alg || s.alg.startsWith("HS") || !s.kid || !("crypto" in globalThis && "subtle" in globalThis.crypto) ? null : await this.fetchJwk(s.kid, r != null && r.keys ? { keys: r.keys } : r == null ? void 0 : r.jwks);
      if (!c) {
        const { error: d } = await this.getUser(n);
        if (d)
          throw d;
        return {
          data: {
            claims: i,
            header: s,
            signature: a
          },
          error: null
        };
      }
      const u = _o(s.alg), h = await crypto.subtle.importKey("jwk", c, u, !0, [
        "verify"
      ]);
      if (!await crypto.subtle.verify(u, h, a, to(`${l}.${o}`)))
        throw new Ht("Invalid JWT signature");
      return {
        data: {
          claims: i,
          header: s,
          signature: a
        },
        error: null
      };
    } catch (n) {
      if (S(n))
        return this._returnResult({ data: null, error: n });
      throw n;
    }
  }
  // --- Passkey Methods ---
  /**
   * Sign in with a passkey. Handles the full WebAuthn ceremony:
   * 1. Fetches authentication challenge from server
   * 2. Prompts user via navigator.credentials.get()
   * 3. Verifies credential with server and creates session
   *
   * Pass `options.mediation: 'conditional'` to use WebAuthn Conditional UI
   * (passkey autofill) instead of the modal picker; the value is forwarded to
   * `navigator.credentials.get()` unchanged.
   *
   * The challenge fetched in step 1 expires after the server's
   * GOTRUE_WEBAUTHN_CHALLENGE_EXPIRY_DURATION (5 minutes by default). With
   * `mediation: 'conditional'` the autofill prompt can stay pending for longer
   * than that: the browser ceremony then still succeeds, but verification fails
   * with `error_code: "webauthn_challenge_expired"`. Recover by calling
   * `signInWithPasskey()` again. It fetches a fresh challenge and, unless you
   * passed your own `options.signal`, cancels the pending ceremony first, so
   * the browser never sees two concurrent WebAuthn requests; the earlier call
   * resolves with a `WebAuthnError` whose code is `ERROR_CEREMONY_ABORTED`. If
   * you pass your own `signal`, abort it before retrying.
   *
   * @category Auth
   *
   * @example Sign in with Conditional UI (passkey autofill)
   * ```js
   * // <input autocomplete="username webauthn" /> somewhere on the page
   * const { data, error } = await supabase.auth.signInWithPasskey({
   *   options: {
   *     mediation: 'conditional'
   *   }
   * });
   * ```
   */
  async signInWithPasskey(e) {
    var r, n, s, i;
    try {
      if (!qt())
        return this._returnResult({
          data: null,
          error: new de("Browser does not support WebAuthn", null)
        });
      const { data: a, error: l } = await this._startPasskeyAuthentication({
        options: { captchaToken: (r = e == null ? void 0 : e.options) === null || r === void 0 ? void 0 : r.captchaToken }
      });
      if (l || !a)
        return this._returnResult({ data: null, error: l });
      const o = Cn(a.options), c = (s = (n = e == null ? void 0 : e.options) === null || n === void 0 ? void 0 : n.signal) !== null && s !== void 0 ? s : Ar.createNewAbortSignal(), { data: u, error: h } = await $s({
        publicKey: o,
        signal: c,
        mediation: (i = e == null ? void 0 : e.options) === null || i === void 0 ? void 0 : i.mediation
      });
      if (h || !u)
        return this._returnResult({
          data: null,
          error: h ?? new de("WebAuthn ceremony failed", null)
        });
      const f = Rn(u);
      return this._verifyPasskeyAuthentication({
        challengeId: a.challenge_id,
        credential: f
      });
    } catch (a) {
      if (S(a))
        return this._returnResult({ data: null, error: a });
      throw a;
    }
  }
  /**
   * Register a passkey for the current authenticated user. Handles the full WebAuthn ceremony:
   * 1. Fetches registration challenge from server
   * 2. Prompts user via navigator.credentials.create()
   * 3. Verifies credential with server
   *
   * Requires an active session.
   *
   * @category Auth
   */
  async registerPasskey(e) {
    var r, n;
    try {
      if (!qt())
        return this._returnResult({
          data: null,
          error: new de("Browser does not support WebAuthn", null)
        });
      const { data: s, error: i } = await this._startPasskeyRegistration();
      if (i || !s)
        return this._returnResult({ data: null, error: i });
      const a = Tn(s.options), l = (n = (r = e == null ? void 0 : e.options) === null || r === void 0 ? void 0 : r.signal) !== null && n !== void 0 ? n : Ar.createNewAbortSignal(), { data: o, error: c } = await Os({
        publicKey: a,
        signal: l
      });
      if (c || !o)
        return this._returnResult({
          data: null,
          error: c ?? new de("WebAuthn ceremony failed", null)
        });
      const u = An(o);
      return this._verifyPasskeyRegistration({
        challengeId: s.challenge_id,
        credential: u
      });
    } catch (s) {
      if (S(s))
        return this._returnResult({ data: null, error: s });
      throw s;
    }
  }
  /**
   * Start passkey registration for the current authenticated user.
   * Returns WebAuthn credential creation options to pass to navigator.credentials.create().
   */
  async _startPasskeyRegistration() {
    try {
      return await this._useSession(async (e) => {
        const { data: { session: r }, error: n } = e;
        if (n)
          return this._returnResult({ data: null, error: n });
        if (!r)
          return this._returnResult({ data: null, error: new K() });
        const { data: s, error: i } = await C(this.fetch, "POST", `${this.url}/passkeys/registration/options`, {
          headers: this.headers,
          jwt: r.access_token,
          body: {}
        });
        return i ? this._returnResult({ data: null, error: i }) : this._returnResult({ data: s, error: null });
      });
    } catch (e) {
      if (S(e))
        return this._returnResult({ data: null, error: e });
      throw e;
    }
  }
  /**
   * Verify passkey registration with the credential response.
   * The credentialResponse should be the serialized output of navigator.credentials.create().
   */
  async _verifyPasskeyRegistration(e) {
    try {
      return await this._useSession(async (r) => {
        const { data: { session: n }, error: s } = r;
        if (s)
          return this._returnResult({ data: null, error: s });
        if (!n)
          return this._returnResult({ data: null, error: new K() });
        const { data: i, error: a } = await C(this.fetch, "POST", `${this.url}/passkeys/registration/verify`, {
          headers: this.headers,
          jwt: n.access_token,
          body: {
            challenge_id: e.challengeId,
            credential: e.credential
          }
        });
        return a ? this._returnResult({ data: null, error: a }) : this._returnResult({ data: i, error: null });
      });
    } catch (r) {
      if (S(r))
        return this._returnResult({ data: null, error: r });
      throw r;
    }
  }
  /**
   * Start passkey authentication.
   * Returns WebAuthn credential request options to pass to navigator.credentials.get().
   */
  async _startPasskeyAuthentication(e) {
    var r;
    try {
      const { data: n, error: s } = await C(this.fetch, "POST", `${this.url}/passkeys/authentication/options`, {
        headers: this.headers,
        body: {
          gotrue_meta_security: { captcha_token: (r = e == null ? void 0 : e.options) === null || r === void 0 ? void 0 : r.captchaToken }
        }
      });
      return s ? this._returnResult({ data: null, error: s }) : this._returnResult({ data: n, error: null });
    } catch (n) {
      if (S(n))
        return this._returnResult({ data: null, error: n });
      throw n;
    }
  }
  /**
   * Verify passkey authentication and create a session.
   * The credential should be the serialized output of navigator.credentials.get().
   */
  async _verifyPasskeyAuthentication(e) {
    try {
      const { data: r, error: n } = await C(this.fetch, "POST", `${this.url}/passkeys/authentication/verify`, {
        headers: this.headers,
        body: {
          challenge_id: e.challengeId,
          credential: e.credential
        },
        xform: oe
      });
      return n ? this._returnResult({ data: null, error: n }) : (r.session && (await this._saveSession(r.session), await this._notifyAllSubscribers("SIGNED_IN", r.session)), this._returnResult({ data: r, error: null }));
    } catch (r) {
      if (S(r))
        return this._returnResult({ data: null, error: r });
      throw r;
    }
  }
  /**
   * List all passkeys for the current user.
   */
  async _listPasskeys() {
    try {
      return await this._useSession(async (e) => {
        const { data: { session: r }, error: n } = e;
        if (n)
          return this._returnResult({ data: null, error: n });
        if (!r)
          return this._returnResult({ data: null, error: new K() });
        const { data: s, error: i } = await C(this.fetch, "GET", `${this.url}/passkeys`, {
          headers: this.headers,
          jwt: r.access_token,
          xform: (a) => ({ data: a, error: null })
        });
        return i ? this._returnResult({ data: null, error: i }) : this._returnResult({ data: s, error: null });
      });
    } catch (e) {
      if (S(e))
        return this._returnResult({ data: null, error: e });
      throw e;
    }
  }
  /**
   * Update a passkey.
   */
  async _updatePasskey(e) {
    try {
      return await this._useSession(async (r) => {
        const { data: { session: n }, error: s } = r;
        if (s)
          return this._returnResult({ data: null, error: s });
        if (!n)
          return this._returnResult({ data: null, error: new K() });
        const { data: i, error: a } = await C(this.fetch, "PATCH", `${this.url}/passkeys/${e.passkeyId}`, {
          headers: this.headers,
          jwt: n.access_token,
          body: { friendly_name: e.friendlyName }
        });
        return a ? this._returnResult({ data: null, error: a }) : this._returnResult({ data: i, error: null });
      });
    } catch (r) {
      if (S(r))
        return this._returnResult({ data: null, error: r });
      throw r;
    }
  }
  /**
   * Delete a passkey.
   */
  async _deletePasskey(e) {
    try {
      return await this._useSession(async (r) => {
        const { data: { session: n }, error: s } = r;
        if (s)
          return this._returnResult({ data: null, error: s });
        if (!n)
          return this._returnResult({ data: null, error: new K() });
        const { error: i } = await C(this.fetch, "DELETE", `${this.url}/passkeys/${e.passkeyId}`, {
          headers: this.headers,
          jwt: n.access_token,
          noResolveJson: !0
        });
        return i ? this._returnResult({ data: null, error: i }) : this._returnResult({ data: null, error: null });
      });
    } catch (r) {
      if (S(r))
        return this._returnResult({ data: null, error: r });
      throw r;
    }
  }
}
vt.nextInstanceID = {};
const Wo = vt, zo = "2.118.0";
let ht = "", Kt;
if (typeof Deno < "u") {
  var or;
  ht = "deno", Kt = (or = Deno.version) === null || or === void 0 ? void 0 : or.deno;
} else if (typeof document < "u") ht = "web";
else if (typeof navigator < "u" && navigator.product === "ReactNative") ht = "react-native";
else {
  var lr;
  ht = "node";
  const t = globalThis.process;
  Kt = t == null || (lr = t.version) === null || lr === void 0 ? void 0 : lr.replace(/^v/, "");
}
const Is = [`runtime=${ht}`];
Kt && Is.push(`runtime-version=${Kt}`);
const qo = { "X-Client-Info": `supabase-js/${zo}; ${Is.join("; ")}` }, Vo = { headers: qo }, Ko = { schema: "public" }, Go = {
  autoRefreshToken: !0,
  persistSession: !0,
  detectSessionInUrl: !0,
  flowType: "implicit"
}, Jo = {}, Yo = {
  enabled: !1,
  respectSamplingDecision: !0
};
function Xo(t) {
  if (!t || typeof t != "string") return null;
  const e = t.split("-");
  if (e.length !== 4) return null;
  const [r, n, s, i] = e;
  if (r.length !== 2 || n.length !== 32 || s.length !== 16 || i.length !== 2) return null;
  const a = /^[0-9a-f]+$/i;
  return !a.test(r) || !a.test(n) || !a.test(s) || !a.test(i) || n === "00000000000000000000000000000000" || s === "0000000000000000" ? null : {
    version: r,
    traceId: n,
    parentId: s,
    traceFlags: i,
    isSampled: (parseInt(i, 16) & 1) === 1
  };
}
function Zo(t, e) {
  if (!t || !e || e.length === 0) return !1;
  let r;
  if (t instanceof URL) r = t;
  else try {
    r = new URL(t);
  } catch {
    return !1;
  }
  for (const n of e) try {
    if (typeof n == "string") {
      if (Qo(r.hostname, n)) return !0;
    } else if (n instanceof RegExp) {
      if (n.test(r.hostname)) return !0;
    } else if (typeof n == "function" && n(r))
      return !0;
  } catch {
    continue;
  }
  return !1;
}
function Qo(t, e) {
  if (e === t) return !0;
  if (e.startsWith("*.")) {
    const r = e.slice(2);
    if (t.endsWith(r) && (t === r || t.endsWith("." + r)))
      return !0;
  }
  return !1;
}
function el(t) {
  const e = [];
  try {
    const r = new URL(t);
    e.push(r.hostname);
  } catch {
  }
  return e.push("*.supabase.co", "*.supabase.in"), e.push("localhost", "127.0.0.1", "[::1]"), e;
}
function _t(t) {
  "@babel/helpers - typeof";
  return _t = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, _t(t);
}
function tl(t, e) {
  if (_t(t) != "object" || !t) return t;
  var r = t[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(t, e);
    if (_t(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
function rl(t) {
  var e = tl(t, "string");
  return _t(e) == "symbol" ? e : e + "";
}
function nl(t, e, r) {
  return (e = rl(e)) in t ? Object.defineProperty(t, e, {
    value: r,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[e] = r, t;
}
function On(t, e) {
  var r = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(t);
    e && (n = n.filter(function(s) {
      return Object.getOwnPropertyDescriptor(t, s).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function M(t) {
  for (var e = 1; e < arguments.length; e++) {
    var r = arguments[e] != null ? arguments[e] : {};
    e % 2 ? On(Object(r), !0).forEach(function(n) {
      nl(t, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(r)) : On(Object(r)).forEach(function(n) {
      Object.defineProperty(t, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return t;
}
const sl = (t) => t ? (...e) => t(...e) : (...e) => fetch(...e), il = () => Headers, js = (t) => t.startsWith("sb_publishable_") || t.startsWith("sb_secret_"), al = "sb_temp_", $n = /* @__PURE__ */ new Set(), ol = (t) => {
  var e, r;
  if (!t.startsWith("sb_") || js(t) || t.startsWith(al)) return;
  const n = (e = (r = t.match(/^sb_[a-zA-Z0-9]+_/)) === null || r === void 0 ? void 0 : r[0]) !== null && e !== void 0 ? e : "unknown";
  $n.has(n) || ($n.add(n), console.warn("@supabase/supabase-js: Unrecognized Supabase API key format. The client will proceed and send this key as-is; if you see authentication errors you may need to upgrade @supabase/supabase-js to a version that recognizes this key type."));
}, In = (t, e, r, n, s, i) => {
  const a = sl(n), l = il(), o = (s == null ? void 0 : s.enabled) === !0, c = (s == null ? void 0 : s.respectSamplingDecision) !== !1, u = o ? el(e) : null, h = !(i != null && i.omitApiKeyAsBearer && js(t));
  return async (f, d) => {
    const m = await r();
    let b = new l(d == null ? void 0 : d.headers);
    if (b.has("apikey") || b.set("apikey", t), !b.has("Authorization")) {
      const _ = m ?? (h ? t : null);
      _ && b.set("Authorization", `Bearer ${_}`);
    }
    if (u) {
      const _ = ll(f, u, c);
      _ && (_.traceparent && !b.has("traceparent") && b.set("traceparent", _.traceparent), _.tracestate && !b.has("tracestate") && b.set("tracestate", _.tracestate), _.baggage && !b.has("baggage") && b.set("baggage", _.baggage));
    }
    return a(f, M(M({}, d), {}, { headers: b }));
  };
};
let jn = !1, Nn = !1;
function ll(t, e, r) {
  const n = ti();
  if (!n)
    return jn || (jn = !0, console.warn("@supabase/supabase-js: tracePropagation is enabled but the tracing runtime is not loaded, so trace headers will not be attached. Add `import '@supabase/supabase-js/tracing'` at your application entry point (requires the OpenTelemetry API package to be installed). The CDN/UMD build does not support trace propagation.")), null;
  if (!Zo(typeof t == "string" || t instanceof URL ? t : t.url, e)) return null;
  const s = n();
  if (!s || !s.traceparent) {
    var i;
    if (!(s == null || (i = s.carrierKeys) === null || i === void 0) && i.length && !Nn) {
      Nn = !0;
      const a = s.carrierKeys.includes("sentry-trace") ? " Sentry detected: set `propagateTraceparent: true` in Sentry.init() to emit it." : " Configure your tracing SDK to emit W3C trace context on outgoing requests.";
      console.warn(`@supabase/supabase-js: tracePropagation is enabled and a tracing SDK is active, but its propagator wrote [${s.carrierKeys.join(", ")}] and no W3C traceparent header, so trace headers will not be attached.` + a);
    }
    return null;
  }
  if (r) {
    const a = Xo(s.traceparent);
    if (a && !a.isSampled) return { traceparent: s.traceparent };
  }
  return s;
}
function xn(t) {
  return typeof t == "boolean" ? { enabled: t } : t;
}
function cl(t) {
  return t.endsWith("/") ? t : t + "/";
}
let Ln = !1;
function ul(t) {
  Ln || typeof t != "object" || t === null || !("schema" in t) || t.schema === void 0 || (Ln = !0, console.warn(`@supabase/supabase-js: The "schema" option must be nested under "db", e.g. createClient(url, key, { db: { schema: 'myschema' } }). A top-level "schema" is ignored and queries go to the default schema.`));
}
function hl(t, e) {
  var r, n, s, i, a, l;
  const { db: o, auth: c, realtime: u, global: h } = t, { db: f, auth: d, realtime: m, global: b } = e, _ = xn(t.tracePropagation), T = xn(e.tracePropagation), A = {
    db: M(M({}, f), o),
    auth: M(M({}, d), c),
    realtime: M(M({}, m), u),
    storage: {},
    global: M(M(M({}, b), h), {}, { headers: M(M({}, (r = b == null ? void 0 : b.headers) !== null && r !== void 0 ? r : {}), (n = h == null ? void 0 : h.headers) !== null && n !== void 0 ? n : {}) }),
    tracePropagation: {
      enabled: (s = (i = _ == null ? void 0 : _.enabled) !== null && i !== void 0 ? i : T == null ? void 0 : T.enabled) !== null && s !== void 0 ? s : !1,
      respectSamplingDecision: (a = (l = _ == null ? void 0 : _.respectSamplingDecision) !== null && l !== void 0 ? l : T == null ? void 0 : T.respectSamplingDecision) !== null && a !== void 0 ? a : !0
    },
    accessToken: async () => ""
  };
  return t.accessToken ? A.accessToken = t.accessToken : delete A.accessToken, A;
}
function dl(t) {
  const e = t == null ? void 0 : t.trim();
  if (!e) throw new Error("supabaseUrl is required.");
  if (!e.match(/^https?:\/\//i)) throw new Error("Invalid supabaseUrl: Must be a valid HTTP or HTTPS URL.");
  try {
    return new URL(cl(e));
  } catch {
    throw Error("Invalid supabaseUrl: Provided URL is malformed.");
  }
}
var fl = class extends Wo {
  constructor(t) {
    super(t);
  }
}, pl = class {
  /**
  * Create a new client for use in the browser.
  *
  * @category Initializing
  *
  * @param supabaseUrl The unique Supabase URL which is supplied when you create a new project in your project dashboard.
  * @param supabaseKey The unique Supabase Key which is supplied when you create a new project in your project dashboard.
  * @param options Optional configuration for the client:
  * - `db.schema` — You can switch in between schemas. The schema needs to be on the list of exposed schemas inside Supabase.
  * - `auth.autoRefreshToken` — Set to `true` if you want to automatically refresh the token before expiring.
  * - `auth.persistSession` — Set to `true` if you want to automatically save the user session into local storage.
  * - `auth.detectSessionInUrl` — Set to `true` if you want to automatically detect OAuth grants in the URL and sign in the user.
  * - `realtime` — Options passed along to the realtime-js constructor.
  * - `storage` — Options passed along to the storage-js constructor.
  * - `global.fetch` — A custom fetch implementation.
  * - `global.headers` — Any additional headers to send with each network request.
  *
  * @example Creating a client
  * ```js
  * import { createClient } from '@supabase/supabase-js'
  *
  * // Create a single supabase client for interacting with your database
  * const supabase = createClient('https://xyzcompany.supabase.co', 'your-publishable-key')
  * ```
  *
  * @example With a custom domain
  * ```js
  * import { createClient } from '@supabase/supabase-js'
  *
  * // Use a custom domain as the supabase URL
  * const supabase = createClient('https://my-custom-domain.com', 'your-publishable-key')
  * ```
  *
  * @example With additional parameters
  * ```js
  * import { createClient } from '@supabase/supabase-js'
  *
  * const options = {
  *   db: {
  *     schema: 'public',
  *   },
  *   auth: {
  *     autoRefreshToken: true,
  *     persistSession: true,
  *     detectSessionInUrl: true
  *   },
  *   global: {
  *     headers: { 'x-my-custom-header': 'my-app-name' },
  *   },
  * }
  * const supabase = createClient("https://xyzcompany.supabase.co", "your-publishable-key", options)
  * ```
  *
  * @exampleDescription With custom schemas
  * By default the API server points to the `public` schema. You can enable other database schemas within the Dashboard.
  * Go to [Settings > API > Exposed schemas](/dashboard/project/_/settings/api) and add the schema which you want to expose to the API.
  *
  * Note: each client connection can only access a single schema, so the code above can access the `other_schema` schema but cannot access the `public` schema.
  *
  * @example With custom schemas
  * ```js
  * import { createClient } from '@supabase/supabase-js'
  *
  * const supabase = createClient('https://xyzcompany.supabase.co', 'your-publishable-key', {
  *   // Provide a custom schema. Defaults to "public".
  *   db: { schema: 'other_schema' }
  * })
  * ```
  *
  * @exampleDescription Custom fetch implementation
  * `supabase-js` uses the runtime's global `fetch` to make HTTP requests,
  * but an alternative `fetch` implementation can be provided as an option.
  * This is useful in environments where the global `fetch` is unavailable or where you want to customize request behavior.
  *
  * @example Custom fetch implementation
  * ```js
  * import { createClient } from '@supabase/supabase-js'
  *
  * const supabase = createClient('https://xyzcompany.supabase.co', 'your-publishable-key', {
  *   global: { fetch: fetch.bind(globalThis) }
  * })
  * ```
  *
  * @exampleDescription React Native options with AsyncStorage
  * For React Native we recommend using `AsyncStorage` as the storage implementation for Supabase Auth.
  *
  * @example React Native options with AsyncStorage
  * ```js
  * import 'react-native-url-polyfill/auto'
  * import { createClient } from '@supabase/supabase-js'
  * import AsyncStorage from "@react-native-async-storage/async-storage";
  *
  * const supabase = createClient("https://xyzcompany.supabase.co", "your-publishable-key", {
  *   auth: {
  *     storage: AsyncStorage,
  *     autoRefreshToken: true,
  *     persistSession: true,
  *     detectSessionInUrl: false,
  *   },
  * });
  * ```
  *
  * @exampleDescription React Native options with Expo SecureStore
  * If you wish to encrypt the user's session information, you can use `aes-js` and store the encryption key in Expo SecureStore.
  * The `aes-js` library, a reputable JavaScript-only implementation of the AES encryption algorithm in CTR mode.
  * A new 256-bit encryption key is generated using the `react-native-get-random-values` library.
  * This key is stored inside Expo's SecureStore, while the value is encrypted and placed inside AsyncStorage.
  *
  * Please make sure that:
  * - You keep the `expo-secure-store`, `aes-js` and `react-native-get-random-values` libraries up-to-date.
  * - Choose the correct [`SecureStoreOptions`](https://docs.expo.dev/versions/latest/sdk/securestore/#securestoreoptions) for your app's needs.
  *   E.g. [`SecureStore.WHEN_UNLOCKED`](https://docs.expo.dev/versions/latest/sdk/securestore/#securestorewhen_unlocked) regulates when the data can be accessed.
  * - Carefully consider optimizations or other modifications to the above example, as those can lead to introducing subtle security vulnerabilities.
  *
  * @example React Native options with Expo SecureStore
  * ```ts
  * import 'react-native-url-polyfill/auto'
  * import { createClient } from '@supabase/supabase-js'
  * import AsyncStorage from '@react-native-async-storage/async-storage';
  * import * as SecureStore from 'expo-secure-store';
  * import * as aesjs from 'aes-js';
  * import 'react-native-get-random-values';
  *
  * // As Expo's SecureStore does not support values larger than 2048
  * // bytes, an AES-256 key is generated and stored in SecureStore, while
  * // it is used to encrypt/decrypt values stored in AsyncStorage.
  * class LargeSecureStore {
  *   private async _encrypt(key: string, value: string) {
  *     const encryptionKey = crypto.getRandomValues(new Uint8Array(256 / 8));
  *
  *     const cipher = new aesjs.ModeOfOperation.ctr(encryptionKey, new aesjs.Counter(1));
  *     const encryptedBytes = cipher.encrypt(aesjs.utils.utf8.toBytes(value));
  *
  *     await SecureStore.setItemAsync(key, aesjs.utils.hex.fromBytes(encryptionKey));
  *
  *     return aesjs.utils.hex.fromBytes(encryptedBytes);
  *   }
  *
  *   private async _decrypt(key: string, value: string) {
  *     const encryptionKeyHex = await SecureStore.getItemAsync(key);
  *     if (!encryptionKeyHex) {
  *       return encryptionKeyHex;
  *     }
  *
  *     const cipher = new aesjs.ModeOfOperation.ctr(aesjs.utils.hex.toBytes(encryptionKeyHex), new aesjs.Counter(1));
  *     const decryptedBytes = cipher.decrypt(aesjs.utils.hex.toBytes(value));
  *
  *     return aesjs.utils.utf8.fromBytes(decryptedBytes);
  *   }
  *
  *   async getItem(key: string) {
  *     const encrypted = await AsyncStorage.getItem(key);
  *     if (!encrypted) { return encrypted; }
  *
  *     return await this._decrypt(key, encrypted);
  *   }
  *
  *   async removeItem(key: string) {
  *     await AsyncStorage.removeItem(key);
  *     await SecureStore.deleteItemAsync(key);
  *   }
  *
  *   async setItem(key: string, value: string) {
  *     const encrypted = await this._encrypt(key, value);
  *
  *     await AsyncStorage.setItem(key, encrypted);
  *   }
  * }
  *
  * const supabase = createClient("https://xyzcompany.supabase.co", "your-publishable-key", {
  *   auth: {
  *     storage: new LargeSecureStore(),
  *     autoRefreshToken: true,
  *     persistSession: true,
  *     detectSessionInUrl: false,
  *   },
  * });
  * ```
  *
  * @example With a database query
  * ```ts
  * import { createClient } from '@supabase/supabase-js'
  *
  * const supabase = createClient('https://xyzcompany.supabase.co', 'your-publishable-key')
  *
  * const { data } = await supabase.from('profiles').select('*')
  * ```
  *
  * @exampleDescription With OpenTelemetry tracing
  * Opt in to W3C trace context propagation so the `trace_id` from your
  * client-side spans is attached to Supabase requests and appears in API
  * Gateway and Edge Function logs. Requires `@opentelemetry/api` to be
  * installed in your application and the tracing runtime to be loaded via
  * `import '@supabase/supabase-js/tracing'`. See [Tracing with the JS SDK](https://supabase.com/docs/guides/telemetry/client-side-tracing).
  *
  * @example With OpenTelemetry tracing
  * ```ts
  * import '@supabase/supabase-js/tracing'
  * import { createClient } from '@supabase/supabase-js'
  * import { trace } from '@opentelemetry/api'
  *
  * const supabase = createClient('https://xyzcompany.supabase.co', 'your-publishable-key', {
  *   tracePropagation: true,
  * })
  *
  * const tracer = trace.getTracer('my-app')
  *
  * await tracer.startActiveSpan('fetch-users', async (span) => {
  *   // Outgoing request carries the active trace context.
  *   const { data, error } = await supabase.from('users').select('*')
  *   span.end()
  * })
  * ```
  */
  constructor(t, e, r) {
    var n, s;
    this.supabaseUrl = t, this.supabaseKey = e;
    const i = dl(t);
    if (!e) throw new Error("supabaseKey is required.");
    ol(e), ul(r), this.realtimeUrl = new URL("realtime/v1", i), this.realtimeUrl.protocol = this.realtimeUrl.protocol.replace("http", "ws"), this.authUrl = new URL("auth/v1", i), this.storageUrl = new URL("storage/v1", i), this.functionsUrl = new URL("functions/v1", i);
    const a = `sb-${i.hostname.split(".")[0]}-auth-token`, l = {
      db: Ko,
      realtime: Jo,
      auth: M(M({}, Go), {}, { storageKey: a }),
      global: Vo,
      tracePropagation: Yo
    }, o = hl(r ?? {}, l);
    if (this.settings = o, this.storageKey = (n = o.auth.storageKey) !== null && n !== void 0 ? n : "", this.headers = (s = o.global.headers) !== null && s !== void 0 ? s : {}, o.accessToken)
      this.accessToken = o.accessToken, this.auth = new Proxy({}, { get: (u, h) => {
        throw new Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(h)} is not possible`);
      } });
    else {
      var c;
      this.auth = this._initSupabaseAuthClient((c = o.auth) !== null && c !== void 0 ? c : {}, this.headers, o.global.fetch);
    }
    this.fetch = In(e, t, this._getSessionToken.bind(this), o.global.fetch, o.tracePropagation), this.functionsFetch = In(e, t, this._getSessionToken.bind(this), o.global.fetch, o.tracePropagation, { omitApiKeyAsBearer: !0 }), this.realtime = this._initRealtimeClient(M({
      headers: this.headers,
      accessToken: this._getAccessToken.bind(this),
      fetch: this.fetch
    }, o.realtime)), this.accessToken && Promise.resolve(this.accessToken()).then((u) => this.realtime.setAuth(u)).catch((u) => console.warn("Failed to set initial Realtime auth token:", u)), this.rest = new vi(new URL("rest/v1", i).href, {
      headers: this.headers,
      schema: o.db.schema,
      fetch: this.fetch,
      timeout: o.db.timeout,
      urlLengthLimit: o.db.urlLengthLimit,
      retry: o.db.retry
    }), this.storage = new Ba(this.storageUrl.href, this.headers, this.fetch, r == null ? void 0 : r.storage), o.accessToken || this._listenForAuthEvents();
  }
  /**
  * Supabase Functions allows you to deploy and invoke edge functions.
  */
  get functions() {
    return new ci(this.functionsUrl.href, {
      headers: this.headers,
      customFetch: this.functionsFetch
    });
  }
  /**
  * Perform a query on a table or a view.
  *
  * @param relation - The table or view name to query
  */
  from(t) {
    return this.rest.from(t);
  }
  /**
  * Select a schema to query or perform an function (rpc) call.
  *
  * The schema needs to be on the list of exposed schemas inside Supabase.
  *
  * @param schema - The schema to query
  */
  schema(t) {
    return this.rest.schema(t);
  }
  /**
  * Fetch the OpenAPI description PostgREST publishes for this client's schema.
  *
  * The document lists only the tables, views and functions the caller's role
  * holds privileges on. The request carries the same `apikey` and
  * `Authorization` headers as every other query, so the description is scoped
  * to the signed-in user. Call `.schema()` first to describe a schema other
  * than the client default.
  *
  * @example
  * ```ts
  * const { data, error } = await supabase.getOpenApiSpec()
  * ```
  */
  getOpenApiSpec() {
    return this.rest.getOpenApiSpec();
  }
  /**
  * Perform a function call.
  *
  * @param fn - The function name to call
  * @param args - The arguments to pass to the function call
  * @param options - Named parameters
  * @param options.head - When set to `true`, `data` will not be returned.
  * Useful if you only need the count.
  * @param options.get - When set to `true`, the function will be called with
  * read-only access mode.
  * @param options.count - Count algorithm to use to count rows returned by the
  * function. Only applicable for [set-returning
  * functions](https://www.postgresql.org/docs/current/functions-srf.html).
  *
  * `"exact"`: Exact but slow count algorithm. Performs a `COUNT(*)` under the
  * hood.
  *
  * `"planned"`: Approximated but fast count algorithm. Uses the Postgres
  * statistics under the hood.
  *
  * `"estimated"`: Uses exact count for low numbers and planned count for high
  * numbers.
  */
  rpc(t, e = {}, r = {
    head: !1,
    get: !1,
    count: void 0
  }) {
    return this.rest.rpc(t, e, r);
  }
  /**
  * Creates a Realtime channel with Broadcast, Presence, and Postgres Changes.
  *
  * @param {string} name - The name of the Realtime channel.
  * @param {Object} opts - The options to pass to the Realtime channel.
  *
  * @category Realtime
  */
  channel(t, e = { config: {} }) {
    return this.realtime.channel(t, e);
  }
  /**
  * Returns all Realtime channels.
  *
  * @category Realtime
  *
  * @example Get all channels
  * ```js
  * const channels = supabase.getChannels()
  * ```
  */
  getChannels() {
    return this.realtime.getChannels();
  }
  /**
  * Unsubscribes and removes Realtime channel from Realtime client.
  *
  * @param {RealtimeChannel} channel - The name of the Realtime channel.
  *
  *
  * @category Realtime
  *
  * @remarks
  * - Removing a channel is a great way to maintain the performance of your project's Realtime service as well as your database if you're listening to Postgres changes. Supabase will automatically handle cleanup 30 seconds after a client is disconnected, but unused channels may cause degradation as more clients are simultaneously subscribed.
  *
  * @example Removes a channel
  * ```js
  * supabase.removeChannel(myChannel)
  * ```
  */
  removeChannel(t) {
    return this.realtime.removeChannel(t);
  }
  /**
  * Unsubscribes and removes all Realtime channels from Realtime client.
  *
  * @category Realtime
  *
  * @remarks
  * - Removing channels is a great way to maintain the performance of your project's Realtime service as well as your database if you're listening to Postgres changes. Supabase will automatically handle cleanup 30 seconds after a client is disconnected, but unused channels may cause degradation as more clients are simultaneously subscribed.
  *
  * @example Remove all channels
  * ```js
  * supabase.removeAllChannels()
  * ```
  */
  removeAllChannels() {
    return this.realtime.removeAllChannels();
  }
  /**
  * The raw session token — the custom `accessToken` result or the signed-in user's JWT —
  * or `null` when there is no session. Unlike {@link _getAccessToken} it does not fall back
  * to `supabaseKey`, so callers can distinguish "no session" from "has session".
  */
  async _getSessionToken() {
    var t = this, e, r;
    if (t.accessToken) return await t.accessToken();
    const { data: n } = await t.auth.getSession();
    return (e = (r = n.session) === null || r === void 0 ? void 0 : r.access_token) !== null && e !== void 0 ? e : null;
  }
  async _getAccessToken() {
    var t = this, e;
    return (e = await t._getSessionToken()) !== null && e !== void 0 ? e : t.supabaseKey;
  }
  _initSupabaseAuthClient({ autoRefreshToken: t, persistSession: e, detectSessionInUrl: r, storage: n, userStorage: s, storageKey: i, flowType: a, lock: l, debug: o, throwOnError: c, experimental: u, lockAcquireTimeout: h, skipAutoInitialize: f }, d, m) {
    const b = {
      Authorization: `Bearer ${this.supabaseKey}`,
      apikey: `${this.supabaseKey}`
    };
    return new fl({
      url: this.authUrl.href,
      headers: M(M({}, b), d),
      storageKey: i,
      autoRefreshToken: t,
      persistSession: e,
      detectSessionInUrl: r,
      storage: n,
      userStorage: s,
      flowType: a,
      lock: l,
      debug: o,
      throwOnError: c,
      experimental: u,
      fetch: m,
      lockAcquireTimeout: h,
      skipAutoInitialize: f,
      hasCustomAuthorizationHeader: Object.keys(this.headers).some((_) => _.toLowerCase() === "authorization")
    });
  }
  _initRealtimeClient(t) {
    return new ua(this.realtimeUrl.href, M(M({}, t), {}, { params: M(M({}, { apikey: this.supabaseKey }), t == null ? void 0 : t.params) }));
  }
  _listenForAuthEvents() {
    return this.auth.onAuthStateChange((t, e) => {
      this._handleTokenChanged(t, "CLIENT", e == null ? void 0 : e.access_token);
    });
  }
  _handleTokenChanged(t, e, r) {
    (t === "TOKEN_REFRESHED" || t === "SIGNED_IN" || t === "INITIAL_SESSION") && this.changedAccessToken !== r ? (this.changedAccessToken = r, this.realtime.setAuth(r)) : t === "SIGNED_OUT" && (this.realtime.setAuth(), e == "STORAGE" && this.auth.signOut(), this.changedAccessToken = void 0);
  }
};
const ml = (t, e, r) => new pl(t, e, r);
function gl() {
  if (typeof window < "u" || globalThis.Deno !== void 0) return !1;
  const t = globalThis.process;
  if (!t) return !1;
  const e = t.version;
  if (e == null) return !1;
  const r = e.match(/^v(\d+)\./);
  return r ? parseInt(r[1], 10) <= 20 : !1;
}
gl() && console.warn("⚠️  Node.js 20 and below are deprecated and will no longer be supported in future versions of @supabase/supabase-js. Please upgrade to Node.js 22 or later. For more information, visit: https://github.com/orgs/supabase/discussions/45715");
function Zt() {
  return Xs.machineIdSync(!0);
}
function yl() {
  return ml("https://mssaxdejkaizknvzmsun.supabase.co", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1zc2F4ZGVqa2Fpemtudnptc3VuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTgwNzU5MjIsImV4cCI6MjExMzY1MTkyMn0.mbpPX589cqZ4zVkrpwjblFnKaRvGu57snVineCJtXrM");
}
async function bl(t, e) {
  const r = yl(), { error: n } = await r.auth.setSession({
    access_token: t,
    refresh_token: e
  });
  if (n)
    throw new Error(`Oturum doğrulanamadı: ${n.message}`);
  return r;
}
async function vl(t, e, r) {
  const n = Zt(), s = await bl(e, r), { data: i, error: a } = await s.from("licenses").select("user_id, is_approved, expires_at, hwid, account_status").eq("user_id", t).maybeSingle();
  if (a)
    return {
      ok: !1,
      message: `Lisans kaydı okunamadı: ${a.message}`
    };
  if (!i) {
    const { error: o } = await s.from("licenses").insert({
      user_id: t,
      is_approved: !1,
      hwid: n,
      expires_at: null
    });
    return o ? {
      ok: !1,
      message: `İlk cihaz kaydı oluşturulamadı: ${o.message}`
    } : {
      ok: !1,
      message: "Hesabınız henüz onaylanmadı. Yöneticinizden lisans onayı isteyin."
    };
  }
  const l = i;
  if (l.account_status === "frozen")
    return {
      ok: !1,
      message: "Hesabınız dondurulmuş. Yöneticinizle iletişime geçin."
    };
  if (!l.is_approved)
    return {
      ok: !1,
      message: "Lisansınız onaylanmamış. Yönetici onayından sonra uygulama açılır."
    };
  if (l.expires_at) {
    const o = new Date(l.expires_at);
    if (Number.isNaN(o.getTime()) || o.getTime() < Date.now())
      return {
        ok: !1,
        message: "Lisans süreniz dolmuş. Yenileme için yöneticinize başvurun."
      };
  }
  if (!l.hwid) {
    const { error: o } = await s.from("licenses").update({ hwid: n }).eq("user_id", t);
    return o ? {
      ok: !1,
      message: `Cihaz kimliği kaydedilemedi: ${o.message}`
    } : { ok: !0 };
  }
  return l.hwid !== n ? {
    ok: !1,
    message: "Bu hesap başka bir bilgisayara bağlı. Hesap paylaşımı desteklenmez."
  } : { ok: !0 };
}
const Ns = [
  "himka",
  "dinamik",
  "martas",
  "basbug",
  "clb",
  "himpeks",
  "kayalar",
  "davet",
  "atak",
  "babacan",
  "altay",
  "dogan",
  "basari",
  "cansun",
  "gys",
  "otoismail",
  "bilbenler",
  "rtk",
  "bmr",
  "kama"
];
function xs(t) {
  return t.trim().replace(/\s+/g, "").toLocaleUpperCase("tr");
}
function _l(t) {
  const e = t.trim();
  if (!e || e === "—" || e === "-") return !1;
  const r = xs(e);
  return !(!r || r === "0" || r.length < 3);
}
function kl(t) {
  const e = /* @__PURE__ */ new Set(), r = [];
  for (const n of t) {
    if (!_l(n)) continue;
    const s = xs(n);
    e.has(s) || (e.add(s), r.push(n.trim()));
  }
  return r;
}
function H(t) {
  const e = t.trim();
  if (!e) return [];
  const r = e.split(/[\s|,;|/]+/).map((n) => n.trim()).filter(Boolean);
  return kl(r);
}
function wl(t) {
  const e = String(t ?? "").trim();
  if (!e || e === "—") return "Adet";
  switch (e.toLowerCase().replace(/\.$/, "").replace(/^\d+\s+/, "")) {
    case "ad":
    case "adet":
      return "Adet";
    case "tk":
    case "takim":
    case "takım":
      return "Takım";
    case "kg":
      return "Kg";
    case "lt":
      return "Lt";
    case "mt":
      return "Mt";
    default:
      return e;
  }
}
function Sl(t) {
  if (!t || typeof t != "object") return null;
  const e = t, r = String(e.productName ?? "").trim(), n = String(e.manufacturerCode ?? "").trim(), s = String(e.stockCode ?? "").trim();
  if (!r && !n && !s) return null;
  const i = Number(e.purchasePrice);
  return {
    manufacturerCode: n,
    stockCode: s,
    productName: r,
    brand: String(e.brand ?? "").trim(),
    unit: wl(String(e.unit ?? "")),
    purchasePrice: Number.isFinite(i) ? i : 0,
    currency: typeof e.currency == "string" ? e.currency : "TRY",
    supplier: typeof e.supplier == "string" ? e.supplier : void 0,
    sentAt: typeof e.sentAt == "number" ? e.sentAt : Date.now()
  };
}
const El = Ir($r);
function Tl(t) {
  t.isDestroyed() || (t.isMinimized() && t.restore(), t.show(), process.platform === "win32" ? (t.moveTop(), t.setAlwaysOnTop(!0, "pop-up-menu"), t.focus(), t.setAlwaysOnTop(!1), t.flashFrame(!0), setTimeout(() => {
    t.isDestroyed() || t.flashFrame(!1);
  }, 2e3)) : t.focus());
}
async function Cl() {
  if (process.platform !== "win32") return !1;
  const t = `
Add-Type @"
using System;
using System.Runtime.InteropServices;
using System.Text;
public class MercenFgApp {
  [DllImport("user32.dll")] public static extern bool AllowSetForegroundWindow(int processId);
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr hWnd);
  [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);
  [DllImport("user32.dll")] public static extern bool IsIconic(IntPtr hWnd);
  [DllImport("user32.dll", CharSet=CharSet.Unicode)] public static extern int GetWindowText(IntPtr hWnd, StringBuilder lpString, int nMaxCount);
  [DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr hWnd);
  public delegate bool EnumProc(IntPtr hWnd, IntPtr lParam);
  [DllImport("user32.dll")] public static extern bool EnumWindows(EnumProc lpEnumFunc, IntPtr lParam);
}
"@
[void][MercenFgApp]::AllowSetForegroundWindow(-1)
function Show-Handle($handle) {
  if ($handle -eq [IntPtr]::Zero) { return $false }
  if ([MercenFgApp]::IsIconic($handle)) { [void][MercenFgApp]::ShowWindow($handle, 9) }
  return [MercenFgApp]::SetForegroundWindow($handle)
}
$best = [IntPtr]::Zero
$bestScore = -1
[void][MercenFgApp]::EnumWindows({
  param($h, $l)
  if (-not [MercenFgApp]::IsWindowVisible($h)) { return $true }
  $sb = New-Object System.Text.StringBuilder 512
  [void][MercenFgApp]::GetWindowText($h, $sb, 512)
  $title = $sb.ToString().ToLower()
  if ($title.Length -lt 3) { return $true }
  $score = 0
  if ($title -match 'mercen connect') { $score += 50 }
  elseif ($title -match 'mercen') { $score += 5 }
  if ($score -gt $bestScore) { $script:best = $h; $script:bestScore = $score }
  return $true
}, [IntPtr]::Zero)
if ($bestScore -ge 5) {
  if (Show-Handle $best) { exit 0 }
}
$p = Get-Process -ErrorAction SilentlyContinue | Where-Object {
  $_.MainWindowHandle -ne 0 -and $_.MainWindowTitle -match 'Mercen Connect'
} | Select-Object -First 1
if ($p) {
  if (Show-Handle $p.MainWindowHandle) { exit 0 }
}
exit 1
`.trim();
  try {
    return await El(
      "powershell.exe",
      ["-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", t],
      { timeout: 12e3, windowsHide: !0, maxBuffer: 512 * 1024 }
    ), !0;
  } catch {
    return !1;
  }
}
function cr() {
  try {
    F.focus({ steal: !0 });
  } catch {
    try {
      F.focus();
    } catch {
    }
  }
  for (const t of kt.getAllWindows())
    Tl(t);
  Cl();
}
const Al = Ir($r);
async function Rl() {
  if (process.platform !== "win32") return !1;
  const t = `
Add-Type @"
using System;
using System.Runtime.InteropServices;
using System.Text;
public class MercenErpFgApp {
  [DllImport("user32.dll")] public static extern bool AllowSetForegroundWindow(int processId);
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr hWnd);
  [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);
  [DllImport("user32.dll")] public static extern bool IsIconic(IntPtr hWnd);
  [DllImport("user32.dll", CharSet=CharSet.Unicode)] public static extern int GetWindowText(IntPtr hWnd, StringBuilder lpString, int nMaxCount);
  [DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr hWnd);
  public delegate bool EnumProc(IntPtr hWnd, IntPtr lParam);
  [DllImport("user32.dll")] public static extern bool EnumWindows(EnumProc lpEnumFunc, IntPtr lParam);
}
"@
[void][MercenErpFgApp]::AllowSetForegroundWindow(-1)
function Show-Handle($handle) {
  if ($handle -eq [IntPtr]::Zero) { return $false }
  if ([MercenErpFgApp]::IsIconic($handle)) { [void][MercenErpFgApp]::ShowWindow($handle, 9) }
  return [MercenErpFgApp]::SetForegroundWindow($handle)
}
$best = [IntPtr]::Zero
$bestScore = -1
[void][MercenErpFgApp]::EnumWindows({
  param($h, $l)
  if (-not [MercenErpFgApp]::IsWindowVisible($h)) { return $true }
  $sb = New-Object System.Text.StringBuilder 512
  [void][MercenErpFgApp]::GetWindowText($h, $sb, 512)
  $title = $sb.ToString().ToLower()
  if ($title.Length -lt 3) { return $true }
  if ($title -match 'mercen connect') { return $true }
  $score = 0
  if ($title -match 'mercen desktop erp') { $score += 80 }
  elseif ($title -match 'mercen') { $score += 40 }
  if ($score -gt $bestScore) { $script:best = $h; $script:bestScore = $score }
  return $true
}, [IntPtr]::Zero)
if ($bestScore -ge 40) {
  if (Show-Handle $best) { exit 0 }
}
$p = Get-Process -ErrorAction SilentlyContinue | Where-Object {
  $_.MainWindowHandle -ne 0 -and $_.ProcessName -match 'mercen' -and $_.MainWindowTitle -notmatch 'Connect'
} | Select-Object -First 1
if ($p) {
  if (Show-Handle $p.MainWindowHandle) { exit 0 }
}
exit 1
`.trim();
  try {
    return await Al(
      "powershell.exe",
      ["-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", t],
      { timeout: 12e3, windowsHide: !0, maxBuffer: 512 * 1024 }
    ), !0;
  } catch {
    return !1;
  }
}
function Un() {
  Rl();
}
function Pl(t) {
  return Number.isFinite(t) ? Math.min(200, Math.max(0, Math.round(t * 10) / 10)) : 0;
}
function Ol(t, e) {
  return t * (1 + Pl(e) / 100);
}
function $l(t) {
  return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Dn(t, e) {
  const r = String(e ?? "").trim();
  if (!r) return !1;
  const n = String(t ?? "").trim();
  return n ? n.localeCompare(r, void 0, { sensitivity: "accent" }) === 0 ? !0 : new RegExp(`(?:^|[^A-Za-z0-9])${$l(r)}(?:[^A-Za-z0-9]|$)`, "i").test(n) : !1;
}
function Fn(t) {
  const e = String(t ?? "").trim();
  if (!e) return [];
  const r = /* @__PURE__ */ new Set();
  r.add(e);
  const n = e.replace(/\s+/g, " ").trim();
  r.add(n);
  const s = e.replace(/\s+/g, "");
  s && r.add(s);
  const i = e.replace(/[^A-Za-z0-9]/g, "");
  return i.length >= 4 && r.add(i), [...r].filter(Boolean);
}
function Bn(t) {
  const e = String(t ?? "").trim();
  if (!e) return [];
  const r = /* @__PURE__ */ new Set();
  r.add(e), r.add(e.replace(/\s+/g, " ").trim());
  const n = e.replace(/\s+/g, "");
  n && r.add(n);
  const s = e.replace(/[^A-Za-z0-9]/g, "");
  return s && r.add(s), [...r].filter(Boolean);
}
function Il(t, e) {
  const r = Fn(e);
  if (!r.length) return !1;
  for (const s of Bn(t))
    for (const i of r)
      if (Dn(s, i)) return !0;
  const n = Fn(e).map((s) => s.replace(/[^A-Za-z0-9]/g, "")).sort((s, i) => i.length - s.length)[0];
  if (!n || n.length < 8) return !1;
  for (const s of Bn(t)) {
    const i = s.replace(/[^A-Za-z0-9]/g, "");
    if (i && (i.endsWith(n) || Dn(s.replace(/\s+/g, ""), n)))
      return !0;
  }
  return !1;
}
function jl(t, e) {
  const r = String(e ?? "").trim();
  return r ? [
    t.stockCode,
    t.oemCode,
    ...Array.isArray(t.oemCodes) ? t.oemCodes : [],
    t.productName,
    t.brand
  ].some((s) => Il(String(s ?? ""), r)) : !1;
}
function Nl(t, e, r) {
  return t.filter((s) => jl(s, e)).filter((s) => Number.isFinite(s.kdvliNetFiyat) && s.kdvliNetFiyat > 0).map((s) => ({
    supplier: s.supplier,
    brand: s.brand,
    stockCode: s.stockCode,
    productName: s.productName,
    kdvliNetFiyat: s.kdvliNetFiyat,
    totalFiyat: Ol(s.kdvliNetFiyat, r),
    currency: s.currency || "TRY"
  }));
}
function xl(t) {
  return t.length ? t.reduce((e, r) => r.kdvliNetFiyat < e.kdvliNetFiyat ? r : e) : null;
}
let Ye = {
  updatedAt: 0,
  karOraniPercent: 15,
  results: []
};
function Ll(t) {
  const e = Number(t.karOraniPercent);
  Ye = {
    updatedAt: Date.now(),
    karOraniPercent: Number.isFinite(e) ? e : Ye.karOraniPercent,
    results: Array.isArray(t.results) ? t.results : []
  };
}
function Ul(t) {
  const e = String(t ?? "").trim();
  if (!e)
    return {
      ok: !1,
      stockCode: "",
      updatedAt: Ye.updatedAt,
      matchCount: 0,
      best: null,
      matches: []
    };
  const r = Nl(
    Ye.results,
    e,
    Ye.karOraniPercent
  );
  return {
    ok: !0,
    stockCode: e,
    updatedAt: Ye.updatedAt,
    matchCount: r.length,
    best: xl(r),
    matches: r
  };
}
const Dl = 38471, Fl = "127.0.0.1";
let Ls = 0, Us = null;
const Oe = {
  himka: { hasTab: !1, url: null },
  dinamik: { hasTab: !1, url: null },
  martas: { hasTab: !1, url: null },
  basbug: { hasTab: !1, url: null },
  clb: { hasTab: !1, url: null },
  himpeks: { hasTab: !1, url: null },
  kayalar: { hasTab: !1, url: null },
  davet: { hasTab: !1, url: null },
  atak: { hasTab: !1, url: null },
  babacan: { hasTab: !1, url: null },
  altay: { hasTab: !1, url: null },
  dogan: { hasTab: !1, url: null },
  basari: { hasTab: !1, url: null },
  cansun: { hasTab: !1, url: null },
  gys: { hasTab: !1, url: null },
  otoismail: { hasTab: !1, url: null },
  bilbenler: { hasTab: !1, url: null },
  rtk: { hasTab: !1, url: null },
  bmr: { hasTab: !1, url: null },
  kama: { hasTab: !1, url: null }
}, me = [], Ds = [], nt = "SEARCH_CANCELLED", $e = /* @__PURE__ */ new Map(), Fs = /* @__PURE__ */ new Set(), xr = /* @__PURE__ */ new Set();
let Bs;
function Mn(t) {
  Bs = t;
}
function Bl(t) {
  t && xr.delete(t);
}
function Ml(t) {
  return t ? xr.has(t) : !1;
}
let Rr = null;
const ft = [], Hl = 80;
function Ms(t) {
  const e = Sl(t);
  if (!e) return !1;
  for (ft.push(e); ft.length > Hl; )
    ft.shift();
  return !0;
}
function Wl() {
  return ft.shift() ?? null;
}
function zl() {
  const t = Rr;
  return Rr = null, t;
}
function ql(t, e) {
  const r = t.trim();
  if (!r) return !1;
  Rr = r;
  const n = !!(e != null && e.background);
  if ((() => {
    for (const i of kt.getAllWindows())
      i.isDestroyed() || i.webContents.send("external-oem-search", { oem: r, background: n });
  })(), n) {
    Un();
    for (const i of [120, 350, 700, 1200])
      setTimeout(() => Un(), i);
  } else
    cr(), setTimeout(() => cr(), 320), setTimeout(() => cr(), 700);
  return !0;
}
function Vl(t) {
  const e = t.trim();
  return e ? Fs.has(e) : !1;
}
function Hn(t) {
  const e = t.trim();
  if (e) {
    xr.add(e);
    for (let r = me.length - 1; r >= 0; r--)
      me[r].searchId === e && me.splice(r, 1);
    for (const [r, n] of $e) {
      if (n.searchId !== e) continue;
      clearTimeout(n.timer), $e.delete(r);
      const s = new Error(nt);
      s.name = nt, n.reject(s);
    }
  }
}
function Kl(t) {
  const e = t.trim();
  if (e) {
    Fs.add(e);
    for (let r = me.length - 1; r >= 0; r--)
      me[r].oem === e && !me[r].searchId && me.splice(r, 1);
    for (const [r, n] of $e) {
      if (n.oem !== e || n.searchId) continue;
      clearTimeout(n.timer), $e.delete(r);
      const s = new Error(nt);
      s.name = nt, n.reject(s);
    }
  }
}
const Gl = {
  himka: "Himka",
  dinamik: "Dinamik",
  martas: "Martaş",
  basbug: "Başbuğ",
  clb: "CLB",
  himpeks: "Himpeks",
  kayalar: "Kayalar",
  davet: "Davet Otomotiv",
  atak: "Atak",
  babacan: "Babacan",
  altay: "Altay",
  dogan: "Doğan",
  basari: "Başarı",
  cansun: "Cansun",
  gys: "GYS Auto",
  otoismail: "Oto İsmail",
  bilbenler: "Bilbenler Otomotiv",
  rtk: "RTK Motorlu Araçlar",
  bmr: "BMR Otomotiv",
  kama: "Kama Otomotiv"
}, Jl = {
  himka: "Chrome'da Himka (b2b.himkaotomotiv.com) sekmesi açık değil.",
  dinamik: "Chrome'da Dinamik (bayi.adaoto.com.tr) sekmesi açık değil.",
  martas: "Chrome'da Martaş (online.martas.com.tr) sekmesi açık değil.",
  basbug: "Chrome'da Başbuğ (b2bbasbug.com) sekmesi açık değil.",
  clb: "Chrome'da CLB (b2b.clbyedekparca.com) sekmesi açık değil.",
  himpeks: "Chrome'da Himpeks (b2b.himpeks.com) sekmesi açık değil.",
  kayalar: "Chrome'da Kayalar (b2b.kayalaryagotomotiv.com) sekmesi açık değil.",
  davet: "Chrome'da Davet Otomotiv (bayi.davetotomotiv.com.tr) sekmesi açık değil.",
  atak: "Chrome'da Atak (b4b.ataktasit.com.tr) sekmesi açık değil.",
  babacan: "Chrome'da Babacan (b4b.babacandisticaret.com) sekmesi açık değil.",
  altay: "Chrome'da Altay (b4b.altayoto.com) sekmesi açık değil.",
  dogan: "Chrome'da Doğan (b4b.doganotomotiv.com.tr) sekmesi açık değil.",
  basari: "Chrome'da Başarı (b4b.basariotomotive.com) sekmesi açık değil.",
  cansun: "Chrome'da Cansun (b4b.cansunoto.com) sekmesi açık değil.",
  gys: "Chrome'da GYS Auto (b2b.gysauto.com) sekmesi açık değil.",
  otoismail: "Chrome'da Oto İsmail (b2b.otoismail.com.tr) sekmesi açık değil.",
  bilbenler: "Chrome'da Bilbenler Otomotiv (b2b.bilbenlerotomotiv.com.tr) sekmesi açık değil.",
  rtk: "Chrome'da RTK (b4b.rtkmotorluaraclar.com) sekmesi açık değil.",
  bmr: "Chrome'da BMR Otomotiv (b2b.bmrotomotiv.com) sekmesi açık değil.",
  kama: "Chrome'da Kama Otomotiv (b4b.kamaotomotiv.com.tr) sekmesi açık değil."
};
function Yl(t) {
  Ds.push(t);
}
function Xl(t) {
  const e = G();
  if (!e.extensionConnected) return !1;
  const r = e.suppliers[t];
  return !!(r.tabOpen || r.url);
}
function G() {
  const t = Date.now() - Ls < 15e3, e = (r) => ({
    tabOpen: t && Oe[r].hasTab,
    url: Oe[r].url
  });
  return {
    extensionConnected: t,
    extensionVersion: t ? Us : null,
    suppliers: {
      himka: e("himka"),
      dinamik: e("dinamik"),
      martas: e("martas"),
      basbug: e("basbug"),
      clb: e("clb"),
      himpeks: e("himpeks"),
      kayalar: e("kayalar"),
      davet: e("davet"),
      atak: e("atak"),
      babacan: e("babacan"),
      altay: e("altay"),
      dogan: e("dogan"),
      basari: e("basari"),
      cansun: e("cansun"),
      gys: e("gys"),
      otoismail: e("otoismail"),
      bilbenler: e("bilbenler"),
      rtk: e("rtk"),
      bmr: e("bmr"),
      kama: e("kama")
    },
    /** @deprecated Himka uyumluluğu */
    himkaTabOpen: t && Oe.himka.hasTab,
    tabUrl: Oe.himka.url
  };
}
function Wn() {
  return F.isPackaged ? se.join(process.resourcesPath, "chrome-extension") : se.join(F.getAppPath(), "chrome-extension");
}
function lt(t) {
  return new Promise((e, r) => {
    const n = [];
    t.on("data", (s) => n.push(s)), t.on("end", () => e(Buffer.concat(n).toString("utf8"))), t.on("error", r);
  });
}
function Zl(t) {
  Ls = Date.now();
  const e = t.extensionVersion;
  typeof e == "string" && e.trim() && (Us = e.trim());
  const r = t.suppliers;
  if (r && typeof r == "object") {
    for (const n of Ns) {
      const s = r[n];
      s && (Oe[n].hasTab = !!s.hasTab, Oe[n].url = s.url ?? null);
    }
    return;
  }
  Oe.himka.hasTab = !!t.hasTab, Oe.himka.url = t.url ?? null;
}
function Ql() {
  const t = as.createServer(async (e, r) => {
    if (r.setHeader("Access-Control-Allow-Origin", "*"), r.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS"), r.setHeader("Access-Control-Allow-Headers", "Content-Type"), e.method === "OPTIONS") {
      r.writeHead(204), r.end();
      return;
    }
    try {
      const n = e.url ?? "/";
      if (n === "/api/heartbeat" && e.method === "POST") {
        const s = JSON.parse(await lt(e));
        Zl(s), r.writeHead(200, { "Content-Type": "application/json" }), r.end(JSON.stringify({ ok: !0 }));
        return;
      }
      if (n.startsWith("/api/search-cancelled") && e.method === "GET") {
        const i = new URL(n, "http://127.0.0.1").searchParams.get("searchId") ?? "";
        r.writeHead(200, { "Content-Type": "application/json" }), r.end(JSON.stringify({ cancelled: Ml(i) }));
        return;
      }
      if (n.startsWith("/api/oem-cancelled") && e.method === "GET") {
        const i = new URL(n, "http://127.0.0.1").searchParams.get("oem") ?? "";
        r.writeHead(200, { "Content-Type": "application/json" }), r.end(JSON.stringify({ cancelled: Vl(i) }));
        return;
      }
      if (n === "/api/poll" && e.method === "GET") {
        const s = me.shift();
        r.writeHead(200, { "Content-Type": "application/json" }), r.end(JSON.stringify(s ?? {}));
        return;
      }
      if (n === "/api/focus-poll" && e.method === "GET") {
        const s = Ds.shift();
        r.writeHead(200, { "Content-Type": "application/json" }), r.end(JSON.stringify(s ? { supplier: s } : {}));
        return;
      }
      if (n === "/api/requeue" && e.method === "POST") {
        const s = JSON.parse(await lt(e));
        s != null && s.requestId && (s != null && s.supplier) && (s != null && s.oem) && me.push({
          requestId: s.requestId,
          searchId: typeof s.searchId == "string" ? s.searchId : void 0,
          oem: s.oem,
          supplier: s.supplier,
          createdAt: s.createdAt ?? Date.now()
        }), r.writeHead(200, { "Content-Type": "application/json" }), r.end(JSON.stringify({ ok: !0 }));
        return;
      }
      if (n === "/api/result" && e.method === "POST") {
        const s = JSON.parse(await lt(e)), i = $e.get(s.requestId);
        i && (clearTimeout(i.timer), $e.delete(s.requestId), i.resolve({
          ok: !!s.ok,
          error: typeof s.error == "string" ? s.error : void 0,
          noResults: !!s.noResults,
          rows: Array.isArray(s.rows) ? s.rows : void 0
        })), r.writeHead(200, { "Content-Type": "application/json" }), r.end(JSON.stringify({ ok: !0 }));
        return;
      }
      if (n.startsWith("/api/matched-stock-prices") && e.method === "GET") {
        const i = new URL(n, "http://127.0.0.1").searchParams.get("stockCode") ?? "", a = Ul(i);
        r.writeHead(200, { "Content-Type": "application/json" }), r.end(JSON.stringify(a));
        return;
      }
      if (n === "/api/open-oem-search" && e.method === "POST") {
        const s = JSON.parse(await lt(e)), i = typeof s.oem == "string" ? s.oem : "", a = s.background === !0, l = ql(i, { background: a });
        r.writeHead(200, { "Content-Type": "application/json" }), r.end(JSON.stringify({ ok: l }));
        return;
      }
      if (n === "/api/push-mercen-purchase-line" && e.method === "POST") {
        const s = JSON.parse(await lt(e)), i = Ms(s);
        r.writeHead(200, { "Content-Type": "application/json" }), r.end(JSON.stringify({ ok: i, queued: ft.length }));
        return;
      }
      if (n.startsWith("/api/take-mercen-purchase-line") && e.method === "GET") {
        const s = Wl();
        r.writeHead(200, { "Content-Type": "application/json" }), r.end(JSON.stringify(s ? { line: s } : {}));
        return;
      }
      r.writeHead(404), r.end();
    } catch {
      r.writeHead(500), r.end();
    }
  });
  return t.listen(Dl, Fl), t;
}
function q(t, e, r = 12e4) {
  const n = G(), s = Gl[t];
  if (!n.extensionConnected)
    return Promise.reject(
      new Error(
        `Mercen Chrome eklentisi bağlı değil. Bir kez eklentiyi kurun; sonra normal Chrome'da ${s} sekmesini açık tutun.`
      )
    );
  if (!n.suppliers[t].tabOpen)
    return Promise.reject(new Error(Jl[t]));
  const i = Zs(), a = Bs;
  return me.push({ requestId: i, searchId: a, oem: e, supplier: t, createdAt: Date.now() }), new Promise((l, o) => {
    const c = setTimeout(() => {
      $e.delete(i), o(
        new Error(
          `${s} araması zaman aşımı. Chrome eklentisini yenileyin; ${s} sekmesi açık ve yanıt veriyor olsun.`
        )
      );
    }, r);
    $e.set(i, {
      resolve: l,
      reject: o,
      timer: c,
      oem: e,
      searchId: a
    });
  });
}
function ec(t, e) {
  return q("himka", t, e);
}
function tc(t, e) {
  return q("dinamik", t, e);
}
function rc(t, e) {
  return q("martas", t, e);
}
function nc(t, e) {
  return q("basbug", t, e);
}
function sc(t, e) {
  return q("clb", t, e);
}
function ic(t, e) {
  return q("himpeks", t, e);
}
function ac(t, e) {
  return q("kayalar", t, e);
}
function oc(t, e) {
  return q("davet", t, e);
}
function lc(t, e) {
  return q("atak", t, e);
}
function cc(t, e) {
  return q("babacan", t, e);
}
function uc(t, e) {
  return q("altay", t, e);
}
function hc(t, e) {
  return q("dogan", t, e);
}
function dc(t, e) {
  return q("basari", t, e);
}
function fc(t, e) {
  return q("cansun", t, e);
}
function pc(t, e) {
  return q("gys", t, e);
}
function mc(t, e) {
  return q("otoismail", t, e);
}
function gc(t, e) {
  return q("rtk", t, e);
}
function yc(t, e) {
  return q("bmr", t, e);
}
function bc(t, e) {
  return q("kama", t, e);
}
const vc = "Dinamik";
function ur(t) {
  const e = t.replace(/\s/g, "").replace(/[^\d,.-]/g, "");
  return e ? e.includes(",") && e.includes(".") ? parseFloat(e.replace(/\./g, "").replace(",", ".")) || 0 : e.includes(",") ? parseFloat(e.replace(",", ".")) || 0 : parseFloat(e) || 0 : 0;
}
function _c(t) {
  const e = (t ?? "").trim();
  if (!e) return "—";
  const r = e.toLowerCase().replace(/\.$/, ""), n = r.replace(/^\d+\s+/, "");
  return /^(ad|tk|kg|lt|pk|set|mt|m2|cm)$/.test(n) ? n : /^(ad|tk|kg|lt|pk|set|mt|m2|cm)$/.test(r) ? r : e || "—";
}
function kc(t) {
  const e = t.trim().split(/\s+/).filter(Boolean);
  return e.length < 2 ? "" : e[0];
}
function wc(t) {
  var l, o, c, u;
  const e = (l = t.productName) == null ? void 0 : l.trim();
  if (!e) return null;
  const r = ur(t.netPrice ?? ""), n = ur(t.listeFiyat ?? ""), s = ur(t.kdvliMaliyet ?? ""), i = H(t.refNo ?? ""), a = i[0] ?? "—";
  return {
    supplier: vc,
    oemCode: a,
    oemCodes: i.length ? i : void 0,
    imageUrl: null,
    hasProductImage: !!t.hasProductImage,
    brand: ((o = t.brand) != null && o.trim() && t.brand.trim() !== "—" ? t.brand.trim() : kc(t.stockCode ?? "")) || "—",
    stockCode: ((c = t.stockCode) == null ? void 0 : c.trim()) || "—",
    productName: e,
    unit: _c(t.unit),
    stock: ((u = t.stock) == null ? void 0 : u.trim()) || "—",
    stockWarehouses: t.warehousesInStock && t.warehousesInStock.length > 0 ? t.warehousesInStock : void 0,
    listeFiyati: n,
    kdvliMaliyet: s,
    kdvliNetFiyat: r,
    currency: "TRY"
  };
}
async function Sc(t) {
  var i, a, l;
  const e = await tc(t);
  if (!e.ok)
    throw new Error(e.error ?? "Dinamik araması başarısız");
  const r = e.rows ?? [];
  if (r.length === 0)
    return [];
  const n = r.map((o) => wc(o)).filter((o) => o !== null);
  if (n.length === 0) {
    const o = ((i = r[0]) == null ? void 0 : i.productName) ?? ((l = (a = r[0]) == null ? void 0 : a.cells) == null ? void 0 : l.join(" | ")) ?? "";
    throw new Error(
      `Dinamik'ten ${r.length} satır okundu ama eşleştirilemedi. Örnek: ${String(o).slice(0, 120)}`
    );
  }
  const s = /* @__PURE__ */ new Map();
  for (const o of n) {
    const c = `${o.stockCode}|${(o.oemCodes ?? [o.oemCode]).join(",")}|${o.productName}|${o.kdvliNetFiyat}|${o.brand}`;
    s.has(c) || s.set(c, o);
  }
  return [...s.values()];
}
function Ec(t) {
  const e = t.toLowerCase();
  return /\$|usd|dolar/.test(e) ? "USD" : /€|eur/.test(e) ? "EUR" : "TRY";
}
function ie(t) {
  const e = t.trim();
  if (!e) return { value: 0, currency: "TRY" };
  const r = Ec(e), n = e.replace(/\s/g, "").replace(/[^\d,.-]/g, "");
  if (!n) return { value: 0, currency: r };
  let s = 0;
  return n.includes(",") && n.includes(".") ? s = parseFloat(n.replace(/\./g, "").replace(",", ".")) || 0 : n.includes(",") ? s = parseFloat(n.replace(",", ".")) || 0 : s = parseFloat(n) || 0, { value: s, currency: r };
}
const Tc = "Himka";
function zn(t) {
  const e = t.replace(/\s/g, "").replace(/[^\d,.-]/g, "");
  return e ? e.includes(",") && e.includes(".") ? parseFloat(e.replace(/\./g, "").replace(",", ".")) || 0 : e.includes(",") ? parseFloat(e.replace(",", ".")) || 0 : parseFloat(e) || 0 : 0;
}
function Cc(t) {
  let e = (t ?? "").trim().toLowerCase().replace(/\s+/g, " ");
  if (!e) return "—";
  if (e = e.replace(/^\d+\s+/, "").replace(/\.$/, ""), /^(ad|tk|kg|lt|pk|set|mt|m2|cm)$/.test(e)) return e;
  const r = (t ?? "").trim().toLowerCase().match(/^(?:\d+\s+)?(ad|tk|kg|lt|pk|set|mt|m2|cm)\.?$/i);
  return r ? r[1].toLowerCase() : (t == null ? void 0 : t.trim()) || "—";
}
function Ac(t) {
  var o, c, u, h;
  const e = (o = t.productName) == null ? void 0 : o.trim();
  if (!e) return null;
  const r = zn(t.netPrice ?? ""), n = ie(t.listeFiyat ?? ""), s = n.value, i = zn(t.kdvliMaliyet ?? ""), a = H(t.refNo ?? ""), l = a[0] ?? "—";
  return {
    supplier: Tc,
    oemCode: l,
    oemCodes: a.length ? a : void 0,
    imageUrl: null,
    hasProductImage: !!t.hasProductImage,
    brand: ((c = t.brand) == null ? void 0 : c.trim()) || "—",
    stockCode: ((u = t.stockCode) == null ? void 0 : u.trim()) || "—",
    productName: e,
    unit: Cc(t.unit),
    stock: ((h = t.stock) == null ? void 0 : h.trim()) || "—",
    listeFiyati: s,
    ...s > 0 && n.currency !== "TRY" ? { listeFiyatiCurrency: n.currency } : {},
    kdvliMaliyet: i,
    kdvliNetFiyat: r,
    currency: "TRY"
  };
}
async function Rc(t) {
  var i, a, l;
  const e = await ec(t);
  if (!e.ok)
    throw new Error(e.error ?? "Himka araması başarısız");
  const r = e.rows ?? [];
  if (r.length === 0)
    return [];
  const n = r.map((o) => Ac(o)).filter((o) => o !== null);
  if (n.length === 0) {
    const o = ((i = r[0]) == null ? void 0 : i.productName) ?? ((l = (a = r[0]) == null ? void 0 : a.cells) == null ? void 0 : l.join(" | ")) ?? "";
    throw new Error(
      `Himka'dan ${r.length} satır okundu ama eşleştirilemedi. Örnek: ${String(o).slice(0, 120)}`
    );
  }
  const s = /* @__PURE__ */ new Map();
  for (const o of n) {
    const c = `${o.stockCode}|${(o.oemCodes ?? [o.oemCode]).join(",")}|${o.productName}|${o.kdvliNetFiyat}|${o.brand}`;
    s.has(c) || s.set(c, o);
  }
  return [...s.values()];
}
const Pc = "Başbuğ";
function hr(t) {
  const e = t.replace(/\s/g, "").replace(/[^\d,.-]/g, "");
  return e ? e.includes(",") && e.includes(".") ? parseFloat(e.replace(/\./g, "").replace(",", ".")) || 0 : e.includes(",") ? parseFloat(e.replace(",", ".")) || 0 : parseFloat(e) || 0 : 0;
}
function Oc(t) {
  const e = (t ?? "").trim().toLowerCase().replace(/\.$/, "");
  return e ? /^(ad|tk|kg|lt|pk|set|mt|m2|cm)$/.test(e) ? e : (t == null ? void 0 : t.trim()) || "—" : "—";
}
function $c(t) {
  var l, o, c, u;
  const e = (l = t.productName) == null ? void 0 : l.trim();
  if (!e) return null;
  const r = hr(t.netPrice ?? ""), n = hr(t.listeFiyat ?? ""), s = hr(t.kdvliMaliyet ?? ""), i = H(t.refNo ?? ""), a = i[0] ?? "—";
  return {
    supplier: Pc,
    oemCode: a,
    oemCodes: i.length ? i : void 0,
    imageUrl: null,
    hasProductImage: !!t.hasProductImage,
    brand: ((o = t.brand) == null ? void 0 : o.trim()) || "—",
    stockCode: ((c = t.stockCode) == null ? void 0 : c.trim()) || "—",
    productName: e,
    unit: Oc(t.unit),
    stock: ((u = t.stock) == null ? void 0 : u.trim()) || "—",
    stockWarehouses: t.warehousesInStock && t.warehousesInStock.length > 0 ? t.warehousesInStock : void 0,
    listeFiyati: n,
    kdvliMaliyet: s,
    kdvliNetFiyat: r,
    currency: "TRY"
  };
}
async function Ic(t) {
  var i, a, l;
  const e = await nc(t);
  if (!e.ok)
    throw new Error(e.error ?? "Başbuğ araması başarısız");
  const r = e.rows ?? [];
  if (r.length === 0)
    throw new Error("Başbuğ tablosunda satır bulunamadı (eklenti 0 satır döndü).");
  const n = r.map((o) => $c(o)).filter((o) => o !== null);
  if (n.length === 0) {
    const o = ((i = r[0]) == null ? void 0 : i.productName) ?? ((l = (a = r[0]) == null ? void 0 : a.cells) == null ? void 0 : l.join(" | ")) ?? "";
    throw new Error(
      `Başbuğ'dan ${r.length} satır okundu ama eşleştirilemedi. Örnek: ${String(o).slice(0, 120)}`
    );
  }
  const s = /* @__PURE__ */ new Map();
  for (const o of n) {
    const c = `${o.stockCode}|${(o.oemCodes ?? [o.oemCode]).join(",")}|${o.productName}|${o.kdvliNetFiyat}|${o.brand}`;
    s.has(c) || s.set(c, o);
  }
  return [...s.values()];
}
const jc = "Martaş";
function dr(t) {
  const e = t.replace(/\s/g, "").replace(/[^\d,.-]/g, "");
  return e ? e.includes(",") && e.includes(".") ? parseFloat(e.replace(/\./g, "").replace(",", ".")) || 0 : e.includes(",") ? parseFloat(e.replace(",", ".")) || 0 : parseFloat(e) || 0 : 0;
}
function Nc(t) {
  const e = (t ?? "").trim().toLowerCase().replace(/\.$/, "");
  return e ? /^(ad|tk|kg|lt|pk|set|mt|m2|cm)$/.test(e) ? e : (t == null ? void 0 : t.trim()) || "—" : "—";
}
function xc(t) {
  var l, o, c, u;
  const e = (l = t.productName) == null ? void 0 : l.trim();
  if (!e) return null;
  const r = dr(t.netPrice ?? ""), n = dr(t.listeFiyat ?? ""), s = dr(t.kdvliMaliyet ?? ""), i = H(t.refNo ?? ""), a = i[0] ?? "—";
  return {
    supplier: jc,
    oemCode: a,
    oemCodes: i.length ? i : void 0,
    imageUrl: null,
    hasProductImage: !!t.hasProductImage,
    brand: ((o = t.brand) == null ? void 0 : o.trim()) || "—",
    stockCode: ((c = t.stockCode) == null ? void 0 : c.trim()) || "—",
    productName: e,
    unit: Nc(t.unit),
    stock: ((u = t.stock) == null ? void 0 : u.trim()) || "—",
    stockWarehouses: t.warehousesInStock && t.warehousesInStock.length > 0 ? t.warehousesInStock : void 0,
    listeFiyati: n,
    kdvliMaliyet: s,
    kdvliNetFiyat: r,
    currency: "TRY"
  };
}
async function Lc(t) {
  var i, a, l;
  const e = await rc(t);
  if (!e.ok)
    throw new Error(e.error ?? "Martaş araması başarısız");
  const r = e.rows ?? [];
  if (r.length === 0)
    throw new Error("Martaş tablosunda satır bulunamadı (eklenti 0 satır döndü).");
  const n = r.map((o) => xc(o)).filter((o) => o !== null);
  if (n.length === 0) {
    const o = ((i = r[0]) == null ? void 0 : i.productName) ?? ((l = (a = r[0]) == null ? void 0 : a.cells) == null ? void 0 : l.join(" | ")) ?? "";
    throw new Error(
      `Martaş'tan ${r.length} satır okundu ama eşleştirilemedi. Örnek: ${String(o).slice(0, 120)}`
    );
  }
  const s = /* @__PURE__ */ new Map();
  for (const o of n) {
    const c = `${o.stockCode}|${(o.oemCodes ?? [o.oemCode]).join(",")}|${o.productName}|${o.kdvliNetFiyat}|${o.brand}`;
    s.has(c) || s.set(c, o);
  }
  return [...s.values()];
}
const Uc = "CLB";
function qn(t) {
  const e = t.replace(/\s/g, "").replace(/[^\d,.-]/g, "");
  return e ? e.includes(",") && e.includes(".") ? parseFloat(e.replace(/\./g, "").replace(",", ".")) || 0 : e.includes(",") ? parseFloat(e.replace(",", ".")) || 0 : parseFloat(e) || 0 : 0;
}
function Dc(t) {
  const e = (t ?? "").trim().toLowerCase().replace(/\.$/, "");
  return e ? /^(ad|tk|kg|lt|pk|set|mt|m2|cm)$/.test(e) ? e : (t == null ? void 0 : t.trim()) || "—" : "—";
}
function Fc(t) {
  var o, c, u, h;
  const e = (o = t.productName) == null ? void 0 : o.trim();
  if (!e) return null;
  const r = qn(t.netPrice ?? ""), n = ie(t.listeFiyat ?? ""), s = n.value, i = qn(t.kdvliMaliyet ?? ""), a = H(t.refNo ?? ""), l = a[0] ?? "—";
  return {
    supplier: Uc,
    oemCode: l,
    oemCodes: a.length ? a : void 0,
    imageUrl: null,
    hasProductImage: !!t.hasProductImage,
    brand: ((c = t.brand) == null ? void 0 : c.trim()) || "—",
    stockCode: ((u = t.stockCode) == null ? void 0 : u.trim()) || "—",
    productName: e,
    unit: Dc(t.unit),
    stock: ((h = t.stock) == null ? void 0 : h.trim()) || "—",
    stockWarehouses: t.warehousesInStock && t.warehousesInStock.length > 0 ? t.warehousesInStock : void 0,
    listeFiyati: s,
    ...s > 0 && n.currency !== "TRY" ? { listeFiyatiCurrency: n.currency } : {},
    kdvliMaliyet: i,
    kdvliNetFiyat: r,
    currency: "TRY"
  };
}
async function Bc(t) {
  var i, a, l;
  const e = await sc(t);
  if (!e.ok)
    throw new Error(e.error ?? "CLB araması başarısız");
  const r = e.rows ?? [];
  if (r.length === 0)
    throw new Error("CLB tablosunda satır bulunamadı (eklenti 0 satır döndü).");
  const n = r.map((o) => Fc(o)).filter((o) => o !== null);
  if (n.length === 0) {
    const o = ((i = r[0]) == null ? void 0 : i.productName) ?? ((l = (a = r[0]) == null ? void 0 : a.cells) == null ? void 0 : l.join(" | ")) ?? "";
    throw new Error(
      `CLB'den ${r.length} satır okundu ama eşleştirilemedi. Örnek: ${String(o).slice(0, 120)}`
    );
  }
  const s = /* @__PURE__ */ new Map();
  for (const o of n) {
    const c = `${o.stockCode}|${(o.oemCodes ?? [o.oemCode]).join(",")}|${o.productName}|${o.kdvliNetFiyat}|${o.brand}`;
    s.has(c) || s.set(c, o);
  }
  return [...s.values()];
}
const Mc = "Himpeks";
function Vn(t) {
  const e = t.replace(/\s/g, "").replace(/[^\d,.-]/g, "");
  return e ? e.includes(",") && e.includes(".") ? parseFloat(e.replace(/\./g, "").replace(",", ".")) || 0 : e.includes(",") ? parseFloat(e.replace(",", ".")) || 0 : parseFloat(e) || 0 : 0;
}
function Hc(t) {
  const e = (t ?? "").trim().toLowerCase().replace(/\.$/, "");
  return e ? /^(ad|tk|kg|lt|pk|set|mt|m2|cm)$/.test(e) ? e : (t == null ? void 0 : t.trim()) || "—" : "—";
}
function Wc(t) {
  var o, c, u, h;
  const e = (o = t.productName) == null ? void 0 : o.trim();
  if (!e) return null;
  const r = Vn(t.netPrice ?? ""), n = ie(t.listeFiyat ?? ""), s = n.value, i = Vn(t.kdvliMaliyet ?? ""), a = H(t.refNo ?? ""), l = a[0] ?? "—";
  return {
    supplier: Mc,
    oemCode: l,
    oemCodes: a.length ? a : void 0,
    imageUrl: null,
    hasProductImage: !!t.hasProductImage,
    brand: ((c = t.brand) == null ? void 0 : c.trim()) || "—",
    stockCode: ((u = t.stockCode) == null ? void 0 : u.trim()) || "—",
    productName: e,
    unit: Hc(t.unit),
    stock: ((h = t.stock) == null ? void 0 : h.trim()) || "—",
    stockWarehouses: t.warehousesInStock && t.warehousesInStock.length > 0 ? t.warehousesInStock : void 0,
    listeFiyati: s,
    ...s > 0 && n.currency !== "TRY" ? { listeFiyatiCurrency: n.currency } : {},
    kdvliMaliyet: i,
    kdvliNetFiyat: r,
    currency: "TRY"
  };
}
async function zc(t) {
  var i, a, l;
  const e = await ic(t);
  if (!e.ok)
    throw new Error(e.error ?? "Himpeks araması başarısız");
  const r = e.rows ?? [];
  if (r.length === 0)
    return [];
  const n = r.map((o) => Wc(o)).filter((o) => o !== null);
  if (n.length === 0) {
    const o = ((i = r[0]) == null ? void 0 : i.productName) ?? ((l = (a = r[0]) == null ? void 0 : a.cells) == null ? void 0 : l.join(" | ")) ?? "";
    throw new Error(
      `Himpeks'ten ${r.length} satır okundu ama eşleştirilemedi. Örnek: ${String(o).slice(0, 120)}`
    );
  }
  const s = /* @__PURE__ */ new Map();
  for (const o of n) {
    const c = `${o.stockCode}|${(o.oemCodes ?? [o.oemCode]).join(",")}|${o.productName}|${o.kdvliNetFiyat}|${o.brand}`;
    s.has(c) || s.set(c, o);
  }
  return [...s.values()];
}
const qc = "Kayalar";
function Kn(t) {
  const e = t.replace(/\s/g, "").replace(/[^\d,.-]/g, "");
  return e ? e.includes(",") && e.includes(".") ? parseFloat(e.replace(/\./g, "").replace(",", ".")) || 0 : e.includes(",") ? parseFloat(e.replace(",", ".")) || 0 : parseFloat(e) || 0 : 0;
}
function Vc(t) {
  const e = (t ?? "").trim().toLowerCase().replace(/\.$/, "");
  return e ? /^(ad|tk|kg|lt|pk|set|mt|m2|cm)$/.test(e) ? e : (t == null ? void 0 : t.trim()) || "—" : "—";
}
function Kc(t) {
  var o, c, u, h;
  const e = (o = t.productName) == null ? void 0 : o.trim();
  if (!e) return null;
  const r = Kn(t.netPrice ?? ""), n = ie(t.listeFiyat ?? ""), s = n.value, i = Kn(t.kdvliMaliyet ?? ""), a = H(t.refNo ?? ""), l = a[0] ?? "—";
  return {
    supplier: qc,
    oemCode: l,
    oemCodes: a.length ? a : void 0,
    imageUrl: null,
    hasProductImage: !!t.hasProductImage,
    brand: ((c = t.brand) == null ? void 0 : c.trim()) || "—",
    stockCode: ((u = t.stockCode) == null ? void 0 : u.trim()) || "—",
    productName: e,
    unit: Vc(t.unit),
    stock: ((h = t.stock) == null ? void 0 : h.trim()) || "—",
    stockWarehouses: t.warehousesInStock && t.warehousesInStock.length > 0 ? t.warehousesInStock : void 0,
    listeFiyati: s,
    ...s > 0 && n.currency !== "TRY" ? { listeFiyatiCurrency: n.currency } : {},
    kdvliMaliyet: i,
    kdvliNetFiyat: r,
    currency: "TRY"
  };
}
async function Gc(t) {
  var i, a, l;
  const e = await ac(t);
  if (!e.ok)
    throw new Error(e.error ?? "Kayalar araması başarısız");
  const r = e.rows ?? [];
  if (r.length === 0)
    return [];
  const n = r.map((o) => Kc(o)).filter((o) => o !== null);
  if (n.length === 0) {
    const o = ((i = r[0]) == null ? void 0 : i.productName) ?? ((l = (a = r[0]) == null ? void 0 : a.cells) == null ? void 0 : l.join(" | ")) ?? "";
    throw new Error(
      `Kayalar'dan ${r.length} satır okundu ama eşleştirilemedi. Örnek: ${String(o).slice(0, 120)}`
    );
  }
  const s = /* @__PURE__ */ new Map();
  for (const o of n) {
    const c = `${o.stockCode}|${(o.oemCodes ?? [o.oemCode]).join(",")}|${o.productName}|${o.kdvliNetFiyat}|${o.brand}`;
    s.has(c) || s.set(c, o);
  }
  return [...s.values()];
}
const Jc = "Davet Otomotiv";
function Gn(t) {
  const e = t.replace(/\s/g, "").replace(/[^\d,.-]/g, "");
  return e ? e.includes(",") && e.includes(".") ? parseFloat(e.replace(/\./g, "").replace(",", ".")) || 0 : e.includes(",") ? parseFloat(e.replace(",", ".")) || 0 : parseFloat(e) || 0 : 0;
}
function Yc(t) {
  let e = (t ?? "").trim().toLowerCase().replace(/\s+/g, " ");
  if (!e) return "—";
  if (e = e.replace(/^\d+\s+/, "").replace(/\.$/, ""), /^(ad|tk|kg|lt|pk|set|mt|m2|cm)$/.test(e)) return e;
  const r = (t ?? "").trim().toLowerCase().match(/^(?:\d+\s+)?(ad|tk|kg|lt|pk|set|mt|m2|cm)\.?$/i);
  return r ? r[1].toLowerCase() : (t == null ? void 0 : t.trim()) || "—";
}
function Xc(t) {
  var o, c, u, h;
  const e = (o = t.productName) == null ? void 0 : o.trim();
  if (!e) return null;
  const r = Gn(t.netPrice ?? ""), n = ie(t.listeFiyat ?? ""), s = n.value, i = Gn(t.kdvliMaliyet ?? ""), a = H(t.refNo ?? ""), l = a[0] ?? "—";
  return {
    supplier: Jc,
    oemCode: l,
    oemCodes: a.length ? a : void 0,
    imageUrl: null,
    hasProductImage: !!t.hasProductImage,
    brand: ((c = t.brand) == null ? void 0 : c.trim()) || "—",
    stockCode: ((u = t.stockCode) == null ? void 0 : u.trim()) || "—",
    productName: e,
    unit: Yc(t.unit),
    stock: ((h = t.stock) == null ? void 0 : h.trim()) || "—",
    stockWarehouses: t.warehousesInStock && t.warehousesInStock.length > 0 ? t.warehousesInStock : void 0,
    listeFiyati: s,
    ...s > 0 && n.currency !== "TRY" ? { listeFiyatiCurrency: n.currency } : {},
    kdvliMaliyet: i,
    kdvliNetFiyat: r,
    currency: "TRY"
  };
}
async function Zc(t) {
  var i, a, l;
  const e = await oc(t);
  if (!e.ok)
    throw new Error(e.error ?? "Davet Otomotiv araması başarısız");
  const r = e.rows ?? [];
  if (r.length === 0)
    return [];
  const n = r.map((o) => Xc(o)).filter((o) => o !== null);
  if (n.length === 0) {
    const o = ((i = r[0]) == null ? void 0 : i.productName) ?? ((l = (a = r[0]) == null ? void 0 : a.cells) == null ? void 0 : l.join(" | ")) ?? "";
    throw new Error(
      `Davet Otomotiv'den ${r.length} satır okundu ama eşleştirilemedi. Örnek: ${String(o).slice(0, 120)}`
    );
  }
  const s = /* @__PURE__ */ new Map();
  for (const o of n) {
    const c = `${o.stockCode}|${(o.oemCodes ?? [o.oemCode]).join(",")}|${o.productName}|${o.kdvliNetFiyat}|${o.brand}`;
    s.has(c) || s.set(c, o);
  }
  return [...s.values()];
}
const Qc = "Atak";
function eu(t) {
  const e = t.replace(/\s/g, "").replace(/[^\d,.-]/g, "");
  return e ? e.includes(",") && e.includes(".") ? parseFloat(e.replace(/\./g, "").replace(",", ".")) || 0 : e.includes(",") ? parseFloat(e.replace(",", ".")) || 0 : parseFloat(e) || 0 : 0;
}
function tu(t) {
  const e = (t ?? "").trim().toLowerCase().replace(/\.$/, "");
  return e ? /^(ad|tk|kg|lt|pk|set|mt|m2|cm)$/.test(e) ? e : (t == null ? void 0 : t.trim()) || "—" : "—";
}
function ru(t, e) {
  var h, f, d, m;
  const r = (h = t.productName) == null ? void 0 : h.trim();
  if (!r) return null;
  const n = ie(t.listeFiyat ?? ""), s = n.value, i = eu(t.kdvliNetTooltip ?? t.kdvliMaliyet ?? t.netPrice ?? ""), a = i, l = i, o = ((f = t.stockCode) == null ? void 0 : f.trim()) || "—", c = o !== "—" ? o : H(e)[0] ?? "—", u = o !== "—" ? [o] : H(e);
  return {
    supplier: Qc,
    oemCode: c,
    oemCodes: u.length ? u : void 0,
    imageUrl: null,
    hasProductImage: !!t.hasProductImage,
    brand: ((d = t.brand) == null ? void 0 : d.trim()) || "—",
    stockCode: o,
    productName: r,
    unit: tu(t.unit),
    stock: ((m = t.stock) == null ? void 0 : m.trim()) || "—",
    stockWarehouses: t.warehousesInStock && t.warehousesInStock.length > 0 ? t.warehousesInStock : void 0,
    listeFiyati: s,
    ...s > 0 && n.currency !== "TRY" ? { listeFiyatiCurrency: n.currency } : {},
    kdvliMaliyet: a,
    kdvliNetFiyat: l,
    currency: "TRY"
  };
}
async function nu(t) {
  var i, a, l;
  const e = await lc(t);
  if (!e.ok)
    throw new Error(e.error ?? "Atak araması başarısız");
  const r = e.rows ?? [];
  if (r.length === 0)
    return [];
  const n = r.map((o) => ru(o, t)).filter((o) => o !== null);
  if (n.length === 0) {
    const o = ((i = r[0]) == null ? void 0 : i.productName) ?? ((l = (a = r[0]) == null ? void 0 : a.cells) == null ? void 0 : l.join(" | ")) ?? "";
    throw new Error(
      `Atak'tan ${r.length} satır okundu ama eşleştirilemedi. Örnek: ${String(o).slice(0, 120)}`
    );
  }
  const s = /* @__PURE__ */ new Map();
  for (const o of n) {
    const c = `${o.stockCode}|${(o.oemCodes ?? [o.oemCode]).join(",")}|${o.productName}|${o.kdvliNetFiyat}|${o.brand}`;
    s.has(c) || s.set(c, o);
  }
  return [...s.values()];
}
const su = "Babacan";
function iu(t) {
  const e = t.replace(/\s/g, "").replace(/[^\d,.-]/g, "");
  return e ? e.includes(",") && e.includes(".") ? parseFloat(e.replace(/\./g, "").replace(",", ".")) || 0 : e.includes(",") ? parseFloat(e.replace(",", ".")) || 0 : parseFloat(e) || 0 : 0;
}
function au(t) {
  const e = (t ?? "").trim().toLowerCase().replace(/\.$/, "");
  return e ? /^(ad|tk|kg|lt|pk|set|mt|m2|cm)$/.test(e) ? e : (t == null ? void 0 : t.trim()) || "—" : "—";
}
function ou(t, e) {
  var h, f, d, m;
  const r = (h = t.productName) == null ? void 0 : h.trim();
  if (!r) return null;
  const n = ie(t.listeFiyat ?? ""), s = n.value, i = iu(t.kdvliNetTooltip ?? t.kdvliMaliyet ?? t.netPrice ?? ""), a = i, l = i, o = ((f = t.stockCode) == null ? void 0 : f.trim()) || "—", c = H(t.refNo ?? ""), u = c[0] ?? (o !== "—" ? o : H(e)[0] ?? "—");
  return {
    supplier: su,
    oemCode: u,
    oemCodes: c.length > 0 ? c : void 0,
    imageUrl: null,
    hasProductImage: !!t.hasProductImage,
    brand: ((d = t.brand) == null ? void 0 : d.trim()) || "—",
    stockCode: o,
    productName: r,
    unit: au(t.unit),
    stock: ((m = t.stock) == null ? void 0 : m.trim()) || "—",
    stockWarehouses: t.warehousesInStock && t.warehousesInStock.length > 0 ? t.warehousesInStock : void 0,
    listeFiyati: s,
    ...s > 0 && n.currency !== "TRY" ? { listeFiyatiCurrency: n.currency } : {},
    kdvliMaliyet: a,
    kdvliNetFiyat: l,
    currency: "TRY"
  };
}
async function lu(t) {
  var i, a, l;
  const e = await cc(t);
  if (!e.ok)
    throw new Error(e.error ?? "Babacan araması başarısız");
  const r = e.rows ?? [];
  if (r.length === 0)
    return [];
  const n = r.map((o) => ou(o, t)).filter((o) => o !== null);
  if (n.length === 0) {
    const o = ((i = r[0]) == null ? void 0 : i.productName) ?? ((l = (a = r[0]) == null ? void 0 : a.cells) == null ? void 0 : l.join(" | ")) ?? "";
    throw new Error(
      `Babacan'dan ${r.length} satır okundu ama eşleştirilemedi. Örnek: ${String(o).slice(0, 120)}`
    );
  }
  const s = /* @__PURE__ */ new Map();
  for (const o of n) {
    const c = `${o.stockCode}|${(o.oemCodes ?? [o.oemCode]).join(",")}|${o.productName}|${o.kdvliNetFiyat}|${o.brand}`;
    s.has(c) || s.set(c, o);
  }
  return [...s.values()];
}
const cu = "Altay";
function uu(t) {
  const e = t.replace(/\s/g, "").replace(/[^\d,.-]/g, "");
  return e ? e.includes(",") && e.includes(".") ? parseFloat(e.replace(/\./g, "").replace(",", ".")) || 0 : e.includes(",") ? parseFloat(e.replace(",", ".")) || 0 : parseFloat(e) || 0 : 0;
}
function hu(t) {
  const e = (t ?? "").trim().toLowerCase().replace(/\.$/, "");
  return e ? /^(ad|tk|kg|lt|pk|set|mt|m2|cm)$/.test(e) ? e : (t == null ? void 0 : t.trim()) || "—" : "—";
}
function du(t, e) {
  var d, m, b, _;
  const r = (d = t.productName) == null ? void 0 : d.trim();
  if (!r) return null;
  const n = ie(t.listeFiyat ?? ""), s = n.value, i = ((m = t.stockCode) == null ? void 0 : m.trim()) || "—";
  let a = uu(t.kdvliNetTooltip ?? t.kdvliMaliyet ?? t.netPrice ?? "");
  const l = (i + (t.refNo ?? "")).replace(/\D/g, ""), o = String(Math.round(a)).replace(/\D/g, "");
  a > 0 && s > 300 && (a > s * 1.02 || a < s * 0.12 || l.length >= 6 && o.length >= 6 && (l.includes(o) || o.includes(l))) && (a = 0);
  const c = a, u = a, h = H(t.refNo ?? ""), f = h[0] ?? (i !== "—" ? i : H(e)[0] ?? "—");
  return {
    supplier: cu,
    oemCode: f,
    oemCodes: h.length ? h : void 0,
    imageUrl: null,
    hasProductImage: !!t.hasProductImage,
    brand: ((b = t.brand) == null ? void 0 : b.trim()) || "—",
    stockCode: i,
    productName: r,
    unit: hu(t.unit),
    stock: ((_ = t.stock) == null ? void 0 : _.trim()) || "—",
    stockWarehouses: t.warehousesInStock && t.warehousesInStock.length > 0 ? t.warehousesInStock : void 0,
    listeFiyati: s,
    ...s > 0 && n.currency !== "TRY" ? { listeFiyatiCurrency: n.currency } : {},
    kdvliMaliyet: c,
    kdvliNetFiyat: u,
    currency: "TRY"
  };
}
async function fu(t) {
  var i, a, l;
  const e = await uc(t);
  if (!e.ok)
    throw new Error(e.error ?? "Altay araması başarısız");
  const r = e.rows ?? [];
  if (r.length === 0)
    return [];
  const n = r.map((o) => du(o, t)).filter((o) => o !== null);
  if (n.length === 0) {
    const o = ((i = r[0]) == null ? void 0 : i.productName) ?? ((l = (a = r[0]) == null ? void 0 : a.cells) == null ? void 0 : l.join(" | ")) ?? "";
    throw new Error(
      `Altay'dan ${r.length} satır okundu ama eşleştirilemedi. Örnek: ${String(o).slice(0, 120)}`
    );
  }
  const s = /* @__PURE__ */ new Map();
  for (const o of n) {
    const c = `${o.stockCode}|${(o.oemCodes ?? [o.oemCode]).join(",")}|${o.productName}|${o.kdvliNetFiyat}|${o.brand}`;
    s.has(c) || s.set(c, o);
  }
  return [...s.values()];
}
const pu = "Doğan";
function mu(t) {
  const e = t.replace(/\s/g, "").replace(/[^\d,.-]/g, "");
  return e ? e.includes(",") && e.includes(".") ? parseFloat(e.replace(/\./g, "").replace(",", ".")) || 0 : e.includes(",") ? parseFloat(e.replace(",", ".")) || 0 : parseFloat(e) || 0 : 0;
}
function gu(t) {
  const e = (t ?? "").trim().toLowerCase().replace(/\.$/, "");
  return e ? /^(ad|tk|kg|lt|pk|set|mt|m2|cm)$/.test(e) ? e : (t == null ? void 0 : t.trim()) || "—" : "—";
}
function yu(t, e) {
  var h, f, d, m;
  const r = (h = t.productName) == null ? void 0 : h.trim();
  if (!r) return null;
  const n = ie(t.listeFiyat ?? ""), s = n.value, i = mu(t.kdvliNetTooltip ?? t.kdvliMaliyet ?? t.netPrice ?? ""), a = i, l = i, o = ((f = t.stockCode) == null ? void 0 : f.trim()) || "—", c = H(t.refNo ?? ""), u = c[0] ?? (o !== "—" ? o : H(e)[0] ?? "—");
  return {
    supplier: pu,
    oemCode: u,
    oemCodes: c.length > 0 ? c : void 0,
    imageUrl: null,
    hasProductImage: !!t.hasProductImage,
    brand: ((d = t.brand) == null ? void 0 : d.trim()) || "—",
    stockCode: o,
    productName: r,
    unit: gu(t.unit),
    stock: ((m = t.stock) == null ? void 0 : m.trim()) || "—",
    stockWarehouses: t.warehousesInStock && t.warehousesInStock.length > 0 ? t.warehousesInStock : void 0,
    listeFiyati: s,
    ...s > 0 && n.currency !== "TRY" ? { listeFiyatiCurrency: n.currency } : {},
    kdvliMaliyet: a,
    kdvliNetFiyat: l,
    currency: "TRY"
  };
}
async function bu(t) {
  var i, a, l;
  const e = await hc(t);
  if (!e.ok)
    throw new Error(e.error ?? "Doğan araması başarısız");
  const r = e.rows ?? [];
  if (r.length === 0)
    return [];
  const n = r.map((o) => yu(o, t)).filter((o) => o !== null);
  if (n.length === 0) {
    const o = ((i = r[0]) == null ? void 0 : i.productName) ?? ((l = (a = r[0]) == null ? void 0 : a.cells) == null ? void 0 : l.join(" | ")) ?? "";
    throw new Error(
      `Doğan'dan ${r.length} satır okundu ama eşleştirilemedi. Örnek: ${String(o).slice(0, 120)}`
    );
  }
  const s = /* @__PURE__ */ new Map();
  for (const o of n) {
    const c = `${o.stockCode}|${(o.oemCodes ?? [o.oemCode]).join(",")}|${o.productName}|${o.kdvliNetFiyat}|${o.brand}`;
    s.has(c) || s.set(c, o);
  }
  return [...s.values()];
}
const vu = "Başarı";
function _u(t) {
  const e = t.replace(/\s/g, "").replace(/[^\d,.-]/g, "");
  return e ? e.includes(",") && e.includes(".") ? parseFloat(e.replace(/\./g, "").replace(",", ".")) || 0 : e.includes(",") ? parseFloat(e.replace(",", ".")) || 0 : parseFloat(e) || 0 : 0;
}
function ku(t) {
  const e = (t ?? "").trim().toLowerCase().replace(/\.$/, "");
  return e ? /^(ad|tk|kg|lt|pk|set|mt|m2|cm)$/.test(e) ? e : (t == null ? void 0 : t.trim()) || "—" : "—";
}
function wu(t, e) {
  var h, f, d, m;
  const r = (h = t.productName) == null ? void 0 : h.trim();
  if (!r) return null;
  const n = ie(t.listeFiyat ?? ""), s = n.value, i = _u(t.kdvliNetTooltip ?? t.kdvliMaliyet ?? t.netPrice ?? ""), a = i, l = i, o = ((f = t.stockCode) == null ? void 0 : f.trim()) || "—", c = H(t.refNo ?? ""), u = c[0] ?? (o !== "—" ? o : H(e)[0] ?? "—");
  return {
    supplier: vu,
    oemCode: u,
    oemCodes: c.length > 0 ? c : void 0,
    imageUrl: null,
    hasProductImage: !!t.hasProductImage,
    brand: ((d = t.brand) == null ? void 0 : d.trim()) || "—",
    stockCode: o,
    productName: r,
    unit: ku(t.unit),
    stock: ((m = t.stock) == null ? void 0 : m.trim()) || "—",
    stockWarehouses: t.warehousesInStock && t.warehousesInStock.length > 0 ? t.warehousesInStock : void 0,
    listeFiyati: s,
    ...s > 0 && n.currency !== "TRY" ? { listeFiyatiCurrency: n.currency } : {},
    kdvliMaliyet: a,
    kdvliNetFiyat: l,
    currency: "TRY"
  };
}
async function Su(t) {
  var i, a, l;
  const e = await dc(t);
  if (!e.ok)
    throw new Error(e.error ?? "Başarı araması başarısız");
  const r = e.rows ?? [];
  if (r.length === 0)
    return [];
  const n = r.map((o) => wu(o, t)).filter((o) => o !== null);
  if (n.length === 0) {
    const o = ((i = r[0]) == null ? void 0 : i.productName) ?? ((l = (a = r[0]) == null ? void 0 : a.cells) == null ? void 0 : l.join(" | ")) ?? "";
    throw new Error(
      `Başarı'dan ${r.length} satır okundu ama eşleştirilemedi. Örnek: ${String(o).slice(0, 120)}`
    );
  }
  const s = /* @__PURE__ */ new Map();
  for (const o of n) {
    const c = `${o.stockCode}|${(o.oemCodes ?? [o.oemCode]).join(",")}|${o.productName}|${o.kdvliNetFiyat}|${o.brand}`;
    s.has(c) || s.set(c, o);
  }
  return [...s.values()];
}
const Eu = "Cansun";
function Tu(t) {
  const e = t.replace(/\s/g, "").replace(/[^\d,.-]/g, "");
  return e ? e.includes(",") && e.includes(".") ? parseFloat(e.replace(/\./g, "").replace(",", ".")) || 0 : e.includes(",") ? parseFloat(e.replace(",", ".")) || 0 : parseFloat(e) || 0 : 0;
}
function Cu(t) {
  const e = (t ?? "").trim().toLowerCase().replace(/\.$/, "");
  return e ? /^(ad|tk|kg|lt|pk|set|mt|m2|cm)$/.test(e) ? e : (t == null ? void 0 : t.trim()) || "—" : "—";
}
function Au(t) {
  var o, c, u, h;
  const e = (o = t.productName) == null ? void 0 : o.trim();
  if (!e) return null;
  const r = ie(t.listeFiyat ?? ""), n = r.value, s = Tu(t.kdvliNetTooltip ?? t.kdvliMaliyet ?? t.netPrice ?? ""), i = s, a = s, l = ((c = t.stockCode) == null ? void 0 : c.trim()) || "—";
  return {
    supplier: Eu,
    oemCode: "—",
    imageUrl: null,
    hasProductImage: !!t.hasProductImage,
    brand: ((u = t.brand) == null ? void 0 : u.trim()) || "—",
    stockCode: l,
    productName: e,
    unit: Cu(t.unit),
    stock: ((h = t.stock) == null ? void 0 : h.trim()) || "—",
    stockWarehouses: t.warehousesInStock && t.warehousesInStock.length > 0 ? t.warehousesInStock : void 0,
    listeFiyati: n,
    ...n > 0 ? { listeFiyatiCurrency: r.currency } : {},
    kdvliMaliyet: i,
    kdvliNetFiyat: a,
    currency: "TRY"
  };
}
async function Ru(t) {
  var i, a, l;
  const e = await fc(t);
  if (!e.ok)
    throw new Error(e.error ?? "Cansun araması başarısız");
  const r = e.rows ?? [];
  if (r.length === 0)
    return [];
  const n = r.map((o) => Au(o)).filter((o) => o !== null);
  if (n.length === 0) {
    const o = ((i = r[0]) == null ? void 0 : i.productName) ?? ((l = (a = r[0]) == null ? void 0 : a.cells) == null ? void 0 : l.join(" | ")) ?? "";
    throw new Error(
      `Cansun'dan ${r.length} satır okundu ama eşleştirilemedi. Örnek: ${String(o).slice(0, 120)}`
    );
  }
  const s = /* @__PURE__ */ new Map();
  for (const o of n) {
    const c = `${o.stockCode}|${o.productName}|${o.kdvliNetFiyat}|${o.brand}`;
    s.has(c) || s.set(c, o);
  }
  return [...s.values()];
}
const Pu = "GYS Auto";
function fr(t) {
  const e = t.replace(/\s/g, "").replace(/[^\d,.-]/g, "");
  return e ? e.includes(",") && e.includes(".") ? parseFloat(e.replace(/\./g, "").replace(",", ".")) || 0 : e.includes(",") ? parseFloat(e.replace(",", ".")) || 0 : parseFloat(e) || 0 : 0;
}
function Ou(t) {
  const e = (t ?? "").trim().toLowerCase().replace(/\.$/, "");
  return e ? /^(ad|tk|kg|lt|pk|set|mt|m2|cm)$/.test(e) ? e : (t == null ? void 0 : t.trim()) || "—" : "—";
}
function $u(t) {
  var l, o, c, u;
  const e = (l = t.productName) == null ? void 0 : l.trim();
  if (!e) return null;
  const r = fr(t.netPrice ?? ""), n = fr(t.listeFiyat ?? ""), s = fr(t.kdvliMaliyet ?? ""), i = H(t.refNo ?? ""), a = i[0] ?? "—";
  return {
    supplier: Pu,
    oemCode: a,
    oemCodes: i.length ? i : void 0,
    imageUrl: null,
    hasProductImage: !!t.hasProductImage,
    brand: ((o = t.brand) == null ? void 0 : o.trim()) || "—",
    stockCode: ((c = t.stockCode) == null ? void 0 : c.trim()) || "—",
    productName: e,
    unit: Ou(t.unit),
    stock: ((u = t.stock) == null ? void 0 : u.trim()) || "—",
    stockWarehouses: t.warehousesInStock && t.warehousesInStock.length > 0 ? t.warehousesInStock : void 0,
    listeFiyati: n,
    kdvliMaliyet: s,
    kdvliNetFiyat: r,
    currency: "TRY"
  };
}
async function Iu(t) {
  var i, a, l;
  const e = await pc(t);
  if (!e.ok)
    throw new Error(e.error ?? "GYS Auto araması başarısız");
  const r = e.rows ?? [];
  if (r.length === 0)
    return [];
  const n = r.map((o) => $u(o)).filter((o) => o !== null);
  if (n.length === 0) {
    const o = ((i = r[0]) == null ? void 0 : i.productName) ?? ((l = (a = r[0]) == null ? void 0 : a.cells) == null ? void 0 : l.join(" | ")) ?? "";
    throw new Error(
      `GYS Auto'dan ${r.length} satır okundu ama eşleştirilemedi. Örnek: ${String(o).slice(0, 120)}`
    );
  }
  const s = /* @__PURE__ */ new Map();
  for (const o of n) {
    const c = `${o.stockCode}|${(o.oemCodes ?? [o.oemCode]).join(",")}|${o.productName}|${o.kdvliNetFiyat}|${o.brand}`;
    s.has(c) || s.set(c, o);
  }
  return [...s.values()];
}
const ju = "Oto İsmail";
function pr(t) {
  const e = t.replace(/\s/g, "").replace(/[^\d,.-]/g, "");
  return e ? e.includes(",") && e.includes(".") ? parseFloat(e.replace(/\./g, "").replace(",", ".")) || 0 : e.includes(",") ? parseFloat(e.replace(",", ".")) || 0 : parseFloat(e) || 0 : 0;
}
function Nu(t) {
  const e = (t ?? "").trim().toLowerCase().replace(/\.$/, "");
  return e ? /^(ad|tk|kg|lt|pk|set|mt|m2|cm)$/.test(e) ? e : (t == null ? void 0 : t.trim()) || "—" : "—";
}
function xu(t) {
  var l, o, c, u;
  const e = (l = t.productName) == null ? void 0 : l.trim();
  if (!e) return null;
  const r = pr(t.netPrice ?? ""), n = pr(t.listeFiyat ?? ""), s = pr(t.kdvliMaliyet ?? ""), i = H(t.refNo ?? ""), a = i[0] ?? "—";
  return {
    supplier: ju,
    oemCode: a,
    oemCodes: i.length ? i : void 0,
    imageUrl: t.imageUrl ?? null,
    hasProductImage: !!t.hasProductImage,
    brand: ((o = t.brand) == null ? void 0 : o.trim()) || "—",
    stockCode: ((c = t.stockCode) == null ? void 0 : c.trim()) || "—",
    productName: e,
    unit: Nu(t.unit),
    stock: ((u = t.stock) == null ? void 0 : u.trim()) || "—",
    stockWarehouses: t.warehousesInStock && t.warehousesInStock.length > 0 ? t.warehousesInStock : void 0,
    listeFiyati: n,
    kdvliMaliyet: s,
    kdvliNetFiyat: r,
    currency: "TRY"
  };
}
async function Lu(t) {
  var i, a, l;
  const e = await mc(t);
  if (!e.ok)
    throw new Error(e.error ?? "Oto İsmail araması başarısız");
  const r = e.rows ?? [];
  if (r.length === 0)
    return [];
  const n = r.map((o) => xu(o)).filter((o) => o !== null);
  if (n.length === 0) {
    const o = ((i = r[0]) == null ? void 0 : i.productName) ?? ((l = (a = r[0]) == null ? void 0 : a.cells) == null ? void 0 : l.join(" | ")) ?? "";
    throw new Error(
      `Oto İsmail'den ${r.length} satır okundu ama eşleştirilemedi. Örnek: ${String(o).slice(0, 120)}`
    );
  }
  const s = /* @__PURE__ */ new Map();
  for (const o of n) {
    const c = `${o.stockCode}|${(o.oemCodes ?? [o.oemCode]).join(",")}|${o.productName}|${o.kdvliNetFiyat}|${o.brand}`;
    s.has(c) || s.set(c, o);
  }
  return [...s.values()];
}
class Qt extends Error {
  constructor(e) {
    super(e), this.name = "SupplierEmptyResult";
  }
}
function Uu(t) {
  return t instanceof Qt;
}
const Hs = "Bilbenler Otomotiv";
function mr(t) {
  const e = t.replace(/\s/g, "").replace(/[^\d,.-]/g, "");
  return e ? e.includes(",") && e.includes(".") ? parseFloat(e.replace(/\./g, "").replace(",", ".")) || 0 : e.includes(",") ? parseFloat(e.replace(",", ".")) || 0 : parseFloat(e) || 0 : 0;
}
function Du(t) {
  const e = (t ?? "").trim().toLowerCase().replace(/\.$/, "");
  return !e || e === "ad" ? "ad" : /^(tk|kg|lt|pk|set|mt|m2|cm)$/.test(e) ? e : (t == null ? void 0 : t.trim()) || "ad";
}
function Fu(t, e) {
  var a, l, o, c;
  const r = (a = t.productName) == null ? void 0 : a.trim();
  if (!r) return null;
  const n = mr(t.netPrice ?? ""), s = mr(t.listeFiyat ?? ""), i = mr(t.kdvliMaliyet ?? t.netPrice ?? "");
  return {
    supplier: Hs,
    oemCode: e.trim() || "—",
    imageUrl: t.imageUrl ?? null,
    hasProductImage: !!t.hasProductImage,
    brand: ((l = t.brand) == null ? void 0 : l.trim()) || "—",
    stockCode: ((o = t.stockCode) == null ? void 0 : o.trim()) || "—",
    productName: r,
    unit: Du(t.unit),
    stock: ((c = t.stock) == null ? void 0 : c.trim()) || "—",
    stockWarehouses: t.warehousesInStock && t.warehousesInStock.length > 0 ? t.warehousesInStock : void 0,
    listeFiyati: s,
    kdvliMaliyet: i,
    kdvliNetFiyat: n,
    currency: "TRY"
  };
}
async function Bu(t) {
  var i, a, l;
  const e = await q("bilbenler", t);
  if (!e.ok)
    throw new Error(e.error ?? "Bilbenler Otomotiv araması başarısız");
  if (e.noResults)
    throw new Qt(`${Hs}: Bu OEM için ürün bulunamadı.`);
  const r = e.rows ?? [];
  if (r.length === 0)
    return [];
  const n = r.map((o) => Fu(o, t)).filter((o) => o !== null);
  if (n.length === 0) {
    const o = ((i = r[0]) == null ? void 0 : i.productName) ?? ((l = (a = r[0]) == null ? void 0 : a.cells) == null ? void 0 : l.join(" | ")) ?? "";
    throw new Error(
      `Bilbenler'den ${r.length} satır okundu ama eşleştirilemedi. Örnek: ${String(o).slice(0, 120)}`
    );
  }
  const s = /* @__PURE__ */ new Map();
  for (const o of n) {
    const c = `${o.stockCode}|${o.productName}|${o.kdvliNetFiyat}|${o.brand}`;
    s.has(c) || s.set(c, o);
  }
  return [...s.values()];
}
const Mu = "RTK Motorlu Araçlar";
function Hu(t) {
  const e = t.replace(/\s/g, "").replace(/[^\d,.-]/g, "");
  return e ? e.includes(",") && e.includes(".") ? parseFloat(e.replace(/\./g, "").replace(",", ".")) || 0 : e.includes(",") ? parseFloat(e.replace(",", ".")) || 0 : parseFloat(e) || 0 : 0;
}
function Wu(t) {
  const e = (t ?? "").trim().toLowerCase().replace(/\.$/, "");
  return e ? /^(ad|tk|kg|lt|pk|set|mt|m2|cm)$/.test(e) ? e : (t == null ? void 0 : t.trim()) || "ad" : "ad";
}
function zu(t, e) {
  var h, f, d, m;
  const r = (h = t.productName) == null ? void 0 : h.trim();
  if (!r) return null;
  const n = ie(t.listeFiyat ?? ""), s = n.value, i = Hu(
    t.kdvliNetTooltip ?? t.kdvliMaliyet ?? t.netPrice ?? ""
  ), a = i, l = i, o = ((f = t.stockCode) == null ? void 0 : f.trim()) || "—", c = H(t.refNo ?? ""), u = c[0] ?? (o !== "—" ? o : H(e)[0] ?? "—");
  return {
    supplier: Mu,
    oemCode: u,
    oemCodes: c.length > 0 ? c : void 0,
    imageUrl: null,
    hasProductImage: !!t.hasProductImage,
    brand: ((d = t.brand) == null ? void 0 : d.trim()) || "—",
    stockCode: o,
    productName: r,
    unit: Wu(t.unit),
    stock: ((m = t.stock) == null ? void 0 : m.trim()) || "—",
    stockWarehouses: t.warehousesInStock && t.warehousesInStock.length > 0 ? t.warehousesInStock : void 0,
    listeFiyati: s,
    ...s > 0 && n.currency !== "TRY" ? { listeFiyatiCurrency: n.currency } : {},
    kdvliMaliyet: a,
    kdvliNetFiyat: l,
    currency: "TRY"
  };
}
async function qu(t) {
  var i, a, l;
  const e = await gc(t);
  if (!e.ok)
    throw new Error(e.error ?? "RTK araması başarısız");
  const r = e.rows ?? [];
  if (r.length === 0)
    return [];
  const n = r.map((o) => zu(o, t)).filter((o) => o !== null);
  if (n.length === 0) {
    const o = ((i = r[0]) == null ? void 0 : i.productName) ?? ((l = (a = r[0]) == null ? void 0 : a.cells) == null ? void 0 : l.join(" | ")) ?? "";
    throw new Error(
      `RTK'den ${r.length} satır okundu ama eşleştirilemedi. Örnek: ${String(o).slice(0, 120)}`
    );
  }
  const s = /* @__PURE__ */ new Map();
  for (const o of n) {
    const c = `${o.stockCode}|${(o.oemCodes ?? [o.oemCode]).join(",")}|${o.productName}|${o.kdvliNetFiyat}|${o.brand}`;
    s.has(c) || s.set(c, o);
  }
  return [...s.values()];
}
const Ws = "BMR Otomotiv";
function gr(t) {
  const e = t.replace(/\s/g, "").replace(/[^\d,.-]/g, "");
  return e ? e.includes(",") && e.includes(".") ? parseFloat(e.replace(/\./g, "").replace(",", ".")) || 0 : e.includes(",") ? parseFloat(e.replace(",", ".")) || 0 : parseFloat(e) || 0 : 0;
}
function Vu(t, e) {
  var h, f, d, m, b;
  const r = (h = t.productName) == null ? void 0 : h.trim();
  if (!r) return null;
  const n = gr(t.listeFiyat ?? ""), s = gr(
    t.kdvliNetTooltip ?? t.kdvliMaliyet ?? t.netPrice ?? ""
  ), i = gr(t.kdvliMaliyet ?? t.netPrice ?? "") || s, a = ((f = t.stockCode) == null ? void 0 : f.trim()) || "—", l = e.trim(), o = (t.refNo || "").trim(), c = l || "—", u = o ? o.split(/[\s|,;|/]+/).map((_) => _.trim()).filter(Boolean) : [];
  return {
    supplier: Ws,
    oemCode: c,
    oemCodes: u.length > 0 ? [...new Set(u)] : void 0,
    imageUrl: t.imageUrl ?? null,
    hasProductImage: !!t.hasProductImage,
    brand: ((d = t.brand) == null ? void 0 : d.trim()) || "—",
    stockCode: a,
    productName: r,
    unit: ((m = t.unit) == null ? void 0 : m.trim()) || "ad",
    stock: ((b = t.stock) == null ? void 0 : b.trim()) || "—",
    stockWarehouses: t.warehousesInStock && t.warehousesInStock.length > 0 ? t.warehousesInStock : void 0,
    listeFiyati: n,
    kdvliMaliyet: i,
    kdvliNetFiyat: s,
    currency: "TRY"
  };
}
async function Ku(t) {
  var i, a, l;
  const e = await yc(t);
  if (!e.ok)
    throw new Error(e.error ?? "BMR Otomotiv araması başarısız");
  if (e.noResults)
    throw new Qt(`${Ws}: Bu OEM için ürün bulunamadı.`);
  const r = e.rows ?? [];
  if (r.length === 0)
    return [];
  const n = r.map((o) => Vu(o, t)).filter((o) => o !== null);
  if (n.length === 0) {
    const o = ((i = r[0]) == null ? void 0 : i.productName) ?? ((l = (a = r[0]) == null ? void 0 : a.cells) == null ? void 0 : l.join(" | ")) ?? "";
    throw new Error(
      `BMR'den ${r.length} satır okundu ama eşleştirilemedi. Örnek: ${String(o).slice(0, 120)}`
    );
  }
  const s = /* @__PURE__ */ new Map();
  for (const o of n) {
    const c = `${o.stockCode}|${o.productName}|${o.kdvliNetFiyat}|${o.brand}`;
    s.has(c) || s.set(c, o);
  }
  return [...s.values()];
}
const zs = "Kama Otomotiv";
function Jn(t) {
  const e = t.replace(/\s/g, "").replace(/[^\d,.-]/g, "");
  return e ? e.includes(",") && e.includes(".") ? parseFloat(e.replace(/\./g, "").replace(",", ".")) || 0 : e.includes(",") ? parseFloat(e.replace(",", ".")) || 0 : parseFloat(e) || 0 : 0;
}
function Gu(t) {
  const e = t.replace(/\s+/g, " ").trim(), r = e.match(/[HD]:\s*([\d.,]+)\s*TL/i);
  return Jn(r ? r[1] : e);
}
function Ju(t) {
  const e = (t ?? "").trim().toLowerCase().replace(/\.$/, "");
  return !e || e === "adet" || e === "ad" ? "ad" : /^(tk|kg|lt|pk|set|mt|m2|cm)$/.test(e) ? e : (t == null ? void 0 : t.trim()) || "ad";
}
function Yu(t, e) {
  var f, d, m, b;
  const r = (f = t.productName) == null ? void 0 : f.trim();
  if (!r) return null;
  const n = ie(t.listeFiyat ?? ""), s = n.value, i = Gu(
    t.kdvliNetTooltip ?? t.kdvliMaliyet ?? t.netPrice ?? ""
  ), a = i, l = ((d = t.stockCode) == null ? void 0 : d.trim()) || "—", o = e.trim(), c = (t.refNo || "").trim(), u = o || "—", h = c ? c.split(/[\s|,;|/]+/).map((_) => _.trim()).filter(Boolean) : [];
  return {
    supplier: zs,
    oemCode: u,
    oemCodes: h.length > 0 ? [...new Set(h)] : void 0,
    imageUrl: t.imageUrl ?? null,
    hasProductImage: !!t.hasProductImage,
    brand: ((m = t.brand) == null ? void 0 : m.trim()) || "—",
    stockCode: l,
    productName: r,
    unit: Ju(t.unit),
    stock: ((b = t.stock) == null ? void 0 : b.trim()) || "—",
    stockWarehouses: t.warehousesInStock && t.warehousesInStock.length > 0 ? t.warehousesInStock : void 0,
    listeFiyati: s,
    ...s > 0 && n.currency !== "TRY" ? { listeFiyatiCurrency: n.currency } : {},
    kdvliMaliyet: a,
    kdvliNetFiyat: i,
    currency: "TRY"
  };
}
async function Xu(t) {
  var i, a, l;
  const e = await bc(t);
  if (!e.ok)
    throw new Error(e.error ?? "Kama Otomotiv araması başarısız");
  if (e.noResults)
    throw new Qt(`${zs}: Bu OEM için ürün bulunamadı.`);
  const r = e.rows ?? [];
  if (r.length === 0)
    return [];
  const n = r.map((o) => Yu(o, t)).filter((o) => o !== null);
  if (n.length === 0) {
    const o = ((i = r[0]) == null ? void 0 : i.productName) ?? ((l = (a = r[0]) == null ? void 0 : a.cells) == null ? void 0 : l.join(" | ")) ?? "";
    throw new Error(
      `Kama'dan ${r.length} satır okundu ama eşleştirilemedi. Örnek: ${String(o).slice(0, 120)}`
    );
  }
  const s = /* @__PURE__ */ new Map();
  for (const o of n) {
    const c = `${o.stockCode}|${(o.oemCodes ?? [o.oemCode]).join(",")}|${o.productName}|${o.kdvliNetFiyat}|${o.brand}`;
    s.has(c) || s.set(c, o);
  }
  return [...s.values()];
}
function Zu(t) {
  return t instanceof Error ? t.message : String(t);
}
const Qu = {
  himka: Rc,
  dinamik: Sc,
  martas: Lc,
  basbug: Ic,
  clb: Bc,
  himpeks: zc,
  kayalar: Gc,
  davet: Zc,
  atak: nu,
  babacan: lu,
  altay: fu,
  dogan: bu,
  basari: Su,
  cansun: Ru,
  gys: Iu,
  otoismail: Lu,
  bilbenler: Bu,
  rtk: qu,
  bmr: Ku,
  kama: Xu
};
function eh(t) {
  const e = G();
  return e.extensionConnected ? e.suppliers[t].tabOpen : !1;
}
function yr(t) {
  return [...t].sort((e, r) => e.kdvliNetFiyat - r.kdvliNetFiyat);
}
const er = /* @__PURE__ */ new Map(), Lr = /* @__PURE__ */ new Set();
function th(t, e) {
  let r = !1;
  const n = er.get(t);
  return n && !n.cancelled ? (n.cancelled = !0, Hn(t), r = !0) : n != null && n.cancelled && (r = !0), !r && t && (Hn(t), r = !0), r && t && Lr.add(t), r;
}
function Je(t) {
  var e;
  return t ? Lr.has(t) ? !0 : ((e = er.get(t)) == null ? void 0 : e.cancelled) === !0 : !1;
}
function Yn(t) {
  t && (er.delete(t), Lr.delete(t));
}
function rh(t) {
  return t instanceof Error ? t.message === nt || t.name === nt : !1;
}
function nh(t) {
  return new Promise((e) => {
    const r = () => {
      if (Je(t)) {
        e();
        return;
      }
      setTimeout(r, 50);
    };
    r();
  });
}
async function sh(t, e) {
  const r = e == null ? void 0 : e.searchId;
  r && (Bl(r), er.set(r, { oem: t, cancelled: !1 })), Mn(r);
  let n;
  try {
    const s = Ns.filter(eh);
    if (s.length === 0)
      throw new Error(
        "Bağlı tedarikçi sekmesi yok. Chrome eklentisini kurun ve en az bir B2B sitesinde oturum açık olsun."
      );
    const i = [], a = [], l = [], o = () => {
      var u;
      Je(r) || (u = e == null ? void 0 : e.onProgress) == null || u.call(e, yr(i));
    };
    if (n = Promise.all(
      s.map(async (u) => {
        if (!Je(r))
          try {
            const h = await Qu[u](t);
            if (Je(r)) return;
            h.length && (i.push(...h), o());
          } catch (h) {
            if (rh(h) || Je(r)) return;
            if (a.push(Zu(h)), Uu(h)) {
              l.push(h.message);
              return;
            }
          }
      })
    ), r ? await Promise.race([n, nh(r)]) : await n, Je(r)) {
      if (i.length === 0)
        throw new Error("Arama durduruldu.");
      return { rows: yr(i), cancelled: !0, notices: l };
    }
    if (i.length === 0) {
      const u = l.length > 0 ? l.join(" · ") : a.join(" · ") || "Bağlı tedarikçilerde bu OEM için sonuç bulunamadı.";
      throw new Error(u);
    }
    return { rows: yr(i), cancelled: !1, notices: l };
  } finally {
    Mn(void 0), r && (n ? n.finally(() => Yn(r)) : Yn(r));
  }
}
async function ih() {
}
async function qs(t, e) {
  const r = t.trim();
  if (!r)
    return { ok: !1, error: "OEM numarası boş olamaz." };
  try {
    const { rows: n, cancelled: s, notices: i } = await sh(r, e);
    return { ok: !0, oem: r, data: n, cancelled: s, notices: i };
  } catch (n) {
    return { ok: !1, error: n instanceof Error ? n.message : "OEM araması başarısız." };
  }
}
function ah() {
  return {
    hwid: Zt(),
    hostname: re.hostname(),
    platform: `${re.platform()} ${re.release()}`
  };
}
function Xn(t) {
  return Math.round(t / 1024 ** 3 * 10) / 10;
}
function oh() {
  if (process.platform !== "win32")
    return `${re.platform()} · ayrıntılı disk bilgisi yalnızca Windows'ta`;
  try {
    return os(
      `powershell -NoProfile -Command "Get-CimInstance Win32_LogicalDisk -Filter 'DriveType=3' | ForEach-Object { $_.DeviceID + ' ' + [math]::Round($_.Size/1GB,1) + 'GB (boş ' + [math]::Round($_.FreeSpace/1GB,1) + 'GB)' }"`,
      {
        encoding: "utf8",
        timeout: 12e3,
        windowsHide: !0
      }
    ).trim() || "—";
  } catch {
    return "—";
  }
}
function lh() {
  if (process.platform !== "win32") return null;
  try {
    return os(
      'powershell -NoProfile -Command "(Get-CimInstance Win32_OperatingSystem).Caption"',
      { encoding: "utf8", timeout: 8e3, windowsHide: !0 }
    ).trim() || null;
  } catch {
    return `Windows ${re.release()}`;
  }
}
function ch() {
  var r, n;
  const t = re.cpus(), e = ((n = (r = t[0]) == null ? void 0 : r.model) == null ? void 0 : n.trim()) || "—";
  return {
    hwid: Zt(),
    hostname: re.hostname(),
    os: re.type(),
    osRelease: re.release(),
    osArch: re.arch(),
    windowsVersion: lh(),
    cpuModel: e,
    cpuCores: t.length,
    ramTotalGb: Xn(re.totalmem()),
    ramFreeGb: Xn(re.freemem()),
    storageSummary: oh(),
    username: re.userInfo().username,
    collectedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
}
async function uh() {
  var s;
  const t = "Dinamik", e = G(), r = e.suppliers.dinamik;
  return e.extensionConnected ? r.tabOpen ? ((s = r.url) == null ? void 0 : s.includes("/web/login")) ? {
    label: t,
    state: "login_page",
    open: !0,
    url: r.url ?? void 0,
    detail: "Dinamik giriş sayfası — Chrome'da oturum açın"
  } : {
    label: t,
    state: "connected",
    open: !0,
    url: r.url ?? void 0,
    detail: "Bağlı — arama arka planda (Dinamik sekmesi açık kalsın)"
  } : {
    label: t,
    state: "login_page",
    open: !1,
    detail: "Chrome'da Dinamik (Ada Oto) sekmesini açın (giriş yapılmış)"
  } : {
    label: t,
    state: "offline",
    open: !1,
    detail: "Chrome eklentisi bağlı değil",
    cdpHint: "Chrome açık olsun; bayi.adaoto.com.tr sekmesine bir kez girin. İlk kurulum: Eklentiler → Paketlenmemiş → chrome-extension klasörü."
  };
}
async function hh() {
  var s;
  const t = "Himka", e = G();
  if (!e.extensionConnected)
    return {
      label: t,
      state: "offline",
      open: !1,
      detail: "Chrome eklentisi bağlı değil",
      cdpHint: "Chrome açık olsun; Himka sekmesine bir kez girin. İlk kurulum: Eklentiler → Paketlenmemiş → chrome-extension klasörü."
    };
  const r = e.suppliers.himka;
  return r.tabOpen ? ((s = r.url) == null ? void 0 : s.includes("/web/login")) ? {
    label: t,
    state: "login_page",
    open: !0,
    url: r.url ?? void 0,
    detail: "Himka giriş sayfası — Chrome'da oturum açın"
  } : {
    label: t,
    state: "connected",
    open: !0,
    url: r.url ?? void 0,
    detail: "Bağlı — arama arka planda (Himka sekmesi açık kalsın, öne gelmez)"
  } : {
    label: t,
    state: "login_page",
    open: !1,
    detail: "Chrome'da Himka sekmesini açın (giriş yapılmış)"
  };
}
async function dh() {
  var s;
  const t = "Başbuğ", e = G(), r = e.suppliers.basbug;
  return e.extensionConnected ? r.tabOpen ? ((s = r.url) == null ? void 0 : s.includes("/web/login")) ? {
    label: t,
    state: "login_page",
    open: !0,
    url: r.url ?? void 0,
    detail: "Başbuğ giriş sayfası — Chrome'da oturum açın"
  } : {
    label: t,
    state: "connected",
    open: !0,
    url: r.url ?? void 0,
    detail: "Bağlı — arama arka planda (Başbuğ sekmesi açık kalsın)"
  } : {
    label: t,
    state: "login_page",
    open: !1,
    detail: "Chrome'da Başbuğ sekmesini açın (giriş yapılmış)"
  } : {
    label: t,
    state: "offline",
    open: !1,
    detail: "Chrome eklentisi bağlı değil",
    cdpHint: "Chrome açık olsun; b2bbasbug.com sekmesine bir kez girin. İlk kurulum: Eklentiler → Paketlenmemiş → chrome-extension klasörü."
  };
}
async function fh() {
  var s;
  const e = G();
  if (!e.extensionConnected)
    return {
      label: "CLB",
      state: "offline",
      open: !1,
      detail: "Chrome eklentisi bağlı değil",
      cdpHint: "Chrome açık olsun; b2b.clbyedekparca.com sekmesine bir kez girin. İlk kurulum: Eklentiler → Paketlenmemiş → chrome-extension klasörü."
    };
  const r = e.suppliers.clb;
  return r.tabOpen ? ((s = r.url) == null ? void 0 : s.includes("/web/login")) ? {
    label: "CLB",
    state: "login_page",
    open: !0,
    url: r.url ?? void 0,
    detail: "CLB giriş sayfası — Chrome'da oturum açın"
  } : {
    label: "CLB",
    state: "connected",
    open: !0,
    url: r.url ?? void 0,
    detail: "Bağlı — arama arka planda (CLB sekmesi açık kalsın, öne gelmez)"
  } : {
    label: "CLB",
    state: "login_page",
    open: !1,
    detail: "Chrome'da CLB sekmesini açın (giriş yapılmış)"
  };
}
async function ph() {
  var s;
  const t = "Himpeks", e = G();
  if (!e.extensionConnected)
    return {
      label: t,
      state: "offline",
      open: !1,
      detail: "Chrome eklentisi bağlı değil",
      cdpHint: "Chrome açık olsun; b2b.himpeks.com sekmesine bir kez girin. İlk kurulum: Eklentiler → Paketlenmemiş → chrome-extension klasörü."
    };
  const r = e.suppliers.himpeks;
  return r.tabOpen ? ((s = r.url) == null ? void 0 : s.includes("/web/login")) ? {
    label: t,
    state: "login_page",
    open: !0,
    url: r.url ?? void 0,
    detail: "Himpeks giriş sayfası — Chrome'da oturum açın"
  } : {
    label: t,
    state: "connected",
    open: !0,
    url: r.url ?? void 0,
    detail: "Bağlı — arama arka planda (Himpeks sekmesi açık kalsın, öne gelmez)"
  } : {
    label: t,
    state: "login_page",
    open: !1,
    detail: "Chrome'da Himpeks sekmesini açın (giriş yapılmış)"
  };
}
async function mh() {
  var s;
  const t = "Kayalar", e = G();
  if (!e.extensionConnected)
    return {
      label: t,
      state: "offline",
      open: !1,
      detail: "Chrome eklentisi bağlı değil",
      cdpHint: "Chrome açık olsun; b2b.kayalaryagotomotiv.com sekmesine bir kez girin. İlk kurulum: Eklentiler → Paketlenmemiş → chrome-extension klasörü."
    };
  const r = e.suppliers.kayalar;
  return r.tabOpen ? ((s = r.url) == null ? void 0 : s.includes("/web/login")) ? {
    label: t,
    state: "login_page",
    open: !0,
    url: r.url ?? void 0,
    detail: "Kayalar giriş sayfası — Chrome'da oturum açın"
  } : {
    label: t,
    state: "connected",
    open: !0,
    url: r.url ?? void 0,
    detail: "Bağlı — arama arka planda (Kayalar sekmesi açık kalsın, öne gelmez)"
  } : {
    label: t,
    state: "login_page",
    open: !1,
    detail: "Chrome'da Kayalar sekmesini açın (giriş yapılmış)"
  };
}
async function gh() {
  var s;
  const t = "Davet Otomotiv", e = G();
  if (!e.extensionConnected)
    return {
      label: t,
      state: "offline",
      open: !1,
      detail: "Chrome eklentisi bağlı değil",
      cdpHint: "Chrome açık olsun; bayi.davetotomotiv.com.tr sekmesine bir kez girin. İlk kurulum: Eklentiler → Paketlenmemiş → chrome-extension klasörü."
    };
  const r = e.suppliers.davet;
  return r.tabOpen ? ((s = r.url) == null ? void 0 : s.includes("/web/login")) ? {
    label: t,
    state: "login_page",
    open: !0,
    url: r.url ?? void 0,
    detail: "Davet Otomotiv giriş sayfası — Chrome'da oturum açın"
  } : {
    label: t,
    state: "connected",
    open: !0,
    url: r.url ?? void 0,
    detail: "Bağlı — arama arka planda (Davet sekmesi açık kalsın, öne gelmez)"
  } : {
    label: t,
    state: "login_page",
    open: !1,
    detail: "Chrome'da Davet Otomotiv sekmesini açın (giriş yapılmış)"
  };
}
function He(t) {
  const { label: e, supplierId: r, portalHost: n } = t, s = G();
  if (!s.extensionConnected)
    return {
      label: e,
      state: "offline",
      open: !1,
      detail: "Chrome eklentisi bağlı değil",
      cdpHint: `Chrome açık olsun; ${n} sekmesine bir kez girin. İlk kurulum: Eklentiler → Paketlenmemiş → chrome-extension klasörü.`
    };
  const i = s.suppliers[r];
  if (i.tabOpen)
    return {
      label: e,
      state: "connected",
      open: !0,
      url: i.url ?? void 0,
      detail: `Bağlı — arama arka planda (${e} sekmesi açık kalsın, öne gelmez)`
    };
  if (i.url) {
    const a = /\/login(\/|$|\?)/i.test(i.url);
    return {
      label: e,
      state: "login_page",
      open: !0,
      url: i.url,
      detail: a ? `${e} giriş sayfası — Chrome'da oturum açın` : `${e} — sekme açık; giriş yapılmamış veya oturum süresi dolmuş`
    };
  }
  return {
    label: e,
    state: "login_page",
    open: !1,
    detail: `Chrome'da ${e} sekmesini açın ve oturum açın`
  };
}
async function yh() {
  return He({
    label: "Atak",
    supplierId: "atak",
    portalHost: "b4b.ataktasit.com.tr"
  });
}
async function bh() {
  return He({
    label: "Babacan",
    supplierId: "babacan",
    portalHost: "b4b.babacandisticaret.com"
  });
}
async function vh() {
  return He({
    label: "Altay",
    supplierId: "altay",
    portalHost: "b4b.altayoto.com"
  });
}
async function _h() {
  return He({
    label: "Doğan",
    supplierId: "dogan",
    portalHost: "b4b.doganotomotiv.com.tr"
  });
}
async function kh() {
  return He({
    label: "Başarı",
    supplierId: "basari",
    portalHost: "b4b.basariotomotive.com"
  });
}
async function wh() {
  return He({
    label: "Cansun",
    supplierId: "cansun",
    portalHost: "b4b.cansunoto.com"
  });
}
async function Sh() {
  var s;
  const t = "GYS Auto", e = G();
  if (!e.extensionConnected)
    return {
      label: t,
      state: "offline",
      open: !1,
      detail: "Chrome eklentisi bağlı değil",
      cdpHint: "Chrome açık olsun; b2b.gysauto.com sekmesine bir kez girin. İlk kurulum: Eklentiler → Paketlenmemiş → chrome-extension klasörü."
    };
  const r = e.suppliers.gys;
  return r.tabOpen ? ((s = r.url) == null ? void 0 : s.includes("/web/login")) || /\/login(\/|$|\?)/i.test(r.url ?? "") ? {
    label: t,
    state: "login_page",
    open: !0,
    url: r.url ?? void 0,
    detail: "GYS Auto giriş sayfası — Chrome'da oturum açın"
  } : {
    label: t,
    state: "connected",
    open: !0,
    url: r.url ?? void 0,
    detail: "Bağlı — arama arka planda (GYS Auto sekmesi açık kalsın)"
  } : {
    label: t,
    state: "login_page",
    open: !1,
    detail: "Chrome'da GYS Auto sekmesini açın (giriş yapılmış)"
  };
}
async function Eh() {
  const t = "Oto İsmail", e = G();
  if (!e.extensionConnected)
    return {
      label: t,
      state: "offline",
      open: !1,
      detail: "Chrome eklentisi bağlı değil",
      cdpHint: "Chrome açık olsun; b2b.otoismail.com.tr sekmesine bir kez girin. İlk kurulum: Eklentiler → Paketlenmemiş → chrome-extension klasörü."
    };
  const r = e.suppliers.otoismail;
  return r.tabOpen ? (r.url ? /\/login(\/|$|\?)/i.test(r.url) : !1) ? {
    label: t,
    state: "login_page",
    open: !0,
    url: r.url ?? void 0,
    detail: "Oto İsmail giriş sayfası — Chrome'da oturum açın"
  } : {
    label: t,
    state: "connected",
    open: !0,
    url: r.url ?? void 0,
    detail: "Bağlı — arama arka planda (Oto İsmail sekmesi açık kalsın)"
  } : {
    label: t,
    state: "login_page",
    open: !1,
    detail: "Chrome'da Oto İsmail sekmesini açın (giriş yapılmış)"
  };
}
async function Th() {
  const t = "Bilbenler Otomotiv", e = G();
  if (!e.extensionConnected)
    return {
      label: t,
      state: "offline",
      open: !1,
      detail: "Chrome eklentisi bağlı değil",
      cdpHint: "Chrome açık olsun; b2b.bilbenlerotomotiv.com.tr sekmesine bir kez girin. İlk kurulum: Eklentiler → Paketlenmemiş → chrome-extension klasörü."
    };
  const r = e.suppliers.bilbenler;
  return r.tabOpen ? (r.url ? /\/login(\/|$|\?)/i.test(r.url) : !1) ? {
    label: t,
    state: "login_page",
    open: !0,
    url: r.url ?? void 0,
    detail: "Bilbenler giriş sayfası — Chrome'da oturum açın"
  } : {
    label: t,
    state: "connected",
    open: !0,
    url: r.url ?? void 0,
    detail: "Bağlı — arama arka planda (Bilbenler sekmesi açık kalsın)"
  } : {
    label: t,
    state: "login_page",
    open: !1,
    detail: "Chrome'da Bilbenler Otomotiv sekmesini açın (giriş yapılmış)"
  };
}
async function Ch() {
  return He({
    label: "RTK Motorlu Araçlar",
    supplierId: "rtk",
    portalHost: "b4b.rtkmotorluaraclar.com"
  });
}
async function Ah() {
  const t = "BMR Otomotiv", e = G();
  if (!e.extensionConnected)
    return {
      label: t,
      state: "offline",
      open: !1,
      detail: "Chrome eklentisi bağlı değil",
      cdpHint: "Chrome açık olsun; b2b.bmrotomotiv.com sekmesine bir kez girin. İlk kurulum: Eklentiler → Paketlenmemiş → chrome-extension klasörü."
    };
  const r = e.suppliers.bmr;
  return r.tabOpen ? r.url && (/\/login(\/|$|\?)/i.test(r.url) || /\/giris/i.test(r.url)) ? {
    label: t,
    state: "login_page",
    open: !0,
    url: r.url ?? void 0,
    detail: "BMR giriş sayfası — Chrome'da oturum açın"
  } : {
    label: t,
    state: "connected",
    open: !0,
    url: r.url ?? void 0,
    detail: "Bağlı — arama arka planda (BMR sekmesi açık kalsın)"
  } : {
    label: t,
    state: "login_page",
    open: !1,
    detail: "Chrome'da BMR Otomotiv sekmesini açın (giriş yapılmış)"
  };
}
async function Rh() {
  const t = "Kama Otomotiv", e = G();
  if (!e.extensionConnected)
    return {
      label: t,
      state: "offline",
      open: !1,
      detail: "Chrome eklentisi bağlı değil",
      cdpHint: "Chrome açık olsun; b4b.kamaotomotiv.com.tr sekmesine bir kez girin. İlk kurulum: Eklentiler → Paketlenmemiş → chrome-extension klasörü."
    };
  const r = e.suppliers.kama;
  return r.tabOpen ? r.url && (/\/login(\/|$|\?)/i.test(r.url) || /\/giris(\/|$|\?)/i.test(r.url)) ? {
    label: t,
    state: "login_page",
    open: !0,
    url: r.url ?? void 0,
    detail: "Kama giriş sayfası — Chrome'da oturum açın"
  } : {
    label: t,
    state: "connected",
    open: !0,
    url: r.url ?? void 0,
    detail: "Bağlı — arama arka planda (Kama sekmesi açık kalsın)"
  } : {
    label: t,
    state: "login_page",
    open: !1,
    detail: "Chrome'da Kama Otomotiv sekmesini açın (giriş yapılmış)"
  };
}
async function Ph() {
  var s;
  const t = "Martaş", e = G(), r = e.suppliers.martas;
  return e.extensionConnected ? r.tabOpen ? ((s = r.url) == null ? void 0 : s.includes("/web/login")) ? {
    label: t,
    state: "login_page",
    open: !0,
    url: r.url ?? void 0,
    detail: "Martaş giriş sayfası — Chrome'da oturum açın"
  } : {
    label: t,
    state: "connected",
    open: !0,
    url: r.url ?? void 0,
    detail: "Bağlı — arama arka planda (Martaş sekmesi açık kalsın)"
  } : {
    label: t,
    state: "login_page",
    open: !1,
    detail: "Chrome'da Martaş sekmesini açın (giriş yapılmış)"
  } : {
    label: t,
    state: "offline",
    open: !1,
    detail: "Chrome eklentisi bağlı değil",
    cdpHint: "Chrome açık olsun; online.martas.com.tr sekmesine bir kez girin. İlk kurulum: Eklentiler → Paketlenmemiş → chrome-extension klasörü."
  };
}
async function Zn() {
  const [t, e, r, n, s, i, a, l, o, c, u, h, f, d, m, b, _, T, A, E] = await Promise.all([
    hh(),
    uh(),
    Ph(),
    dh(),
    fh(),
    ph(),
    mh(),
    gh(),
    yh(),
    bh(),
    vh(),
    _h(),
    kh(),
    wh(),
    Sh(),
    Eh(),
    Th(),
    Ch(),
    Ah(),
    Rh()
  ]);
  return {
    himka: t,
    dinamik: e,
    martas: r,
    basbug: n,
    clb: s,
    himpeks: i,
    kayalar: a,
    davet: l,
    atak: o,
    babacan: c,
    altay: u,
    dogan: h,
    basari: f,
    cansun: d,
    gys: m,
    otoismail: b,
    bilbenler: _,
    rtk: T,
    bmr: A,
    kama: E
  };
}
const Qn = {
  himka: "https://b2b.himkaotomotiv.com/web/login",
  dinamik: "https://bayi.adaoto.com.tr/web/login",
  martas: "https://online.martas.com.tr/web/login",
  basbug: "https://b2bbasbug.com/web/login",
  clb: "https://b2b.clbyedekparca.com/web/login",
  himpeks: "https://b2b.himpeks.com/web/login",
  kayalar: "https://b2b.kayalaryagotomotiv.com/web/login",
  davet: "https://bayi.davetotomotiv.com.tr/web/login",
  atak: "https://b4b.ataktasit.com.tr/Search",
  babacan: "https://b4b.babacandisticaret.com/Search",
  altay: "https://b4b.altayoto.com/Search",
  dogan: "https://b4b.doganotomotiv.com.tr/Search",
  basari: "https://b4b.basariotomotive.com/Search",
  cansun: "https://b4b.cansunoto.com/Search",
  gys: "https://b2b.gysauto.com/web/b2b/search",
  otoismail: "https://b2b.otoismail.com.tr/Login",
  bilbenler: "https://b2b.bilbenlerotomotiv.com.tr/",
  rtk: "https://b4b.rtkmotorluaraclar.com/Search",
  bmr: "https://b2b.bmrotomotiv.com/UrunArama",
  kama: "https://b4b.kamaotomotiv.com.tr/stok"
}, Oh = Ir($r), $h = {
  himka: ["himka", "himkaotomotiv"],
  dinamik: ["dinamik", "adaoto"],
  martas: ["martaş", "martas"],
  basbug: ["basbug", "başbuğ", "b2bbasbug"],
  clb: ["clb", "clbyedekparca"],
  himpeks: ["himpeks"],
  kayalar: ["kayalar"],
  davet: ["davet"],
  atak: ["atak", "ataktasit"],
  babacan: ["babacan"],
  altay: ["altay"],
  dogan: ["doğan", "dogan"],
  basari: ["başarı", "basari"],
  cansun: ["cansun"],
  gys: ["gys", "gysauto"],
  otoismail: ["otoismail", "oto ismail", "otoismail.com"],
  bilbenler: ["bilbenler", "bilbenlerotomotiv"],
  rtk: ["rtk", "rtkmotorlu", "rtkmotorluaraclar"],
  bmr: ["bmr", "bmrotomotiv"],
  kama: ["kama", "kamaotomotiv"]
};
function Ih(t) {
  return $h[t] ?? [];
}
async function jh(t) {
  if (process.platform !== "win32") return !1;
  const e = t.map((s) => s.toLowerCase().replace(/'/g, "''")), n = `
Add-Type @"
using System;
using System.Runtime.InteropServices;
using System.Text;
public class MercenFg {
  [DllImport("user32.dll")] public static extern bool AllowSetForegroundWindow(int processId);
  [DllImport("user32.dll")] public static extern bool SetForegroundWindow(IntPtr hWnd);
  [DllImport("user32.dll")] public static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);
  [DllImport("user32.dll")] public static extern bool IsIconic(IntPtr hWnd);
  [DllImport("user32.dll", CharSet=CharSet.Unicode)] public static extern int GetClassName(IntPtr hWnd, StringBuilder lpClassName, int nMaxCount);
  [DllImport("user32.dll", CharSet=CharSet.Unicode)] public static extern int GetWindowText(IntPtr hWnd, StringBuilder lpString, int nMaxCount);
  [DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr hWnd);
  public delegate bool EnumProc(IntPtr hWnd, IntPtr lParam);
  [DllImport("user32.dll")] public static extern bool EnumWindows(EnumProc lpEnumFunc, IntPtr lParam);
  public const int SW_RESTORE = 9;
}
"@
$hints = @(${e.length ? e.map((s) => `'${s}'`).join(",") : ""})
[void][MercenFg]::AllowSetForegroundWindow(-1)
$best = [IntPtr]::Zero
$bestScore = -1
[void][MercenFg]::EnumWindows({
  param($h, $l)
  if (-not [MercenFg]::IsWindowVisible($h)) { return $true }
  $cls = New-Object System.Text.StringBuilder 256
  [void][MercenFg]::GetClassName($h, $cls, 256)
  if ($cls.ToString() -notlike 'Chrome_WidgetWin_*') { return $true }
  $sb = New-Object System.Text.StringBuilder 512
  [void][MercenFg]::GetWindowText($h, $sb, 512)
  $title = $sb.ToString().ToLower()
  if ($title.Length -lt 2) { return $true }
  $score = 0
  if ($title -match 'chrome|google chrome') { $score += 1 }
  foreach ($hint in $hints) {
    if ($hint -and $title.Contains($hint)) { $score += 20; break }
  }
  if ($score -gt $bestScore) { $script:best = $h; $script:bestScore = $score }
  return $true
}, [IntPtr]::Zero)
function Show-Handle($handle) {
  if ($handle -eq [IntPtr]::Zero) { return $false }
  if ([MercenFg]::IsIconic($handle)) { [void][MercenFg]::ShowWindow($handle, 9) }
  return [MercenFg]::SetForegroundWindow($handle)
}
if ($bestScore -ge 1) {
  if (Show-Handle $best) { exit 0 }
}
$p = Get-Process chrome -ErrorAction SilentlyContinue | Where-Object { $_.MainWindowHandle -ne 0 } | Select-Object -First 1
if ($p) {
  if (Show-Handle $p.MainWindowHandle) { exit 0 }
}
exit 1
`.trim();
  try {
    return await Oh(
      "powershell.exe",
      ["-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", n],
      { timeout: 12e3, windowsHide: !0, maxBuffer: 512 * 1024 }
    ), !0;
  } catch {
    return !1;
  }
}
function Ne(t) {
  return kt.fromWebContents(t.sender);
}
function Nh() {
  U.handle("window-minimize", (t) => {
    var e;
    (e = Ne(t)) == null || e.minimize();
  }), U.handle("window-maximize-toggle", (t) => {
    const e = Ne(t);
    return e ? (e.isMaximized() ? e.unmaximize() : e.maximize(), e.isMaximized()) : !1;
  }), U.handle("window-close", (t) => {
    var e;
    (e = Ne(t)) == null || e.close();
  }), U.handle("window-is-maximized", (t) => {
    var e;
    return ((e = Ne(t)) == null ? void 0 : e.isMaximized()) ?? !1;
  }), U.handle("window-set-auth-layout", (t) => {
    const e = Ne(t);
    if (!e) return;
    e.isMaximized() && e.unmaximize(), e.setMinimumSize(400, 520);
    const [r, n] = e.getSize();
    (r !== 440 || n !== 620) && e.setSize(440, 620, !0);
  }), U.handle("window-set-app-layout", (t) => {
    const e = Ne(t);
    e && (e.setMinimumSize(1024, 700), e.isMaximized() || e.maximize());
  }), U.handle("get-hwid", () => Zt()), U.handle("get-device-info", () => ah()), U.handle("get-system-profile", () => ch()), U.handle("get-app-version", () => F.getVersion()), U.handle("write-clipboard-text", (t, e) => {
    const r = typeof e == "string" ? e : String(e ?? "");
    return zr.writeText(r), { ok: !0 };
  }), U.handle("get-extension-bridge-status", () => {
    const t = G();
    return {
      extensionConnected: t.extensionConnected,
      extensionVersion: t.extensionVersion
    };
  }), U.handle("take-pending-external-oem-search", () => zl()), U.handle(
    "publish-search-results-bridge",
    (t, e) => (Ll({
      results: Array.isArray(e == null ? void 0 : e.results) ? e.results : [],
      karOraniPercent: e == null ? void 0 : e.karOraniPercent
    }), { ok: !0 })
  ), U.handle("push-mercen-purchase-line", (t, e) => ({
    ok: Ms(
      e
    )
  })), U.handle(
    "validate-license",
    async (t, e) => vl(e.userId, e.accessToken, e.refreshToken)
  ), U.handle("get-himka-tab-status", async () => (await Zn()).himka), U.handle("get-supplier-tab-statuses", async () => Zn()), U.handle("get-chrome-extension-path", () => Wn()), U.handle("open-chrome-extension-folder", async () => {
    const t = Wn();
    return await tr.openPath(t), zr.writeText(t), t;
  }), U.handle("open-supplier-portal", async (t, e) => {
    const r = Qn[e];
    if (!r) return { ok: !1, error: "Bilinmeyen tedarikçi." };
    const n = e, s = Ih(n), i = Ne(t), a = () => void jh(s);
    return Xl(n) ? (i == null || i.blur(), a(), Yl(n), setTimeout(a, 320), setTimeout(a, 700), { ok: !0, focusedExisting: !0 }) : (await tr.openExternal(r), setTimeout(a, 450), { ok: !0, focusedExisting: !1 });
  }), U.handle("open-all-supplier-portals", async () => {
    const t = Object.values(Qn);
    for (const e of t)
      await tr.openExternal(e), await new Promise((r) => setTimeout(r, 120));
    return { ok: !0, count: t.length };
  }), U.handle(
    "search-oem",
    async (t, e) => {
      const r = typeof e == "string" ? e : e.oemNumber ?? "", n = typeof e == "string" ? void 0 : e.searchId, s = await qs(r, {
        searchId: n,
        onProgress: n ? (i) => {
          t.sender.isDestroyed() || t.sender.send("search-oem-progress", { searchId: n, results: i });
        } : void 0
      });
      return s.ok ? {
        ok: !0,
        data: s.data,
        cancelled: s.cancelled,
        notices: s.notices
      } : { ok: !1, error: s.error };
    }
  ), U.handle("cancel-search-oem", (t, e) => {
    const r = e == null ? void 0 : e.searchId, n = typeof (e == null ? void 0 : e.oem) == "string" ? e.oem.trim() : "";
    return !r || typeof r != "string" ? n ? (Kl(n), { ok: !0 }) : { ok: !1 } : { ok: th(r) };
  });
}
const xh = Qs(import.meta.url), Vs = "app-update-status";
let Me = null, es = !1, Dt = [], ts = !1, rs = !1;
const Lh = 1200;
function he(t) {
  if (!Me || Me.isDestroyed()) {
    Dt.push(t);
    return;
  }
  Me.webContents.send(Vs, t);
}
function Uh() {
  if (!(!Me || Me.isDestroyed() || Dt.length === 0)) {
    for (const t of Dt)
      Me.webContents.send(Vs, t);
    Dt = [];
  }
}
function Ur() {
  return F.isPackaged && process.env.VITE_DEV_SERVER_URL === void 0;
}
function Dh(t, e, r) {
  rs || (rs = !0, setTimeout(() => {
    he({
      phase: "installing",
      currentVersion: e,
      nextVersion: r
    }), setTimeout(() => {
      t.quitAndInstall(!0, !0);
    }, 350);
  }, Lh));
}
function Fh() {
  return xh("electron-updater").autoUpdater;
}
function Ks() {
  if (!Ur()) return null;
  const t = Fh();
  return ts || (t.logger = console, t.autoDownload = !0, t.autoInstallOnAppQuit = !1, t.disableDifferentialDownload = !1, t.on("checking-for-update", () => {
    he({ phase: "checking", currentVersion: F.getVersion() });
  }), t.on("update-available", (e) => {
    he({
      phase: "available",
      currentVersion: F.getVersion(),
      nextVersion: e.version
    });
  }), t.on("update-not-available", () => {
    he({ phase: "ready", currentVersion: F.getVersion() });
  }), t.on("download-progress", (e) => {
    he({
      phase: "downloading",
      currentVersion: F.getVersion(),
      percent: e.percent,
      transferred: e.transferred,
      total: e.total,
      bytesPerSecond: e.bytesPerSecond
    });
  }), t.on("update-downloaded", (e) => {
    const r = F.getVersion(), n = e.version;
    he({ phase: "downloaded", currentVersion: r, nextVersion: n }), Dh(t, r, n);
  }), t.on("error", (e) => {
    he({
      phase: "error",
      currentVersion: F.getVersion(),
      message: e.message || "Güncelleme hatası."
    });
  }), ts = !0), t;
}
function Bh(t) {
  Me = t, Uh();
}
function Mh() {
  if (!Ur()) {
    he({ phase: "skipped", currentVersion: F.getVersion() });
    return;
  }
  const t = Ks();
  t && (he({ phase: "checking", currentVersion: F.getVersion() }), t.checkForUpdates().catch((e) => {
    const r = e instanceof Error ? e.message : "Güncelleme kontrol edilemedi.";
    he({ phase: "error", currentVersion: F.getVersion(), message: r });
  }));
}
function Hh() {
  U.handle("app-update-bootstrap", () => {
    es || (es = !0, Mh());
  }), U.handle("app-update-skip", () => {
    he({ phase: "ready", currentVersion: F.getVersion() });
  }), U.handle("app-update-quit-and-install", () => {
    if (!Ur()) return;
    const t = Ks();
    t == null || t.quitAndInstall(!0, !0);
  });
}
const Wh = 4545, Pr = "127.0.0.1", zh = /* @__PURE__ */ new Set(["GET", "POST", "OPTIONS"]);
let Ae = null;
function Be(t) {
  console.log(`[Mercen Local API] ${t}`);
}
function qh(t) {
  return new Promise((e, r) => {
    const n = [];
    t.on("data", (s) => n.push(s)), t.on("end", () => e(Buffer.concat(n).toString("utf8"))), t.on("error", r);
  });
}
function Vh(t) {
  return !t || t === "null" ? !0 : /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(t);
}
function Kh(t, e) {
  const r = t.headers.origin;
  return Vh(r) ? (r && r !== "null" ? (e.setHeader("Access-Control-Allow-Origin", r), e.setHeader("Vary", "Origin")) : e.setHeader("Access-Control-Allow-Origin", "http://127.0.0.1"), e.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS"), e.setHeader("Access-Control-Allow-Headers", "Content-Type"), !0) : !1;
}
function ve(t, e, r) {
  const n = JSON.stringify(r);
  t.writeHead(e, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(n)
  }), t.end(n);
}
function Gh(t) {
  return t.map((e) => ({
    supplier: e.supplier,
    oemCode: e.oemCode,
    oemCodes: e.oemCodes,
    brand: e.brand,
    stockCode: e.stockCode,
    productName: e.productName,
    unit: e.unit,
    stock: e.stock,
    stockWarehouses: e.stockWarehouses,
    listeFiyati: e.listeFiyati,
    listeFiyatiCurrency: e.listeFiyatiCurrency,
    kdvliMaliyet: e.kdvliMaliyet,
    kdvliNetFiyat: e.kdvliNetFiyat,
    currency: e.currency,
    imageUrl: e.imageUrl,
    hasProductImage: e.hasProductImage
  }));
}
async function Jh(t, e) {
  if (!Kh(t, e)) {
    ve(e, 403, { ok: !1, error: "Origin not allowed." });
    return;
  }
  const r = t.method ?? "GET";
  if (!zh.has(r)) {
    ve(e, 405, { ok: !1, error: "Method not allowed." });
    return;
  }
  if (r === "OPTIONS") {
    e.writeHead(204), e.end();
    return;
  }
  const n = new URL(t.url ?? "/", `http://${Pr}`).pathname;
  try {
    if (n === "/api/health" && r === "GET") {
      ve(e, 200, {
        ok: !0,
        app: "mercen-connect",
        version: F.getVersion(),
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      });
      return;
    }
    if (n === "/api/search" && r === "POST") {
      let s;
      try {
        const l = await qh(t);
        s = l ? JSON.parse(l) : {};
      } catch {
        ve(e, 400, { ok: !1, error: "Invalid JSON body." });
        return;
      }
      const i = s && typeof s == "object" && "oem" in s && typeof s.oem == "string" ? s.oem : "";
      if (!i.trim()) {
        ve(e, 400, { ok: !1, error: "oem is required." });
        return;
      }
      const a = await qs(i);
      if (!a.ok) {
        ve(e, 200, { ok: !1, error: a.error });
        return;
      }
      ve(e, 200, {
        ok: !0,
        oem: a.oem,
        count: a.data.length,
        cancelled: a.cancelled,
        notices: a.notices,
        results: Gh(a.data)
      });
      return;
    }
    ve(e, 404, { ok: !1, error: "Not found." });
  } catch (s) {
    const i = s instanceof Error ? s.message : "Internal server error.";
    Be(`Request failed: ${i}`), ve(e, 500, { ok: !1, error: i });
  }
}
function Yh(t = Wh) {
  if (Ae) {
    Be("Sunucu zaten çalışıyor.");
    return;
  }
  Ae = as.createServer((e, r) => {
    Jh(e, r);
  }), Ae.on("error", (e) => {
    if (e.code === "EADDRINUSE") {
      Be(`Port ${t} kullanımda; yerel API başlatılamadı (uygulama çalışmaya devam ediyor).`), Ae = null;
      return;
    }
    Be(`Sunucu hatası: ${e.message}`), Ae = null;
  }), Ae.listen(t, Pr, () => {
    Be(`http://${Pr}:${t} dinleniyor`);
  });
}
function Gs() {
  const t = Ae;
  return Ae = null, t ? new Promise((e) => {
    t.close((r) => {
      Be(r ? `Kapanırken hata: ${r.message}` : "Sunucu kapatıldı."), e();
    });
  }) : Promise.resolve();
}
const Js = se.dirname(Ys(import.meta.url));
process.env.DIST = se.join(Js, "../..");
process.env.VITE_PUBLIC = se.join(process.env.DIST, "dist");
let N = null;
const ns = process.env.VITE_DEV_SERVER_URL;
function Xh() {
  const t = se.join(Js, "../preload"), e = ["index.cjs", "index.js", "index.mjs"];
  for (const r of e) {
    const n = se.join(t, r);
    if (Or.existsSync(n)) return n;
  }
  return se.join(t, "index.js");
}
function Zh() {
  const t = process.env.DIST, e = process.env.VITE_PUBLIC, r = [
    e ? se.join(e, "favicon.ico") : "",
    t ? se.join(t, "build", "icon.ico") : "",
    se.join(F.getAppPath(), "build", "icon.ico"),
    se.join(F.getAppPath(), "dist", "favicon.ico")
  ].filter(Boolean);
  for (const n of r)
    if (Or.existsSync(n)) return n;
}
function ss() {
  const t = Xh();
  Or.existsSync(t) || console.error("[Mercen] Preload bulunamadı:", t);
  const e = Zh();
  N = new kt({
    width: 1280,
    height: 840,
    minWidth: 1024,
    minHeight: 700,
    title: "Mercen Connect",
    frame: !1,
    ...e ? { icon: e } : {},
    backgroundColor: "#eef3fb",
    autoHideMenuBar: !0,
    show: !1,
    webPreferences: {
      preload: t,
      contextIsolation: !0,
      nodeIntegration: !1,
      sandbox: !1
    }
  }), N.webContents.on("context-menu", (r, n) => {
    var l, o;
    const s = !!((l = n.selectionText) != null && l.trim());
    if (!n.isEditable && !s) return;
    const i = ((o = n.selectionText) == null ? void 0 : o.trim()) ?? "";
    is.buildFromTemplate([
      ...i ? [
        {
          label: "Connect'te ara",
          click: () => {
            N == null || N.webContents.send("external-oem-search", { oem: i });
          }
        },
        { type: "separator" }
      ] : [],
      { label: "Kes", role: "cut", enabled: n.editFlags.canCut },
      { label: "Kopyala", role: "copy", enabled: n.editFlags.canCopy },
      { label: "Yapıştır", role: "paste", enabled: n.editFlags.canPaste },
      { type: "separator" },
      { label: "Tümünü Seç", role: "selectAll", enabled: n.editFlags.canSelectAll }
    ]).popup({ window: N });
  }), N.once("ready-to-show", () => {
    N == null || N.setMinimumSize(400, 520), N == null || N.setSize(440, 620, !0), N == null || N.center(), N == null || N.show();
  }), ns ? N.loadURL(ns) : N.loadFile(se.join(process.env.VITE_PUBLIC, "index.html")), N.on("maximize", () => {
    N == null || N.webContents.send("window-maximized-changed", !0);
  }), N.on("unmaximize", () => {
    N == null || N.webContents.send("window-maximized-changed", !1);
  }), N.on("closed", () => {
    N = null;
  }), Bh(N);
}
F.whenReady().then(() => {
  is.setApplicationMenu(null), Hh(), Nh(), ss(), Ql(), Yh(), F.on("activate", () => {
    kt.getAllWindows().length === 0 && ss();
  });
});
F.on("window-all-closed", () => {
  process.platform !== "darwin" && F.quit();
});
F.on("before-quit", () => {
  ih(), Gs();
});
F.on("will-quit", () => {
  Gs();
});
