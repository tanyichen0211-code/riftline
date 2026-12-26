var import_node_module = require("node:module");
var __create = Object.create;
var __getProtoOf = Object.getPrototypeOf;
var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
function __accessProp(key) {
  return this[key];
}
var __toESMCache_node;
var __toESMCache_esm;
var __toESM = (mod, isNodeMode, target) => {
  var canCache = mod != null && typeof mod === "object";
  if (canCache) {
    var cache = isNodeMode ? __toESMCache_node ??= new WeakMap : __toESMCache_esm ??= new WeakMap;
    var cached = cache.get(mod);
    if (cached)
      return cached;
  }
  target = mod != null ? __create(__getProtoOf(mod)) : {};
  const to = isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", { value: mod, enumerable: true }) : target;
  if (mod && typeof mod === "object" || typeof mod === "function") {
    for (let key of __getOwnPropNames(mod))
      if (!__hasOwnProp.call(to, key))
        __defProp(to, key, {
          get: __accessProp.bind(mod, key),
          enumerable: true
        });
  }
  if (canCache)
    cache.set(mod, to);
  return to;
};
var __returnValue = (v) => v;
function __exportSetter(name, newValue) {
  this[name] = __returnValue.bind(null, newValue);
}
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, {
      get: all[name],
      enumerable: true,
      configurable: true,
      set: __exportSetter.bind(all, name)
    });
};

// ../../../../ts-spaces/gao-ji-dong-di-yi-ren-cheng-she-ji/node_modules/zod/v4/core/regexes.js
var exports_regexes = {};
__export(exports_regexes, {
  base64: () => base64,
  base64url: () => base64url,
  bigint: () => bigint,
  boolean: () => boolean,
  browserEmail: () => browserEmail,
  cidrv4: () => cidrv4,
  cidrv6: () => cidrv6,
  cuid: () => cuid,
  cuid2: () => cuid2,
  date: () => date,
  datetime: () => datetime,
  domain: () => domain,
  duration: () => duration,
  e164: () => e164,
  email: () => email,
  emoji: () => emoji,
  extendedDuration: () => extendedDuration,
  guid: () => guid,
  hex: () => hex,
  hostname: () => hostname,
  html5Email: () => html5Email,
  httpProtocol: () => httpProtocol,
  idnEmail: () => idnEmail,
  integer: () => integer,
  ipv4: () => ipv4,
  ipv6: () => ipv6,
  ksuid: () => ksuid,
  lowercase: () => lowercase,
  mac: () => mac,
  md5_base64: () => md5_base64,
  md5_base64url: () => md5_base64url,
  md5_hex: () => md5_hex,
  nanoid: () => nanoid,
  null: () => _null,
  number: () => number,
  rfc5322Email: () => rfc5322Email,
  sha1_base64: () => sha1_base64,
  sha1_base64url: () => sha1_base64url,
  sha1_hex: () => sha1_hex,
  sha256_base64: () => sha256_base64,
  sha256_base64url: () => sha256_base64url,
  sha256_hex: () => sha256_hex,
  sha384_base64: () => sha384_base64,
  sha384_base64url: () => sha384_base64url,
  sha384_hex: () => sha384_hex,
  sha512_base64: () => sha512_base64,
  sha512_base64url: () => sha512_base64url,
  sha512_hex: () => sha512_hex,
  string: () => string,
  time: () => time,
  ulid: () => ulid,
  undefined: () => _undefined,
  unicodeEmail: () => unicodeEmail,
  uppercase: () => uppercase,
  uuid: () => uuid,
  uuid4: () => uuid4,
  uuid6: () => uuid6,
  uuid7: () => uuid7,
  xid: () => xid
});

// ../../../../ts-spaces/gao-ji-dong-di-yi-ren-cheng-she-ji/node_modules/zod/v4/classic/schemas.js
var exports_schemas2 = {};
__export(exports_schemas2, {
  ZodAny: () => ZodAny,
  ZodArray: () => ZodArray,
  ZodBase64: () => ZodBase64,
  ZodBase64URL: () => ZodBase64URL,
  ZodBigInt: () => ZodBigInt,
  ZodBigIntFormat: () => ZodBigIntFormat,
  ZodBoolean: () => ZodBoolean,
  ZodCIDRv4: () => ZodCIDRv4,
  ZodCIDRv6: () => ZodCIDRv6,
  ZodCUID: () => ZodCUID,
  ZodCUID2: () => ZodCUID2,
  ZodCatch: () => ZodCatch,
  ZodCodec: () => ZodCodec,
  ZodCustom: () => ZodCustom,
  ZodCustomStringFormat: () => ZodCustomStringFormat,
  ZodDate: () => ZodDate,
  ZodDefault: () => ZodDefault,
  ZodDiscriminatedUnion: () => ZodDiscriminatedUnion,
  ZodE164: () => ZodE164,
  ZodEmail: () => ZodEmail,
  ZodEmoji: () => ZodEmoji,
  ZodEnum: () => ZodEnum,
  ZodExactOptional: () => ZodExactOptional,
  ZodFile: () => ZodFile,
  ZodFunction: () => ZodFunction,
  ZodGUID: () => ZodGUID,
  ZodIPv4: () => ZodIPv4,
  ZodIPv6: () => ZodIPv6,
  ZodIntersection: () => ZodIntersection,
  ZodJWT: () => ZodJWT,
  ZodKSUID: () => ZodKSUID,
  ZodLazy: () => ZodLazy,
  ZodLiteral: () => ZodLiteral,
  ZodMAC: () => ZodMAC,
  ZodMap: () => ZodMap,
  ZodNaN: () => ZodNaN,
  ZodNanoID: () => ZodNanoID,
  ZodNever: () => ZodNever,
  ZodNonOptional: () => ZodNonOptional,
  ZodNull: () => ZodNull,
  ZodNullable: () => ZodNullable,
  ZodNumber: () => ZodNumber,
  ZodNumberFormat: () => ZodNumberFormat,
  ZodObject: () => ZodObject,
  ZodOptional: () => ZodOptional,
  ZodPipe: () => ZodPipe,
  ZodPrefault: () => ZodPrefault,
  ZodPreprocess: () => ZodPreprocess,
  ZodPromise: () => ZodPromise,
  ZodReadonly: () => ZodReadonly,
  ZodRecord: () => ZodRecord,
  ZodSet: () => ZodSet,
  ZodString: () => ZodString,
  ZodStringFormat: () => ZodStringFormat,
  ZodSuccess: () => ZodSuccess,
  ZodSymbol: () => ZodSymbol,
  ZodTemplateLiteral: () => ZodTemplateLiteral,
  ZodTransform: () => ZodTransform,
  ZodTuple: () => ZodTuple,
  ZodType: () => ZodType,
  ZodULID: () => ZodULID,
  ZodURL: () => ZodURL,
  ZodUUID: () => ZodUUID,
  ZodUndefined: () => ZodUndefined,
  ZodUnion: () => ZodUnion,
  ZodUnknown: () => ZodUnknown,
  ZodVoid: () => ZodVoid,
  ZodXID: () => ZodXID,
  ZodXor: () => ZodXor,
  _ZodString: () => _ZodString,
  _default: () => _default,
  _function: () => _function,
  any: () => any,
  array: () => array,
  base64: () => base642,
  base64url: () => base64url2,
  bigint: () => bigint2,
  boolean: () => boolean2,
  catch: () => _catch,
  check: () => check,
  cidrv4: () => cidrv42,
  cidrv6: () => cidrv62,
  codec: () => codec,
  cuid: () => cuid3,
  cuid2: () => cuid22,
  custom: () => custom,
  date: () => date3,
  describe: () => describe2,
  discriminatedUnion: () => discriminatedUnion,
  e164: () => e1642,
  email: () => email2,
  emoji: () => emoji2,
  enum: () => _enum,
  exactOptional: () => exactOptional,
  file: () => file,
  float32: () => float32,
  float64: () => float64,
  function: () => _function,
  guid: () => guid2,
  hash: () => hash,
  hex: () => hex2,
  hostname: () => hostname2,
  httpUrl: () => httpUrl,
  instanceof: () => _instanceof,
  int: () => int,
  int32: () => int32,
  int64: () => int64,
  intersection: () => intersection,
  invertCodec: () => invertCodec,
  ipv4: () => ipv42,
  ipv6: () => ipv62,
  json: () => json,
  jwt: () => jwt,
  keyof: () => keyof,
  ksuid: () => ksuid2,
  lazy: () => lazy,
  literal: () => literal,
  looseObject: () => looseObject,
  looseRecord: () => looseRecord,
  mac: () => mac2,
  map: () => map,
  meta: () => meta2,
  nan: () => nan,
  nanoid: () => nanoid2,
  nativeEnum: () => nativeEnum,
  never: () => never,
  nonoptional: () => nonoptional,
  null: () => _null3,
  nullable: () => nullable,
  nullish: () => nullish2,
  number: () => number2,
  object: () => object,
  optional: () => optional,
  partialRecord: () => partialRecord,
  pipe: () => pipe,
  prefault: () => prefault,
  preprocess: () => preprocess,
  promise: () => promise,
  readonly: () => readonly,
  record: () => record,
  refine: () => refine,
  set: () => set,
  strictObject: () => strictObject,
  string: () => string2,
  stringFormat: () => stringFormat,
  stringbool: () => stringbool,
  success: () => success,
  superRefine: () => superRefine,
  symbol: () => symbol,
  templateLiteral: () => templateLiteral,
  transform: () => transform,
  tuple: () => tuple,
  uint32: () => uint32,
  uint64: () => uint64,
  ulid: () => ulid2,
  undefined: () => _undefined3,
  union: () => union,
  unknown: () => unknown,
  url: () => url,
  uuid: () => uuid2,
  uuidv4: () => uuidv4,
  uuidv6: () => uuidv6,
  uuidv7: () => uuidv7,
  void: () => _void2,
  xid: () => xid2,
  xor: () => xor
});

// ../../../../ts-spaces/gao-ji-dong-di-yi-ren-cheng-she-ji/node_modules/zod/v4/classic/checks.js
var exports_checks2 = {};
__export(exports_checks2, {
  endsWith: () => _endsWith,
  gt: () => _gt,
  gte: () => _gte,
  includes: () => _includes,
  length: () => _length,
  lowercase: () => _lowercase,
  lt: () => _lt,
  lte: () => _lte,
  maxLength: () => _maxLength,
  maxSize: () => _maxSize,
  mime: () => _mime,
  minLength: () => _minLength,
  minSize: () => _minSize,
  multipleOf: () => _multipleOf,
  negative: () => _negative,
  nonnegative: () => _nonnegative,
  nonpositive: () => _nonpositive,
  normalize: () => _normalize,
  overwrite: () => _overwrite,
  positive: () => _positive,
  property: () => _property,
  regex: () => _regex,
  size: () => _size,
  slugify: () => _slugify,
  startsWith: () => _startsWith,
  toLowerCase: () => _toLowerCase,
  toUpperCase: () => _toUpperCase,
  trim: () => _trim,
  uppercase: () => _uppercase
});

// ../../../../ts-spaces/gao-ji-dong-di-yi-ren-cheng-she-ji/node_modules/zod/v4/classic/iso.js
var exports_iso = {};
__export(exports_iso, {
  ZodISODate: () => ZodISODate,
  ZodISODateTime: () => ZodISODateTime,
  ZodISODuration: () => ZodISODuration,
  ZodISOTime: () => ZodISOTime,
  date: () => date2,
  datetime: () => datetime2,
  duration: () => duration2,
  time: () => time2
});

// ../../../../ts-spaces/gao-ji-dong-di-yi-ren-cheng-she-ji/server/src/schema.ts
var exports_schema = {};
__export(exports_schema, {
  accounts: () => accounts,
  roomInvites: () => roomInvites,
  roomPlayers: () => roomPlayers,
  rooms: () => rooms,
  stats: () => stats
});

// entry.ts
var import_node_http = __toESM(require("node:http"));
var import_node_fs = __toESM(require("node:fs"));
var import_node_path = __toESM(require("node:path"));
var import_node_zlib = __toESM(require("node:zlib"));
var import_node_crypto = require("node:crypto");

// ../../../../ts-spaces/gao-ji-dong-di-yi-ren-cheng-she-ji/node_modules/zod/v4/core/core.js
var _a;
function $constructor(name, initializer, params) {
  function init(inst, def) {
    if (!inst._zod) {
      Object.defineProperty(inst, "_zod", {
        value: {
          def,
          constr: _,
          traits: new Set
        },
        enumerable: false
      });
    }
    if (inst._zod.traits.has(name)) {
      return;
    }
    inst._zod.traits.add(name);
    initializer(inst, def);
    const proto = _.prototype;
    const keys = Object.keys(proto);
    for (let i = 0;i < keys.length; i++) {
      const k = keys[i];
      if (!(k in inst)) {
        inst[k] = proto[k].bind(inst);
      }
    }
  }
  const Parent = params?.Parent ?? Object;

  class Definition extends Parent {
  }
  Object.defineProperty(Definition, "name", { value: name });
  function _(def) {
    var _a;
    const inst = params?.Parent ? new Definition : this;
    init(inst, def);
    (_a = inst._zod).deferred ?? (_a.deferred = []);
    for (const fn of inst._zod.deferred) {
      fn();
    }
    return inst;
  }
  Object.defineProperty(_, "init", { value: init });
  Object.defineProperty(_, Symbol.hasInstance, {
    value: (inst) => {
      if (params?.Parent && inst instanceof params.Parent)
        return true;
      return inst?._zod?.traits?.has(name);
    }
  });
  Object.defineProperty(_, "name", { value: name });
  return _;
}
var $brand = Symbol("zod_brand");

class $ZodAsyncError extends Error {
  constructor() {
    super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
  }
}

class $ZodEncodeError extends Error {
  constructor(name) {
    super(`Encountered unidirectional transform during encode: ${name}`);
    this.name = "ZodEncodeError";
  }
}
(_a = globalThis).__zod_globalConfig ?? (_a.__zod_globalConfig = {});
var globalConfig = globalThis.__zod_globalConfig;
function config(newConfig) {
  if (newConfig)
    Object.assign(globalConfig, newConfig);
  return globalConfig;
}
// ../../../../ts-spaces/gao-ji-dong-di-yi-ren-cheng-she-ji/node_modules/zod/v4/core/util.js
function getEnumValues(entries) {
  const numericValues = Object.values(entries).filter((v) => typeof v === "number");
  const values = Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
  return values;
}
function joinValues(array, separator = "|") {
  return array.map((val) => stringifyPrimitive(val)).join(separator);
}
function jsonStringifyReplacer(_, value) {
  if (typeof value === "bigint")
    return value.toString();
  return value;
}
function cached(getter) {
  const set = false;
  return {
    get value() {
      if (!set) {
        const value = getter();
        Object.defineProperty(this, "value", { value });
        return value;
      }
      throw new Error("cached value already set");
    }
  };
}
function nullish(input) {
  return input === null || input === undefined;
}
function cleanRegex(source) {
  const start = source.startsWith("^") ? 1 : 0;
  const end = source.endsWith("$") ? source.length - 1 : source.length;
  return source.slice(start, end);
}
function floatSafeRemainder(val, step) {
  const ratio = val / step;
  const roundedRatio = Math.round(ratio);
  const tolerance = Number.EPSILON * Math.max(Math.abs(ratio), 1);
  if (Math.abs(ratio - roundedRatio) < tolerance)
    return 0;
  return ratio - roundedRatio;
}
var EVALUATING = /* @__PURE__ */ Symbol("evaluating");
function defineLazy(object, key, getter) {
  let value = undefined;
  Object.defineProperty(object, key, {
    get() {
      if (value === EVALUATING) {
        return;
      }
      if (value === undefined) {
        value = EVALUATING;
        value = getter();
      }
      return value;
    },
    set(v) {
      Object.defineProperty(object, key, {
        value: v
      });
    },
    configurable: true
  });
}
function assignProp(target, prop, value) {
  Object.defineProperty(target, prop, {
    value,
    writable: true,
    enumerable: true,
    configurable: true
  });
}
function mergeDefs(...defs) {
  const mergedDescriptors = {};
  for (const def of defs) {
    const descriptors = Object.getOwnPropertyDescriptors(def);
    Object.assign(mergedDescriptors, descriptors);
  }
  return Object.defineProperties({}, mergedDescriptors);
}
function esc(str) {
  return JSON.stringify(str);
}
function slugify(input) {
  return input.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var captureStackTrace = "captureStackTrace" in Error ? Error.captureStackTrace : (..._args) => {};
function isObject(data) {
  return typeof data === "object" && data !== null && !Array.isArray(data);
}
var allowsEval = /* @__PURE__ */ cached(() => {
  if (globalConfig.jitless) {
    return false;
  }
  if (typeof navigator !== "undefined" && navigator?.userAgent?.includes("Cloudflare")) {
    return false;
  }
  try {
    const F = Function;
    new F("");
    return true;
  } catch (_) {
    return false;
  }
});
function isPlainObject(o) {
  if (isObject(o) === false)
    return false;
  const ctor = o.constructor;
  if (ctor === undefined)
    return true;
  if (typeof ctor !== "function")
    return true;
  const prot = ctor.prototype;
  if (isObject(prot) === false)
    return false;
  if (Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === false) {
    return false;
  }
  return true;
}
function shallowClone(o) {
  if (isPlainObject(o))
    return { ...o };
  if (Array.isArray(o))
    return [...o];
  if (o instanceof Map)
    return new Map(o);
  if (o instanceof Set)
    return new Set(o);
  return o;
}
var propertyKeyTypes = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
var primitiveTypes = /* @__PURE__ */ new Set([
  "string",
  "number",
  "bigint",
  "boolean",
  "symbol",
  "undefined"
]);
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function clone(inst, def, params) {
  const cl = new inst._zod.constr(def ?? inst._zod.def);
  if (!def || params?.parent)
    cl._zod.parent = inst;
  return cl;
}
function normalizeParams(_params) {
  const params = _params;
  if (!params)
    return {};
  if (typeof params === "string")
    return { error: () => params };
  if (params?.message !== undefined) {
    if (params?.error !== undefined)
      throw new Error("Cannot specify both `message` and `error` params");
    params.error = params.message;
  }
  delete params.message;
  if (typeof params.error === "string")
    return { ...params, error: () => params.error };
  return params;
}
function stringifyPrimitive(value) {
  if (typeof value === "bigint")
    return value.toString() + "n";
  if (typeof value === "string")
    return `"${value}"`;
  return `${value}`;
}
function optionalKeys(shape) {
  return Object.keys(shape).filter((k) => {
    return shape[k]._zod.optin === "optional" && shape[k]._zod.optout === "optional";
  });
}
var NUMBER_FORMAT_RANGES = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-340282346638528860000000000000000000000, 340282346638528860000000000000000000000],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
};
var BIGINT_FORMAT_RANGES = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function pick(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const newShape = {};
      for (const key in mask) {
        if (!(key in currDef.shape)) {
          throw new Error(`Unrecognized key: "${key}"`);
        }
        if (!mask[key])
          continue;
        newShape[key] = currDef.shape[key];
      }
      assignProp(this, "shape", newShape);
      return newShape;
    },
    checks: []
  });
  return clone(schema, def);
}
function omit(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const newShape = { ...schema._zod.def.shape };
      for (const key in mask) {
        if (!(key in currDef.shape)) {
          throw new Error(`Unrecognized key: "${key}"`);
        }
        if (!mask[key])
          continue;
        delete newShape[key];
      }
      assignProp(this, "shape", newShape);
      return newShape;
    },
    checks: []
  });
  return clone(schema, def);
}
function extend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to extend: expected a plain object");
  }
  const checks = schema._zod.def.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    const existingShape = schema._zod.def.shape;
    for (const key in shape) {
      if (Object.getOwnPropertyDescriptor(existingShape, key) !== undefined) {
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
      }
    }
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const _shape = { ...schema._zod.def.shape, ...shape };
      assignProp(this, "shape", _shape);
      return _shape;
    }
  });
  return clone(schema, def);
}
function safeExtend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to safeExtend: expected a plain object");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const _shape = { ...schema._zod.def.shape, ...shape };
      assignProp(this, "shape", _shape);
      return _shape;
    }
  });
  return clone(schema, def);
}
function merge(a, b) {
  if (a._zod.def.checks?.length) {
    throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  }
  const def = mergeDefs(a._zod.def, {
    get shape() {
      const _shape = { ...a._zod.def.shape, ...b._zod.def.shape };
      assignProp(this, "shape", _shape);
      return _shape;
    },
    get catchall() {
      return b._zod.def.catchall;
    },
    checks: b._zod.def.checks ?? []
  });
  return clone(a, def);
}
function partial(Class, schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".partial() cannot be used on object schemas containing refinements");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const oldShape = schema._zod.def.shape;
      const shape = { ...oldShape };
      if (mask) {
        for (const key in mask) {
          if (!(key in oldShape)) {
            throw new Error(`Unrecognized key: "${key}"`);
          }
          if (!mask[key])
            continue;
          shape[key] = Class ? new Class({
            type: "optional",
            innerType: oldShape[key]
          }) : oldShape[key];
        }
      } else {
        for (const key in oldShape) {
          shape[key] = Class ? new Class({
            type: "optional",
            innerType: oldShape[key]
          }) : oldShape[key];
        }
      }
      assignProp(this, "shape", shape);
      return shape;
    },
    checks: []
  });
  return clone(schema, def);
}
function required(Class, schema, mask) {
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const oldShape = schema._zod.def.shape;
      const shape = { ...oldShape };
      if (mask) {
        for (const key in mask) {
          if (!(key in shape)) {
            throw new Error(`Unrecognized key: "${key}"`);
          }
          if (!mask[key])
            continue;
          shape[key] = new Class({
            type: "nonoptional",
            innerType: oldShape[key]
          });
        }
      } else {
        for (const key in oldShape) {
          shape[key] = new Class({
            type: "nonoptional",
            innerType: oldShape[key]
          });
        }
      }
      assignProp(this, "shape", shape);
      return shape;
    }
  });
  return clone(schema, def);
}
function aborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex;i < x.issues.length; i++) {
    if (x.issues[i]?.continue !== true) {
      return true;
    }
  }
  return false;
}
function explicitlyAborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex;i < x.issues.length; i++) {
    if (x.issues[i]?.continue === false) {
      return true;
    }
  }
  return false;
}
function prefixIssues(path, issues) {
  return issues.map((iss) => {
    var _a;
    (_a = iss).path ?? (_a.path = []);
    iss.path.unshift(path);
    return iss;
  });
}
function unwrapMessage(message) {
  return typeof message === "string" ? message : message?.message;
}
function finalizeIssue(iss, ctx, config) {
  const message = iss.message ? iss.message : unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config.customError?.(iss)) ?? unwrapMessage(config.localeError?.(iss)) ?? "Invalid input";
  const { inst: _inst, continue: _continue, input: _input, ...rest } = iss;
  rest.path ?? (rest.path = []);
  rest.message = message;
  if (ctx?.reportInput) {
    rest.input = _input;
  }
  return rest;
}
function getSizableOrigin(input) {
  if (input instanceof Set)
    return "set";
  if (input instanceof Map)
    return "map";
  if (input instanceof File)
    return "file";
  return "unknown";
}
function getLengthableOrigin(input) {
  if (Array.isArray(input))
    return "array";
  if (typeof input === "string")
    return "string";
  return "unknown";
}
function parsedType(data) {
  const t = typeof data;
  switch (t) {
    case "number": {
      return Number.isNaN(data) ? "nan" : "number";
    }
    case "object": {
      if (data === null) {
        return "null";
      }
      if (Array.isArray(data)) {
        return "array";
      }
      const obj = data;
      if (obj && Object.getPrototypeOf(obj) !== Object.prototype && "constructor" in obj && obj.constructor) {
        return obj.constructor.name;
      }
    }
  }
  return t;
}
function issue(...args) {
  const [iss, input, inst] = args;
  if (typeof iss === "string") {
    return {
      message: iss,
      code: "custom",
      input,
      inst
    };
  }
  return { ...iss };
}

// ../../../../ts-spaces/gao-ji-dong-di-yi-ren-cheng-she-ji/node_modules/zod/v4/core/errors.js
var initializer = (inst, def) => {
  inst.name = "$ZodError";
  Object.defineProperty(inst, "_zod", {
    value: inst._zod,
    enumerable: false
  });
  Object.defineProperty(inst, "issues", {
    value: def,
    enumerable: false
  });
  inst.message = JSON.stringify(def, jsonStringifyReplacer, 2);
  Object.defineProperty(inst, "toString", {
    value: () => inst.message,
    enumerable: false
  });
};
var $ZodError = $constructor("$ZodError", initializer);
var $ZodRealError = $constructor("$ZodError", initializer, { Parent: Error });
function flattenError(error, mapper = (issue) => issue.message) {
  const fieldErrors = {};
  const formErrors = [];
  for (const sub of error.issues) {
    if (sub.path.length > 0) {
      fieldErrors[sub.path[0]] = fieldErrors[sub.path[0]] || [];
      fieldErrors[sub.path[0]].push(mapper(sub));
    } else {
      formErrors.push(mapper(sub));
    }
  }
  return { formErrors, fieldErrors };
}
function formatError(error, mapper = (issue) => issue.message) {
  const fieldErrors = { _errors: [] };
  const processError = (error, path = []) => {
    for (const issue of error.issues) {
      if (issue.code === "invalid_union" && issue.errors.length) {
        issue.errors.map((issues) => processError({ issues }, [...path, ...issue.path]));
      } else if (issue.code === "invalid_key") {
        processError({ issues: issue.issues }, [...path, ...issue.path]);
      } else if (issue.code === "invalid_element") {
        processError({ issues: issue.issues }, [...path, ...issue.path]);
      } else {
        const fullpath = [...path, ...issue.path];
        if (fullpath.length === 0) {
          fieldErrors._errors.push(mapper(issue));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < fullpath.length) {
            const el = fullpath[i];
            const terminal = i === fullpath.length - 1;
            if (!terminal) {
              curr[el] = curr[el] || { _errors: [] };
            } else {
              curr[el] = curr[el] || { _errors: [] };
              curr[el]._errors.push(mapper(issue));
            }
            curr = curr[el];
            i++;
          }
        }
      }
    }
  };
  processError(error);
  return fieldErrors;
}

// ../../../../ts-spaces/gao-ji-dong-di-yi-ren-cheng-she-ji/node_modules/zod/v4/core/parse.js
var _parse = (_Err) => (schema, value, _ctx, _params) => {
  const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError;
  }
  if (result.issues.length) {
    const e = new (_params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
    captureStackTrace(e, _params?.callee);
    throw e;
  }
  return result.value;
};
var parse = /* @__PURE__ */ _parse($ZodRealError);
var _parseAsync = (_Err) => async (schema, value, _ctx, params) => {
  const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  if (result.issues.length) {
    const e = new (params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
    captureStackTrace(e, params?.callee);
    throw e;
  }
  return result.value;
};
var parseAsync = /* @__PURE__ */ _parseAsync($ZodRealError);
var _safeParse = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError;
  }
  return result.issues.length ? {
    success: false,
    error: new (_Err ?? $ZodError)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  } : { success: true, data: result.value };
};
var safeParse = /* @__PURE__ */ _safeParse($ZodRealError);
var _safeParseAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  return result.issues.length ? {
    success: false,
    error: new _Err(result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  } : { success: true, data: result.value };
};
var safeParseAsync = /* @__PURE__ */ _safeParseAsync($ZodRealError);
var _encode = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _parse(_Err)(schema, value, ctx);
};
var _decode = (_Err) => (schema, value, _ctx) => {
  return _parse(_Err)(schema, value, _ctx);
};
var _encodeAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _parseAsync(_Err)(schema, value, ctx);
};
var _decodeAsync = (_Err) => async (schema, value, _ctx) => {
  return _parseAsync(_Err)(schema, value, _ctx);
};
var _safeEncode = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParse(_Err)(schema, value, ctx);
};
var _safeDecode = (_Err) => (schema, value, _ctx) => {
  return _safeParse(_Err)(schema, value, _ctx);
};
var _safeEncodeAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParseAsync(_Err)(schema, value, ctx);
};
var _safeDecodeAsync = (_Err) => async (schema, value, _ctx) => {
  return _safeParseAsync(_Err)(schema, value, _ctx);
};
// ../../../../ts-spaces/gao-ji-dong-di-yi-ren-cheng-she-ji/node_modules/zod/v4/core/regexes.js
var cuid = /^[cC][0-9a-z]{6,}$/;
var cuid2 = /^[0-9a-z]+$/;
var ulid = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/;
var xid = /^[0-9a-vA-V]{20}$/;
var ksuid = /^[A-Za-z0-9]{27}$/;
var nanoid = /^[a-zA-Z0-9_-]{21}$/;
var duration = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;
var extendedDuration = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/;
var guid = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;
var uuid = (version) => {
  if (!version)
    return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;
  return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`);
};
var uuid4 = /* @__PURE__ */ uuid(4);
var uuid6 = /* @__PURE__ */ uuid(6);
var uuid7 = /* @__PURE__ */ uuid(7);
var email = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
var html5Email = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
var rfc5322Email = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
var unicodeEmail = /^[^\s@"]{1,64}@[^\s@]{1,255}$/u;
var idnEmail = unicodeEmail;
var browserEmail = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
var _emoji = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
function emoji() {
  return new RegExp(_emoji, "u");
}
var ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
var mac = (delimiter) => {
  const escapedDelim = escapeRegex(delimiter ?? ":");
  return new RegExp(`^(?:[0-9A-F]{2}${escapedDelim}){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}${escapedDelim}){5}[0-9a-f]{2}$`);
};
var cidrv4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
var cidrv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;
var base64url = /^[A-Za-z0-9_-]*$/;
var hostname = /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/;
var domain = /^([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/;
var httpProtocol = /^https?$/;
var e164 = /^\+[1-9]\d{6,14}$/;
var dateSource = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
var date = /* @__PURE__ */ new RegExp(`^${dateSource}$`);
function timeSource(args) {
  const hhmm = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
  const regex = typeof args.precision === "number" ? args.precision === -1 ? `${hhmm}` : args.precision === 0 ? `${hhmm}:[0-5]\\d` : `${hhmm}:[0-5]\\d\\.\\d{${args.precision}}` : `${hhmm}(?::[0-5]\\d(?:\\.\\d+)?)?`;
  return regex;
}
function time(args) {
  return new RegExp(`^${timeSource(args)}$`);
}
function datetime(args) {
  const time2 = timeSource({ precision: args.precision });
  const opts = ["Z"];
  if (args.local)
    opts.push("");
  if (args.offset)
    opts.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);
  const timeRegex = `${time2}(?:${opts.join("|")})`;
  return new RegExp(`^${dateSource}T(?:${timeRegex})$`);
}
var string = (params) => {
  const regex = params ? `[\\s\\S]{${params?.minimum ?? 0},${params?.maximum ?? ""}}` : `[\\s\\S]*`;
  return new RegExp(`^${regex}$`);
};
var bigint = /^-?\d+n?$/;
var integer = /^-?\d+$/;
var number = /^-?\d+(?:\.\d+)?$/;
var boolean = /^(?:true|false)$/i;
var _null = /^null$/i;
var _undefined = /^undefined$/i;
var lowercase = /^[^A-Z]*$/;
var uppercase = /^[^a-z]*$/;
var hex = /^[0-9a-fA-F]*$/;
function fixedBase64(bodyLength, padding) {
  return new RegExp(`^[A-Za-z0-9+/]{${bodyLength}}${padding}$`);
}
function fixedBase64url(length) {
  return new RegExp(`^[A-Za-z0-9_-]{${length}}$`);
}
var md5_hex = /^[0-9a-fA-F]{32}$/;
var md5_base64 = /* @__PURE__ */ fixedBase64(22, "==");
var md5_base64url = /* @__PURE__ */ fixedBase64url(22);
var sha1_hex = /^[0-9a-fA-F]{40}$/;
var sha1_base64 = /* @__PURE__ */ fixedBase64(27, "=");
var sha1_base64url = /* @__PURE__ */ fixedBase64url(27);
var sha256_hex = /^[0-9a-fA-F]{64}$/;
var sha256_base64 = /* @__PURE__ */ fixedBase64(43, "=");
var sha256_base64url = /* @__PURE__ */ fixedBase64url(43);
var sha384_hex = /^[0-9a-fA-F]{96}$/;
var sha384_base64 = /* @__PURE__ */ fixedBase64(64, "");
var sha384_base64url = /* @__PURE__ */ fixedBase64url(64);
var sha512_hex = /^[0-9a-fA-F]{128}$/;
var sha512_base64 = /* @__PURE__ */ fixedBase64(86, "==");
var sha512_base64url = /* @__PURE__ */ fixedBase64url(86);

// ../../../../ts-spaces/gao-ji-dong-di-yi-ren-cheng-she-ji/node_modules/zod/v4/core/checks.js
var $ZodCheck = /* @__PURE__ */ $constructor("$ZodCheck", (inst, def) => {
  var _a;
  inst._zod ?? (inst._zod = {});
  inst._zod.def = def;
  (_a = inst._zod).onattach ?? (_a.onattach = []);
});
var numericOriginMap = {
  number: "number",
  bigint: "bigint",
  object: "date"
};
var $ZodCheckLessThan = /* @__PURE__ */ $constructor("$ZodCheckLessThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    const curr = (def.inclusive ? bag.maximum : bag.exclusiveMaximum) ?? Number.POSITIVE_INFINITY;
    if (def.value < curr) {
      if (def.inclusive)
        bag.maximum = def.value;
      else
        bag.exclusiveMaximum = def.value;
    }
  });
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value <= def.value : payload.value < def.value) {
      return;
    }
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckGreaterThan = /* @__PURE__ */ $constructor("$ZodCheckGreaterThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    const curr = (def.inclusive ? bag.minimum : bag.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
    if (def.value > curr) {
      if (def.inclusive)
        bag.minimum = def.value;
      else
        bag.exclusiveMinimum = def.value;
    }
  });
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value >= def.value : payload.value > def.value) {
      return;
    }
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMultipleOf = /* @__PURE__ */ $constructor("$ZodCheckMultipleOf", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.onattach.push((inst) => {
    var _a;
    (_a = inst._zod.bag).multipleOf ?? (_a.multipleOf = def.value);
  });
  inst._zod.check = (payload) => {
    if (typeof payload.value !== typeof def.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    const isMultiple = typeof payload.value === "bigint" ? payload.value % def.value === BigInt(0) : floatSafeRemainder(payload.value, def.value) === 0;
    if (isMultiple)
      return;
    payload.issues.push({
      origin: typeof payload.value,
      code: "not_multiple_of",
      divisor: def.value,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckNumberFormat = /* @__PURE__ */ $constructor("$ZodCheckNumberFormat", (inst, def) => {
  $ZodCheck.init(inst, def);
  def.format = def.format || "float64";
  const isInt = def.format?.includes("int");
  const origin = isInt ? "int" : "number";
  const [minimum, maximum] = NUMBER_FORMAT_RANGES[def.format];
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.format = def.format;
    bag.minimum = minimum;
    bag.maximum = maximum;
    if (isInt)
      bag.pattern = integer;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    if (isInt) {
      if (!Number.isInteger(input)) {
        payload.issues.push({
          expected: origin,
          format: def.format,
          code: "invalid_type",
          continue: false,
          input,
          inst
        });
        return;
      }
      if (!Number.isSafeInteger(input)) {
        if (input > 0) {
          payload.issues.push({
            input,
            code: "too_big",
            maximum: Number.MAX_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        } else {
          payload.issues.push({
            input,
            code: "too_small",
            minimum: Number.MIN_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        }
        return;
      }
    }
    if (input < minimum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_small",
        minimum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
    if (input > maximum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_big",
        maximum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCheckBigIntFormat = /* @__PURE__ */ $constructor("$ZodCheckBigIntFormat", (inst, def) => {
  $ZodCheck.init(inst, def);
  const [minimum, maximum] = BIGINT_FORMAT_RANGES[def.format];
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.format = def.format;
    bag.minimum = minimum;
    bag.maximum = maximum;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    if (input < minimum) {
      payload.issues.push({
        origin: "bigint",
        input,
        code: "too_small",
        minimum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
    if (input > maximum) {
      payload.issues.push({
        origin: "bigint",
        input,
        code: "too_big",
        maximum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCheckMaxSize = /* @__PURE__ */ $constructor("$ZodCheckMaxSize", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.size !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const curr = inst._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
    if (def.maximum < curr)
      inst._zod.bag.maximum = def.maximum;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const size = input.size;
    if (size <= def.maximum)
      return;
    payload.issues.push({
      origin: getSizableOrigin(input),
      code: "too_big",
      maximum: def.maximum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMinSize = /* @__PURE__ */ $constructor("$ZodCheckMinSize", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.size !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const curr = inst._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
    if (def.minimum > curr)
      inst._zod.bag.minimum = def.minimum;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const size = input.size;
    if (size >= def.minimum)
      return;
    payload.issues.push({
      origin: getSizableOrigin(input),
      code: "too_small",
      minimum: def.minimum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckSizeEquals = /* @__PURE__ */ $constructor("$ZodCheckSizeEquals", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.size !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.minimum = def.size;
    bag.maximum = def.size;
    bag.size = def.size;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const size = input.size;
    if (size === def.size)
      return;
    const tooBig = size > def.size;
    payload.issues.push({
      origin: getSizableOrigin(input),
      ...tooBig ? { code: "too_big", maximum: def.size } : { code: "too_small", minimum: def.size },
      inclusive: true,
      exact: true,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMaxLength = /* @__PURE__ */ $constructor("$ZodCheckMaxLength", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const curr = inst._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
    if (def.maximum < curr)
      inst._zod.bag.maximum = def.maximum;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length <= def.maximum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: def.maximum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMinLength = /* @__PURE__ */ $constructor("$ZodCheckMinLength", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const curr = inst._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
    if (def.minimum > curr)
      inst._zod.bag.minimum = def.minimum;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length >= def.minimum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: def.minimum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLengthEquals = /* @__PURE__ */ $constructor("$ZodCheckLengthEquals", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.minimum = def.length;
    bag.maximum = def.length;
    bag.length = def.length;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length === def.length)
      return;
    const origin = getLengthableOrigin(input);
    const tooBig = length > def.length;
    payload.issues.push({
      origin,
      ...tooBig ? { code: "too_big", maximum: def.length } : { code: "too_small", minimum: def.length },
      inclusive: true,
      exact: true,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStringFormat = /* @__PURE__ */ $constructor("$ZodCheckStringFormat", (inst, def) => {
  var _a, _b;
  $ZodCheck.init(inst, def);
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.format = def.format;
    if (def.pattern) {
      bag.patterns ?? (bag.patterns = new Set);
      bag.patterns.add(def.pattern);
    }
  });
  if (def.pattern)
    (_a = inst._zod).check ?? (_a.check = (payload) => {
      def.pattern.lastIndex = 0;
      if (def.pattern.test(payload.value))
        return;
      payload.issues.push({
        origin: "string",
        code: "invalid_format",
        format: def.format,
        input: payload.value,
        ...def.pattern ? { pattern: def.pattern.toString() } : {},
        inst,
        continue: !def.abort
      });
    });
  else
    (_b = inst._zod).check ?? (_b.check = () => {});
});
var $ZodCheckRegex = /* @__PURE__ */ $constructor("$ZodCheckRegex", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    def.pattern.lastIndex = 0;
    if (def.pattern.test(payload.value))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: payload.value,
      pattern: def.pattern.toString(),
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLowerCase = /* @__PURE__ */ $constructor("$ZodCheckLowerCase", (inst, def) => {
  def.pattern ?? (def.pattern = lowercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckUpperCase = /* @__PURE__ */ $constructor("$ZodCheckUpperCase", (inst, def) => {
  def.pattern ?? (def.pattern = uppercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckIncludes = /* @__PURE__ */ $constructor("$ZodCheckIncludes", (inst, def) => {
  $ZodCheck.init(inst, def);
  const escapedRegex = escapeRegex(def.includes);
  const pattern = new RegExp(typeof def.position === "number" ? `^.{${def.position}}${escapedRegex}` : escapedRegex);
  def.pattern = pattern;
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.patterns ?? (bag.patterns = new Set);
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.includes(def.includes, def.position))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: def.includes,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStartsWith = /* @__PURE__ */ $constructor("$ZodCheckStartsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`^${escapeRegex(def.prefix)}.*`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.patterns ?? (bag.patterns = new Set);
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.startsWith(def.prefix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: def.prefix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckEndsWith = /* @__PURE__ */ $constructor("$ZodCheckEndsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`.*${escapeRegex(def.suffix)}$`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.patterns ?? (bag.patterns = new Set);
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.endsWith(def.suffix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: def.suffix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
function handleCheckPropertyResult(result, payload, property) {
  if (result.issues.length) {
    payload.issues.push(...prefixIssues(property, result.issues));
  }
}
var $ZodCheckProperty = /* @__PURE__ */ $constructor("$ZodCheckProperty", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    const result = def.schema._zod.run({
      value: payload.value[def.property],
      issues: []
    }, {});
    if (result instanceof Promise) {
      return result.then((result) => handleCheckPropertyResult(result, payload, def.property));
    }
    handleCheckPropertyResult(result, payload, def.property);
    return;
  };
});
var $ZodCheckMimeType = /* @__PURE__ */ $constructor("$ZodCheckMimeType", (inst, def) => {
  $ZodCheck.init(inst, def);
  const mimeSet = new Set(def.mime);
  inst._zod.onattach.push((inst) => {
    inst._zod.bag.mime = def.mime;
  });
  inst._zod.check = (payload) => {
    if (mimeSet.has(payload.value.type))
      return;
    payload.issues.push({
      code: "invalid_value",
      values: def.mime,
      input: payload.value.type,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckOverwrite = /* @__PURE__ */ $constructor("$ZodCheckOverwrite", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    payload.value = def.tx(payload.value);
  };
});

// ../../../../ts-spaces/gao-ji-dong-di-yi-ren-cheng-she-ji/node_modules/zod/v4/core/doc.js
class Doc {
  constructor(args = []) {
    this.content = [];
    this.indent = 0;
    if (this)
      this.args = args;
  }
  indented(fn) {
    this.indent += 1;
    fn(this);
    this.indent -= 1;
  }
  write(arg) {
    if (typeof arg === "function") {
      arg(this, { execution: "sync" });
      arg(this, { execution: "async" });
      return;
    }
    const content = arg;
    const lines = content.split(`
`).filter((x) => x);
    const minIndent = Math.min(...lines.map((x) => x.length - x.trimStart().length));
    const dedented = lines.map((x) => x.slice(minIndent)).map((x) => " ".repeat(this.indent * 2) + x);
    for (const line of dedented) {
      this.content.push(line);
    }
  }
  compile() {
    const F = Function;
    const args = this?.args;
    const content = this?.content ?? [``];
    const lines = [...content.map((x) => `  ${x}`)];
    return new F(...args, lines.join(`
`));
  }
}

// ../../../../ts-spaces/gao-ji-dong-di-yi-ren-cheng-she-ji/node_modules/zod/v4/core/versions.js
var version = {
  major: 4,
  minor: 4,
  patch: 3
};

// ../../../../ts-spaces/gao-ji-dong-di-yi-ren-cheng-she-ji/node_modules/zod/v4/core/schemas.js
var $ZodType = /* @__PURE__ */ $constructor("$ZodType", (inst, def) => {
  var _a;
  inst ?? (inst = {});
  inst._zod.def = def;
  inst._zod.bag = inst._zod.bag || {};
  inst._zod.version = version;
  const checks = [...inst._zod.def.checks ?? []];
  if (inst._zod.traits.has("$ZodCheck")) {
    checks.unshift(inst);
  }
  for (const ch of checks) {
    for (const fn of ch._zod.onattach) {
      fn(inst);
    }
  }
  if (checks.length === 0) {
    (_a = inst._zod).deferred ?? (_a.deferred = []);
    inst._zod.deferred?.push(() => {
      inst._zod.run = inst._zod.parse;
    });
  } else {
    const runChecks = (payload, checks, ctx) => {
      let isAborted = aborted(payload);
      let asyncResult;
      for (const ch of checks) {
        if (ch._zod.def.when) {
          if (explicitlyAborted(payload))
            continue;
          const shouldRun = ch._zod.def.when(payload);
          if (!shouldRun)
            continue;
        } else if (isAborted) {
          continue;
        }
        const currLen = payload.issues.length;
        const _ = ch._zod.check(payload);
        if (_ instanceof Promise && ctx?.async === false) {
          throw new $ZodAsyncError;
        }
        if (asyncResult || _ instanceof Promise) {
          asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
            await _;
            const nextLen = payload.issues.length;
            if (nextLen === currLen)
              return;
            if (!isAborted)
              isAborted = aborted(payload, currLen);
          });
        } else {
          const nextLen = payload.issues.length;
          if (nextLen === currLen)
            continue;
          if (!isAborted)
            isAborted = aborted(payload, currLen);
        }
      }
      if (asyncResult) {
        return asyncResult.then(() => {
          return payload;
        });
      }
      return payload;
    };
    const handleCanaryResult = (canary, payload, ctx) => {
      if (aborted(canary)) {
        canary.aborted = true;
        return canary;
      }
      const checkResult = runChecks(payload, checks, ctx);
      if (checkResult instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError;
        return checkResult.then((checkResult) => inst._zod.parse(checkResult, ctx));
      }
      return inst._zod.parse(checkResult, ctx);
    };
    inst._zod.run = (payload, ctx) => {
      if (ctx.skipChecks) {
        return inst._zod.parse(payload, ctx);
      }
      if (ctx.direction === "backward") {
        const canary = inst._zod.parse({ value: payload.value, issues: [] }, { ...ctx, skipChecks: true });
        if (canary instanceof Promise) {
          return canary.then((canary) => {
            return handleCanaryResult(canary, payload, ctx);
          });
        }
        return handleCanaryResult(canary, payload, ctx);
      }
      const result = inst._zod.parse(payload, ctx);
      if (result instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError;
        return result.then((result) => runChecks(result, checks, ctx));
      }
      return runChecks(result, checks, ctx);
    };
  }
  defineLazy(inst, "~standard", () => ({
    validate: (value) => {
      try {
        const r = safeParse(inst, value);
        return r.success ? { value: r.data } : { issues: r.error?.issues };
      } catch (_) {
        return safeParseAsync(inst, value).then((r) => r.success ? { value: r.data } : { issues: r.error?.issues });
      }
    },
    vendor: "zod",
    version: 1
  }));
});
var $ZodString = /* @__PURE__ */ $constructor("$ZodString", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = [...inst?._zod.bag?.patterns ?? []].pop() ?? string(inst._zod.bag);
  inst._zod.parse = (payload, _) => {
    if (def.coerce)
      try {
        payload.value = String(payload.value);
      } catch (_) {}
    if (typeof payload.value === "string")
      return payload;
    payload.issues.push({
      expected: "string",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
var $ZodStringFormat = /* @__PURE__ */ $constructor("$ZodStringFormat", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  $ZodString.init(inst, def);
});
var $ZodGUID = /* @__PURE__ */ $constructor("$ZodGUID", (inst, def) => {
  def.pattern ?? (def.pattern = guid);
  $ZodStringFormat.init(inst, def);
});
var $ZodUUID = /* @__PURE__ */ $constructor("$ZodUUID", (inst, def) => {
  if (def.version) {
    const versionMap = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    };
    const v = versionMap[def.version];
    if (v === undefined)
      throw new Error(`Invalid UUID version: "${def.version}"`);
    def.pattern ?? (def.pattern = uuid(v));
  } else
    def.pattern ?? (def.pattern = uuid());
  $ZodStringFormat.init(inst, def);
});
var $ZodEmail = /* @__PURE__ */ $constructor("$ZodEmail", (inst, def) => {
  def.pattern ?? (def.pattern = email);
  $ZodStringFormat.init(inst, def);
});
var $ZodURL = /* @__PURE__ */ $constructor("$ZodURL", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    try {
      const trimmed = payload.value.trim();
      if (!def.normalize && def.protocol?.source === httpProtocol.source) {
        if (!/^https?:\/\//i.test(trimmed)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid URL format",
            input: payload.value,
            inst,
            continue: !def.abort
          });
          return;
        }
      }
      const url = new URL(trimmed);
      if (def.hostname) {
        def.hostname.lastIndex = 0;
        if (!def.hostname.test(url.hostname)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid hostname",
            pattern: def.hostname.source,
            input: payload.value,
            inst,
            continue: !def.abort
          });
        }
      }
      if (def.protocol) {
        def.protocol.lastIndex = 0;
        if (!def.protocol.test(url.protocol.endsWith(":") ? url.protocol.slice(0, -1) : url.protocol)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid protocol",
            pattern: def.protocol.source,
            input: payload.value,
            inst,
            continue: !def.abort
          });
        }
      }
      if (def.normalize) {
        payload.value = url.href;
      } else {
        payload.value = trimmed;
      }
      return;
    } catch (_) {
      payload.issues.push({
        code: "invalid_format",
        format: "url",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodEmoji = /* @__PURE__ */ $constructor("$ZodEmoji", (inst, def) => {
  def.pattern ?? (def.pattern = emoji());
  $ZodStringFormat.init(inst, def);
});
var $ZodNanoID = /* @__PURE__ */ $constructor("$ZodNanoID", (inst, def) => {
  def.pattern ?? (def.pattern = nanoid);
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID = /* @__PURE__ */ $constructor("$ZodCUID", (inst, def) => {
  def.pattern ?? (def.pattern = cuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID2 = /* @__PURE__ */ $constructor("$ZodCUID2", (inst, def) => {
  def.pattern ?? (def.pattern = cuid2);
  $ZodStringFormat.init(inst, def);
});
var $ZodULID = /* @__PURE__ */ $constructor("$ZodULID", (inst, def) => {
  def.pattern ?? (def.pattern = ulid);
  $ZodStringFormat.init(inst, def);
});
var $ZodXID = /* @__PURE__ */ $constructor("$ZodXID", (inst, def) => {
  def.pattern ?? (def.pattern = xid);
  $ZodStringFormat.init(inst, def);
});
var $ZodKSUID = /* @__PURE__ */ $constructor("$ZodKSUID", (inst, def) => {
  def.pattern ?? (def.pattern = ksuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodISODateTime = /* @__PURE__ */ $constructor("$ZodISODateTime", (inst, def) => {
  def.pattern ?? (def.pattern = datetime(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODate = /* @__PURE__ */ $constructor("$ZodISODate", (inst, def) => {
  def.pattern ?? (def.pattern = date);
  $ZodStringFormat.init(inst, def);
});
var $ZodISOTime = /* @__PURE__ */ $constructor("$ZodISOTime", (inst, def) => {
  def.pattern ?? (def.pattern = time(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODuration = /* @__PURE__ */ $constructor("$ZodISODuration", (inst, def) => {
  def.pattern ?? (def.pattern = duration);
  $ZodStringFormat.init(inst, def);
});
var $ZodIPv4 = /* @__PURE__ */ $constructor("$ZodIPv4", (inst, def) => {
  def.pattern ?? (def.pattern = ipv4);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.format = `ipv4`;
});
var $ZodIPv6 = /* @__PURE__ */ $constructor("$ZodIPv6", (inst, def) => {
  def.pattern ?? (def.pattern = ipv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.format = `ipv6`;
  inst._zod.check = (payload) => {
    try {
      new URL(`http://[${payload.value}]`);
    } catch {
      payload.issues.push({
        code: "invalid_format",
        format: "ipv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodMAC = /* @__PURE__ */ $constructor("$ZodMAC", (inst, def) => {
  def.pattern ?? (def.pattern = mac(def.delimiter));
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.format = `mac`;
});
var $ZodCIDRv4 = /* @__PURE__ */ $constructor("$ZodCIDRv4", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv4);
  $ZodStringFormat.init(inst, def);
});
var $ZodCIDRv6 = /* @__PURE__ */ $constructor("$ZodCIDRv6", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    const parts = payload.value.split("/");
    try {
      if (parts.length !== 2)
        throw new Error;
      const [address, prefix] = parts;
      if (!prefix)
        throw new Error;
      const prefixNum = Number(prefix);
      if (`${prefixNum}` !== prefix)
        throw new Error;
      if (prefixNum < 0 || prefixNum > 128)
        throw new Error;
      new URL(`http://[${address}]`);
    } catch {
      payload.issues.push({
        code: "invalid_format",
        format: "cidrv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
function isValidBase64(data) {
  if (data === "")
    return true;
  if (/\s/.test(data))
    return false;
  if (data.length % 4 !== 0)
    return false;
  try {
    atob(data);
    return true;
  } catch {
    return false;
  }
}
var $ZodBase64 = /* @__PURE__ */ $constructor("$ZodBase64", (inst, def) => {
  def.pattern ?? (def.pattern = base64);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.contentEncoding = "base64";
  inst._zod.check = (payload) => {
    if (isValidBase64(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
function isValidBase64URL(data) {
  if (!base64url.test(data))
    return false;
  const base64 = data.replace(/[-_]/g, (c) => c === "-" ? "+" : "/");
  const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
  return isValidBase64(padded);
}
var $ZodBase64URL = /* @__PURE__ */ $constructor("$ZodBase64URL", (inst, def) => {
  def.pattern ?? (def.pattern = base64url);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.contentEncoding = "base64url";
  inst._zod.check = (payload) => {
    if (isValidBase64URL(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodE164 = /* @__PURE__ */ $constructor("$ZodE164", (inst, def) => {
  def.pattern ?? (def.pattern = e164);
  $ZodStringFormat.init(inst, def);
});
function isValidJWT(token, algorithm = null) {
  try {
    const tokensParts = token.split(".");
    if (tokensParts.length !== 3)
      return false;
    const [header] = tokensParts;
    if (!header)
      return false;
    const parsedHeader = JSON.parse(atob(header));
    if ("typ" in parsedHeader && parsedHeader?.typ !== "JWT")
      return false;
    if (!parsedHeader.alg)
      return false;
    if (algorithm && (!("alg" in parsedHeader) || parsedHeader.alg !== algorithm))
      return false;
    return true;
  } catch {
    return false;
  }
}
var $ZodJWT = /* @__PURE__ */ $constructor("$ZodJWT", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidJWT(payload.value, def.alg))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCustomStringFormat = /* @__PURE__ */ $constructor("$ZodCustomStringFormat", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (def.fn(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: def.format,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodNumber = /* @__PURE__ */ $constructor("$ZodNumber", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = inst._zod.bag.pattern ?? number;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Number(payload.value);
      } catch (_) {}
    const input = payload.value;
    if (typeof input === "number" && !Number.isNaN(input) && Number.isFinite(input)) {
      return payload;
    }
    const received = typeof input === "number" ? Number.isNaN(input) ? "NaN" : !Number.isFinite(input) ? "Infinity" : undefined : undefined;
    payload.issues.push({
      expected: "number",
      code: "invalid_type",
      input,
      inst,
      ...received ? { received } : {}
    });
    return payload;
  };
});
var $ZodNumberFormat = /* @__PURE__ */ $constructor("$ZodNumberFormat", (inst, def) => {
  $ZodCheckNumberFormat.init(inst, def);
  $ZodNumber.init(inst, def);
});
var $ZodBoolean = /* @__PURE__ */ $constructor("$ZodBoolean", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = boolean;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Boolean(payload.value);
      } catch (_) {}
    const input = payload.value;
    if (typeof input === "boolean")
      return payload;
    payload.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodBigInt = /* @__PURE__ */ $constructor("$ZodBigInt", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = bigint;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = BigInt(payload.value);
      } catch (_) {}
    if (typeof payload.value === "bigint")
      return payload;
    payload.issues.push({
      expected: "bigint",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
var $ZodBigIntFormat = /* @__PURE__ */ $constructor("$ZodBigIntFormat", (inst, def) => {
  $ZodCheckBigIntFormat.init(inst, def);
  $ZodBigInt.init(inst, def);
});
var $ZodSymbol = /* @__PURE__ */ $constructor("$ZodSymbol", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (typeof input === "symbol")
      return payload;
    payload.issues.push({
      expected: "symbol",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodUndefined = /* @__PURE__ */ $constructor("$ZodUndefined", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = _undefined;
  inst._zod.values = new Set([undefined]);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (typeof input === "undefined")
      return payload;
    payload.issues.push({
      expected: "undefined",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodNull = /* @__PURE__ */ $constructor("$ZodNull", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = _null;
  inst._zod.values = new Set([null]);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (input === null)
      return payload;
    payload.issues.push({
      expected: "null",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodAny = /* @__PURE__ */ $constructor("$ZodAny", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload) => payload;
});
var $ZodUnknown = /* @__PURE__ */ $constructor("$ZodUnknown", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload) => payload;
});
var $ZodNever = /* @__PURE__ */ $constructor("$ZodNever", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    payload.issues.push({
      expected: "never",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
var $ZodVoid = /* @__PURE__ */ $constructor("$ZodVoid", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (typeof input === "undefined")
      return payload;
    payload.issues.push({
      expected: "void",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodDate = /* @__PURE__ */ $constructor("$ZodDate", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce) {
      try {
        payload.value = new Date(payload.value);
      } catch (_err) {}
    }
    const input = payload.value;
    const isDate = input instanceof Date;
    const isValidDate = isDate && !Number.isNaN(input.getTime());
    if (isValidDate)
      return payload;
    payload.issues.push({
      expected: "date",
      code: "invalid_type",
      input,
      ...isDate ? { received: "Invalid Date" } : {},
      inst
    });
    return payload;
  };
});
function handleArrayResult(result, final, index) {
  if (result.issues.length) {
    final.issues.push(...prefixIssues(index, result.issues));
  }
  final.value[index] = result.value;
}
var $ZodArray = /* @__PURE__ */ $constructor("$ZodArray", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!Array.isArray(input)) {
      payload.issues.push({
        expected: "array",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = Array(input.length);
    const proms = [];
    for (let i = 0;i < input.length; i++) {
      const item = input[i];
      const result = def.element._zod.run({
        value: item,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        proms.push(result.then((result) => handleArrayResult(result, payload, i)));
      } else {
        handleArrayResult(result, payload, i);
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});
function handlePropertyResult(result, final, key, input, isOptionalIn, isOptionalOut) {
  const isPresent = key in input;
  if (result.issues.length) {
    if (isOptionalIn && isOptionalOut && !isPresent) {
      return;
    }
    final.issues.push(...prefixIssues(key, result.issues));
  }
  if (!isPresent && !isOptionalIn) {
    if (!result.issues.length) {
      final.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: undefined,
        path: [key]
      });
    }
    return;
  }
  if (result.value === undefined) {
    if (isPresent) {
      final.value[key] = undefined;
    }
  } else {
    final.value[key] = result.value;
  }
}
function normalizeDef(def) {
  const keys = Object.keys(def.shape);
  for (const k of keys) {
    if (!def.shape?.[k]?._zod?.traits?.has("$ZodType")) {
      throw new Error(`Invalid element at key "${k}": expected a Zod schema`);
    }
  }
  const okeys = optionalKeys(def.shape);
  return {
    ...def,
    keys,
    keySet: new Set(keys),
    numKeys: keys.length,
    optionalKeys: new Set(okeys)
  };
}
function handleCatchall(proms, input, payload, ctx, def, inst) {
  const unrecognized = [];
  const keySet = def.keySet;
  const _catchall = def.catchall._zod;
  const t = _catchall.def.type;
  const isOptionalIn = _catchall.optin === "optional";
  const isOptionalOut = _catchall.optout === "optional";
  for (const key in input) {
    if (key === "__proto__")
      continue;
    if (keySet.has(key))
      continue;
    if (t === "never") {
      unrecognized.push(key);
      continue;
    }
    const r = _catchall.run({ value: input[key], issues: [] }, ctx);
    if (r instanceof Promise) {
      proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut)));
    } else {
      handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut);
    }
  }
  if (unrecognized.length) {
    payload.issues.push({
      code: "unrecognized_keys",
      keys: unrecognized,
      input,
      inst
    });
  }
  if (!proms.length)
    return payload;
  return Promise.all(proms).then(() => {
    return payload;
  });
}
var $ZodObject = /* @__PURE__ */ $constructor("$ZodObject", (inst, def) => {
  $ZodType.init(inst, def);
  const desc = Object.getOwnPropertyDescriptor(def, "shape");
  if (!desc?.get) {
    const sh = def.shape;
    Object.defineProperty(def, "shape", {
      get: () => {
        const newSh = { ...sh };
        Object.defineProperty(def, "shape", {
          value: newSh
        });
        return newSh;
      }
    });
  }
  const _normalized = cached(() => normalizeDef(def));
  defineLazy(inst._zod, "propValues", () => {
    const shape = def.shape;
    const propValues = {};
    for (const key in shape) {
      const field = shape[key]._zod;
      if (field.values) {
        propValues[key] ?? (propValues[key] = new Set);
        for (const v of field.values)
          propValues[key].add(v);
      }
    }
    return propValues;
  });
  const isObject2 = isObject;
  const catchall = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = {};
    const proms = [];
    const shape = value.shape;
    for (const key of value.keys) {
      const el = shape[key];
      const isOptionalIn = el._zod.optin === "optional";
      const isOptionalOut = el._zod.optout === "optional";
      const r = el._zod.run({ value: input[key], issues: [] }, ctx);
      if (r instanceof Promise) {
        proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut)));
      } else {
        handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut);
      }
    }
    if (!catchall) {
      return proms.length ? Promise.all(proms).then(() => payload) : payload;
    }
    return handleCatchall(proms, input, payload, ctx, _normalized.value, inst);
  };
});
var $ZodObjectJIT = /* @__PURE__ */ $constructor("$ZodObjectJIT", (inst, def) => {
  $ZodObject.init(inst, def);
  const superParse = inst._zod.parse;
  const _normalized = cached(() => normalizeDef(def));
  const generateFastpass = (shape) => {
    const doc = new Doc(["shape", "payload", "ctx"]);
    const normalized = _normalized.value;
    const parseStr = (key) => {
      const k = esc(key);
      return `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
    };
    doc.write(`const input = payload.value;`);
    const ids = Object.create(null);
    let counter = 0;
    for (const key of normalized.keys) {
      ids[key] = `key_${counter++}`;
    }
    doc.write(`const newResult = {};`);
    for (const key of normalized.keys) {
      const id = ids[key];
      const k = esc(key);
      const schema = shape[key];
      const isOptionalIn = schema?._zod?.optin === "optional";
      const isOptionalOut = schema?._zod?.optout === "optional";
      doc.write(`const ${id} = ${parseStr(key)};`);
      if (isOptionalIn && isOptionalOut) {
        doc.write(`
        if (${id}.issues.length) {
          if (${k} in input) {
            payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
              ...iss,
              path: iss.path ? [${k}, ...iss.path] : [${k}]
            })));
          }
        }
        
        if (${id}.value === undefined) {
          if (${k} in input) {
            newResult[${k}] = undefined;
          }
        } else {
          newResult[${k}] = ${id}.value;
        }
        
      `);
      } else if (!isOptionalIn) {
        doc.write(`
        const ${id}_present = ${k} in input;
        if (${id}.issues.length) {
          payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${k}, ...iss.path] : [${k}]
          })));
        }
        if (!${id}_present && !${id}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${k}]
          });
        }

        if (${id}_present) {
          if (${id}.value === undefined) {
            newResult[${k}] = undefined;
          } else {
            newResult[${k}] = ${id}.value;
          }
        }

      `);
      } else {
        doc.write(`
        if (${id}.issues.length) {
          payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${k}, ...iss.path] : [${k}]
          })));
        }
        
        if (${id}.value === undefined) {
          if (${k} in input) {
            newResult[${k}] = undefined;
          }
        } else {
          newResult[${k}] = ${id}.value;
        }
        
      `);
      }
    }
    doc.write(`payload.value = newResult;`);
    doc.write(`return payload;`);
    const fn = doc.compile();
    return (payload, ctx) => fn(shape, payload, ctx);
  };
  let fastpass;
  const isObject2 = isObject;
  const jit = !globalConfig.jitless;
  const allowsEval2 = allowsEval;
  const fastEnabled = jit && allowsEval2.value;
  const catchall = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    if (jit && fastEnabled && ctx?.async === false && ctx.jitless !== true) {
      if (!fastpass)
        fastpass = generateFastpass(def.shape);
      payload = fastpass(payload, ctx);
      if (!catchall)
        return payload;
      return handleCatchall([], input, payload, ctx, value, inst);
    }
    return superParse(payload, ctx);
  };
});
function handleUnionResults(results, final, inst, ctx) {
  for (const result of results) {
    if (result.issues.length === 0) {
      final.value = result.value;
      return final;
    }
  }
  const nonaborted = results.filter((r) => !aborted(r));
  if (nonaborted.length === 1) {
    final.value = nonaborted[0].value;
    return nonaborted[0];
  }
  final.issues.push({
    code: "invalid_union",
    input: final.value,
    inst,
    errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  });
  return final;
}
var $ZodUnion = /* @__PURE__ */ $constructor("$ZodUnion", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "optin", () => def.options.some((o) => o._zod.optin === "optional") ? "optional" : undefined);
  defineLazy(inst._zod, "optout", () => def.options.some((o) => o._zod.optout === "optional") ? "optional" : undefined);
  defineLazy(inst._zod, "values", () => {
    if (def.options.every((o) => o._zod.values)) {
      return new Set(def.options.flatMap((option) => Array.from(option._zod.values)));
    }
    return;
  });
  defineLazy(inst._zod, "pattern", () => {
    if (def.options.every((o) => o._zod.pattern)) {
      const patterns = def.options.map((o) => o._zod.pattern);
      return new RegExp(`^(${patterns.map((p) => cleanRegex(p.source)).join("|")})$`);
    }
    return;
  });
  const first = def.options.length === 1 ? def.options[0]._zod.run : null;
  inst._zod.parse = (payload, ctx) => {
    if (first) {
      return first(payload, ctx);
    }
    let async = false;
    const results = [];
    for (const option of def.options) {
      const result = option._zod.run({
        value: payload.value,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        results.push(result);
        async = true;
      } else {
        if (result.issues.length === 0)
          return result;
        results.push(result);
      }
    }
    if (!async)
      return handleUnionResults(results, payload, inst, ctx);
    return Promise.all(results).then((results) => {
      return handleUnionResults(results, payload, inst, ctx);
    });
  };
});
function handleExclusiveUnionResults(results, final, inst, ctx) {
  const successes = results.filter((r) => r.issues.length === 0);
  if (successes.length === 1) {
    final.value = successes[0].value;
    return final;
  }
  if (successes.length === 0) {
    final.issues.push({
      code: "invalid_union",
      input: final.value,
      inst,
      errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
    });
  } else {
    final.issues.push({
      code: "invalid_union",
      input: final.value,
      inst,
      errors: [],
      inclusive: false
    });
  }
  return final;
}
var $ZodXor = /* @__PURE__ */ $constructor("$ZodXor", (inst, def) => {
  $ZodUnion.init(inst, def);
  def.inclusive = false;
  const first = def.options.length === 1 ? def.options[0]._zod.run : null;
  inst._zod.parse = (payload, ctx) => {
    if (first) {
      return first(payload, ctx);
    }
    let async = false;
    const results = [];
    for (const option of def.options) {
      const result = option._zod.run({
        value: payload.value,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        results.push(result);
        async = true;
      } else {
        results.push(result);
      }
    }
    if (!async)
      return handleExclusiveUnionResults(results, payload, inst, ctx);
    return Promise.all(results).then((results) => {
      return handleExclusiveUnionResults(results, payload, inst, ctx);
    });
  };
});
var $ZodDiscriminatedUnion = /* @__PURE__ */ $constructor("$ZodDiscriminatedUnion", (inst, def) => {
  def.inclusive = false;
  $ZodUnion.init(inst, def);
  const _super = inst._zod.parse;
  defineLazy(inst._zod, "propValues", () => {
    const propValues = {};
    for (const option of def.options) {
      const pv = option._zod.propValues;
      if (!pv || Object.keys(pv).length === 0)
        throw new Error(`Invalid discriminated union option at index "${def.options.indexOf(option)}"`);
      for (const [k, v] of Object.entries(pv)) {
        if (!propValues[k])
          propValues[k] = new Set;
        for (const val of v) {
          propValues[k].add(val);
        }
      }
    }
    return propValues;
  });
  const disc = cached(() => {
    const opts = def.options;
    const map = new Map;
    for (const o of opts) {
      const values = o._zod.propValues?.[def.discriminator];
      if (!values || values.size === 0)
        throw new Error(`Invalid discriminated union option at index "${def.options.indexOf(o)}"`);
      for (const v of values) {
        if (map.has(v)) {
          throw new Error(`Duplicate discriminator value "${String(v)}"`);
        }
        map.set(v, o);
      }
    }
    return map;
  });
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!isObject(input)) {
      payload.issues.push({
        code: "invalid_type",
        expected: "object",
        input,
        inst
      });
      return payload;
    }
    const opt = disc.value.get(input?.[def.discriminator]);
    if (opt) {
      return opt._zod.run(payload, ctx);
    }
    if (def.unionFallback || ctx.direction === "backward") {
      return _super(payload, ctx);
    }
    payload.issues.push({
      code: "invalid_union",
      errors: [],
      note: "No matching discriminator",
      discriminator: def.discriminator,
      options: Array.from(disc.value.keys()),
      input,
      path: [def.discriminator],
      inst
    });
    return payload;
  };
});
var $ZodIntersection = /* @__PURE__ */ $constructor("$ZodIntersection", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    const left = def.left._zod.run({ value: input, issues: [] }, ctx);
    const right = def.right._zod.run({ value: input, issues: [] }, ctx);
    const async = left instanceof Promise || right instanceof Promise;
    if (async) {
      return Promise.all([left, right]).then(([left, right]) => {
        return handleIntersectionResults(payload, left, right);
      });
    }
    return handleIntersectionResults(payload, left, right);
  };
});
function mergeValues(a, b) {
  if (a === b) {
    return { valid: true, data: a };
  }
  if (a instanceof Date && b instanceof Date && +a === +b) {
    return { valid: true, data: a };
  }
  if (isPlainObject(a) && isPlainObject(b)) {
    const bKeys = Object.keys(b);
    const sharedKeys = Object.keys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    for (const key of sharedKeys) {
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [key, ...sharedValue.mergeErrorPath]
        };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) {
      return { valid: false, mergeErrorPath: [] };
    }
    const newArray = [];
    for (let index = 0;index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [index, ...sharedValue.mergeErrorPath]
        };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  }
  return { valid: false, mergeErrorPath: [] };
}
function handleIntersectionResults(result, left, right) {
  const unrecKeys = new Map;
  let unrecIssue;
  for (const iss of left.issues) {
    if (iss.code === "unrecognized_keys") {
      unrecIssue ?? (unrecIssue = iss);
      for (const k of iss.keys) {
        if (!unrecKeys.has(k))
          unrecKeys.set(k, {});
        unrecKeys.get(k).l = true;
      }
    } else {
      result.issues.push(iss);
    }
  }
  for (const iss of right.issues) {
    if (iss.code === "unrecognized_keys") {
      for (const k of iss.keys) {
        if (!unrecKeys.has(k))
          unrecKeys.set(k, {});
        unrecKeys.get(k).r = true;
      }
    } else {
      result.issues.push(iss);
    }
  }
  const bothKeys = [...unrecKeys].filter(([, f]) => f.l && f.r).map(([k]) => k);
  if (bothKeys.length && unrecIssue) {
    result.issues.push({ ...unrecIssue, keys: bothKeys });
  }
  if (aborted(result))
    return result;
  const merged = mergeValues(left.value, right.value);
  if (!merged.valid) {
    throw new Error(`Unmergable intersection. Error path: ` + `${JSON.stringify(merged.mergeErrorPath)}`);
  }
  result.value = merged.data;
  return result;
}
var $ZodTuple = /* @__PURE__ */ $constructor("$ZodTuple", (inst, def) => {
  $ZodType.init(inst, def);
  const items = def.items;
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!Array.isArray(input)) {
      payload.issues.push({
        input,
        inst,
        expected: "tuple",
        code: "invalid_type"
      });
      return payload;
    }
    payload.value = [];
    const proms = [];
    const optinStart = getTupleOptStart(items, "optin");
    const optoutStart = getTupleOptStart(items, "optout");
    if (!def.rest) {
      if (input.length < optinStart) {
        payload.issues.push({
          code: "too_small",
          minimum: optinStart,
          inclusive: true,
          input,
          inst,
          origin: "array"
        });
        return payload;
      }
      if (input.length > items.length) {
        payload.issues.push({
          code: "too_big",
          maximum: items.length,
          inclusive: true,
          input,
          inst,
          origin: "array"
        });
      }
    }
    const itemResults = new Array(items.length);
    for (let i = 0;i < items.length; i++) {
      const r = items[i]._zod.run({ value: input[i], issues: [] }, ctx);
      if (r instanceof Promise) {
        proms.push(r.then((rr) => {
          itemResults[i] = rr;
        }));
      } else {
        itemResults[i] = r;
      }
    }
    if (def.rest) {
      let i = items.length - 1;
      const rest = input.slice(items.length);
      for (const el of rest) {
        i++;
        const result = def.rest._zod.run({ value: el, issues: [] }, ctx);
        if (result instanceof Promise) {
          proms.push(result.then((r) => handleTupleResult(r, payload, i)));
        } else {
          handleTupleResult(result, payload, i);
        }
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => handleTupleResults(itemResults, payload, items, input, optoutStart));
    }
    return handleTupleResults(itemResults, payload, items, input, optoutStart);
  };
});
function getTupleOptStart(items, key) {
  for (let i = items.length - 1;i >= 0; i--) {
    if (items[i]._zod[key] !== "optional")
      return i + 1;
  }
  return 0;
}
function handleTupleResult(result, final, index) {
  if (result.issues.length) {
    final.issues.push(...prefixIssues(index, result.issues));
  }
  final.value[index] = result.value;
}
function handleTupleResults(itemResults, final, items, input, optoutStart) {
  for (let i = 0;i < items.length; i++) {
    const r = itemResults[i];
    const isPresent = i < input.length;
    if (r.issues.length) {
      if (!isPresent && i >= optoutStart) {
        final.value.length = i;
        break;
      }
      final.issues.push(...prefixIssues(i, r.issues));
    }
    final.value[i] = r.value;
  }
  for (let i = final.value.length - 1;i >= input.length; i--) {
    if (items[i]._zod.optout === "optional" && final.value[i] === undefined) {
      final.value.length = i;
    } else {
      break;
    }
  }
  return final;
}
var $ZodRecord = /* @__PURE__ */ $constructor("$ZodRecord", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!isPlainObject(input)) {
      payload.issues.push({
        expected: "record",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    const proms = [];
    const values = def.keyType._zod.values;
    if (values) {
      payload.value = {};
      const recordKeys = new Set;
      for (const key of values) {
        if (typeof key === "string" || typeof key === "number" || typeof key === "symbol") {
          recordKeys.add(typeof key === "number" ? key.toString() : key);
          const keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
          if (keyResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (keyResult.issues.length) {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
            continue;
          }
          const outKey = keyResult.value;
          const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
          if (result instanceof Promise) {
            proms.push(result.then((result) => {
              if (result.issues.length) {
                payload.issues.push(...prefixIssues(key, result.issues));
              }
              payload.value[outKey] = result.value;
            }));
          } else {
            if (result.issues.length) {
              payload.issues.push(...prefixIssues(key, result.issues));
            }
            payload.value[outKey] = result.value;
          }
        }
      }
      let unrecognized;
      for (const key in input) {
        if (!recordKeys.has(key)) {
          unrecognized = unrecognized ?? [];
          unrecognized.push(key);
        }
      }
      if (unrecognized && unrecognized.length > 0) {
        payload.issues.push({
          code: "unrecognized_keys",
          input,
          inst,
          keys: unrecognized
        });
      }
    } else {
      payload.value = {};
      for (const key of Reflect.ownKeys(input)) {
        if (key === "__proto__")
          continue;
        if (!Object.prototype.propertyIsEnumerable.call(input, key))
          continue;
        let keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
        if (keyResult instanceof Promise) {
          throw new Error("Async schemas not supported in object keys currently");
        }
        const checkNumericKey = typeof key === "string" && number.test(key) && keyResult.issues.length;
        if (checkNumericKey) {
          const retryResult = def.keyType._zod.run({ value: Number(key), issues: [] }, ctx);
          if (retryResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (retryResult.issues.length === 0) {
            keyResult = retryResult;
          }
        }
        if (keyResult.issues.length) {
          if (def.mode === "loose") {
            payload.value[key] = input[key];
          } else {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
          }
          continue;
        }
        const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
        if (result instanceof Promise) {
          proms.push(result.then((result) => {
            if (result.issues.length) {
              payload.issues.push(...prefixIssues(key, result.issues));
            }
            payload.value[keyResult.value] = result.value;
          }));
        } else {
          if (result.issues.length) {
            payload.issues.push(...prefixIssues(key, result.issues));
          }
          payload.value[keyResult.value] = result.value;
        }
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});
var $ZodMap = /* @__PURE__ */ $constructor("$ZodMap", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!(input instanceof Map)) {
      payload.issues.push({
        expected: "map",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    const proms = [];
    payload.value = new Map;
    for (const [key, value] of input) {
      const keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
      const valueResult = def.valueType._zod.run({ value, issues: [] }, ctx);
      if (keyResult instanceof Promise || valueResult instanceof Promise) {
        proms.push(Promise.all([keyResult, valueResult]).then(([keyResult, valueResult]) => {
          handleMapResult(keyResult, valueResult, payload, key, input, inst, ctx);
        }));
      } else {
        handleMapResult(keyResult, valueResult, payload, key, input, inst, ctx);
      }
    }
    if (proms.length)
      return Promise.all(proms).then(() => payload);
    return payload;
  };
});
function handleMapResult(keyResult, valueResult, final, key, input, inst, ctx) {
  if (keyResult.issues.length) {
    if (propertyKeyTypes.has(typeof key)) {
      final.issues.push(...prefixIssues(key, keyResult.issues));
    } else {
      final.issues.push({
        code: "invalid_key",
        origin: "map",
        input,
        inst,
        issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config()))
      });
    }
  }
  if (valueResult.issues.length) {
    if (propertyKeyTypes.has(typeof key)) {
      final.issues.push(...prefixIssues(key, valueResult.issues));
    } else {
      final.issues.push({
        origin: "map",
        code: "invalid_element",
        input,
        inst,
        key,
        issues: valueResult.issues.map((iss) => finalizeIssue(iss, ctx, config()))
      });
    }
  }
  final.value.set(keyResult.value, valueResult.value);
}
var $ZodSet = /* @__PURE__ */ $constructor("$ZodSet", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!(input instanceof Set)) {
      payload.issues.push({
        input,
        inst,
        expected: "set",
        code: "invalid_type"
      });
      return payload;
    }
    const proms = [];
    payload.value = new Set;
    for (const item of input) {
      const result = def.valueType._zod.run({ value: item, issues: [] }, ctx);
      if (result instanceof Promise) {
        proms.push(result.then((result) => handleSetResult(result, payload)));
      } else
        handleSetResult(result, payload);
    }
    if (proms.length)
      return Promise.all(proms).then(() => payload);
    return payload;
  };
});
function handleSetResult(result, final) {
  if (result.issues.length) {
    final.issues.push(...result.issues);
  }
  final.value.add(result.value);
}
var $ZodEnum = /* @__PURE__ */ $constructor("$ZodEnum", (inst, def) => {
  $ZodType.init(inst, def);
  const values = getEnumValues(def.entries);
  const valuesSet = new Set(values);
  inst._zod.values = valuesSet;
  inst._zod.pattern = new RegExp(`^(${values.filter((k) => propertyKeyTypes.has(typeof k)).map((o) => typeof o === "string" ? escapeRegex(o) : o.toString()).join("|")})$`);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (valuesSet.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values,
      input,
      inst
    });
    return payload;
  };
});
var $ZodLiteral = /* @__PURE__ */ $constructor("$ZodLiteral", (inst, def) => {
  $ZodType.init(inst, def);
  if (def.values.length === 0) {
    throw new Error("Cannot create literal schema with no valid values");
  }
  const values = new Set(def.values);
  inst._zod.values = values;
  inst._zod.pattern = new RegExp(`^(${def.values.map((o) => typeof o === "string" ? escapeRegex(o) : o ? escapeRegex(o.toString()) : String(o)).join("|")})$`);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (values.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values: def.values,
      input,
      inst
    });
    return payload;
  };
});
var $ZodFile = /* @__PURE__ */ $constructor("$ZodFile", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (input instanceof File)
      return payload;
    payload.issues.push({
      expected: "file",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodTransform = /* @__PURE__ */ $constructor("$ZodTransform", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    const _out = def.transform(payload.value, payload);
    if (ctx.async) {
      const output = _out instanceof Promise ? _out : Promise.resolve(_out);
      return output.then((output) => {
        payload.value = output;
        payload.fallback = true;
        return payload;
      });
    }
    if (_out instanceof Promise) {
      throw new $ZodAsyncError;
    }
    payload.value = _out;
    payload.fallback = true;
    return payload;
  };
});
function handleOptionalResult(result, input) {
  if (input === undefined && (result.issues.length || result.fallback)) {
    return { issues: [], value: undefined };
  }
  return result;
}
var $ZodOptional = /* @__PURE__ */ $constructor("$ZodOptional", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  inst._zod.optout = "optional";
  defineLazy(inst._zod, "values", () => {
    return def.innerType._zod.values ? new Set([...def.innerType._zod.values, undefined]) : undefined;
  });
  defineLazy(inst._zod, "pattern", () => {
    const pattern = def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)})?$`) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    if (def.innerType._zod.optin === "optional") {
      const input = payload.value;
      const result = def.innerType._zod.run(payload, ctx);
      if (result instanceof Promise)
        return result.then((r) => handleOptionalResult(r, input));
      return handleOptionalResult(result, input);
    }
    if (payload.value === undefined) {
      return payload;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodExactOptional = /* @__PURE__ */ $constructor("$ZodExactOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  defineLazy(inst._zod, "pattern", () => def.innerType._zod.pattern);
  inst._zod.parse = (payload, ctx) => {
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNullable = /* @__PURE__ */ $constructor("$ZodNullable", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "optin", () => def.innerType._zod.optin);
  defineLazy(inst._zod, "optout", () => def.innerType._zod.optout);
  defineLazy(inst._zod, "pattern", () => {
    const pattern = def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)}|null)$`) : undefined;
  });
  defineLazy(inst._zod, "values", () => {
    return def.innerType._zod.values ? new Set([...def.innerType._zod.values, null]) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === null)
      return payload;
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodDefault = /* @__PURE__ */ $constructor("$ZodDefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === undefined) {
      payload.value = def.defaultValue;
      return payload;
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => handleDefaultResult(result, def));
    }
    return handleDefaultResult(result, def);
  };
});
function handleDefaultResult(payload, def) {
  if (payload.value === undefined) {
    payload.value = def.defaultValue;
  }
  return payload;
}
var $ZodPrefault = /* @__PURE__ */ $constructor("$ZodPrefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === undefined) {
      payload.value = def.defaultValue;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNonOptional = /* @__PURE__ */ $constructor("$ZodNonOptional", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "values", () => {
    const v = def.innerType._zod.values;
    return v ? new Set([...v].filter((x) => x !== undefined)) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => handleNonOptionalResult(result, inst));
    }
    return handleNonOptionalResult(result, inst);
  };
});
function handleNonOptionalResult(payload, inst) {
  if (!payload.issues.length && payload.value === undefined) {
    payload.issues.push({
      code: "invalid_type",
      expected: "nonoptional",
      input: payload.value,
      inst
    });
  }
  return payload;
}
var $ZodSuccess = /* @__PURE__ */ $constructor("$ZodSuccess", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      throw new $ZodEncodeError("ZodSuccess");
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => {
        payload.value = result.issues.length === 0;
        return payload;
      });
    }
    payload.value = result.issues.length === 0;
    return payload;
  };
});
var $ZodCatch = /* @__PURE__ */ $constructor("$ZodCatch", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "optout", () => def.innerType._zod.optout);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => {
        payload.value = result.value;
        if (result.issues.length) {
          payload.value = def.catchValue({
            ...payload,
            error: {
              issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config()))
            },
            input: payload.value
          });
          payload.issues = [];
          payload.fallback = true;
        }
        return payload;
      });
    }
    payload.value = result.value;
    if (result.issues.length) {
      payload.value = def.catchValue({
        ...payload,
        error: {
          issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config()))
        },
        input: payload.value
      });
      payload.issues = [];
      payload.fallback = true;
    }
    return payload;
  };
});
var $ZodNaN = /* @__PURE__ */ $constructor("$ZodNaN", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    if (typeof payload.value !== "number" || !Number.isNaN(payload.value)) {
      payload.issues.push({
        input: payload.value,
        inst,
        expected: "nan",
        code: "invalid_type"
      });
      return payload;
    }
    return payload;
  };
});
var $ZodPipe = /* @__PURE__ */ $constructor("$ZodPipe", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "values", () => def.in._zod.values);
  defineLazy(inst._zod, "optin", () => def.in._zod.optin);
  defineLazy(inst._zod, "optout", () => def.out._zod.optout);
  defineLazy(inst._zod, "propValues", () => def.in._zod.propValues);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      const right = def.out._zod.run(payload, ctx);
      if (right instanceof Promise) {
        return right.then((right) => handlePipeResult(right, def.in, ctx));
      }
      return handlePipeResult(right, def.in, ctx);
    }
    const left = def.in._zod.run(payload, ctx);
    if (left instanceof Promise) {
      return left.then((left) => handlePipeResult(left, def.out, ctx));
    }
    return handlePipeResult(left, def.out, ctx);
  };
});
function handlePipeResult(left, next, ctx) {
  if (left.issues.length) {
    left.aborted = true;
    return left;
  }
  return next._zod.run({ value: left.value, issues: left.issues, fallback: left.fallback }, ctx);
}
var $ZodCodec = /* @__PURE__ */ $constructor("$ZodCodec", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "values", () => def.in._zod.values);
  defineLazy(inst._zod, "optin", () => def.in._zod.optin);
  defineLazy(inst._zod, "optout", () => def.out._zod.optout);
  defineLazy(inst._zod, "propValues", () => def.in._zod.propValues);
  inst._zod.parse = (payload, ctx) => {
    const direction = ctx.direction || "forward";
    if (direction === "forward") {
      const left = def.in._zod.run(payload, ctx);
      if (left instanceof Promise) {
        return left.then((left) => handleCodecAResult(left, def, ctx));
      }
      return handleCodecAResult(left, def, ctx);
    } else {
      const right = def.out._zod.run(payload, ctx);
      if (right instanceof Promise) {
        return right.then((right) => handleCodecAResult(right, def, ctx));
      }
      return handleCodecAResult(right, def, ctx);
    }
  };
});
function handleCodecAResult(result, def, ctx) {
  if (result.issues.length) {
    result.aborted = true;
    return result;
  }
  const direction = ctx.direction || "forward";
  if (direction === "forward") {
    const transformed = def.transform(result.value, result);
    if (transformed instanceof Promise) {
      return transformed.then((value) => handleCodecTxResult(result, value, def.out, ctx));
    }
    return handleCodecTxResult(result, transformed, def.out, ctx);
  } else {
    const transformed = def.reverseTransform(result.value, result);
    if (transformed instanceof Promise) {
      return transformed.then((value) => handleCodecTxResult(result, value, def.in, ctx));
    }
    return handleCodecTxResult(result, transformed, def.in, ctx);
  }
}
function handleCodecTxResult(left, value, nextSchema, ctx) {
  if (left.issues.length) {
    left.aborted = true;
    return left;
  }
  return nextSchema._zod.run({ value, issues: left.issues }, ctx);
}
var $ZodPreprocess = /* @__PURE__ */ $constructor("$ZodPreprocess", (inst, def) => {
  $ZodPipe.init(inst, def);
});
var $ZodReadonly = /* @__PURE__ */ $constructor("$ZodReadonly", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "propValues", () => def.innerType._zod.propValues);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  defineLazy(inst._zod, "optin", () => def.innerType?._zod?.optin);
  defineLazy(inst._zod, "optout", () => def.innerType?._zod?.optout);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then(handleReadonlyResult);
    }
    return handleReadonlyResult(result);
  };
});
function handleReadonlyResult(payload) {
  payload.value = Object.freeze(payload.value);
  return payload;
}
var $ZodTemplateLiteral = /* @__PURE__ */ $constructor("$ZodTemplateLiteral", (inst, def) => {
  $ZodType.init(inst, def);
  const regexParts = [];
  for (const part of def.parts) {
    if (typeof part === "object" && part !== null) {
      if (!part._zod.pattern) {
        throw new Error(`Invalid template literal part, no pattern found: ${[...part._zod.traits].shift()}`);
      }
      const source = part._zod.pattern instanceof RegExp ? part._zod.pattern.source : part._zod.pattern;
      if (!source)
        throw new Error(`Invalid template literal part: ${part._zod.traits}`);
      const start = source.startsWith("^") ? 1 : 0;
      const end = source.endsWith("$") ? source.length - 1 : source.length;
      regexParts.push(source.slice(start, end));
    } else if (part === null || primitiveTypes.has(typeof part)) {
      regexParts.push(escapeRegex(`${part}`));
    } else {
      throw new Error(`Invalid template literal part: ${part}`);
    }
  }
  inst._zod.pattern = new RegExp(`^${regexParts.join("")}$`);
  inst._zod.parse = (payload, _ctx) => {
    if (typeof payload.value !== "string") {
      payload.issues.push({
        input: payload.value,
        inst,
        expected: "string",
        code: "invalid_type"
      });
      return payload;
    }
    inst._zod.pattern.lastIndex = 0;
    if (!inst._zod.pattern.test(payload.value)) {
      payload.issues.push({
        input: payload.value,
        inst,
        code: "invalid_format",
        format: def.format ?? "template_literal",
        pattern: inst._zod.pattern.source
      });
      return payload;
    }
    return payload;
  };
});
var $ZodFunction = /* @__PURE__ */ $constructor("$ZodFunction", (inst, def) => {
  $ZodType.init(inst, def);
  inst._def = def;
  inst._zod.def = def;
  inst.implement = (func) => {
    if (typeof func !== "function") {
      throw new Error("implement() must be called with a function");
    }
    return function(...args) {
      const parsedArgs = inst._def.input ? parse(inst._def.input, args) : args;
      const result = Reflect.apply(func, this, parsedArgs);
      if (inst._def.output) {
        return parse(inst._def.output, result);
      }
      return result;
    };
  };
  inst.implementAsync = (func) => {
    if (typeof func !== "function") {
      throw new Error("implementAsync() must be called with a function");
    }
    return async function(...args) {
      const parsedArgs = inst._def.input ? await parseAsync(inst._def.input, args) : args;
      const result = await Reflect.apply(func, this, parsedArgs);
      if (inst._def.output) {
        return await parseAsync(inst._def.output, result);
      }
      return result;
    };
  };
  inst._zod.parse = (payload, _ctx) => {
    if (typeof payload.value !== "function") {
      payload.issues.push({
        code: "invalid_type",
        expected: "function",
        input: payload.value,
        inst
      });
      return payload;
    }
    const hasPromiseOutput = inst._def.output && inst._def.output._zod.def.type === "promise";
    if (hasPromiseOutput) {
      payload.value = inst.implementAsync(payload.value);
    } else {
      payload.value = inst.implement(payload.value);
    }
    return payload;
  };
  inst.input = (...args) => {
    const F = inst.constructor;
    if (Array.isArray(args[0])) {
      return new F({
        type: "function",
        input: new $ZodTuple({
          type: "tuple",
          items: args[0],
          rest: args[1]
        }),
        output: inst._def.output
      });
    }
    return new F({
      type: "function",
      input: args[0],
      output: inst._def.output
    });
  };
  inst.output = (output) => {
    const F = inst.constructor;
    return new F({
      type: "function",
      input: inst._def.input,
      output
    });
  };
  return inst;
});
var $ZodPromise = /* @__PURE__ */ $constructor("$ZodPromise", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    return Promise.resolve(payload.value).then((inner) => def.innerType._zod.run({ value: inner, issues: [] }, ctx));
  };
});
var $ZodLazy = /* @__PURE__ */ $constructor("$ZodLazy", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "innerType", () => {
    const d = def;
    if (!d._cachedInner)
      d._cachedInner = def.getter();
    return d._cachedInner;
  });
  defineLazy(inst._zod, "pattern", () => inst._zod.innerType?._zod?.pattern);
  defineLazy(inst._zod, "propValues", () => inst._zod.innerType?._zod?.propValues);
  defineLazy(inst._zod, "optin", () => inst._zod.innerType?._zod?.optin ?? undefined);
  defineLazy(inst._zod, "optout", () => inst._zod.innerType?._zod?.optout ?? undefined);
  inst._zod.parse = (payload, ctx) => {
    const inner = inst._zod.innerType;
    return inner._zod.run(payload, ctx);
  };
});
var $ZodCustom = /* @__PURE__ */ $constructor("$ZodCustom", (inst, def) => {
  $ZodCheck.init(inst, def);
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _) => {
    return payload;
  };
  inst._zod.check = (payload) => {
    const input = payload.value;
    const r = def.fn(input);
    if (r instanceof Promise) {
      return r.then((r) => handleRefineResult(r, payload, input, inst));
    }
    handleRefineResult(r, payload, input, inst);
    return;
  };
});
function handleRefineResult(result, payload, input, inst) {
  if (!result) {
    const _iss = {
      code: "custom",
      input,
      inst,
      path: [...inst._zod.def.path ?? []],
      continue: !inst._zod.def.abort
    };
    if (inst._zod.def.params)
      _iss.params = inst._zod.def.params;
    payload.issues.push(issue(_iss));
  }
}
// ../../../../ts-spaces/gao-ji-dong-di-yi-ren-cheng-she-ji/node_modules/zod/v4/locales/en.js
var error = () => {
  const Sizable = {
    string: { unit: "characters", verb: "to have" },
    file: { unit: "bytes", verb: "to have" },
    array: { unit: "items", verb: "to have" },
    set: { unit: "items", verb: "to have" },
    map: { unit: "entries", verb: "to have" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const FormatDictionary = {
    regex: "input",
    email: "email address",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO datetime",
    date: "ISO date",
    time: "ISO time",
    duration: "ISO duration",
    ipv4: "IPv4 address",
    ipv6: "IPv6 address",
    mac: "MAC address",
    cidrv4: "IPv4 range",
    cidrv6: "IPv6 range",
    base64: "base64-encoded string",
    base64url: "base64url-encoded string",
    json_string: "JSON string",
    e164: "E.164 number",
    jwt: "JWT",
    template_literal: "input"
  };
  const TypeDictionary = {
    nan: "NaN"
  };
  return (issue) => {
    switch (issue.code) {
      case "invalid_type": {
        const expected = TypeDictionary[issue.expected] ?? issue.expected;
        const receivedType = parsedType(issue.input);
        const received = TypeDictionary[receivedType] ?? receivedType;
        return `Invalid input: expected ${expected}, received ${received}`;
      }
      case "invalid_value":
        if (issue.values.length === 1)
          return `Invalid input: expected ${stringifyPrimitive(issue.values[0])}`;
        return `Invalid option: expected one of ${joinValues(issue.values, "|")}`;
      case "too_big": {
        const adj = issue.inclusive ? "<=" : "<";
        const sizing = getSizing(issue.origin);
        if (sizing)
          return `Too big: expected ${issue.origin ?? "value"} to have ${adj}${issue.maximum.toString()} ${sizing.unit ?? "elements"}`;
        return `Too big: expected ${issue.origin ?? "value"} to be ${adj}${issue.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue.inclusive ? ">=" : ">";
        const sizing = getSizing(issue.origin);
        if (sizing) {
          return `Too small: expected ${issue.origin} to have ${adj}${issue.minimum.toString()} ${sizing.unit}`;
        }
        return `Too small: expected ${issue.origin} to be ${adj}${issue.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue;
        if (_issue.format === "starts_with") {
          return `Invalid string: must start with "${_issue.prefix}"`;
        }
        if (_issue.format === "ends_with")
          return `Invalid string: must end with "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `Invalid string: must include "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `Invalid string: must match pattern ${_issue.pattern}`;
        return `Invalid ${FormatDictionary[_issue.format] ?? issue.format}`;
      }
      case "not_multiple_of":
        return `Invalid number: must be a multiple of ${issue.divisor}`;
      case "unrecognized_keys":
        return `Unrecognized key${issue.keys.length > 1 ? "s" : ""}: ${joinValues(issue.keys, ", ")}`;
      case "invalid_key":
        return `Invalid key in ${issue.origin}`;
      case "invalid_union":
        if (issue.options && Array.isArray(issue.options) && issue.options.length > 0) {
          const opts = issue.options.map((o) => `'${o}'`).join(" | ");
          return `Invalid discriminator value. Expected ${opts}`;
        }
        return "Invalid input";
      case "invalid_element":
        return `Invalid value in ${issue.origin}`;
      default:
        return `Invalid input`;
    }
  };
};
function en_default() {
  return {
    localeError: error()
  };
}
// ../../../../ts-spaces/gao-ji-dong-di-yi-ren-cheng-she-ji/node_modules/zod/v4/core/registries.js
var _a2;
var $output = Symbol("ZodOutput");
var $input = Symbol("ZodInput");

class $ZodRegistry {
  constructor() {
    this._map = new WeakMap;
    this._idmap = new Map;
  }
  add(schema, ..._meta) {
    const meta = _meta[0];
    this._map.set(schema, meta);
    if (meta && typeof meta === "object" && "id" in meta) {
      this._idmap.set(meta.id, schema);
    }
    return this;
  }
  clear() {
    this._map = new WeakMap;
    this._idmap = new Map;
    return this;
  }
  remove(schema) {
    const meta = this._map.get(schema);
    if (meta && typeof meta === "object" && "id" in meta) {
      this._idmap.delete(meta.id);
    }
    this._map.delete(schema);
    return this;
  }
  get(schema) {
    const p = schema._zod.parent;
    if (p) {
      const pm = { ...this.get(p) ?? {} };
      delete pm.id;
      const f = { ...pm, ...this._map.get(schema) };
      return Object.keys(f).length ? f : undefined;
    }
    return this._map.get(schema);
  }
  has(schema) {
    return this._map.has(schema);
  }
}
function registry() {
  return new $ZodRegistry;
}
(_a2 = globalThis).__zod_globalRegistry ?? (_a2.__zod_globalRegistry = registry());
var globalRegistry = globalThis.__zod_globalRegistry;
// ../../../../ts-spaces/gao-ji-dong-di-yi-ren-cheng-she-ji/node_modules/zod/v4/core/api.js
function _string(Class, params) {
  return new Class({
    type: "string",
    ...normalizeParams(params)
  });
}
function _email(Class, params) {
  return new Class({
    type: "string",
    format: "email",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _guid(Class, params) {
  return new Class({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _uuid(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _uuidv4(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v4",
    ...normalizeParams(params)
  });
}
function _uuidv6(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v6",
    ...normalizeParams(params)
  });
}
function _uuidv7(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v7",
    ...normalizeParams(params)
  });
}
function _url(Class, params) {
  return new Class({
    type: "string",
    format: "url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _emoji2(Class, params) {
  return new Class({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _nanoid(Class, params) {
  return new Class({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cuid(Class, params) {
  return new Class({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cuid2(Class, params) {
  return new Class({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ulid(Class, params) {
  return new Class({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _xid(Class, params) {
  return new Class({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ksuid(Class, params) {
  return new Class({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ipv4(Class, params) {
  return new Class({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ipv6(Class, params) {
  return new Class({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _mac(Class, params) {
  return new Class({
    type: "string",
    format: "mac",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cidrv4(Class, params) {
  return new Class({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cidrv6(Class, params) {
  return new Class({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _base64(Class, params) {
  return new Class({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _base64url(Class, params) {
  return new Class({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _e164(Class, params) {
  return new Class({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _jwt(Class, params) {
  return new Class({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _isoDateTime(Class, params) {
  return new Class({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: false,
    local: false,
    precision: null,
    ...normalizeParams(params)
  });
}
function _isoDate(Class, params) {
  return new Class({
    type: "string",
    format: "date",
    check: "string_format",
    ...normalizeParams(params)
  });
}
function _isoTime(Class, params) {
  return new Class({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...normalizeParams(params)
  });
}
function _isoDuration(Class, params) {
  return new Class({
    type: "string",
    format: "duration",
    check: "string_format",
    ...normalizeParams(params)
  });
}
function _number(Class, params) {
  return new Class({
    type: "number",
    checks: [],
    ...normalizeParams(params)
  });
}
function _int(Class, params) {
  return new Class({
    type: "number",
    check: "number_format",
    abort: false,
    format: "safeint",
    ...normalizeParams(params)
  });
}
function _float32(Class, params) {
  return new Class({
    type: "number",
    check: "number_format",
    abort: false,
    format: "float32",
    ...normalizeParams(params)
  });
}
function _float64(Class, params) {
  return new Class({
    type: "number",
    check: "number_format",
    abort: false,
    format: "float64",
    ...normalizeParams(params)
  });
}
function _int32(Class, params) {
  return new Class({
    type: "number",
    check: "number_format",
    abort: false,
    format: "int32",
    ...normalizeParams(params)
  });
}
function _uint32(Class, params) {
  return new Class({
    type: "number",
    check: "number_format",
    abort: false,
    format: "uint32",
    ...normalizeParams(params)
  });
}
function _boolean(Class, params) {
  return new Class({
    type: "boolean",
    ...normalizeParams(params)
  });
}
function _bigint(Class, params) {
  return new Class({
    type: "bigint",
    ...normalizeParams(params)
  });
}
function _int64(Class, params) {
  return new Class({
    type: "bigint",
    check: "bigint_format",
    abort: false,
    format: "int64",
    ...normalizeParams(params)
  });
}
function _uint64(Class, params) {
  return new Class({
    type: "bigint",
    check: "bigint_format",
    abort: false,
    format: "uint64",
    ...normalizeParams(params)
  });
}
function _symbol(Class, params) {
  return new Class({
    type: "symbol",
    ...normalizeParams(params)
  });
}
function _undefined2(Class, params) {
  return new Class({
    type: "undefined",
    ...normalizeParams(params)
  });
}
function _null2(Class, params) {
  return new Class({
    type: "null",
    ...normalizeParams(params)
  });
}
function _any(Class) {
  return new Class({
    type: "any"
  });
}
function _unknown(Class) {
  return new Class({
    type: "unknown"
  });
}
function _never(Class, params) {
  return new Class({
    type: "never",
    ...normalizeParams(params)
  });
}
function _void(Class, params) {
  return new Class({
    type: "void",
    ...normalizeParams(params)
  });
}
function _date(Class, params) {
  return new Class({
    type: "date",
    ...normalizeParams(params)
  });
}
function _nan(Class, params) {
  return new Class({
    type: "nan",
    ...normalizeParams(params)
  });
}
function _lt(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
function _lte(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
function _gt(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
function _gte(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
function _positive(params) {
  return _gt(0, params);
}
function _negative(params) {
  return _lt(0, params);
}
function _nonpositive(params) {
  return _lte(0, params);
}
function _nonnegative(params) {
  return _gte(0, params);
}
function _multipleOf(value, params) {
  return new $ZodCheckMultipleOf({
    check: "multiple_of",
    ...normalizeParams(params),
    value
  });
}
function _maxSize(maximum, params) {
  return new $ZodCheckMaxSize({
    check: "max_size",
    ...normalizeParams(params),
    maximum
  });
}
function _minSize(minimum, params) {
  return new $ZodCheckMinSize({
    check: "min_size",
    ...normalizeParams(params),
    minimum
  });
}
function _size(size, params) {
  return new $ZodCheckSizeEquals({
    check: "size_equals",
    ...normalizeParams(params),
    size
  });
}
function _maxLength(maximum, params) {
  const ch = new $ZodCheckMaxLength({
    check: "max_length",
    ...normalizeParams(params),
    maximum
  });
  return ch;
}
function _minLength(minimum, params) {
  return new $ZodCheckMinLength({
    check: "min_length",
    ...normalizeParams(params),
    minimum
  });
}
function _length(length, params) {
  return new $ZodCheckLengthEquals({
    check: "length_equals",
    ...normalizeParams(params),
    length
  });
}
function _regex(pattern, params) {
  return new $ZodCheckRegex({
    check: "string_format",
    format: "regex",
    ...normalizeParams(params),
    pattern
  });
}
function _lowercase(params) {
  return new $ZodCheckLowerCase({
    check: "string_format",
    format: "lowercase",
    ...normalizeParams(params)
  });
}
function _uppercase(params) {
  return new $ZodCheckUpperCase({
    check: "string_format",
    format: "uppercase",
    ...normalizeParams(params)
  });
}
function _includes(includes, params) {
  return new $ZodCheckIncludes({
    check: "string_format",
    format: "includes",
    ...normalizeParams(params),
    includes
  });
}
function _startsWith(prefix, params) {
  return new $ZodCheckStartsWith({
    check: "string_format",
    format: "starts_with",
    ...normalizeParams(params),
    prefix
  });
}
function _endsWith(suffix, params) {
  return new $ZodCheckEndsWith({
    check: "string_format",
    format: "ends_with",
    ...normalizeParams(params),
    suffix
  });
}
function _property(property, schema, params) {
  return new $ZodCheckProperty({
    check: "property",
    property,
    schema,
    ...normalizeParams(params)
  });
}
function _mime(types, params) {
  return new $ZodCheckMimeType({
    check: "mime_type",
    mime: types,
    ...normalizeParams(params)
  });
}
function _overwrite(tx) {
  return new $ZodCheckOverwrite({
    check: "overwrite",
    tx
  });
}
function _normalize(form) {
  return _overwrite((input) => input.normalize(form));
}
function _trim() {
  return _overwrite((input) => input.trim());
}
function _toLowerCase() {
  return _overwrite((input) => input.toLowerCase());
}
function _toUpperCase() {
  return _overwrite((input) => input.toUpperCase());
}
function _slugify() {
  return _overwrite((input) => slugify(input));
}
function _array(Class, element, params) {
  return new Class({
    type: "array",
    element,
    ...normalizeParams(params)
  });
}
function _file(Class, params) {
  return new Class({
    type: "file",
    ...normalizeParams(params)
  });
}
function _custom(Class, fn, _params) {
  const norm = normalizeParams(_params);
  norm.abort ?? (norm.abort = true);
  const schema = new Class({
    type: "custom",
    check: "custom",
    fn,
    ...norm
  });
  return schema;
}
function _refine(Class, fn, _params) {
  const schema = new Class({
    type: "custom",
    check: "custom",
    fn,
    ...normalizeParams(_params)
  });
  return schema;
}
function _superRefine(fn, params) {
  const ch = _check((payload) => {
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(issue(issue2, payload.value, ch._zod.def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        _issue.input ?? (_issue.input = payload.value);
        _issue.inst ?? (_issue.inst = ch);
        _issue.continue ?? (_issue.continue = !ch._zod.def.abort);
        payload.issues.push(issue(_issue));
      }
    };
    return fn(payload.value, payload);
  }, params);
  return ch;
}
function _check(fn, params) {
  const ch = new $ZodCheck({
    check: "custom",
    ...normalizeParams(params)
  });
  ch._zod.check = fn;
  return ch;
}
function describe(description) {
  const ch = new $ZodCheck({ check: "describe" });
  ch._zod.onattach = [
    (inst) => {
      const existing = globalRegistry.get(inst) ?? {};
      globalRegistry.add(inst, { ...existing, description });
    }
  ];
  ch._zod.check = () => {};
  return ch;
}
function meta(metadata) {
  const ch = new $ZodCheck({ check: "meta" });
  ch._zod.onattach = [
    (inst) => {
      const existing = globalRegistry.get(inst) ?? {};
      globalRegistry.add(inst, { ...existing, ...metadata });
    }
  ];
  ch._zod.check = () => {};
  return ch;
}
function _stringbool(Classes, _params) {
  const params = normalizeParams(_params);
  let truthyArray = params.truthy ?? ["true", "1", "yes", "on", "y", "enabled"];
  let falsyArray = params.falsy ?? ["false", "0", "no", "off", "n", "disabled"];
  if (params.case !== "sensitive") {
    truthyArray = truthyArray.map((v) => typeof v === "string" ? v.toLowerCase() : v);
    falsyArray = falsyArray.map((v) => typeof v === "string" ? v.toLowerCase() : v);
  }
  const truthySet = new Set(truthyArray);
  const falsySet = new Set(falsyArray);
  const _Codec = Classes.Codec ?? $ZodCodec;
  const _Boolean = Classes.Boolean ?? $ZodBoolean;
  const _String = Classes.String ?? $ZodString;
  const stringSchema = new _String({ type: "string", error: params.error });
  const booleanSchema = new _Boolean({ type: "boolean", error: params.error });
  const codec = new _Codec({
    type: "pipe",
    in: stringSchema,
    out: booleanSchema,
    transform: (input, payload) => {
      let data = input;
      if (params.case !== "sensitive")
        data = data.toLowerCase();
      if (truthySet.has(data)) {
        return true;
      } else if (falsySet.has(data)) {
        return false;
      } else {
        payload.issues.push({
          code: "invalid_value",
          expected: "stringbool",
          values: [...truthySet, ...falsySet],
          input: payload.value,
          inst: codec,
          continue: false
        });
        return {};
      }
    },
    reverseTransform: (input, _payload) => {
      if (input === true) {
        return truthyArray[0] || "true";
      } else {
        return falsyArray[0] || "false";
      }
    },
    error: params.error
  });
  return codec;
}
function _stringFormat(Class, format, fnOrRegex, _params = {}) {
  const params = normalizeParams(_params);
  const def = {
    ...normalizeParams(_params),
    check: "string_format",
    type: "string",
    format,
    fn: typeof fnOrRegex === "function" ? fnOrRegex : (val) => fnOrRegex.test(val),
    ...params
  };
  if (fnOrRegex instanceof RegExp) {
    def.pattern = fnOrRegex;
  }
  const inst = new Class(def);
  return inst;
}
// ../../../../ts-spaces/gao-ji-dong-di-yi-ren-cheng-she-ji/node_modules/zod/v4/core/to-json-schema.js
function initializeContext(params) {
  let target = params?.target ?? "draft-2020-12";
  if (target === "draft-4")
    target = "draft-04";
  if (target === "draft-7")
    target = "draft-07";
  return {
    processors: params.processors ?? {},
    metadataRegistry: params?.metadata ?? globalRegistry,
    target,
    unrepresentable: params?.unrepresentable ?? "throw",
    override: params?.override ?? (() => {}),
    io: params?.io ?? "output",
    counter: 0,
    seen: new Map,
    cycles: params?.cycles ?? "ref",
    reused: params?.reused ?? "inline",
    external: params?.external ?? undefined
  };
}
function process2(schema, ctx, _params = { path: [], schemaPath: [] }) {
  var _a;
  const def = schema._zod.def;
  const seen = ctx.seen.get(schema);
  if (seen) {
    seen.count++;
    const isCycle = _params.schemaPath.includes(schema);
    if (isCycle) {
      seen.cycle = _params.path;
    }
    return seen.schema;
  }
  const result = { schema: {}, count: 1, cycle: undefined, path: _params.path };
  ctx.seen.set(schema, result);
  const overrideSchema = schema._zod.toJSONSchema?.();
  if (overrideSchema) {
    result.schema = overrideSchema;
  } else {
    const params = {
      ..._params,
      schemaPath: [..._params.schemaPath, schema],
      path: _params.path
    };
    if (schema._zod.processJSONSchema) {
      schema._zod.processJSONSchema(ctx, result.schema, params);
    } else {
      const _json = result.schema;
      const processor = ctx.processors[def.type];
      if (!processor) {
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${def.type}`);
      }
      processor(schema, ctx, _json, params);
    }
    const parent = schema._zod.parent;
    if (parent) {
      if (!result.ref)
        result.ref = parent;
      process2(parent, ctx, params);
      ctx.seen.get(parent).isParent = true;
    }
  }
  const meta = ctx.metadataRegistry.get(schema);
  if (meta)
    Object.assign(result.schema, meta);
  if (ctx.io === "input" && isTransforming(schema)) {
    delete result.schema.examples;
    delete result.schema.default;
  }
  if (ctx.io === "input" && "_prefault" in result.schema)
    (_a = result.schema).default ?? (_a.default = result.schema._prefault);
  delete result.schema._prefault;
  const _result = ctx.seen.get(schema);
  return _result.schema;
}
function extractDefs(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const idToSchema = new Map;
  for (const entry of ctx.seen.entries()) {
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      const existing = idToSchema.get(id);
      if (existing && existing !== entry[0]) {
        throw new Error(`Duplicate schema id "${id}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      }
      idToSchema.set(id, entry[0]);
    }
  }
  const makeURI = (entry) => {
    const defsSegment = ctx.target === "draft-2020-12" ? "$defs" : "definitions";
    if (ctx.external) {
      const externalId = ctx.external.registry.get(entry[0])?.id;
      const uriGenerator = ctx.external.uri ?? ((id) => id);
      if (externalId) {
        return { ref: uriGenerator(externalId) };
      }
      const id = entry[1].defId ?? entry[1].schema.id ?? `schema${ctx.counter++}`;
      entry[1].defId = id;
      return { defId: id, ref: `${uriGenerator("__shared")}#/${defsSegment}/${id}` };
    }
    if (entry[1] === root) {
      return { ref: "#" };
    }
    const uriPrefix = `#`;
    const defUriPrefix = `${uriPrefix}/${defsSegment}/`;
    const defId = entry[1].schema.id ?? `__schema${ctx.counter++}`;
    return { defId, ref: defUriPrefix + defId };
  };
  const extractToDef = (entry) => {
    if (entry[1].schema.$ref) {
      return;
    }
    const seen = entry[1];
    const { ref, defId } = makeURI(entry);
    seen.def = { ...seen.schema };
    if (defId)
      seen.defId = defId;
    const schema = seen.schema;
    for (const key in schema) {
      delete schema[key];
    }
    schema.$ref = ref;
  };
  if (ctx.cycles === "throw") {
    for (const entry of ctx.seen.entries()) {
      const seen = entry[1];
      if (seen.cycle) {
        throw new Error("Cycle detected: " + `#/${seen.cycle?.join("/")}/<root>` + '\n\nSet the `cycles` parameter to `"ref"` to resolve cyclical schemas with defs.');
      }
    }
  }
  for (const entry of ctx.seen.entries()) {
    const seen = entry[1];
    if (schema === entry[0]) {
      extractToDef(entry);
      continue;
    }
    if (ctx.external) {
      const ext = ctx.external.registry.get(entry[0])?.id;
      if (schema !== entry[0] && ext) {
        extractToDef(entry);
        continue;
      }
    }
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      extractToDef(entry);
      continue;
    }
    if (seen.cycle) {
      extractToDef(entry);
      continue;
    }
    if (seen.count > 1) {
      if (ctx.reused === "ref") {
        extractToDef(entry);
        continue;
      }
    }
  }
}
function finalize(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const flattenRef = (zodSchema) => {
    const seen = ctx.seen.get(zodSchema);
    if (seen.ref === null)
      return;
    const schema = seen.def ?? seen.schema;
    const _cached = { ...schema };
    const ref = seen.ref;
    seen.ref = null;
    if (ref) {
      flattenRef(ref);
      const refSeen = ctx.seen.get(ref);
      const refSchema = refSeen.schema;
      if (refSchema.$ref && (ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0")) {
        schema.allOf = schema.allOf ?? [];
        schema.allOf.push(refSchema);
      } else {
        Object.assign(schema, refSchema);
      }
      Object.assign(schema, _cached);
      const isParentRef = zodSchema._zod.parent === ref;
      if (isParentRef) {
        for (const key in schema) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (!(key in _cached)) {
            delete schema[key];
          }
        }
      }
      if (refSchema.$ref && refSeen.def) {
        for (const key in schema) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (key in refSeen.def && JSON.stringify(schema[key]) === JSON.stringify(refSeen.def[key])) {
            delete schema[key];
          }
        }
      }
    }
    const parent = zodSchema._zod.parent;
    if (parent && parent !== ref) {
      flattenRef(parent);
      const parentSeen = ctx.seen.get(parent);
      if (parentSeen?.schema.$ref) {
        schema.$ref = parentSeen.schema.$ref;
        if (parentSeen.def) {
          for (const key in schema) {
            if (key === "$ref" || key === "allOf")
              continue;
            if (key in parentSeen.def && JSON.stringify(schema[key]) === JSON.stringify(parentSeen.def[key])) {
              delete schema[key];
            }
          }
        }
      }
    }
    ctx.override({
      zodSchema,
      jsonSchema: schema,
      path: seen.path ?? []
    });
  };
  for (const entry of [...ctx.seen.entries()].reverse()) {
    flattenRef(entry[0]);
  }
  const result = {};
  if (ctx.target === "draft-2020-12") {
    result.$schema = "https://json-schema.org/draft/2020-12/schema";
  } else if (ctx.target === "draft-07") {
    result.$schema = "http://json-schema.org/draft-07/schema#";
  } else if (ctx.target === "draft-04") {
    result.$schema = "http://json-schema.org/draft-04/schema#";
  } else if (ctx.target === "openapi-3.0") {}
  if (ctx.external?.uri) {
    const id = ctx.external.registry.get(schema)?.id;
    if (!id)
      throw new Error("Schema is missing an `id` property");
    result.$id = ctx.external.uri(id);
  }
  Object.assign(result, root.def ?? root.schema);
  const rootMetaId = ctx.metadataRegistry.get(schema)?.id;
  if (rootMetaId !== undefined && result.id === rootMetaId)
    delete result.id;
  const defs = ctx.external?.defs ?? {};
  for (const entry of ctx.seen.entries()) {
    const seen = entry[1];
    if (seen.def && seen.defId) {
      if (seen.def.id === seen.defId)
        delete seen.def.id;
      defs[seen.defId] = seen.def;
    }
  }
  if (ctx.external) {} else {
    if (Object.keys(defs).length > 0) {
      if (ctx.target === "draft-2020-12") {
        result.$defs = defs;
      } else {
        result.definitions = defs;
      }
    }
  }
  try {
    const finalized = JSON.parse(JSON.stringify(result));
    Object.defineProperty(finalized, "~standard", {
      value: {
        ...schema["~standard"],
        jsonSchema: {
          input: createStandardJSONSchemaMethod(schema, "input", ctx.processors),
          output: createStandardJSONSchemaMethod(schema, "output", ctx.processors)
        }
      },
      enumerable: false,
      writable: false
    });
    return finalized;
  } catch (_err) {
    throw new Error("Error converting schema to JSON.");
  }
}
function isTransforming(_schema, _ctx) {
  const ctx = _ctx ?? { seen: new Set };
  if (ctx.seen.has(_schema))
    return false;
  ctx.seen.add(_schema);
  const def = _schema._zod.def;
  if (def.type === "transform")
    return true;
  if (def.type === "array")
    return isTransforming(def.element, ctx);
  if (def.type === "set")
    return isTransforming(def.valueType, ctx);
  if (def.type === "lazy")
    return isTransforming(def.getter(), ctx);
  if (def.type === "promise" || def.type === "optional" || def.type === "nonoptional" || def.type === "nullable" || def.type === "readonly" || def.type === "default" || def.type === "prefault") {
    return isTransforming(def.innerType, ctx);
  }
  if (def.type === "intersection") {
    return isTransforming(def.left, ctx) || isTransforming(def.right, ctx);
  }
  if (def.type === "record" || def.type === "map") {
    return isTransforming(def.keyType, ctx) || isTransforming(def.valueType, ctx);
  }
  if (def.type === "pipe") {
    if (_schema._zod.traits.has("$ZodCodec"))
      return true;
    return isTransforming(def.in, ctx) || isTransforming(def.out, ctx);
  }
  if (def.type === "object") {
    for (const key in def.shape) {
      if (isTransforming(def.shape[key], ctx))
        return true;
    }
    return false;
  }
  if (def.type === "union") {
    for (const option of def.options) {
      if (isTransforming(option, ctx))
        return true;
    }
    return false;
  }
  if (def.type === "tuple") {
    for (const item of def.items) {
      if (isTransforming(item, ctx))
        return true;
    }
    if (def.rest && isTransforming(def.rest, ctx))
      return true;
    return false;
  }
  return false;
}
var createToJSONSchemaMethod = (schema, processors = {}) => (params) => {
  const ctx = initializeContext({ ...params, processors });
  process2(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
var createStandardJSONSchemaMethod = (schema, io, processors = {}) => (params) => {
  const { libraryOptions, target } = params ?? {};
  const ctx = initializeContext({ ...libraryOptions ?? {}, target, io, processors });
  process2(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
// ../../../../ts-spaces/gao-ji-dong-di-yi-ren-cheng-she-ji/node_modules/zod/v4/core/json-schema-processors.js
var formatMap = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
};
var stringProcessor = (schema, ctx, _json, _params) => {
  const json = _json;
  json.type = "string";
  const { minimum, maximum, format, patterns, contentEncoding } = schema._zod.bag;
  if (typeof minimum === "number")
    json.minLength = minimum;
  if (typeof maximum === "number")
    json.maxLength = maximum;
  if (format) {
    json.format = formatMap[format] ?? format;
    if (json.format === "")
      delete json.format;
    if (format === "time") {
      delete json.format;
    }
  }
  if (contentEncoding)
    json.contentEncoding = contentEncoding;
  if (patterns && patterns.size > 0) {
    const regexes = [...patterns];
    if (regexes.length === 1)
      json.pattern = regexes[0].source;
    else if (regexes.length > 1) {
      json.allOf = [
        ...regexes.map((regex) => ({
          ...ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0" ? { type: "string" } : {},
          pattern: regex.source
        }))
      ];
    }
  }
};
var numberProcessor = (schema, ctx, _json, _params) => {
  const json = _json;
  const { minimum, maximum, format, multipleOf, exclusiveMaximum, exclusiveMinimum } = schema._zod.bag;
  if (typeof format === "string" && format.includes("int"))
    json.type = "integer";
  else
    json.type = "number";
  const exMin = typeof exclusiveMinimum === "number" && exclusiveMinimum >= (minimum ?? Number.NEGATIVE_INFINITY);
  const exMax = typeof exclusiveMaximum === "number" && exclusiveMaximum <= (maximum ?? Number.POSITIVE_INFINITY);
  const legacy = ctx.target === "draft-04" || ctx.target === "openapi-3.0";
  if (exMin) {
    if (legacy) {
      json.minimum = exclusiveMinimum;
      json.exclusiveMinimum = true;
    } else {
      json.exclusiveMinimum = exclusiveMinimum;
    }
  } else if (typeof minimum === "number") {
    json.minimum = minimum;
  }
  if (exMax) {
    if (legacy) {
      json.maximum = exclusiveMaximum;
      json.exclusiveMaximum = true;
    } else {
      json.exclusiveMaximum = exclusiveMaximum;
    }
  } else if (typeof maximum === "number") {
    json.maximum = maximum;
  }
  if (typeof multipleOf === "number")
    json.multipleOf = multipleOf;
};
var booleanProcessor = (_schema, _ctx, json, _params) => {
  json.type = "boolean";
};
var bigintProcessor = (_schema, ctx, _json, _params) => {
  if (ctx.unrepresentable === "throw") {
    throw new Error("BigInt cannot be represented in JSON Schema");
  }
};
var symbolProcessor = (_schema, ctx, _json, _params) => {
  if (ctx.unrepresentable === "throw") {
    throw new Error("Symbols cannot be represented in JSON Schema");
  }
};
var nullProcessor = (_schema, ctx, json, _params) => {
  if (ctx.target === "openapi-3.0") {
    json.type = "string";
    json.nullable = true;
    json.enum = [null];
  } else {
    json.type = "null";
  }
};
var undefinedProcessor = (_schema, ctx, _json, _params) => {
  if (ctx.unrepresentable === "throw") {
    throw new Error("Undefined cannot be represented in JSON Schema");
  }
};
var voidProcessor = (_schema, ctx, _json, _params) => {
  if (ctx.unrepresentable === "throw") {
    throw new Error("Void cannot be represented in JSON Schema");
  }
};
var neverProcessor = (_schema, _ctx, json, _params) => {
  json.not = {};
};
var anyProcessor = (_schema, _ctx, _json, _params) => {};
var unknownProcessor = (_schema, _ctx, _json, _params) => {};
var dateProcessor = (_schema, ctx, _json, _params) => {
  if (ctx.unrepresentable === "throw") {
    throw new Error("Date cannot be represented in JSON Schema");
  }
};
var enumProcessor = (schema, _ctx, json, _params) => {
  const def = schema._zod.def;
  const values = getEnumValues(def.entries);
  if (values.every((v) => typeof v === "number"))
    json.type = "number";
  if (values.every((v) => typeof v === "string"))
    json.type = "string";
  json.enum = values;
};
var literalProcessor = (schema, ctx, json, _params) => {
  const def = schema._zod.def;
  const vals = [];
  for (const val of def.values) {
    if (val === undefined) {
      if (ctx.unrepresentable === "throw") {
        throw new Error("Literal `undefined` cannot be represented in JSON Schema");
      }
    } else if (typeof val === "bigint") {
      if (ctx.unrepresentable === "throw") {
        throw new Error("BigInt literals cannot be represented in JSON Schema");
      } else {
        vals.push(Number(val));
      }
    } else {
      vals.push(val);
    }
  }
  if (vals.length === 0) {} else if (vals.length === 1) {
    const val = vals[0];
    json.type = val === null ? "null" : typeof val;
    if (ctx.target === "draft-04" || ctx.target === "openapi-3.0") {
      json.enum = [val];
    } else {
      json.const = val;
    }
  } else {
    if (vals.every((v) => typeof v === "number"))
      json.type = "number";
    if (vals.every((v) => typeof v === "string"))
      json.type = "string";
    if (vals.every((v) => typeof v === "boolean"))
      json.type = "boolean";
    if (vals.every((v) => v === null))
      json.type = "null";
    json.enum = vals;
  }
};
var nanProcessor = (_schema, ctx, _json, _params) => {
  if (ctx.unrepresentable === "throw") {
    throw new Error("NaN cannot be represented in JSON Schema");
  }
};
var templateLiteralProcessor = (schema, _ctx, json, _params) => {
  const _json = json;
  const pattern = schema._zod.pattern;
  if (!pattern)
    throw new Error("Pattern not found in template literal");
  _json.type = "string";
  _json.pattern = pattern.source;
};
var fileProcessor = (schema, _ctx, json, _params) => {
  const _json = json;
  const file = {
    type: "string",
    format: "binary",
    contentEncoding: "binary"
  };
  const { minimum, maximum, mime } = schema._zod.bag;
  if (minimum !== undefined)
    file.minLength = minimum;
  if (maximum !== undefined)
    file.maxLength = maximum;
  if (mime) {
    if (mime.length === 1) {
      file.contentMediaType = mime[0];
      Object.assign(_json, file);
    } else {
      Object.assign(_json, file);
      _json.anyOf = mime.map((m) => ({ contentMediaType: m }));
    }
  } else {
    Object.assign(_json, file);
  }
};
var successProcessor = (_schema, _ctx, json, _params) => {
  json.type = "boolean";
};
var customProcessor = (_schema, ctx, _json, _params) => {
  if (ctx.unrepresentable === "throw") {
    throw new Error("Custom types cannot be represented in JSON Schema");
  }
};
var functionProcessor = (_schema, ctx, _json, _params) => {
  if (ctx.unrepresentable === "throw") {
    throw new Error("Function types cannot be represented in JSON Schema");
  }
};
var transformProcessor = (_schema, ctx, _json, _params) => {
  if (ctx.unrepresentable === "throw") {
    throw new Error("Transforms cannot be represented in JSON Schema");
  }
};
var mapProcessor = (_schema, ctx, _json, _params) => {
  if (ctx.unrepresentable === "throw") {
    throw new Error("Map cannot be represented in JSON Schema");
  }
};
var setProcessor = (_schema, ctx, _json, _params) => {
  if (ctx.unrepresentable === "throw") {
    throw new Error("Set cannot be represented in JSON Schema");
  }
};
var arrayProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  const { minimum, maximum } = schema._zod.bag;
  if (typeof minimum === "number")
    json.minItems = minimum;
  if (typeof maximum === "number")
    json.maxItems = maximum;
  json.type = "array";
  json.items = process2(def.element, ctx, {
    ...params,
    path: [...params.path, "items"]
  });
};
var objectProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  json.type = "object";
  json.properties = {};
  const shape = def.shape;
  for (const key in shape) {
    json.properties[key] = process2(shape[key], ctx, {
      ...params,
      path: [...params.path, "properties", key]
    });
  }
  const allKeys = new Set(Object.keys(shape));
  const requiredKeys = new Set([...allKeys].filter((key) => {
    const v = def.shape[key]._zod;
    if (ctx.io === "input") {
      return v.optin === undefined;
    } else {
      return v.optout === undefined;
    }
  }));
  if (requiredKeys.size > 0) {
    json.required = Array.from(requiredKeys);
  }
  if (def.catchall?._zod.def.type === "never") {
    json.additionalProperties = false;
  } else if (!def.catchall) {
    if (ctx.io === "output")
      json.additionalProperties = false;
  } else if (def.catchall) {
    json.additionalProperties = process2(def.catchall, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
};
var unionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const isExclusive = def.inclusive === false;
  const options = def.options.map((x, i) => process2(x, ctx, {
    ...params,
    path: [...params.path, isExclusive ? "oneOf" : "anyOf", i]
  }));
  if (isExclusive) {
    json.oneOf = options;
  } else {
    json.anyOf = options;
  }
};
var intersectionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const a = process2(def.left, ctx, {
    ...params,
    path: [...params.path, "allOf", 0]
  });
  const b = process2(def.right, ctx, {
    ...params,
    path: [...params.path, "allOf", 1]
  });
  const isSimpleIntersection = (val) => ("allOf" in val) && Object.keys(val).length === 1;
  const allOf = [
    ...isSimpleIntersection(a) ? a.allOf : [a],
    ...isSimpleIntersection(b) ? b.allOf : [b]
  ];
  json.allOf = allOf;
};
var tupleProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  json.type = "array";
  const prefixPath = ctx.target === "draft-2020-12" ? "prefixItems" : "items";
  const restPath = ctx.target === "draft-2020-12" ? "items" : ctx.target === "openapi-3.0" ? "items" : "additionalItems";
  const prefixItems = def.items.map((x, i) => process2(x, ctx, {
    ...params,
    path: [...params.path, prefixPath, i]
  }));
  const rest = def.rest ? process2(def.rest, ctx, {
    ...params,
    path: [...params.path, restPath, ...ctx.target === "openapi-3.0" ? [def.items.length] : []]
  }) : null;
  if (ctx.target === "draft-2020-12") {
    json.prefixItems = prefixItems;
    if (rest) {
      json.items = rest;
    }
  } else if (ctx.target === "openapi-3.0") {
    json.items = {
      anyOf: prefixItems
    };
    if (rest) {
      json.items.anyOf.push(rest);
    }
    json.minItems = prefixItems.length;
    if (!rest) {
      json.maxItems = prefixItems.length;
    }
  } else {
    json.items = prefixItems;
    if (rest) {
      json.additionalItems = rest;
    }
  }
  const { minimum, maximum } = schema._zod.bag;
  if (typeof minimum === "number")
    json.minItems = minimum;
  if (typeof maximum === "number")
    json.maxItems = maximum;
};
var recordProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  json.type = "object";
  const keyType = def.keyType;
  const keyBag = keyType._zod.bag;
  const patterns = keyBag?.patterns;
  if (def.mode === "loose" && patterns && patterns.size > 0) {
    const valueSchema = process2(def.valueType, ctx, {
      ...params,
      path: [...params.path, "patternProperties", "*"]
    });
    json.patternProperties = {};
    for (const pattern of patterns) {
      json.patternProperties[pattern.source] = valueSchema;
    }
  } else {
    if (ctx.target === "draft-07" || ctx.target === "draft-2020-12") {
      json.propertyNames = process2(def.keyType, ctx, {
        ...params,
        path: [...params.path, "propertyNames"]
      });
    }
    json.additionalProperties = process2(def.valueType, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
  const keyValues = keyType._zod.values;
  if (keyValues) {
    const validKeyValues = [...keyValues].filter((v) => typeof v === "string" || typeof v === "number");
    if (validKeyValues.length > 0) {
      json.required = validKeyValues;
    }
  }
};
var nullableProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const inner = process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  if (ctx.target === "openapi-3.0") {
    seen.ref = def.innerType;
    json.nullable = true;
  } else {
    json.anyOf = [inner, { type: "null" }];
  }
};
var nonoptionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
var defaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  json.default = JSON.parse(JSON.stringify(def.defaultValue));
};
var prefaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  if (ctx.io === "input")
    json._prefault = JSON.parse(JSON.stringify(def.defaultValue));
};
var catchProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  let catchValue;
  try {
    catchValue = def.catchValue(undefined);
  } catch {
    throw new Error("Dynamic catch values are not supported in JSON Schema");
  }
  json.default = catchValue;
};
var pipeProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  const inIsTransform = def.in._zod.traits.has("$ZodTransform");
  const innerType = ctx.io === "input" ? inIsTransform ? def.out : def.in : def.out;
  process2(innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = innerType;
};
var readonlyProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  json.readOnly = true;
};
var promiseProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
var optionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  process2(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
var lazyProcessor = (schema, ctx, _json, params) => {
  const innerType = schema._zod.innerType;
  process2(innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = innerType;
};
// ../../../../ts-spaces/gao-ji-dong-di-yi-ren-cheng-she-ji/node_modules/zod/v4/classic/iso.js
var ZodISODateTime = /* @__PURE__ */ $constructor("ZodISODateTime", (inst, def) => {
  $ZodISODateTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function datetime2(params) {
  return _isoDateTime(ZodISODateTime, params);
}
var ZodISODate = /* @__PURE__ */ $constructor("ZodISODate", (inst, def) => {
  $ZodISODate.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function date2(params) {
  return _isoDate(ZodISODate, params);
}
var ZodISOTime = /* @__PURE__ */ $constructor("ZodISOTime", (inst, def) => {
  $ZodISOTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function time2(params) {
  return _isoTime(ZodISOTime, params);
}
var ZodISODuration = /* @__PURE__ */ $constructor("ZodISODuration", (inst, def) => {
  $ZodISODuration.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function duration2(params) {
  return _isoDuration(ZodISODuration, params);
}

// ../../../../ts-spaces/gao-ji-dong-di-yi-ren-cheng-she-ji/node_modules/zod/v4/classic/errors.js
var initializer2 = (inst, issues) => {
  $ZodError.init(inst, issues);
  inst.name = "ZodError";
  Object.defineProperties(inst, {
    format: {
      value: (mapper) => formatError(inst, mapper)
    },
    flatten: {
      value: (mapper) => flattenError(inst, mapper)
    },
    addIssue: {
      value: (issue) => {
        inst.issues.push(issue);
        inst.message = JSON.stringify(inst.issues, jsonStringifyReplacer, 2);
      }
    },
    addIssues: {
      value: (issues) => {
        inst.issues.push(...issues);
        inst.message = JSON.stringify(inst.issues, jsonStringifyReplacer, 2);
      }
    },
    isEmpty: {
      get() {
        return inst.issues.length === 0;
      }
    }
  });
};
var ZodRealError = /* @__PURE__ */ $constructor("ZodError", initializer2, {
  Parent: Error
});

// ../../../../ts-spaces/gao-ji-dong-di-yi-ren-cheng-she-ji/node_modules/zod/v4/classic/parse.js
var parse3 = /* @__PURE__ */ _parse(ZodRealError);
var parseAsync2 = /* @__PURE__ */ _parseAsync(ZodRealError);
var safeParse2 = /* @__PURE__ */ _safeParse(ZodRealError);
var safeParseAsync2 = /* @__PURE__ */ _safeParseAsync(ZodRealError);
var encode = /* @__PURE__ */ _encode(ZodRealError);
var decode = /* @__PURE__ */ _decode(ZodRealError);
var encodeAsync = /* @__PURE__ */ _encodeAsync(ZodRealError);
var decodeAsync = /* @__PURE__ */ _decodeAsync(ZodRealError);
var safeEncode = /* @__PURE__ */ _safeEncode(ZodRealError);
var safeDecode = /* @__PURE__ */ _safeDecode(ZodRealError);
var safeEncodeAsync = /* @__PURE__ */ _safeEncodeAsync(ZodRealError);
var safeDecodeAsync = /* @__PURE__ */ _safeDecodeAsync(ZodRealError);

// ../../../../ts-spaces/gao-ji-dong-di-yi-ren-cheng-she-ji/node_modules/zod/v4/classic/schemas.js
var _installedGroups = /* @__PURE__ */ new WeakMap;
function _installLazyMethods(inst, group, methods) {
  const proto = Object.getPrototypeOf(inst);
  let installed = _installedGroups.get(proto);
  if (!installed) {
    installed = new Set;
    _installedGroups.set(proto, installed);
  }
  if (installed.has(group))
    return;
  installed.add(group);
  for (const key in methods) {
    const fn = methods[key];
    Object.defineProperty(proto, key, {
      configurable: true,
      enumerable: false,
      get() {
        const bound = fn.bind(this);
        Object.defineProperty(this, key, {
          configurable: true,
          writable: true,
          enumerable: true,
          value: bound
        });
        return bound;
      },
      set(v) {
        Object.defineProperty(this, key, {
          configurable: true,
          writable: true,
          enumerable: true,
          value: v
        });
      }
    });
  }
}
var ZodType = /* @__PURE__ */ $constructor("ZodType", (inst, def) => {
  $ZodType.init(inst, def);
  Object.assign(inst["~standard"], {
    jsonSchema: {
      input: createStandardJSONSchemaMethod(inst, "input"),
      output: createStandardJSONSchemaMethod(inst, "output")
    }
  });
  inst.toJSONSchema = createToJSONSchemaMethod(inst, {});
  inst.def = def;
  inst.type = def.type;
  Object.defineProperty(inst, "_def", { value: def });
  inst.parse = (data, params) => parse3(inst, data, params, { callee: inst.parse });
  inst.safeParse = (data, params) => safeParse2(inst, data, params);
  inst.parseAsync = async (data, params) => parseAsync2(inst, data, params, { callee: inst.parseAsync });
  inst.safeParseAsync = async (data, params) => safeParseAsync2(inst, data, params);
  inst.spa = inst.safeParseAsync;
  inst.encode = (data, params) => encode(inst, data, params);
  inst.decode = (data, params) => decode(inst, data, params);
  inst.encodeAsync = async (data, params) => encodeAsync(inst, data, params);
  inst.decodeAsync = async (data, params) => decodeAsync(inst, data, params);
  inst.safeEncode = (data, params) => safeEncode(inst, data, params);
  inst.safeDecode = (data, params) => safeDecode(inst, data, params);
  inst.safeEncodeAsync = async (data, params) => safeEncodeAsync(inst, data, params);
  inst.safeDecodeAsync = async (data, params) => safeDecodeAsync(inst, data, params);
  _installLazyMethods(inst, "ZodType", {
    check(...chks) {
      const def = this.def;
      return this.clone(mergeDefs(def, {
        checks: [
          ...def.checks ?? [],
          ...chks.map((ch) => typeof ch === "function" ? { _zod: { check: ch, def: { check: "custom" }, onattach: [] } } : ch)
        ]
      }), { parent: true });
    },
    with(...chks) {
      return this.check(...chks);
    },
    clone(def, params) {
      return clone(this, def, params);
    },
    brand() {
      return this;
    },
    register(reg, meta) {
      reg.add(this, meta);
      return this;
    },
    refine(check2, params) {
      return this.check(refine(check2, params));
    },
    superRefine(refinement, params) {
      return this.check(superRefine(refinement, params));
    },
    overwrite(fn) {
      return this.check(_overwrite(fn));
    },
    optional() {
      return optional(this);
    },
    exactOptional() {
      return exactOptional(this);
    },
    nullable() {
      return nullable(this);
    },
    nullish() {
      return optional(nullable(this));
    },
    nonoptional(params) {
      return nonoptional(this, params);
    },
    array() {
      return array(this);
    },
    or(arg) {
      return union([this, arg]);
    },
    and(arg) {
      return intersection(this, arg);
    },
    transform(tx) {
      return pipe(this, transform(tx));
    },
    default(d) {
      return _default(this, d);
    },
    prefault(d) {
      return prefault(this, d);
    },
    catch(params) {
      return _catch(this, params);
    },
    pipe(target) {
      return pipe(this, target);
    },
    readonly() {
      return readonly(this);
    },
    describe(description) {
      const cl = this.clone();
      globalRegistry.add(cl, { description });
      return cl;
    },
    meta(...args) {
      if (args.length === 0)
        return globalRegistry.get(this);
      const cl = this.clone();
      globalRegistry.add(cl, args[0]);
      return cl;
    },
    isOptional() {
      return this.safeParse(undefined).success;
    },
    isNullable() {
      return this.safeParse(null).success;
    },
    apply(fn) {
      return fn(this);
    }
  });
  Object.defineProperty(inst, "description", {
    get() {
      return globalRegistry.get(inst)?.description;
    },
    configurable: true
  });
  return inst;
});
var _ZodString = /* @__PURE__ */ $constructor("_ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => stringProcessor(inst, ctx, json2, params);
  const bag = inst._zod.bag;
  inst.format = bag.format ?? null;
  inst.minLength = bag.minimum ?? null;
  inst.maxLength = bag.maximum ?? null;
  _installLazyMethods(inst, "_ZodString", {
    regex(...args) {
      return this.check(_regex(...args));
    },
    includes(...args) {
      return this.check(_includes(...args));
    },
    startsWith(...args) {
      return this.check(_startsWith(...args));
    },
    endsWith(...args) {
      return this.check(_endsWith(...args));
    },
    min(...args) {
      return this.check(_minLength(...args));
    },
    max(...args) {
      return this.check(_maxLength(...args));
    },
    length(...args) {
      return this.check(_length(...args));
    },
    nonempty(...args) {
      return this.check(_minLength(1, ...args));
    },
    lowercase(params) {
      return this.check(_lowercase(params));
    },
    uppercase(params) {
      return this.check(_uppercase(params));
    },
    trim() {
      return this.check(_trim());
    },
    normalize(...args) {
      return this.check(_normalize(...args));
    },
    toLowerCase() {
      return this.check(_toLowerCase());
    },
    toUpperCase() {
      return this.check(_toUpperCase());
    },
    slugify() {
      return this.check(_slugify());
    }
  });
});
var ZodString = /* @__PURE__ */ $constructor("ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  _ZodString.init(inst, def);
  inst.email = (params) => inst.check(_email(ZodEmail, params));
  inst.url = (params) => inst.check(_url(ZodURL, params));
  inst.jwt = (params) => inst.check(_jwt(ZodJWT, params));
  inst.emoji = (params) => inst.check(_emoji2(ZodEmoji, params));
  inst.guid = (params) => inst.check(_guid(ZodGUID, params));
  inst.uuid = (params) => inst.check(_uuid(ZodUUID, params));
  inst.uuidv4 = (params) => inst.check(_uuidv4(ZodUUID, params));
  inst.uuidv6 = (params) => inst.check(_uuidv6(ZodUUID, params));
  inst.uuidv7 = (params) => inst.check(_uuidv7(ZodUUID, params));
  inst.nanoid = (params) => inst.check(_nanoid(ZodNanoID, params));
  inst.guid = (params) => inst.check(_guid(ZodGUID, params));
  inst.cuid = (params) => inst.check(_cuid(ZodCUID, params));
  inst.cuid2 = (params) => inst.check(_cuid2(ZodCUID2, params));
  inst.ulid = (params) => inst.check(_ulid(ZodULID, params));
  inst.base64 = (params) => inst.check(_base64(ZodBase64, params));
  inst.base64url = (params) => inst.check(_base64url(ZodBase64URL, params));
  inst.xid = (params) => inst.check(_xid(ZodXID, params));
  inst.ksuid = (params) => inst.check(_ksuid(ZodKSUID, params));
  inst.ipv4 = (params) => inst.check(_ipv4(ZodIPv4, params));
  inst.ipv6 = (params) => inst.check(_ipv6(ZodIPv6, params));
  inst.cidrv4 = (params) => inst.check(_cidrv4(ZodCIDRv4, params));
  inst.cidrv6 = (params) => inst.check(_cidrv6(ZodCIDRv6, params));
  inst.e164 = (params) => inst.check(_e164(ZodE164, params));
  inst.datetime = (params) => inst.check(datetime2(params));
  inst.date = (params) => inst.check(date2(params));
  inst.time = (params) => inst.check(time2(params));
  inst.duration = (params) => inst.check(duration2(params));
});
function string2(params) {
  return _string(ZodString, params);
}
var ZodStringFormat = /* @__PURE__ */ $constructor("ZodStringFormat", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  _ZodString.init(inst, def);
});
var ZodEmail = /* @__PURE__ */ $constructor("ZodEmail", (inst, def) => {
  $ZodEmail.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function email2(params) {
  return _email(ZodEmail, params);
}
var ZodGUID = /* @__PURE__ */ $constructor("ZodGUID", (inst, def) => {
  $ZodGUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function guid2(params) {
  return _guid(ZodGUID, params);
}
var ZodUUID = /* @__PURE__ */ $constructor("ZodUUID", (inst, def) => {
  $ZodUUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function uuid2(params) {
  return _uuid(ZodUUID, params);
}
function uuidv4(params) {
  return _uuidv4(ZodUUID, params);
}
function uuidv6(params) {
  return _uuidv6(ZodUUID, params);
}
function uuidv7(params) {
  return _uuidv7(ZodUUID, params);
}
var ZodURL = /* @__PURE__ */ $constructor("ZodURL", (inst, def) => {
  $ZodURL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function url(params) {
  return _url(ZodURL, params);
}
function httpUrl(params) {
  return _url(ZodURL, {
    protocol: httpProtocol,
    hostname: domain,
    ...normalizeParams(params)
  });
}
var ZodEmoji = /* @__PURE__ */ $constructor("ZodEmoji", (inst, def) => {
  $ZodEmoji.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function emoji2(params) {
  return _emoji2(ZodEmoji, params);
}
var ZodNanoID = /* @__PURE__ */ $constructor("ZodNanoID", (inst, def) => {
  $ZodNanoID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function nanoid2(params) {
  return _nanoid(ZodNanoID, params);
}
var ZodCUID = /* @__PURE__ */ $constructor("ZodCUID", (inst, def) => {
  $ZodCUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function cuid3(params) {
  return _cuid(ZodCUID, params);
}
var ZodCUID2 = /* @__PURE__ */ $constructor("ZodCUID2", (inst, def) => {
  $ZodCUID2.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function cuid22(params) {
  return _cuid2(ZodCUID2, params);
}
var ZodULID = /* @__PURE__ */ $constructor("ZodULID", (inst, def) => {
  $ZodULID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function ulid2(params) {
  return _ulid(ZodULID, params);
}
var ZodXID = /* @__PURE__ */ $constructor("ZodXID", (inst, def) => {
  $ZodXID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function xid2(params) {
  return _xid(ZodXID, params);
}
var ZodKSUID = /* @__PURE__ */ $constructor("ZodKSUID", (inst, def) => {
  $ZodKSUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function ksuid2(params) {
  return _ksuid(ZodKSUID, params);
}
var ZodIPv4 = /* @__PURE__ */ $constructor("ZodIPv4", (inst, def) => {
  $ZodIPv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function ipv42(params) {
  return _ipv4(ZodIPv4, params);
}
var ZodMAC = /* @__PURE__ */ $constructor("ZodMAC", (inst, def) => {
  $ZodMAC.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function mac2(params) {
  return _mac(ZodMAC, params);
}
var ZodIPv6 = /* @__PURE__ */ $constructor("ZodIPv6", (inst, def) => {
  $ZodIPv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function ipv62(params) {
  return _ipv6(ZodIPv6, params);
}
var ZodCIDRv4 = /* @__PURE__ */ $constructor("ZodCIDRv4", (inst, def) => {
  $ZodCIDRv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function cidrv42(params) {
  return _cidrv4(ZodCIDRv4, params);
}
var ZodCIDRv6 = /* @__PURE__ */ $constructor("ZodCIDRv6", (inst, def) => {
  $ZodCIDRv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function cidrv62(params) {
  return _cidrv6(ZodCIDRv6, params);
}
var ZodBase64 = /* @__PURE__ */ $constructor("ZodBase64", (inst, def) => {
  $ZodBase64.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function base642(params) {
  return _base64(ZodBase64, params);
}
var ZodBase64URL = /* @__PURE__ */ $constructor("ZodBase64URL", (inst, def) => {
  $ZodBase64URL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function base64url2(params) {
  return _base64url(ZodBase64URL, params);
}
var ZodE164 = /* @__PURE__ */ $constructor("ZodE164", (inst, def) => {
  $ZodE164.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function e1642(params) {
  return _e164(ZodE164, params);
}
var ZodJWT = /* @__PURE__ */ $constructor("ZodJWT", (inst, def) => {
  $ZodJWT.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function jwt(params) {
  return _jwt(ZodJWT, params);
}
var ZodCustomStringFormat = /* @__PURE__ */ $constructor("ZodCustomStringFormat", (inst, def) => {
  $ZodCustomStringFormat.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function stringFormat(format, fnOrRegex, _params = {}) {
  return _stringFormat(ZodCustomStringFormat, format, fnOrRegex, _params);
}
function hostname2(_params) {
  return _stringFormat(ZodCustomStringFormat, "hostname", hostname, _params);
}
function hex2(_params) {
  return _stringFormat(ZodCustomStringFormat, "hex", hex, _params);
}
function hash(alg, params) {
  const enc = params?.enc ?? "hex";
  const format = `${alg}_${enc}`;
  const regex = exports_regexes[format];
  if (!regex)
    throw new Error(`Unrecognized hash format: ${format}`);
  return _stringFormat(ZodCustomStringFormat, format, regex, params);
}
var ZodNumber = /* @__PURE__ */ $constructor("ZodNumber", (inst, def) => {
  $ZodNumber.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => numberProcessor(inst, ctx, json2, params);
  _installLazyMethods(inst, "ZodNumber", {
    gt(value, params) {
      return this.check(_gt(value, params));
    },
    gte(value, params) {
      return this.check(_gte(value, params));
    },
    min(value, params) {
      return this.check(_gte(value, params));
    },
    lt(value, params) {
      return this.check(_lt(value, params));
    },
    lte(value, params) {
      return this.check(_lte(value, params));
    },
    max(value, params) {
      return this.check(_lte(value, params));
    },
    int(params) {
      return this.check(int(params));
    },
    safe(params) {
      return this.check(int(params));
    },
    positive(params) {
      return this.check(_gt(0, params));
    },
    nonnegative(params) {
      return this.check(_gte(0, params));
    },
    negative(params) {
      return this.check(_lt(0, params));
    },
    nonpositive(params) {
      return this.check(_lte(0, params));
    },
    multipleOf(value, params) {
      return this.check(_multipleOf(value, params));
    },
    step(value, params) {
      return this.check(_multipleOf(value, params));
    },
    finite() {
      return this;
    }
  });
  const bag = inst._zod.bag;
  inst.minValue = Math.max(bag.minimum ?? Number.NEGATIVE_INFINITY, bag.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null;
  inst.maxValue = Math.min(bag.maximum ?? Number.POSITIVE_INFINITY, bag.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null;
  inst.isInt = (bag.format ?? "").includes("int") || Number.isSafeInteger(bag.multipleOf ?? 0.5);
  inst.isFinite = true;
  inst.format = bag.format ?? null;
});
function number2(params) {
  return _number(ZodNumber, params);
}
var ZodNumberFormat = /* @__PURE__ */ $constructor("ZodNumberFormat", (inst, def) => {
  $ZodNumberFormat.init(inst, def);
  ZodNumber.init(inst, def);
});
function int(params) {
  return _int(ZodNumberFormat, params);
}
function float32(params) {
  return _float32(ZodNumberFormat, params);
}
function float64(params) {
  return _float64(ZodNumberFormat, params);
}
function int32(params) {
  return _int32(ZodNumberFormat, params);
}
function uint32(params) {
  return _uint32(ZodNumberFormat, params);
}
var ZodBoolean = /* @__PURE__ */ $constructor("ZodBoolean", (inst, def) => {
  $ZodBoolean.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => booleanProcessor(inst, ctx, json2, params);
});
function boolean2(params) {
  return _boolean(ZodBoolean, params);
}
var ZodBigInt = /* @__PURE__ */ $constructor("ZodBigInt", (inst, def) => {
  $ZodBigInt.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => bigintProcessor(inst, ctx, json2, params);
  inst.gte = (value, params) => inst.check(_gte(value, params));
  inst.min = (value, params) => inst.check(_gte(value, params));
  inst.gt = (value, params) => inst.check(_gt(value, params));
  inst.gte = (value, params) => inst.check(_gte(value, params));
  inst.min = (value, params) => inst.check(_gte(value, params));
  inst.lt = (value, params) => inst.check(_lt(value, params));
  inst.lte = (value, params) => inst.check(_lte(value, params));
  inst.max = (value, params) => inst.check(_lte(value, params));
  inst.positive = (params) => inst.check(_gt(BigInt(0), params));
  inst.negative = (params) => inst.check(_lt(BigInt(0), params));
  inst.nonpositive = (params) => inst.check(_lte(BigInt(0), params));
  inst.nonnegative = (params) => inst.check(_gte(BigInt(0), params));
  inst.multipleOf = (value, params) => inst.check(_multipleOf(value, params));
  const bag = inst._zod.bag;
  inst.minValue = bag.minimum ?? null;
  inst.maxValue = bag.maximum ?? null;
  inst.format = bag.format ?? null;
});
function bigint2(params) {
  return _bigint(ZodBigInt, params);
}
var ZodBigIntFormat = /* @__PURE__ */ $constructor("ZodBigIntFormat", (inst, def) => {
  $ZodBigIntFormat.init(inst, def);
  ZodBigInt.init(inst, def);
});
function int64(params) {
  return _int64(ZodBigIntFormat, params);
}
function uint64(params) {
  return _uint64(ZodBigIntFormat, params);
}
var ZodSymbol = /* @__PURE__ */ $constructor("ZodSymbol", (inst, def) => {
  $ZodSymbol.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => symbolProcessor(inst, ctx, json2, params);
});
function symbol(params) {
  return _symbol(ZodSymbol, params);
}
var ZodUndefined = /* @__PURE__ */ $constructor("ZodUndefined", (inst, def) => {
  $ZodUndefined.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => undefinedProcessor(inst, ctx, json2, params);
});
function _undefined3(params) {
  return _undefined2(ZodUndefined, params);
}
var ZodNull = /* @__PURE__ */ $constructor("ZodNull", (inst, def) => {
  $ZodNull.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => nullProcessor(inst, ctx, json2, params);
});
function _null3(params) {
  return _null2(ZodNull, params);
}
var ZodAny = /* @__PURE__ */ $constructor("ZodAny", (inst, def) => {
  $ZodAny.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => anyProcessor(inst, ctx, json2, params);
});
function any() {
  return _any(ZodAny);
}
var ZodUnknown = /* @__PURE__ */ $constructor("ZodUnknown", (inst, def) => {
  $ZodUnknown.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => unknownProcessor(inst, ctx, json2, params);
});
function unknown() {
  return _unknown(ZodUnknown);
}
var ZodNever = /* @__PURE__ */ $constructor("ZodNever", (inst, def) => {
  $ZodNever.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => neverProcessor(inst, ctx, json2, params);
});
function never(params) {
  return _never(ZodNever, params);
}
var ZodVoid = /* @__PURE__ */ $constructor("ZodVoid", (inst, def) => {
  $ZodVoid.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => voidProcessor(inst, ctx, json2, params);
});
function _void2(params) {
  return _void(ZodVoid, params);
}
var ZodDate = /* @__PURE__ */ $constructor("ZodDate", (inst, def) => {
  $ZodDate.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => dateProcessor(inst, ctx, json2, params);
  inst.min = (value, params) => inst.check(_gte(value, params));
  inst.max = (value, params) => inst.check(_lte(value, params));
  const c = inst._zod.bag;
  inst.minDate = c.minimum ? new Date(c.minimum) : null;
  inst.maxDate = c.maximum ? new Date(c.maximum) : null;
});
function date3(params) {
  return _date(ZodDate, params);
}
var ZodArray = /* @__PURE__ */ $constructor("ZodArray", (inst, def) => {
  $ZodArray.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => arrayProcessor(inst, ctx, json2, params);
  inst.element = def.element;
  _installLazyMethods(inst, "ZodArray", {
    min(n, params) {
      return this.check(_minLength(n, params));
    },
    nonempty(params) {
      return this.check(_minLength(1, params));
    },
    max(n, params) {
      return this.check(_maxLength(n, params));
    },
    length(n, params) {
      return this.check(_length(n, params));
    },
    unwrap() {
      return this.element;
    }
  });
});
function array(element, params) {
  return _array(ZodArray, element, params);
}
function keyof(schema) {
  const shape = schema._zod.def.shape;
  return _enum(Object.keys(shape));
}
var ZodObject = /* @__PURE__ */ $constructor("ZodObject", (inst, def) => {
  $ZodObjectJIT.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => objectProcessor(inst, ctx, json2, params);
  defineLazy(inst, "shape", () => {
    return def.shape;
  });
  _installLazyMethods(inst, "ZodObject", {
    keyof() {
      return _enum(Object.keys(this._zod.def.shape));
    },
    catchall(catchall) {
      return this.clone({ ...this._zod.def, catchall });
    },
    passthrough() {
      return this.clone({ ...this._zod.def, catchall: unknown() });
    },
    loose() {
      return this.clone({ ...this._zod.def, catchall: unknown() });
    },
    strict() {
      return this.clone({ ...this._zod.def, catchall: never() });
    },
    strip() {
      return this.clone({ ...this._zod.def, catchall: undefined });
    },
    extend(incoming) {
      return extend(this, incoming);
    },
    safeExtend(incoming) {
      return safeExtend(this, incoming);
    },
    merge(other) {
      return merge(this, other);
    },
    pick(mask) {
      return pick(this, mask);
    },
    omit(mask) {
      return omit(this, mask);
    },
    partial(...args) {
      return partial(ZodOptional, this, args[0]);
    },
    required(...args) {
      return required(ZodNonOptional, this, args[0]);
    }
  });
});
function object(shape, params) {
  const def = {
    type: "object",
    shape: shape ?? {},
    ...normalizeParams(params)
  };
  return new ZodObject(def);
}
function strictObject(shape, params) {
  return new ZodObject({
    type: "object",
    shape,
    catchall: never(),
    ...normalizeParams(params)
  });
}
function looseObject(shape, params) {
  return new ZodObject({
    type: "object",
    shape,
    catchall: unknown(),
    ...normalizeParams(params)
  });
}
var ZodUnion = /* @__PURE__ */ $constructor("ZodUnion", (inst, def) => {
  $ZodUnion.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => unionProcessor(inst, ctx, json2, params);
  inst.options = def.options;
});
function union(options, params) {
  return new ZodUnion({
    type: "union",
    options,
    ...normalizeParams(params)
  });
}
var ZodXor = /* @__PURE__ */ $constructor("ZodXor", (inst, def) => {
  ZodUnion.init(inst, def);
  $ZodXor.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => unionProcessor(inst, ctx, json2, params);
  inst.options = def.options;
});
function xor(options, params) {
  return new ZodXor({
    type: "union",
    options,
    inclusive: false,
    ...normalizeParams(params)
  });
}
var ZodDiscriminatedUnion = /* @__PURE__ */ $constructor("ZodDiscriminatedUnion", (inst, def) => {
  ZodUnion.init(inst, def);
  $ZodDiscriminatedUnion.init(inst, def);
});
function discriminatedUnion(discriminator, options, params) {
  return new ZodDiscriminatedUnion({
    type: "union",
    options,
    discriminator,
    ...normalizeParams(params)
  });
}
var ZodIntersection = /* @__PURE__ */ $constructor("ZodIntersection", (inst, def) => {
  $ZodIntersection.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => intersectionProcessor(inst, ctx, json2, params);
});
function intersection(left, right) {
  return new ZodIntersection({
    type: "intersection",
    left,
    right
  });
}
var ZodTuple = /* @__PURE__ */ $constructor("ZodTuple", (inst, def) => {
  $ZodTuple.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => tupleProcessor(inst, ctx, json2, params);
  inst.rest = (rest) => inst.clone({
    ...inst._zod.def,
    rest
  });
});
function tuple(items, _paramsOrRest, _params) {
  const hasRest = _paramsOrRest instanceof $ZodType;
  const params = hasRest ? _params : _paramsOrRest;
  const rest = hasRest ? _paramsOrRest : null;
  return new ZodTuple({
    type: "tuple",
    items,
    rest,
    ...normalizeParams(params)
  });
}
var ZodRecord = /* @__PURE__ */ $constructor("ZodRecord", (inst, def) => {
  $ZodRecord.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => recordProcessor(inst, ctx, json2, params);
  inst.keyType = def.keyType;
  inst.valueType = def.valueType;
});
function record(keyType, valueType, params) {
  if (!valueType || !valueType._zod) {
    return new ZodRecord({
      type: "record",
      keyType: string2(),
      valueType: keyType,
      ...normalizeParams(valueType)
    });
  }
  return new ZodRecord({
    type: "record",
    keyType,
    valueType,
    ...normalizeParams(params)
  });
}
function partialRecord(keyType, valueType, params) {
  const k = clone(keyType);
  k._zod.values = undefined;
  return new ZodRecord({
    type: "record",
    keyType: k,
    valueType,
    ...normalizeParams(params)
  });
}
function looseRecord(keyType, valueType, params) {
  return new ZodRecord({
    type: "record",
    keyType,
    valueType,
    mode: "loose",
    ...normalizeParams(params)
  });
}
var ZodMap = /* @__PURE__ */ $constructor("ZodMap", (inst, def) => {
  $ZodMap.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => mapProcessor(inst, ctx, json2, params);
  inst.keyType = def.keyType;
  inst.valueType = def.valueType;
  inst.min = (...args) => inst.check(_minSize(...args));
  inst.nonempty = (params) => inst.check(_minSize(1, params));
  inst.max = (...args) => inst.check(_maxSize(...args));
  inst.size = (...args) => inst.check(_size(...args));
});
function map(keyType, valueType, params) {
  return new ZodMap({
    type: "map",
    keyType,
    valueType,
    ...normalizeParams(params)
  });
}
var ZodSet = /* @__PURE__ */ $constructor("ZodSet", (inst, def) => {
  $ZodSet.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => setProcessor(inst, ctx, json2, params);
  inst.min = (...args) => inst.check(_minSize(...args));
  inst.nonempty = (params) => inst.check(_minSize(1, params));
  inst.max = (...args) => inst.check(_maxSize(...args));
  inst.size = (...args) => inst.check(_size(...args));
});
function set(valueType, params) {
  return new ZodSet({
    type: "set",
    valueType,
    ...normalizeParams(params)
  });
}
var ZodEnum = /* @__PURE__ */ $constructor("ZodEnum", (inst, def) => {
  $ZodEnum.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => enumProcessor(inst, ctx, json2, params);
  inst.enum = def.entries;
  inst.options = Object.values(def.entries);
  const keys = new Set(Object.keys(def.entries));
  inst.extract = (values, params) => {
    const newEntries = {};
    for (const value of values) {
      if (keys.has(value)) {
        newEntries[value] = def.entries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...normalizeParams(params),
      entries: newEntries
    });
  };
  inst.exclude = (values, params) => {
    const newEntries = { ...def.entries };
    for (const value of values) {
      if (keys.has(value)) {
        delete newEntries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...normalizeParams(params),
      entries: newEntries
    });
  };
});
function _enum(values, params) {
  const entries = Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values;
  return new ZodEnum({
    type: "enum",
    entries,
    ...normalizeParams(params)
  });
}
function nativeEnum(entries, params) {
  return new ZodEnum({
    type: "enum",
    entries,
    ...normalizeParams(params)
  });
}
var ZodLiteral = /* @__PURE__ */ $constructor("ZodLiteral", (inst, def) => {
  $ZodLiteral.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => literalProcessor(inst, ctx, json2, params);
  inst.values = new Set(def.values);
  Object.defineProperty(inst, "value", {
    get() {
      if (def.values.length > 1) {
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      }
      return def.values[0];
    }
  });
});
function literal(value, params) {
  return new ZodLiteral({
    type: "literal",
    values: Array.isArray(value) ? value : [value],
    ...normalizeParams(params)
  });
}
var ZodFile = /* @__PURE__ */ $constructor("ZodFile", (inst, def) => {
  $ZodFile.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => fileProcessor(inst, ctx, json2, params);
  inst.min = (size, params) => inst.check(_minSize(size, params));
  inst.max = (size, params) => inst.check(_maxSize(size, params));
  inst.mime = (types, params) => inst.check(_mime(Array.isArray(types) ? types : [types], params));
});
function file(params) {
  return _file(ZodFile, params);
}
var ZodTransform = /* @__PURE__ */ $constructor("ZodTransform", (inst, def) => {
  $ZodTransform.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => transformProcessor(inst, ctx, json2, params);
  inst._zod.parse = (payload, _ctx) => {
    if (_ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(issue(issue2, payload.value, def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        _issue.input ?? (_issue.input = payload.value);
        _issue.inst ?? (_issue.inst = inst);
        payload.issues.push(issue(_issue));
      }
    };
    const output = def.transform(payload.value, payload);
    if (output instanceof Promise) {
      return output.then((output) => {
        payload.value = output;
        payload.fallback = true;
        return payload;
      });
    }
    payload.value = output;
    payload.fallback = true;
    return payload;
  };
});
function transform(fn) {
  return new ZodTransform({
    type: "transform",
    transform: fn
  });
}
var ZodOptional = /* @__PURE__ */ $constructor("ZodOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => optionalProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function optional(innerType) {
  return new ZodOptional({
    type: "optional",
    innerType
  });
}
var ZodExactOptional = /* @__PURE__ */ $constructor("ZodExactOptional", (inst, def) => {
  $ZodExactOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => optionalProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function exactOptional(innerType) {
  return new ZodExactOptional({
    type: "optional",
    innerType
  });
}
var ZodNullable = /* @__PURE__ */ $constructor("ZodNullable", (inst, def) => {
  $ZodNullable.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => nullableProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nullable(innerType) {
  return new ZodNullable({
    type: "nullable",
    innerType
  });
}
function nullish2(innerType) {
  return optional(nullable(innerType));
}
var ZodDefault = /* @__PURE__ */ $constructor("ZodDefault", (inst, def) => {
  $ZodDefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => defaultProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeDefault = inst.unwrap;
});
function _default(innerType, defaultValue) {
  return new ZodDefault({
    type: "default",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
    }
  });
}
var ZodPrefault = /* @__PURE__ */ $constructor("ZodPrefault", (inst, def) => {
  $ZodPrefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => prefaultProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function prefault(innerType, defaultValue) {
  return new ZodPrefault({
    type: "prefault",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
    }
  });
}
var ZodNonOptional = /* @__PURE__ */ $constructor("ZodNonOptional", (inst, def) => {
  $ZodNonOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => nonoptionalProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nonoptional(innerType, params) {
  return new ZodNonOptional({
    type: "nonoptional",
    innerType,
    ...normalizeParams(params)
  });
}
var ZodSuccess = /* @__PURE__ */ $constructor("ZodSuccess", (inst, def) => {
  $ZodSuccess.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => successProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function success(innerType) {
  return new ZodSuccess({
    type: "success",
    innerType
  });
}
var ZodCatch = /* @__PURE__ */ $constructor("ZodCatch", (inst, def) => {
  $ZodCatch.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => catchProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeCatch = inst.unwrap;
});
function _catch(innerType, catchValue) {
  return new ZodCatch({
    type: "catch",
    innerType,
    catchValue: typeof catchValue === "function" ? catchValue : () => catchValue
  });
}
var ZodNaN = /* @__PURE__ */ $constructor("ZodNaN", (inst, def) => {
  $ZodNaN.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => nanProcessor(inst, ctx, json2, params);
});
function nan(params) {
  return _nan(ZodNaN, params);
}
var ZodPipe = /* @__PURE__ */ $constructor("ZodPipe", (inst, def) => {
  $ZodPipe.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => pipeProcessor(inst, ctx, json2, params);
  inst.in = def.in;
  inst.out = def.out;
});
function pipe(in_, out) {
  return new ZodPipe({
    type: "pipe",
    in: in_,
    out
  });
}
var ZodCodec = /* @__PURE__ */ $constructor("ZodCodec", (inst, def) => {
  ZodPipe.init(inst, def);
  $ZodCodec.init(inst, def);
});
function codec(in_, out, params) {
  return new ZodCodec({
    type: "pipe",
    in: in_,
    out,
    transform: params.decode,
    reverseTransform: params.encode
  });
}
function invertCodec(codec2) {
  const def = codec2._zod.def;
  return new ZodCodec({
    type: "pipe",
    in: def.out,
    out: def.in,
    transform: def.reverseTransform,
    reverseTransform: def.transform
  });
}
var ZodPreprocess = /* @__PURE__ */ $constructor("ZodPreprocess", (inst, def) => {
  ZodPipe.init(inst, def);
  $ZodPreprocess.init(inst, def);
});
var ZodReadonly = /* @__PURE__ */ $constructor("ZodReadonly", (inst, def) => {
  $ZodReadonly.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => readonlyProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function readonly(innerType) {
  return new ZodReadonly({
    type: "readonly",
    innerType
  });
}
var ZodTemplateLiteral = /* @__PURE__ */ $constructor("ZodTemplateLiteral", (inst, def) => {
  $ZodTemplateLiteral.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => templateLiteralProcessor(inst, ctx, json2, params);
});
function templateLiteral(parts, params) {
  return new ZodTemplateLiteral({
    type: "template_literal",
    parts,
    ...normalizeParams(params)
  });
}
var ZodLazy = /* @__PURE__ */ $constructor("ZodLazy", (inst, def) => {
  $ZodLazy.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => lazyProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.getter();
});
function lazy(getter) {
  return new ZodLazy({
    type: "lazy",
    getter
  });
}
var ZodPromise = /* @__PURE__ */ $constructor("ZodPromise", (inst, def) => {
  $ZodPromise.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => promiseProcessor(inst, ctx, json2, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function promise(innerType) {
  return new ZodPromise({
    type: "promise",
    innerType
  });
}
var ZodFunction = /* @__PURE__ */ $constructor("ZodFunction", (inst, def) => {
  $ZodFunction.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => functionProcessor(inst, ctx, json2, params);
});
function _function(params) {
  return new ZodFunction({
    type: "function",
    input: Array.isArray(params?.input) ? tuple(params?.input) : params?.input ?? array(unknown()),
    output: params?.output ?? unknown()
  });
}
var ZodCustom = /* @__PURE__ */ $constructor("ZodCustom", (inst, def) => {
  $ZodCustom.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json2, params) => customProcessor(inst, ctx, json2, params);
});
function check(fn) {
  const ch = new $ZodCheck({
    check: "custom"
  });
  ch._zod.check = fn;
  return ch;
}
function custom(fn, _params) {
  return _custom(ZodCustom, fn ?? (() => true), _params);
}
function refine(fn, _params = {}) {
  return _refine(ZodCustom, fn, _params);
}
function superRefine(fn, params) {
  return _superRefine(fn, params);
}
var describe2 = describe;
var meta2 = meta;
function _instanceof(cls, params = {}) {
  const inst = new ZodCustom({
    type: "custom",
    check: "custom",
    fn: (data) => data instanceof cls,
    abort: true,
    ...normalizeParams(params)
  });
  inst._zod.bag.Class = cls;
  inst._zod.check = (payload) => {
    if (!(payload.value instanceof cls)) {
      payload.issues.push({
        code: "invalid_type",
        expected: cls.name,
        input: payload.value,
        inst,
        path: [...inst._zod.def.path ?? []]
      });
    }
  };
  return inst;
}
var stringbool = (...args) => _stringbool({
  Codec: ZodCodec,
  Boolean: ZodBoolean,
  String: ZodString
}, ...args);
function json(params) {
  const jsonSchema = lazy(() => {
    return union([string2(params), number2(), boolean2(), _null3(), array(jsonSchema), record(string2(), jsonSchema)]);
  });
  return jsonSchema;
}
function preprocess(fn, schema) {
  return new ZodPreprocess({
    type: "pipe",
    in: transform(fn),
    out: schema
  });
}
// ../../../../ts-spaces/gao-ji-dong-di-yi-ren-cheng-she-ji/node_modules/zod/v4/classic/compat.js
var ZodFirstPartyTypeKind;
(function(ZodFirstPartyTypeKind) {})(ZodFirstPartyTypeKind || (ZodFirstPartyTypeKind = {}));
// ../../../../ts-spaces/gao-ji-dong-di-yi-ren-cheng-she-ji/node_modules/zod/v4/classic/from-json-schema.js
var z = {
  ...exports_schemas2,
  ...exports_checks2,
  iso: exports_iso
};

// ../../../../ts-spaces/gao-ji-dong-di-yi-ren-cheng-she-ji/node_modules/zod/v4/classic/external.js
config(en_default());
// shim-sdk.ts
function defineAction(cfg) {
  return cfg;
}

// shim-drizzle.ts
var eqVal = (a, b) => a instanceof Date || b instanceof Date ? new Date(a).getTime() === new Date(b).getTime() : a === b;
function eq(col, val) {
  const pred = (row) => eqVal(row[col.__col], val);
  pred.__eqCol = col.__col;
  pred.__eqVal = val;
  return pred;
}
function inArray(col, vals) {
  const set = new Set(vals);
  const pred = (row) => set.has(row[col.__col]);
  return pred;
}
function lt(col, val) {
  const pred = (row) => {
    const a = row[col.__col];
    const av = a instanceof Date ? a.getTime() : a;
    const bv = val instanceof Date ? val.getTime() : val;
    return av < bv;
  };
  return pred;
}
function and(...preds) {
  const pred = (row) => preds.every((p) => p(row));
  pred.__preds = preds;
  return pred;
}
function asc(col) {
  return { __asc: col.__col };
}
function desc(col) {
  return { __desc: col.__col };
}

// ../../../../ts-spaces/gao-ji-dong-di-yi-ren-cheng-she-ji/server/src/match-config.ts
var MAP_IDS = [
  "core-pit",
  "subway-vault",
  "neon-forge",
  "frost-port",
  "dune-depot",
  "sky-ring",
  "aurora-lab",
  "rift-fortress",
  "dustbowl-town",
  "jungle-temple",
  "neon-rooftop",
  "crystal-cavern",
  "boss-colosseum"
];
var MODE_IDS = ["1v1", "2v2", "3v3", "ffa7", "boss"];
var MAPS = [
  {
    id: "core-pit",
    name: "熔核決鬥坑",
    code: "CORE PIT",
    desc: "狹長決鬥坑：南北出生，中央熔核塔、四角高台與錯層路線逼你搶高點正面交火。",
    width: 40,
    depth: 52,
    spawnAxis: "z",
    spawnSpread: 9,
    accent: 16738816,
    accentCss: "#ff7a1a",
    secondaryCss: "#ffd166",
    pace: "極快節奏",
    introStyle: "duel",
    introLine: "熔核在腳下咆哮——先搶高點的人，先活下來。"
  },
  {
    id: "subway-vault",
    name: "地下機房",
    code: "SUBWAY VAULT",
    desc: "大小機房包圍中央月台，環形走廊繞後、機房屋頂高台，門口交火與投擲物封門最有效。",
    width: 56,
    depth: 64,
    spawnSpread: 11,
    accent: 3003583,
    accentCss: "#2dd4bf",
    secondaryCss: "#facc15",
    pace: "房間攻防",
    introStyle: "sweep",
    introLine: "月台燈火通明，每一扇門後都可能有人。"
  },
  {
    id: "neon-forge",
    name: "霓虹鍛造廠",
    code: "NEON FORGE",
    desc: "寬幅鍛造廠：中央熔爐尖塔、南北雙跨橋，四象限掩體完全不同，攻守路線最均衡。",
    width: 76,
    depth: 60,
    spawnSpread: 10,
    accent: 2282478,
    accentCss: "#22d3ee",
    secondaryCss: "#ff8a2a",
    pace: "均衡混戰",
    introStyle: "orbit",
    introLine: "熔爐點火，鍛造廠的夜班正式開始。"
  },
  {
    id: "frost-port",
    name: "霜港貨櫃場",
    code: "FROST PORT",
    desc: "超長貨櫃場南北出生：貨櫃牆 S 形繞行、雙跨橋分段交火，伏擊與繞後最吃香。",
    width: 52,
    depth: 92,
    spawnAxis: "z",
    spawnSpread: 8,
    spawnInset: 6,
    accent: 8246268,
    accentCss: "#7dd3fc",
    secondaryCss: "#a3e635",
    pace: "巷道伏擊",
    introStyle: "sweep",
    introLine: "霜霧裡的貨櫃巷，腳步聲比子彈先到。"
  },
  {
    id: "dune-depot",
    name: "沙暴倉庫群",
    code: "DUNE DEPOT",
    desc: "東西向倉庫街：中央高架路、兩側倉庫巷與四角瞭望台，清房、架槍與高低差壓制。",
    width: 88,
    depth: 52,
    spawnSpread: 9,
    accent: 16096779,
    accentCss: "#f59e0b",
    secondaryCss: "#38bdf8",
    pace: "清房推進",
    introStyle: "duel",
    introLine: "沙塵壓境，倉庫街只容一隊人走出去。"
  },
  {
    id: "sky-ring",
    name: "天穹環廊",
    code: "SKY RING",
    desc: "外環高廊包圍中央低地，四角浮島與南北橋搶點，長射線和高機動轉點最吃香。",
    width: 92,
    depth: 48,
    spawnSpread: 8,
    accent: 12616956,
    accentCss: "#c084fc",
    secondaryCss: "#22d3ee",
    pace: "長射線",
    introStyle: "drop",
    introLine: "雲端環廊之上，墜落也是一種路線。"
  },
  {
    id: "aurora-lab",
    name: "極光研究所",
    code: "AURORA LAB",
    desc: "同心方牆迷宮包圍中央反應爐，外環高台俯瞰走廊，近戰、閃光與冰凍彈都能扭轉戰局。",
    width: 64,
    depth: 64,
    spawnSpread: 10,
    accent: 3462041,
    accentCss: "#34d399",
    secondaryCss: "#c084fc",
    pace: "走廊混戰",
    introStyle: "orbit",
    introLine: "極光下的反應爐，正在等第一聲槍響。"
  },
  {
    id: "rift-fortress",
    name: "裂谷要塞",
    code: "RIFT FORTRESS",
    desc: "最大的要塞戰場：中央堡壘、護城低牆與四個不同街區，適合完整隊伍拉鋸。",
    width: 100,
    depth: 84,
    spawnSpread: 12,
    accent: 10741301,
    accentCss: "#a3e635",
    secondaryCss: "#ff6a00",
    pace: "大型拉鋸",
    introStyle: "sweep",
    introLine: "要塞大門敞開，攻方與守方同時進場。"
  },
  {
    id: "dustbowl-town",
    name: "烈日鎮",
    code: "DUSTBOWL",
    desc: "西部牛仔小鎮：中央大街兩側酒館、銀行與旅館，屋頂與門廊架槍，風滾草捲過決鬥街口，水塔俯瞰全鎮。",
    width: 88,
    depth: 60,
    spawnSpread: 10,
    accent: 16756768,
    accentCss: "#ffb020",
    secondaryCss: "#38bdf8",
    pace: "西部對決",
    introStyle: "duel",
    introLine: "正午的烈日鎮，大街兩端同時走出槍手。"
  },
  {
    id: "jungle-temple",
    name: "雨林神殿",
    code: "VERDANT RUIN",
    desc: "最大的雨林遺跡：中央階梯金字塔、四角神殿密室與藤蔓石橋，樹冠陰影裡伏擊，登頂者俯瞰全場。",
    width: 96,
    depth: 76,
    spawnSpread: 11,
    accent: 4906624,
    accentCss: "#4ade80",
    secondaryCss: "#facc15",
    pace: "遺跡伏擊",
    introStyle: "sweep",
    introLine: "藤蔓吞沒的神殿，寶藏與埋伏在同一條石階上。"
  },
  {
    id: "neon-rooftop",
    name: "霓虹屋頂",
    code: "NEON ROOFTOP",
    desc: "最小的垂直戰場：四棟大樓屋頂以跳板與橋相連，霓虹招牌與天線之間跳躍交火，掉下去就是死路。",
    width: 52,
    depth: 52,
    spawnSpread: 9,
    accent: 16020150,
    accentCss: "#f472b6",
    secondaryCss: "#22d3ee",
    pace: "屋頂跳躍",
    introStyle: "drop",
    introLine: "霓虹雨夜，屋頂之間只有一躍的距離。"
  },
  {
    id: "crystal-cavern",
    name: "水晶洞窟",
    code: "CRYSTAL DEEP",
    desc: "南北出生深入地底：發光水晶簇與鐘乳石柱分割洞廳，中央水晶台與環形岩壁走廊，近戰與投擲物稱王。",
    width: 68,
    depth: 84,
    spawnAxis: "z",
    spawnSpread: 9,
    spawnInset: 6,
    accent: 8490232,
    accentCss: "#818cf8",
    secondaryCss: "#67e8f9",
    pace: "洞窟混戰",
    introStyle: "rise",
    introLine: "地底水晶亮起的那一刻，洞窟醒了。"
  },
  {
    id: "boss-colosseum",
    name: "狂暴巨獸競技場",
    code: "BERSERK COLOSSEUM",
    desc: "超狂暴機器人來襲專屬的超級大地圖：中央抽選廣場、四座要塞高台與外圍街區，給巨型 Boss 和獵人小隊拉開打。",
    width: 168,
    depth: 168,
    accent: 16722458,
    accentCss: "#ff3b2f",
    secondaryCss: "#ffb020",
    pace: "巨獸決戰",
    introStyle: "orbit",
    introLine: "聚光燈掃過全場——今晚有人會變成怪物。"
  }
];
var MODES = [
  {
    id: "1v1",
    label: "1 VS 1 決鬥",
    shortLabel: "1v1",
    desc: "五場三勝 · 一命制，死一次換下一場",
    totalPlayers: 2,
    teamSize: 1,
    targetKills: 1,
    matchSeconds: 90,
    seriesWins: 3
  },
  {
    id: "2v2",
    label: "2 VS 2 雙人小隊",
    shortLabel: "2v2",
    desc: "五場三勝 · 一命制，全隊倒下換下一場",
    totalPlayers: 4,
    teamSize: 2,
    targetKills: 2,
    matchSeconds: 120,
    seriesWins: 3
  },
  {
    id: "3v3",
    label: "3 VS 3 三人小隊",
    shortLabel: "3v3",
    desc: "五場三勝 · 一命制，全隊倒下換下一場",
    totalPlayers: 6,
    teamSize: 3,
    targetKills: 3,
    matchSeconds: 150,
    seriesWins: 3
  },
  {
    id: "ffa7",
    label: "7 人大亂鬥",
    shortLabel: "7P 大亂鬥",
    desc: "所有人互為敵人，先拿 15 殺",
    totalPlayers: 7,
    teamSize: 0,
    targetKills: 15,
    matchSeconds: 360,
    seriesWins: 0
  },
  {
    id: "boss",
    label: "超狂暴機器人來襲",
    shortLabel: "狂暴機器人",
    desc: "4–8 人 · 一人一條命 · 聚光燈抽 1 人變身高速巨型 Boss，500 護盾先擋傷害，破盾觸發對手護盾崩潰 3 秒受 4 倍傷害，崩潰結束後再 5 秒護盾恢復，血量低於 500 狂暴加速、濺射攻擊並發射飛彈，攻擊附帶周圍 360° 衝擊波",
    totalPlayers: 8,
    teamSize: 0,
    targetKills: 1,
    matchSeconds: 300,
    seriesWins: 0,
    kind: "boss"
  }
];
function isBossMode(mode) {
  return mode.kind === "boss";
}
var BOSS_MIN_PLAYERS = 4;
var BOSS_MAX_PLAYERS = 8;
var BOSS_DEFAULT_PLAYERS = 6;
var BOSS_MAP_ID = "boss-colosseum";
var PLAYER_MAX_HP = 200;
var BOSS_SHIELD = 500;
var BOSS_BROKEN_DAMAGE_MULT = 2;
var BOSS_BROKEN_FORM_SECONDS = 3;
var BOSS_BROKEN_FORM_DAMAGE_MULT = 4;
var BOSS_SHIELD_RESTORE_DELAY_SECONDS = 5;
var BOSS_ENRAGE_HP = 500;
var BOSS_MISSILE_MIN = 6;
var BOSS_MISSILE_MAX = 7;
function applyBossShieldDamage(hp, shield, dmg, opts) {
  const raw = Math.max(0, dmg);
  const shieldBefore = Math.max(0, shield);
  const absorbed = Math.min(shieldBefore, raw);
  const overflow = raw - absorbed;
  const mult = shieldBefore > 0 ? BOSS_BROKEN_DAMAGE_MULT : opts?.brokenForm ? BOSS_BROKEN_FORM_DAMAGE_MULT : BOSS_BROKEN_DAMAGE_MULT;
  const hpDamage = overflow * mult;
  return {
    hp: Math.max(0, hp - hpDamage),
    shield: shieldBefore - absorbed,
    shieldDamage: absorbed,
    hpDamage,
    brokeShield: shieldBefore > 0 && shieldBefore - absorbed <= 0
  };
}
var BOSS_SPOTLIGHT_SECONDS = 3.4;
var BOSS_TRANSFORM_SECONDS = 5.9;
var BOSS_INTRO_SECONDS = BOSS_SPOTLIGHT_SECONDS + BOSS_TRANSFORM_SECONDS;
function clampBossPlayerCount(n) {
  if (!n || !Number.isFinite(n))
    return BOSS_DEFAULT_PLAYERS;
  return Math.max(BOSS_MIN_PLAYERS, Math.min(BOSS_MAX_PLAYERS, Math.round(n)));
}
function bossHpForPlayers(playerCount) {
  return clampBossPlayerCount(playerCount) * 500;
}
function modeCapacity(mode, bossPlayerCount) {
  return isBossMode(mode) ? clampBossPlayerCount(bossPlayerCount) : mode.totalPlayers;
}
function seriesRounds(mode) {
  return mode.seriesWins > 0 ? mode.seriesWins * 2 - 1 : 0;
}
var PREP_SECONDS = 4;
var OPENING_SECONDS = 6.8;
var DEATH_ANIMATION_SECONDS = 2.6;
var DEATH_REPLAY_SECONDS = 6.5;
var DEATH_CINEMATIC_SECONDS = DEATH_ANIMATION_SECONDS + DEATH_REPLAY_SECONDS;
function mapById(id) {
  return MAPS.find((m) => m.id === id) ?? MAPS.find((m) => m.id === "neon-forge");
}
function modeById(id) {
  return MODES.find((m) => m.id === id) ?? MODES[3];
}
function yawTowardCenter(x, z) {
  return Math.atan2(x, z);
}
function spawnFor(map, mode, team, slot, playerCount) {
  const halfW = map.width / 2;
  const halfD = map.depth / 2;
  if (isBossMode(mode)) {
    const ringRadius = Math.min(halfW, halfD) * 0.19;
    const angle = slot / clampBossPlayerCount(playerCount) * Math.PI * 2 - Math.PI / 2;
    const x = Math.cos(angle) * ringRadius;
    const z = Math.sin(angle) * ringRadius;
    return [x, 0, z, yawTowardCenter(x, z)];
  }
  if (mode.teamSize > 0) {
    const side = team === 1 ? 1 : -1;
    const axis = map.spawnAxis ?? "x";
    const inset = map.spawnInset ?? 5;
    const spreadCap = map.spawnSpread ?? 12;
    const spread = Math.min((axis === "x" ? halfD : halfW) * 0.42, spreadCap);
    const offsets = mode.teamSize === 1 ? [0] : mode.teamSize === 2 ? [-spread * 0.55, spread * 0.55] : [-spread, 0, spread];
    const off = offsets[Math.max(0, Math.min(offsets.length - 1, slot))] ?? 0;
    if (axis === "z") {
      return [off, 0, side * (halfD - inset), side < 0 ? Math.PI : 0];
    }
    return [side * (halfW - inset), 0, off, side < 0 ? -Math.PI / 2 : Math.PI / 2];
  }
  const ffaPoints = {
    "core-pit": [
      [0.7, 0.78],
      [-0.7, -0.78],
      [-0.7, 0.78],
      [0.7, -0.78],
      [0.62, 0],
      [-0.62, 0],
      [0, 0.85],
      [0, -0.85]
    ],
    "subway-vault": [
      [0.82, 0],
      [-0.82, 0],
      [0, 0.84],
      [0, -0.84],
      [0.3, 0.44],
      [-0.3, -0.44],
      [-0.3, 0.44],
      [0.3, -0.44]
    ],
    "neon-forge": [
      [0.87, 0.55],
      [-0.87, -0.55],
      [-0.87, 0.55],
      [0.87, -0.55],
      [0, 0.87],
      [0, -0.87],
      [0.55, -0.87],
      [-0.55, 0.87]
    ],
    "frost-port": [
      [0.75, 0.87],
      [-0.75, -0.87],
      [-0.75, 0.87],
      [0.75, -0.87],
      [0, 0.87],
      [0, -0.87],
      [0.82, 0],
      [-0.82, 0]
    ],
    "dune-depot": [
      [0.89, 0.35],
      [-0.89, -0.35],
      [-0.89, 0.35],
      [0.89, -0.35],
      [0, 0.62],
      [0, -0.62],
      [0.45, -0.62],
      [-0.45, 0.62]
    ],
    "sky-ring": [
      [0.89, 0.33],
      [-0.89, -0.33],
      [-0.89, 0.33],
      [0.89, -0.33],
      [0, 0.42],
      [0, -0.42],
      [0.3, 0.42],
      [-0.3, -0.42]
    ],
    "aurora-lab": [
      [0.84, 0],
      [-0.84, 0],
      [0, 0.55],
      [0, -0.55],
      [0.84, 0.31],
      [-0.84, -0.31],
      [0.56, -0.38],
      [-0.56, 0.38]
    ],
    "rift-fortress": [
      [0.9, 0.57],
      [-0.9, -0.57],
      [-0.9, 0.29],
      [0.9, -0.29],
      [0, 0.86],
      [0, -0.86],
      [0.52, -0.86],
      [-0.52, 0.86]
    ],
    "dustbowl-town": [
      [0.9, 0],
      [-0.9, 0],
      [0.3, 0.18],
      [-0.3, -0.18],
      [-0.3, 0.18],
      [0.3, -0.18],
      [0.62, 0],
      [-0.62, 0]
    ],
    "jungle-temple": [
      [0.9, 0.4],
      [-0.9, -0.4],
      [-0.9, 0.4],
      [0.9, -0.4],
      [0, 0.88],
      [0, -0.88],
      [0.18, -0.88],
      [-0.18, 0.88]
    ],
    "neon-rooftop": [
      [0.8, 0.8],
      [-0.8, -0.8],
      [-0.8, 0.8],
      [0.8, -0.8],
      [0, 0.88],
      [0, -0.88],
      [-0.88, 0],
      [0.88, 0]
    ],
    "crystal-cavern": [
      [0.78, 0.88],
      [-0.78, -0.88],
      [-0.78, 0.88],
      [0.78, -0.88],
      [0, 0.88],
      [0, -0.88],
      [0.85, 0],
      [-0.85, 0]
    ],
    "boss-colosseum": [
      [0.9, 0.9],
      [-0.9, -0.9],
      [-0.9, 0.9],
      [0.9, -0.9],
      [0, 0.92],
      [0, -0.92],
      [-0.92, 0],
      [0.92, 0]
    ]
  };
  const points = ffaPoints[map.id];
  const frac = points[(slot % points.length + points.length) % points.length] ?? [0, 0];
  const px = frac[0] * halfW;
  const pz = frac[1] * halfD;
  return [px, 0, pz, yawTowardCenter(px, pz)];
}

// shim-sqlite.ts
function column() {
  const c = {
    __col: "",
    __default: undefined,
    __defaultFn: undefined,
    __auto: false,
    primaryKey(opts) {
      if (opts?.autoIncrement)
        c.__auto = true;
      return c;
    },
    notNull: () => c,
    unique: () => c,
    default(v) {
      c.__default = v;
      return c;
    },
    $defaultFn(fn) {
      c.__defaultFn = fn;
      return c;
    }
  };
  return c;
}
var integer2 = (_name, _opts) => column();
var real = (_name, _opts) => column();
var text = (_name, _opts) => column();
var index = (_name) => ({ on: (..._cols) => ({}) });
function sqliteTable(name, cols, _extra) {
  const t = { __table: name, __cols: cols };
  for (const [key, col] of Object.entries(cols)) {
    col.__col = key;
    t[key] = col;
  }
  return t;
}

// ../../../../ts-spaces/gao-ji-dong-di-yi-ren-cheng-she-ji/server/src/schema.ts
var rooms = sqliteTable("rooms", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  code: text("code").notNull().unique(),
  hostId: text("host_id").notNull(),
  status: text("status", { enum: ["lobby", "playing", "finished"] }).notNull().default("lobby"),
  targetKills: integer2("target_kills").notNull().default(15),
  mapId: text("map_id").notNull().default("neon-forge"),
  modeId: text("mode_id").notNull().default("ffa7"),
  visibility: text("visibility", { enum: ["private", "public"] }).notNull().default("private"),
  aiDifficulty: text("ai_difficulty", {
    enum: ["easy", "normal", "hard", "hell"]
  }).notNull().default("normal"),
  playerCount: integer2("player_count").notNull().default(0),
  bossId: text("boss_id").notNull().default(""),
  bossMaxHp: integer2("boss_max_hp").notNull().default(0),
  bossBrokenUntil: integer2("boss_broken_until", { mode: "timestamp_ms" }),
  bossBarrageAt: integer2("boss_barrage_at", { mode: "timestamp_ms" }),
  bossBarrageSeed: integer2("boss_barrage_seed").notNull().default(0),
  bossBarrageCount: integer2("boss_barrage_count").notNull().default(0),
  roundWins0: integer2("round_wins_0").notNull().default(0),
  roundWins1: integer2("round_wins_1").notNull().default(0),
  roundNumber: integer2("round_number").notNull().default(1),
  lastRoundWinner: integer2("last_round_winner").notNull().default(-1),
  transitionAt: integer2("transition_at", { mode: "timestamp_ms" }),
  transitionKind: text("transition_kind", { enum: ["", "nextRound", "finished"] }).notNull().default(""),
  lastKillerId: text("last_killer_id").notNull().default(""),
  lastVictimId: text("last_victim_id").notNull().default(""),
  lastKillWeapon: text("last_kill_weapon").notNull().default(""),
  lastKillHead: integer2("last_kill_head").notNull().default(0),
  lastKillDamage: integer2("last_kill_damage").notNull().default(0),
  lastDeathAt: integer2("last_death_at", { mode: "timestamp_ms" }),
  startedAt: integer2("started_at", { mode: "timestamp_ms" }),
  createdAt: integer2("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date),
  updatedAt: integer2("updated_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date)
}, (t) => [
  index("idx_rooms_status_visibility").on(t.status, t.visibility),
  index("idx_rooms_matchmaking").on(t.status, t.visibility, t.modeId, t.updatedAt),
  index("idx_rooms_updated_at").on(t.updatedAt)
]);
var roomPlayers = sqliteTable("room_players", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  roomCode: text("room_code").notNull(),
  playerId: text("player_id").notNull(),
  token: text("token").notNull().default(""),
  name: text("name").notNull(),
  weapon: text("weapon").notNull().default("ar"),
  skinId: text("skin_id").notNull().default(""),
  isBot: integer2("is_bot").notNull().default(0),
  team: integer2("team").notNull().default(-1),
  color: integer2("color").notNull().default(0),
  x: real("x").notNull().default(0),
  y: real("y").notNull().default(0),
  z: real("z").notNull().default(0),
  yaw: real("yaw").notNull().default(0),
  pitch: real("pitch").notNull().default(0),
  hp: integer2("hp").notNull().default(100),
  shield: integer2("shield").notNull().default(0),
  kills: integer2("kills").notNull().default(0),
  deaths: integer2("deaths").notNull().default(0),
  headshotKills: integer2("headshot_kills").notNull().default(0),
  meleeKills: integer2("melee_kills").notNull().default(0),
  roundKills: integer2("round_kills").notNull().default(0),
  roundDeaths: integer2("round_deaths").notNull().default(0),
  alive: integer2("alive").notNull().default(1),
  firing: integer2("firing").notNull().default(0),
  respawnAt: integer2("respawn_at", { mode: "timestamp_ms" }),
  updatedAt: integer2("updated_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date)
}, (t) => [
  index("idx_room_players_room_code").on(t.roomCode),
  index("idx_room_players_room_player").on(t.roomCode, t.playerId)
]);
var roomInvites = sqliteTable("room_invites", {
  id: integer2("id").primaryKey({ autoIncrement: true }),
  roomCode: text("room_code").notNull(),
  playerName: text("player_name").notNull(),
  nameKey: text("name_key").notNull(),
  createdAt: integer2("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date)
}, (t) => [index("idx_room_invites_room_code").on(t.roomCode)]);
var stats = sqliteTable("stats", {
  id: integer2("id").primaryKey(),
  matches: integer2("matches").notNull().default(0),
  wins: integer2("wins").notNull().default(0),
  kills: integer2("kills").notNull().default(0),
  deaths: integer2("deaths").notNull().default(0),
  bestKills: integer2("best_kills").notNull().default(0),
  updatedAt: integer2("updated_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date)
});
var accounts = sqliteTable("accounts", {
  id: text("id").primaryKey(),
  provider: text("provider", { enum: ["guest", "google"] }).notNull().default("guest"),
  providerSubject: text("provider_subject"),
  tokenHash: text("token_hash").notNull().default(""),
  tokenHashesJson: text("token_hashes_json").notNull().default("[]"),
  transferCodeHash: text("transfer_code_hash"),
  name: text("name").notNull().default("裂空者"),
  energy: integer2("energy").notNull().default(0),
  unlockedJson: text("unlocked_json").notNull().default("[]"),
  loadoutJson: text("loadout_json").notNull().default("{}"),
  skinsJson: text("skins_json").notNull().default("[]"),
  equippedSkinsJson: text("equipped_skins_json").notNull().default("{}"),
  dailyDate: text("daily_date").notNull().default(""),
  dailyProgressJson: text("daily_progress_json").notNull().default("{}"),
  dailyClaimedJson: text("daily_claimed_json").notNull().default("[]"),
  lastDrawId: text("last_draw_id").notNull().default(""),
  lastDrawJson: text("last_draw_json").notNull().default("{}"),
  matches: integer2("matches").notNull().default(0),
  wins: integer2("wins").notNull().default(0),
  kills: integer2("kills").notNull().default(0),
  deaths: integer2("deaths").notNull().default(0),
  bestKills: integer2("best_kills").notNull().default(0),
  targetBest: integer2("target_best").notNull().default(0),
  claimedTargetRunsJson: text("claimed_target_runs_json").notNull().default("[]"),
  createdAt: integer2("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date),
  updatedAt: integer2("updated_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date)
}, (t) => [index("idx_accounts_transfer_code_hash").on(t.transferCodeHash)]);

// ../../../../ts-spaces/gao-ji-dong-di-yi-ren-cheng-she-ji/server/src/gacha.ts
var GEM_CAP = 9999;
var GACHA_COST = 10;
var GACHA_TEN_COST = 100;
var TRAINING_KILL_DAILY_CAP = 15;
var SKIN_EQUIPMENT = [
  { id: "ar", slot: "primary", name: "脈衝步槍" },
  { id: "smg", slot: "primary", name: "蜂刺衝鋒槍" },
  { id: "shotgun", slot: "primary", name: "碎裂霰彈槍" },
  { id: "rail", slot: "primary", name: "磁軌狙擊槍" },
  { id: "lmg", slot: "primary", name: "鎮壓機槍" },
  { id: "dmr", slot: "primary", name: "裂痕射手步槍" },
  { id: "burst", slot: "primary", name: "三連脈衝步槍" },
  { id: "launcher", slot: "primary", name: "爆裂榴彈槍" },
  { id: "carbine", slot: "primary", name: "疾風卡賓槍" },
  { id: "minigun", slot: "primary", name: "旋轉機炮" },
  { id: "crossbow", slot: "primary", name: "獵手弩炮" },
  { id: "autoshot", slot: "primary", name: "自動霰彈槍" },
  { id: "plasma", slot: "primary", name: "電漿步槍" },
  { id: "boltgun", slot: "primary", name: "栓動狙擊槍" },
  { id: "scatter", slot: "primary", name: "離子散射槍" },
  { id: "rocket", slot: "primary", name: "火箭發射器" },
  { id: "pistol", slot: "secondary", name: "脈衝手槍" },
  { id: "revolver", slot: "secondary", name: "重炮左輪" },
  { id: "autopistol", slot: "secondary", name: "蜂群自動手槍" },
  { id: "sawed", slot: "secondary", name: "短管霰彈槍" },
  { id: "arc", slot: "secondary", name: "電弧連鎖手槍" },
  { id: "thumper", slot: "secondary", name: "榴彈手槍" },
  { id: "pdw", slot: "secondary", name: "微型衝鋒槍" },
  { id: "laser", slot: "secondary", name: "光束手槍" },
  { id: "burstpistol", slot: "secondary", name: "三連手槍" },
  { id: "needle", slot: "secondary", name: "針刺手槍" },
  { id: "netgun", slot: "secondary", name: "電網手槍" },
  { id: "handshot", slot: "secondary", name: "霰彈手槍" },
  { id: "blade", slot: "melee", name: "離子戰刃" },
  { id: "dagger", slot: "melee", name: "相位匕首" },
  { id: "baton", slot: "melee", name: "電擊棍" },
  { id: "hammer", slot: "melee", name: "破城重錘" },
  { id: "spear", slot: "melee", name: "裂空長槍" },
  { id: "axe", slot: "melee", name: "等離子戰斧" },
  { id: "twin", slot: "melee", name: "雙持短刃" },
  { id: "sawblade", slot: "melee", name: "鏈鋸戰劍" },
  { id: "saber", slot: "melee", name: "緋紅光劍" },
  { id: "frag", slot: "utility", name: "破片手雷" },
  { id: "incendiary", slot: "utility", name: "燃燒彈" },
  { id: "emp", slot: "utility", name: "電磁脈衝彈" },
  { id: "flash", slot: "utility", name: "閃光震撼彈" },
  { id: "cryo", slot: "utility", name: "冰凍彈" },
  { id: "cluster", slot: "utility", name: "集束炸彈" },
  { id: "shock", slot: "utility", name: "震波衝擊彈" },
  { id: "toxic", slot: "utility", name: "腐蝕毒氣彈" },
  { id: "gravity", slot: "utility", name: "重力奇點彈" },
  { id: "sticky", slot: "utility", name: "黏著爆破彈" }
];
var SKIN_EQUIPMENT_IDS = new Set(SKIN_EQUIPMENT.map((e) => e.id));
var SKIN_THEMES = [
  {
    id: "candy",
    name: "拐杖糖聖誕",
    motif: "紅白螺旋糖管＋彎鉤＋鈴鐺",
    desc: "槍身纏上紅白螺旋拐杖糖管，尾端彎成糖果鉤，還掛著金色鈴鐺與冬青葉",
    body: "#7a1220",
    secondary: "#f5ede0",
    accent: "#ff2438",
    glow: "#ffd97a",
    roughness: 0.32,
    metalness: 0.12
  },
  {
    id: "dragon",
    name: "龍焰君主",
    motif: "龍角＋背鰭尖刺＋龍尾",
    desc: "龍角從前端昂起，背脊一排火焰尖刺，尾端甩出龍尾鰭",
    body: "#3a0d08",
    secondary: "#6d1a0c",
    accent: "#ff6a00",
    glow: "#ffb020",
    roughness: 0.44,
    metalness: 0.4
  },
  {
    id: "pumpkin",
    name: "萬聖南瓜",
    motif: "南瓜頭＋藤蔓＋鬼臉光",
    desc: "圓滾滾的南瓜頭長在槍身上，藤蔓捲曲，鬼臉眼睛透出橘光",
    body: "#4a2408",
    secondary: "#8a4a10",
    accent: "#ff8a1e",
    glow: "#ffd23e",
    roughness: 0.58,
    metalness: 0.08
  },
  {
    id: "neon",
    name: "霓虹燈管",
    motif: "霓虹燈管＋招牌環",
    desc: "粉藍霓虹燈管沿著槍身兩側彎折發光，像雨夜街頭的招牌",
    body: "#15102e",
    secondary: "#2b1650",
    accent: "#f472b6",
    glow: "#22d3ee",
    roughness: 0.3,
    metalness: 0.55
  },
  {
    id: "ice",
    name: "冰晶尖刺",
    motif: "冰晶尖刺簇＋霜環",
    desc: "半透明冰晶尖刺從槍身兩側刺出，霜環繞著前端結冰",
    body: "#17394d",
    secondary: "#2b6f8f",
    accent: "#7dd3fc",
    glow: "#dff6ff",
    roughness: 0.16,
    metalness: 0.18
  },
  {
    id: "gift",
    name: "聖誕禮物盒",
    motif: "禮物盒＋緞帶蝴蝶結",
    desc: "槍身下方掛著綁好緞帶的禮物盒，蝴蝶結在側面彈跳",
    body: "#123524",
    secondary: "#1d5c3a",
    accent: "#ff3b6b",
    glow: "#ffd97a",
    roughness: 0.42,
    metalness: 0.15
  },
  {
    id: "shark",
    name: "深海鯊齒",
    motif: "鯊魚背鰭＋牙齒排＋尾鰭",
    desc: "鯊魚背鰭立在槍身上，兩排白牙沿著側面張開，尾鰭在後端擺動",
    body: "#0a2e42",
    secondary: "#14506e",
    accent: "#e8f4f8",
    glow: "#2dd4bf",
    roughness: 0.34,
    metalness: 0.3
  },
  {
    id: "sakura",
    name: "緋櫻戰線",
    motif: "櫻枝＋花瓣簇",
    desc: "櫻花枝條纏繞槍身，花瓣簇在側面綻放飄落",
    body: "#3a1626",
    secondary: "#6d213c",
    accent: "#fb7185",
    glow: "#fda4af",
    roughness: 0.42,
    metalness: 0.3
  },
  {
    id: "banana",
    name: "香蕉派對",
    motif: "彎香蕉＋香蕉皮",
    desc: "一根彎彎的香蕉貼在槍身上，香蕉皮在前端剝開垂下",
    body: "#5c4a08",
    secondary: "#a8860f",
    accent: "#facc15",
    glow: "#fef08a",
    roughness: 0.5,
    metalness: 0.06
  },
  {
    id: "gold",
    name: "黃金皇冠",
    motif: "皇冠＋寶石＋金鍊",
    desc: "金色皇冠戴在槍身上，紅寶石鑲在正中央，金鍊垂在兩側",
    body: "#4a3208",
    secondary: "#8a6414",
    accent: "#facc15",
    glow: "#fff3b0",
    roughness: 0.15,
    metalness: 1
  },
  {
    id: "tree",
    name: "聖誕樹",
    motif: "三層聖誕樹＋彩球＋星星",
    desc: "三層聖誕樹立在槍身上，掛滿彩球，樹頂星星發光",
    body: "#0d2f1c",
    secondary: "#175c33",
    accent: "#ff3b6b",
    glow: "#ffd97a",
    roughness: 0.55,
    metalness: 0.1
  },
  {
    id: "bat",
    name: "蝙蝠夜翼",
    motif: "蝙蝠翅膀＋尖耳",
    desc: "一對蝙蝠翅膀從槍身兩側張開，尖耳與獠牙在前端",
    body: "#1c1030",
    secondary: "#33205c",
    accent: "#a78bfa",
    glow: "#ff3b6b",
    roughness: 0.4,
    metalness: 0.35
  },
  {
    id: "water",
    name: "玩具水槍",
    motif: "圓水箱＋泡泡噴嘴",
    desc: "透明圓水箱裝滿藍色水，泡泡噴嘴環在前端，整把變玩具水槍",
    body: "#0e3a5c",
    secondary: "#ff8a1e",
    accent: "#38bdf8",
    glow: "#a5f3fc",
    roughness: 0.22,
    metalness: 0.05
  },
  {
    id: "lava",
    name: "熔岩裂甲",
    motif: "熔岩岩塊＋發光裂縫",
    desc: "黑曜岩塊凸起包覆槍身，熔岩從裂縫裡燒得發亮",
    body: "#2b130d",
    secondary: "#5a2110",
    accent: "#ff6a00",
    glow: "#ffb020",
    roughness: 0.54,
    metalness: 0.34
  },
  {
    id: "catear",
    name: "貓耳鈴鐺",
    motif: "貓耳＋鈴鐺＋貓尾",
    desc: "一對貓耳立在槍身上，脖子掛著金鈴鐺，貓尾在後端捲起",
    body: "#3a2436",
    secondary: "#6d3a5c",
    accent: "#f9a8d4",
    glow: "#ffd97a",
    roughness: 0.48,
    metalness: 0.12
  },
  {
    id: "nebula",
    name: "星雲軌道",
    motif: "軌道環＋星球＋星屑",
    desc: "行星軌道環繞著槍身旋轉，小星球與星屑在周圍漂浮",
    body: "#1c1740",
    secondary: "#3b2a6d",
    accent: "#c084fc",
    glow: "#67e8f9",
    roughness: 0.24,
    metalness: 0.65
  },
  {
    id: "snowman",
    name: "雪人派對",
    motif: "雪人＋紅圍巾＋胡蘿蔔鼻",
    desc: "小雪人坐在槍身上，紅圍巾飄著，胡蘿蔔鼻子指向前方",
    body: "#33506b",
    secondary: "#e8f4f8",
    accent: "#ff2438",
    glow: "#a5f3fc",
    roughness: 0.5,
    metalness: 0.08
  },
  {
    id: "mechwing",
    name: "機械羽翼",
    motif: "分節機械翅膀",
    desc: "分節的金屬羽翼從兩側展開，每片羽毛都透著能量光",
    body: "#1f2937",
    secondary: "#374151",
    accent: "#e5e7eb",
    glow: "#38bdf8",
    roughness: 0.2,
    metalness: 0.92
  },
  {
    id: "thunder",
    name: "雷霆電弧",
    motif: "閃電枝＋電弧環",
    desc: "閃電枝從槍身劈出，電弧環繞著前端跳動",
    body: "#1f2430",
    secondary: "#334155",
    accent: "#facc15",
    glow: "#fef08a",
    roughness: 0.28,
    metalness: 0.86
  },
  {
    id: "venom",
    name: "毒液獠牙",
    motif: "毒液滴＋獠牙＋毒泡",
    desc: "毒液從槍身滴落凝固，獠牙在前端張開，毒泡在側面冒起",
    body: "#0d2b1d",
    secondary: "#14532d",
    accent: "#34d399",
    glow: "#a3e635",
    roughness: 0.36,
    metalness: 0.28
  }
];
var SKIN_RARITIES = {
  common: {
    id: "common",
    label: "普通",
    color: "#9fb3c8",
    probability: 0,
    duplicateRefund: 0,
    stage: 0
  },
  rare: {
    id: "rare",
    label: "稀有",
    color: "#38bdf8",
    probability: 55,
    duplicateRefund: 2,
    stage: 1
  },
  epic: {
    id: "epic",
    label: "史詩",
    color: "#c084fc",
    probability: 30,
    duplicateRefund: 3,
    stage: 2
  },
  legendary: {
    id: "legendary",
    label: "傳說",
    color: "#ffb020",
    probability: 12,
    duplicateRefund: 5,
    stage: 3
  },
  mythic: {
    id: "mythic",
    label: "神話",
    color: "#ff3b6b",
    probability: 3,
    duplicateRefund: 8,
    stage: 4
  }
};
var DRAWABLE_RARITIES = [
  "rare",
  "epic",
  "legendary",
  "mythic"
];
var RARITY_SUFFIX = {
  common: "初始塗裝",
  rare: "",
  epic: "改",
  legendary: "覺醒",
  mythic: "神域"
};
var DEFAULT_THEME = {
  id: "mechwing",
  name: "初始塗裝",
  motif: "出廠原造型",
  desc: "出廠的槍灰與隊伍色塗裝，免費使用",
  body: "#323a45",
  secondary: "#22262d",
  accent: "#22d3ee",
  glow: "#67e8f9",
  roughness: 0.4,
  metalness: 0.6
};
var THEME_OVERRIDES = {
  "saber:mythic": "candy",
  "frag:legendary": "gift"
};
var ALL_SKINS = SKIN_EQUIPMENT.flatMap((equipment, index) => {
  const defs = [
    {
      id: `${equipment.id}:default`,
      equipmentId: equipment.id,
      slot: equipment.slot,
      equipmentName: equipment.name,
      name: "初始塗裝",
      rarity: "common",
      theme: DEFAULT_THEME,
      desc: DEFAULT_THEME.desc
    }
  ];
  DRAWABLE_RARITIES.forEach((rarity, rarityIndex) => {
    const override = THEME_OVERRIDES[`${equipment.id}:${rarity}`];
    const theme = (override ? SKIN_THEMES.find((t) => t.id === override) : undefined) ?? SKIN_THEMES[(index * 3 + rarityIndex * 5) % SKIN_THEMES.length] ?? SKIN_THEMES[0];
    defs.push({
      id: `${equipment.id}:${rarity}`,
      equipmentId: equipment.id,
      slot: equipment.slot,
      equipmentName: equipment.name,
      name: `${theme.name}${RARITY_SUFFIX[rarity]}·${equipment.name}`,
      rarity,
      theme,
      desc: theme.desc
    });
  });
  return defs;
});
var SKIN_BY_ID = new Map(ALL_SKINS.map((skin) => [skin.id, skin]));
function skinById(id) {
  if (!id)
    return null;
  return SKIN_BY_ID.get(id) ?? null;
}
function defaultSkinId(equipmentId) {
  return `${equipmentId}:default`;
}
function sanitizeOwnedSkins(raw) {
  if (!Array.isArray(raw))
    return [];
  const owned = new Set;
  for (const value of raw) {
    if (typeof value !== "string")
      continue;
    const skin = skinById(value);
    if (skin && skin.rarity !== "common")
      owned.add(skin.id);
  }
  return [...owned];
}
function sanitizeEquippedSkins(raw, owned) {
  const source = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  const equipped = {};
  for (const equipment of SKIN_EQUIPMENT) {
    const candidate = source[equipment.id];
    const skin = typeof candidate === "string" ? skinById(candidate) : null;
    equipped[equipment.id] = skin && skin.equipmentId === equipment.id && (skin.rarity === "common" || owned.has(skin.id)) ? skin.id : defaultSkinId(equipment.id);
  }
  return equipped;
}
function rollSkin(rarityRoll, itemRoll) {
  const roll = Math.max(0, Math.min(0.999999999, rarityRoll)) * 100;
  let rarity = "mythic";
  let cumulative = 0;
  for (const candidate of DRAWABLE_RARITIES) {
    cumulative += SKIN_RARITIES[candidate].probability;
    if (roll < cumulative) {
      rarity = candidate;
      break;
    }
  }
  const pool = ALL_SKINS.filter((skin) => skin.rarity === rarity);
  const index = Math.min(pool.length - 1, Math.max(0, Math.floor(Math.max(0, Math.min(0.999999999, itemRoll)) * pool.length)));
  return pool[index];
}
function rollSkinOfRarity(rarity, itemRoll) {
  const pool = ALL_SKINS.filter((skin) => skin.rarity === rarity);
  const index = Math.min(pool.length - 1, Math.max(0, Math.floor(Math.max(0, Math.min(0.999999999, itemRoll)) * pool.length)));
  return pool[index];
}
function rollGuaranteedEpicPlus(rarityRoll, itemRoll) {
  const roll = Math.max(0, Math.min(0.999999999, rarityRoll)) * 45;
  const rarity = roll < 30 ? "epic" : roll < 42 ? "legendary" : "mythic";
  return rollSkinOfRarity(rarity, itemRoll);
}
var DAILY_TASKS = [
  { id: "kills-5", title: "擊殺 5 名敵人", metric: "kills", target: 5, reward: 1 },
  { id: "kills-15", title: "累計擊殺 15 名敵人", metric: "kills", target: 15, reward: 1 },
  { id: "kills-30", title: "累計擊殺 30 名敵人", metric: "kills", target: 30, reward: 2 },
  { id: "win-1", title: "贏得 1 場正式比賽", metric: "wins", target: 1, reward: 2 },
  { id: "matches-3", title: "完成 3 場正式比賽", metric: "matches", target: 3, reward: 2 },
  { id: "headshots-3", title: "爆頭擊殺 3 次", metric: "headshots", target: 3, reward: 1 },
  { id: "melee-2", title: "近戰擊殺 2 次", metric: "meleeKills", target: 2, reward: 1 },
  { id: "target-30", title: "打靶命中 30 個靶", metric: "targetHits", target: 30, reward: 1 }
];
function emptyDailyProgress() {
  return {
    kills: 0,
    wins: 0,
    matches: 0,
    headshots: 0,
    meleeKills: 0,
    targetHits: 0,
    trainingKillsCounted: 0,
    targetRunId: "",
    targetRunScore: 0,
    eventIds: []
  };
}
var clampCount = (value, max) => typeof value === "number" && Number.isFinite(value) ? Math.max(0, Math.min(max, Math.floor(value))) : 0;
function sanitizeDailyProgress(raw) {
  const source = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  return {
    kills: clampCount(source.kills, 9999),
    wins: clampCount(source.wins, 999),
    matches: clampCount(source.matches, 999),
    headshots: clampCount(source.headshots, 9999),
    meleeKills: clampCount(source.meleeKills, 9999),
    targetHits: clampCount(source.targetHits, 99999),
    trainingKillsCounted: clampCount(source.trainingKillsCounted, TRAINING_KILL_DAILY_CAP),
    targetRunId: typeof source.targetRunId === "string" ? source.targetRunId.slice(0, 80) : "",
    targetRunScore: clampCount(source.targetRunScore, 1e5),
    eventIds: Array.isArray(source.eventIds) ? source.eventIds.filter((v) => typeof v === "string").slice(-40) : []
  };
}
function parseDailyProgress(raw) {
  try {
    return sanitizeDailyProgress(JSON.parse(raw));
  } catch {
    return emptyDailyProgress();
  }
}
function taipeiDateKey(now) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Taipei",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(now);
  const get = (type) => parts.find((part) => part.type === type)?.value ?? "01";
  return `${get("year")}-${get("month")}-${get("day")}`;
}
function dailyStateFor(storedDate, progressJson, claimedJson, now) {
  const date = taipeiDateKey(now);
  if (storedDate !== date) {
    return { date, progress: emptyDailyProgress(), claimed: [], reset: true };
  }
  let claimed = [];
  try {
    const parsed = JSON.parse(claimedJson);
    if (Array.isArray(parsed)) {
      claimed = parsed.filter((v) => typeof v === "string" && DAILY_TASKS.some((task) => task.id === v));
    }
  } catch {
    claimed = [];
  }
  return {
    date,
    progress: parseDailyProgress(progressJson),
    claimed,
    reset: false
  };
}
function dailyTaskById(id) {
  return DAILY_TASKS.find((task) => task.id === id) ?? null;
}
function isDailyTaskComplete(task, progress) {
  return progress[task.metric] >= task.target;
}
function creditDailyMatch(progress, event) {
  if (event.eventId && progress.eventIds.includes(event.eventId))
    return false;
  if (event.eventId) {
    progress.eventIds = [...progress.eventIds, event.eventId].slice(-40);
  }
  const kills = clampCount(event.kills, 999);
  progress.kills += kills;
  progress.headshots += Math.min(kills, clampCount(event.headshotKills, 999));
  progress.meleeKills += Math.min(kills, clampCount(event.meleeKills, 999));
  progress.matches += 1;
  if (event.won)
    progress.wins += 1;
  return true;
}
function creditDailyTraining(progress, event) {
  if (event.eventId && progress.eventIds.includes(event.eventId))
    return false;
  if (event.eventId) {
    progress.eventIds = [...progress.eventIds, event.eventId].slice(-40);
  }
  const allowance = Math.max(0, TRAINING_KILL_DAILY_CAP - progress.trainingKillsCounted);
  const counted = Math.min(allowance, clampCount(event.kills, 999));
  progress.trainingKillsCounted += counted;
  progress.kills += counted;
  progress.headshots += Math.min(counted, clampCount(event.headshotKills, 999));
  progress.meleeKills += Math.min(counted, clampCount(event.meleeKills, 999));
  return true;
}
function creditDailyTarget(progress, runId, score) {
  const cleanScore = clampCount(score, 1e5);
  if (!runId) {
    progress.targetHits += cleanScore;
    return cleanScore;
  }
  const previous = progress.targetRunId === runId ? progress.targetRunScore : 0;
  const delta = Math.max(0, cleanScore - previous);
  progress.targetRunId = runId;
  progress.targetRunScore = Math.max(previous, cleanScore);
  progress.targetHits += delta;
  return delta;
}

// ../../../../ts-spaces/gao-ji-dong-di-yi-ren-cheng-she-ji/server/src/transfer-code.ts
var TRANSFER_CODE_LENGTH = 16;
var TRANSFER_CODE_ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
function makeTransferCode(randomBytes = (n) => crypto.getRandomValues(new Uint8Array(n))) {
  const bytes = randomBytes(TRANSFER_CODE_LENGTH);
  let code = "";
  for (let i = 0;i < TRANSFER_CODE_LENGTH; i++) {
    code += TRANSFER_CODE_ALPHABET[(bytes[i] ?? 0) & 31];
  }
  return code;
}
function normalizeTransferCode(input) {
  const cleaned = input.toUpperCase().replace(/[^0-9A-Z]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
  if (cleaned.length !== TRANSFER_CODE_LENGTH)
    return "";
  for (const ch of cleaned) {
    if (!TRANSFER_CODE_ALPHABET.includes(ch))
      return "";
  }
  return cleaned;
}
function formatTransferCode(normalized) {
  const parts = [];
  for (let i = 0;i < normalized.length; i += 4) {
    parts.push(normalized.slice(i, i + 4));
  }
  return parts.join("-");
}

// ../../../../ts-spaces/gao-ji-dong-di-yi-ren-cheng-she-ji/server/src/actions.ts
var BOT_NAMES = ["夜梟", "鐵壁", "疾風", "獵隼", "斷罪", "零式", "狂嵐"];
var BOT_WEAPONS = ["plasma", "scatter", "rocket", "boltgun", "minigun", "autoshot", "ar"];
function validHeldSkin(weapon, skin) {
  const def = skinById(skin);
  return def && def.equipmentId === weapon && def.rarity !== "common" ? def.id : "";
}
var playerSchema = object({
  playerId: string2(),
  name: string2(),
  weapon: string2(),
  skin: string2(),
  isBot: boolean2(),
  team: number2(),
  color: number2(),
  x: number2(),
  y: number2(),
  z: number2(),
  yaw: number2(),
  pitch: number2(),
  hp: number2(),
  shield: number2(),
  kills: number2(),
  deaths: number2(),
  headshotKills: number2(),
  meleeKills: number2(),
  roundKills: number2(),
  roundDeaths: number2(),
  alive: boolean2(),
  firing: boolean2(),
  ageMs: number2(),
  posSeq: number2(),
  vx: number2(),
  vy: number2(),
  vz: number2(),
  online: boolean2()
});
async function runBatch(db, statements) {
  const [first, ...rest] = statements;
  if (first)
    await db.batch([first, ...rest]);
}
var rateBuckets = new Map;
function takeToken(key, capacity, refillPerSec) {
  const now = Date.now();
  if (rateBuckets.size >= 8192) {
    for (const [k, b] of rateBuckets) {
      if (now - b.at > 600000)
        rateBuckets.delete(k);
    }
  }
  const bucket = rateBuckets.get(key) ?? { tokens: capacity, at: now };
  bucket.tokens = Math.min(capacity, bucket.tokens + (now - bucket.at) / 1000 * refillPerSec);
  bucket.at = now;
  if (bucket.tokens < 1) {
    rateBuckets.set(key, bucket);
    return false;
  }
  bucket.tokens -= 1;
  rateBuckets.set(key, bucket);
  return true;
}
function rateKey(ctx, fallback) {
  const v = ctx.viewer;
  if (v?.source === "peer")
    return `peer:${v.museId}`;
  if (v?.source === "local")
    return `local:${v.userId}`;
  return fallback;
}
var r3 = (v) => Math.round(v * 1000) / 1000;
var r2 = (v) => Math.round(v * 100) / 100;
function toPlayer(r, ageMs = 0, online = true, entry) {
  return {
    playerId: r.playerId,
    name: r.name,
    weapon: r.weapon,
    skin: entry?.skin ?? r.skinId,
    isBot: r.isBot === 1,
    team: r.team,
    color: r.color,
    x: r2(r.x),
    y: r2(r.y),
    z: r2(r.z),
    yaw: r3(r.yaw),
    pitch: r3(r.pitch),
    hp: r.hp,
    shield: r.shield,
    kills: r.kills,
    deaths: r.deaths,
    headshotKills: r.headshotKills,
    meleeKills: r.meleeKills,
    roundKills: r.roundKills,
    roundDeaths: r.roundDeaths,
    alive: r.alive === 1,
    firing: r.firing === 1,
    ageMs: Math.max(0, Math.min(2000, Math.round(ageMs))),
    posSeq: entry?.seq ?? 0,
    vx: r2(entry?.vx ?? 0),
    vy: r2(entry?.vy ?? 0),
    vz: r2(entry?.vz ?? 0),
    online
  };
}
function rosterHashOf(players) {
  let h = 5381;
  for (const p of players) {
    const key = `${p.playerId}|${p.name}|${p.team}|${p.color}|${p.isBot};`;
    for (let i = 0;i < key.length; i++)
      h = (h << 5) + h + key.charCodeAt(i) >>> 0;
  }
  return h.toString(36);
}
var hotPositions = new Map;
var lastClientSeq = new Map;
var HOT_PERSIST_MS = 600;
var HOT_EXPIRE_MS = 30000;
function hotEntry(code, playerId) {
  return hotPositions.get(code)?.get(playerId);
}
function setHotPosition(code, playerId, entry) {
  let room = hotPositions.get(code);
  if (!room) {
    if (hotPositions.size >= 256) {
      const now = Date.now();
      for (const [c, players] of hotPositions) {
        for (const [id, e] of players) {
          if (now - e.at > HOT_EXPIRE_MS)
            players.delete(id);
        }
        if (players.size === 0)
          hotPositions.delete(c);
      }
    }
    room = new Map;
    hotPositions.set(code, room);
  }
  room.set(playerId, entry);
}
function dropHotPosition(code, playerId) {
  if (playerId === undefined) {
    hotPositions.delete(code);
    return;
  }
  const room = hotPositions.get(code);
  room?.delete(playerId);
  if (room && room.size === 0)
    hotPositions.delete(code);
}
function overlayHotPositions(code, players) {
  const room = hotPositions.get(code);
  if (!room)
    return;
  const now = Date.now();
  for (const p of players) {
    const e = room.get(p.playerId);
    if (!e)
      continue;
    if (now - e.at > HOT_EXPIRE_MS) {
      room.delete(p.playerId);
      continue;
    }
    if (e.at < p.updatedAt.getTime())
      continue;
    p.x = e.x;
    p.y = e.y;
    p.z = e.z;
    p.yaw = e.yaw;
    p.pitch = e.pitch;
    p.weapon = e.weapon;
    p.firing = now - e.at > 1500 ? 0 : e.firing;
  }
  if (room.size === 0)
    hotPositions.delete(code);
}
async function roomPlayers2(ctx, code) {
  const players = await ctx.db().select().from(roomPlayers).where(eq(roomPlayers.roomCode, code)).orderBy(asc(roomPlayers.id));
  overlayHotPositions(code, players);
  return players;
}
var roomCache = new Map;
var roomLocks = new Map;
var ROOM_CACHE_MS = 120;
function invalidateRoomCache(code) {
  roomCache.delete(code);
}
function withRoomLock(code, fn) {
  const prev = roomLocks.get(code) ?? Promise.resolve();
  const run = prev.then(fn, fn);
  roomLocks.set(code, run.catch(() => {
    return;
  }));
  return run;
}
async function getRoom(ctx, code) {
  const rows = await ctx.db().select().from(rooms).where(eq(rooms.code, code)).limit(1);
  return rows[0] ?? null;
}
function makeCode() {
  const chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0;i < 6; i++)
    out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}
function makeId() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}
var lastSeenAt = new Map;
var roomThrowEvents = new Map;
function recordThrows(code, throws) {
  if (throws.length === 0)
    return;
  const now = Date.now();
  const list = (roomThrowEvents.get(code) ?? []).filter((e) => now - e.at < 4000);
  for (const t of throws) {
    if (list.some((e) => e.id === t.id))
      continue;
    list.push({ ...t, at: now });
  }
  roomThrowEvents.set(code, list.slice(-32));
}
function recentThrows(code) {
  const list = roomThrowEvents.get(code);
  if (!list || list.length === 0)
    return [];
  const now = Date.now();
  const fresh = list.filter((e) => now - e.at < 4000);
  if (fresh.length !== list.length)
    roomThrowEvents.set(code, fresh);
  return fresh;
}
var roomMeleeFxEvents = new Map;
function recordMeleeFx(code, events) {
  if (events.length === 0)
    return;
  const now = Date.now();
  const list = (roomMeleeFxEvents.get(code) ?? []).filter((e) => now - e.at < 4000);
  for (const ev of events) {
    if (list.some((e) => e.id === ev.id))
      continue;
    list.push({ ...ev, at: now });
  }
  roomMeleeFxEvents.set(code, list.slice(-128));
}
function recentMeleeFx(code) {
  const list = roomMeleeFxEvents.get(code);
  if (!list || list.length === 0)
    return [];
  const now = Date.now();
  const fresh = list.filter((e) => now - e.at < 4000);
  if (fresh.length !== list.length)
    roomMeleeFxEvents.set(code, fresh);
  return fresh;
}
var lastPruneAt = new Map;
var LOBBY_STALE_MS = 12000;
var PLAYING_STALE_MS = 1e4;
var ONLINE_FRESH_MS = 6000;
var SAME_NAME_REPLACE_MS = 4000;
function markSeen(code, playerId) {
  let room = lastSeenAt.get(code);
  if (!room) {
    if (lastSeenAt.size >= 256) {
      const cutoff = Date.now() - 60000;
      for (const [c, players] of lastSeenAt) {
        for (const [id, at] of players)
          if (at < cutoff)
            players.delete(id);
        if (players.size === 0)
          lastSeenAt.delete(c);
      }
    }
    room = new Map;
    lastSeenAt.set(code, room);
  }
  room.set(playerId, Date.now());
}
function dropSeen(code, playerId) {
  if (playerId === undefined) {
    lastSeenAt.delete(code);
    lastPruneAt.delete(code);
    return;
  }
  const room = lastSeenAt.get(code);
  room?.delete(playerId);
  if (room && room.size === 0)
    lastSeenAt.delete(code);
}
function seenAgeMs(code, p, nowMs) {
  const seen = lastSeenAt.get(code)?.get(p.playerId);
  return nowMs - Math.max(seen ?? 0, p.updatedAt.getTime());
}
function isOnline(code, p, nowMs) {
  return p.isBot === 1 || seenAgeMs(code, p, nowMs) < ONLINE_FRESH_MS;
}
function forfeitWrite(ctx, room, departed) {
  const db = ctx.db();
  if (room.status !== "playing" || departed.length === 0)
    return null;
  const { mode } = roomConfig(room);
  let winner = -1;
  if (isBossMode(mode)) {
    winner = departed.some((p) => p.playerId === room.bossId) ? 0 : 1;
  } else if (mode.teamSize > 0) {
    const first = departed[0];
    if (!first)
      return null;
    winner = normalizedTeam(mode, first.team) === 1 ? 0 : 1;
  } else {
    return null;
  }
  room.status = "finished";
  room.lastRoundWinner = winner;
  if (mode.seriesWins > 0) {
    if (winner === 0)
      room.roundWins0 = Math.max(room.roundWins0, mode.seriesWins);
    else
      room.roundWins1 = Math.max(room.roundWins1, mode.seriesWins);
  }
  room.transitionAt = null;
  room.transitionKind = "";
  room.updatedAt = new Date;
  return db.update(rooms).set({
    status: "finished",
    lastRoundWinner: winner,
    roundWins0: room.roundWins0,
    roundWins1: room.roundWins1,
    transitionAt: null,
    transitionKind: "",
    updatedAt: room.updatedAt
  }).where(eq(rooms.code, room.code));
}
async function pruneStaleHumans(ctx, room, players, exceptPlayerId = "") {
  const code = room.code;
  const nowMs = Date.now();
  const threshold = room.status === "playing" ? PLAYING_STALE_MS : LOBBY_STALE_MS;
  const stale = players.filter((p) => p.isBot === 0 && p.playerId !== exceptPlayerId && seenAgeMs(code, p, nowMs) > threshold);
  if (stale.length === 0)
    return { players, roomDeleted: false, pruned: 0 };
  const db = ctx.db();
  const writes = stale.map((p) => db.delete(roomPlayers).where(eq(roomPlayers.id, p.id)));
  const forfeit = forfeitWrite(ctx, room, stale);
  if (forfeit)
    writes.push(forfeit);
  for (const p of stale) {
    dropHotPosition(code, p.playerId);
    dropSeen(code, p.playerId);
  }
  const staleIds = new Set(stale.map((p) => p.playerId));
  for (let i = players.length - 1;i >= 0; i--) {
    const row = players[i];
    if (row && staleIds.has(row.playerId))
      players.splice(i, 1);
  }
  const humansLeft = players.filter((p) => p.isBot === 0);
  if (humansLeft.length === 0) {
    writes.push(db.delete(roomPlayers).where(eq(roomPlayers.roomCode, code)), db.delete(roomInvites).where(eq(roomInvites.roomCode, code)), db.delete(rooms).where(eq(rooms.code, code)));
    await runBatch(db, writes);
    dropHotPosition(code);
    dropSeen(code);
    invalidateRoomCache(code);
    return { players: [], roomDeleted: true, pruned: stale.length };
  }
  const nextHost = humansLeft[0];
  if (nextHost && !humansLeft.some((p) => p.playerId === room.hostId)) {
    room.hostId = nextHost.playerId;
    writes.push(db.update(rooms).set({ hostId: nextHost.playerId, updatedAt: new Date }).where(eq(rooms.code, code)));
  }
  await runBatch(db, writes);
  invalidateRoomCache(code);
  return { players, roomDeleted: false, pruned: stale.length };
}
var processStartedAt = Date.now();
var lastSweepAt = 0;
async function sweepAbandonedRooms(ctx) {
  const now = Date.now();
  if (now - processStartedAt < 90000 || now - lastSweepAt < 60000)
    return;
  lastSweepAt = now;
  const db = ctx.db();
  const stale = await db.select({ code: rooms.code, status: rooms.status, updatedAt: rooms.updatedAt }).from(rooms).where(lt(rooms.updatedAt, new Date(now - 45 * 60000))).orderBy(asc(rooms.updatedAt)).limit(64);
  const doomed = [];
  for (const room of stale) {
    const ageMs = now - room.updatedAt.getTime();
    const limitMs = room.status === "finished" ? 45 * 60000 : room.status === "playing" ? 3 * 3600000 : 2 * 3600000;
    if (ageMs < limitMs)
      continue;
    const seen = lastSeenAt.get(room.code);
    if (seen && [...seen.values()].some((at) => now - at < 60000))
      continue;
    doomed.push(room.code);
  }
  for (const [code, players] of hotPositions) {
    for (const [id, e] of players)
      if (now - e.at > HOT_EXPIRE_MS)
        players.delete(id);
    if (players.size === 0)
      hotPositions.delete(code);
  }
  for (const [code, players] of lastSeenAt) {
    for (const [id, at] of players)
      if (now - at > 600000)
        players.delete(id);
    if (players.size === 0)
      lastSeenAt.delete(code);
  }
  for (const [code, e] of roomCache)
    if (now - e.loadedAt > 600000)
      roomCache.delete(code);
  for (const [key, e] of lastClientSeq)
    if (now - e.at > 600000)
      lastClientSeq.delete(key);
  if (doomed.length === 0)
    return;
  await runBatch(db, [
    db.delete(roomPlayers).where(inArray(roomPlayers.roomCode, doomed)),
    db.delete(roomInvites).where(inArray(roomInvites.roomCode, doomed)),
    db.delete(rooms).where(inArray(rooms.code, doomed))
  ]);
  for (const code of doomed) {
    dropHotPosition(code);
    dropSeen(code);
    invalidateRoomCache(code);
    roomThrowEvents.delete(code);
    roomMeleeFxEvents.delete(code);
  }
}
function roomConfig(room) {
  return { map: mapById(room.mapId), mode: modeById(room.modeId) };
}
function colorFor(mode, team, slot) {
  if (mode.teamSize > 0) {
    const palette = team === 0 ? [0, 5, 6] : [1, 4, 3];
    return palette[Math.max(0, Math.min(palette.length - 1, slot))] ?? 0;
  }
  return (slot % 7 + 7) % 7;
}
function normalizedTeam(mode, team) {
  if (isBossMode(mode))
    return team === 1 ? 1 : 0;
  return mode.teamSize > 0 ? team === 1 ? 1 : 0 : -1;
}
function resolveConfig(mapId, modeId, playerCount) {
  const mode = modeById(modeId);
  if (isBossMode(mode)) {
    return {
      map: mapById(BOSS_MAP_ID),
      mode,
      playerCount: clampBossPlayerCount(playerCount)
    };
  }
  return {
    map: mapById(mapId === BOSS_MAP_ID ? "neon-forge" : mapId),
    mode,
    playerCount: 0
  };
}
function roomCapacity(room, mode) {
  return modeCapacity(mode, room.playerCount);
}
function assignTeam(mode, players) {
  if (isBossMode(mode))
    return 0;
  if (mode.teamSize <= 0)
    return -1;
  const humans = players.filter((p) => p.isBot === 0);
  const counts = [0, 0];
  for (const p of humans) {
    if (p.team === 1)
      counts[1] += 1;
    else
      counts[0] += 1;
  }
  if (counts[0] !== counts[1])
    return (counts[0] ?? 0) < (counts[1] ?? 0) ? 0 : 1;
  return humans.length % 2;
}
function slotFor(mode, players, team) {
  if (mode.teamSize <= 0)
    return players.filter((p) => p.isBot === 0).length;
  return players.filter((p) => p.isBot === 0 && normalizedTeam(mode, p.team) === team).length;
}
function spawnValues(map, mode, team, slot, playerCount) {
  const spawn = spawnFor(map, mode, team, slot, playerCount);
  return { x: spawn[0], y: spawn[1], z: spawn[2], yaw: spawn[3], pitch: 0 };
}
function safestSpawnValues(map, mode, player, players, playerCount) {
  const team = normalizedTeam(mode, player.team);
  const slots = isBossMode(mode) ? clampBossPlayerCount(playerCount) : mode.teamSize > 0 ? mode.teamSize : mode.totalPlayers;
  let best = spawnValues(map, mode, team, 0, playerCount);
  let bestScore = -Infinity;
  for (let slot = 0;slot < slots; slot++) {
    const spawn = spawnFor(map, mode, team, slot, playerCount);
    let nearestEnemy = Infinity;
    let nearestAnyone = Infinity;
    for (const other of players) {
      if (other.playerId === player.playerId || other.alive !== 1)
        continue;
      const d = Math.hypot(spawn[0] - other.x, spawn[2] - other.z);
      nearestAnyone = Math.min(nearestAnyone, d);
      const isEnemy = mode.teamSize > 0 || isBossMode(mode) ? normalizedTeam(mode, other.team) !== team : true;
      if (isEnemy)
        nearestEnemy = Math.min(nearestEnemy, d);
    }
    const score = Math.min(nearestEnemy, 80) * 2 + Math.min(nearestAnyone, 24);
    if (score > bestScore) {
      bestScore = score;
      best = { x: spawn[0], y: spawn[1], z: spawn[2], yaw: spawn[3], pitch: 0 };
    }
  }
  return best;
}
function clampToArena(map, x, y, z) {
  const clamp = (v, lo, hi) => Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : 0;
  return {
    x: clamp(x, -map.width / 2 + 0.4, map.width / 2 - 0.4),
    y: clamp(y, 0, 32),
    z: clamp(z, -map.depth / 2 + 0.4, map.depth / 2 - 0.4)
  };
}
function nameKey(name) {
  return name.trim().toLowerCase();
}
async function inviteNames(ctx, code) {
  const rows = await ctx.db().select().from(roomInvites).where(eq(roomInvites.roomCode, code)).orderBy(asc(roomInvites.id));
  return rows.map((r) => r.playerName);
}
var roomStateResponse = object({
  ok: boolean2(),
  error: string2().nullable(),
  code: string2(),
  playerId: string2(),
  myToken: string2(),
  hostId: string2(),
  status: string2(),
  mapId: _enum(MAP_IDS),
  modeId: _enum(MODE_IDS),
  visibility: _enum(["private", "public"]),
  aiDifficulty: _enum(["easy", "normal", "hard", "hell"]),
  syncSeq: number2(),
  invites: array(string2()),
  matchedExisting: boolean2(),
  totalPlayers: number2(),
  playerCount: number2(),
  bossId: string2(),
  bossMaxHp: number2(),
  bossBrokenUntil: number2().nullable(),
  bossBarrageAt: number2().nullable(),
  bossBarrageSeed: number2(),
  bossBarrageCount: number2(),
  teamSize: number2(),
  targetKills: number2(),
  matchSeconds: number2(),
  startedAt: number2().nullable(),
  seriesWins: number2(),
  roundWins: array(number2()),
  roundNumber: number2(),
  lastRoundWinner: number2(),
  transitionAt: number2().nullable(),
  transitionKind: string2(),
  lastKillerId: string2(),
  lastVictimId: string2(),
  lastKillWeapon: string2(),
  lastKillHead: boolean2(),
  lastKillDamage: number2(),
  lastDeathAt: number2().nullable(),
  players: array(playerSchema),
  compactPlayers: array(array(union([string2(), number2()]))),
  throwEvents: array(object({
    id: string2(),
    ownerId: string2(),
    kind: string2(),
    x: number2(),
    y: number2(),
    z: number2(),
    vx: number2(),
    vy: number2(),
    vz: number2(),
    at: number2()
  })),
  meleeFxEvents: array(object({
    id: string2(),
    ownerId: string2(),
    kind: string2(),
    targetId: string2(),
    x: number2(),
    y: number2(),
    z: number2(),
    dx: number2(),
    dz: number2(),
    power: number2(),
    at: number2()
  }))
});
async function roomState(ctx, code, playerId, myToken = "", matchedExisting = false, includeInvites = false, preloaded) {
  const room = preloaded?.room ?? await getRoom(ctx, code);
  if (!room) {
    return {
      ok: false,
      error: "找不到這個房間代碼",
      code,
      playerId,
      myToken,
      hostId: "",
      status: "missing",
      mapId: "neon-forge",
      modeId: "ffa7",
      visibility: "private",
      aiDifficulty: "normal",
      syncSeq: 0,
      invites: [],
      matchedExisting: false,
      totalPlayers: 7,
      playerCount: 0,
      bossId: "",
      bossMaxHp: 0,
      bossBrokenUntil: null,
      bossBarrageAt: null,
      bossBarrageSeed: 0,
      bossBarrageCount: 0,
      teamSize: 0,
      targetKills: 15,
      matchSeconds: 360,
      startedAt: null,
      seriesWins: 0,
      roundWins: [0, 0],
      roundNumber: 1,
      lastRoundWinner: -1,
      transitionAt: null,
      transitionKind: "",
      lastKillerId: "",
      lastVictimId: "",
      lastKillWeapon: "",
      lastKillHead: false,
      lastKillDamage: 0,
      lastDeathAt: null,
      players: [],
      compactPlayers: [],
      throwEvents: [],
      meleeFxEvents: []
    };
  }
  const { map, mode } = roomConfig(room);
  const players = preloaded?.players ?? await roomPlayers2(ctx, code);
  return {
    ok: true,
    error: null,
    code,
    playerId,
    myToken,
    hostId: room.hostId,
    status: room.status,
    mapId: map.id,
    modeId: mode.id,
    visibility: room.visibility,
    aiDifficulty: room.aiDifficulty,
    syncSeq: 0,
    invites: includeInvites ? await inviteNames(ctx, code) : [],
    matchedExisting,
    totalPlayers: roomCapacity(room, mode),
    playerCount: isBossMode(mode) ? clampBossPlayerCount(room.playerCount) : 0,
    bossId: room.bossId,
    bossMaxHp: room.bossMaxHp,
    bossBrokenUntil: room.bossBrokenUntil ? room.bossBrokenUntil.getTime() : null,
    bossBarrageAt: room.bossBarrageAt ? room.bossBarrageAt.getTime() : null,
    bossBarrageSeed: room.bossBarrageSeed,
    bossBarrageCount: room.bossBarrageCount,
    teamSize: mode.teamSize,
    targetKills: room.targetKills,
    matchSeconds: mode.matchSeconds,
    startedAt: room.startedAt ? room.startedAt.getTime() : null,
    seriesWins: mode.seriesWins,
    roundWins: [room.roundWins0, room.roundWins1],
    roundNumber: room.roundNumber,
    lastRoundWinner: room.lastRoundWinner,
    transitionAt: room.transitionAt ? room.transitionAt.getTime() : null,
    transitionKind: room.transitionKind,
    lastKillerId: room.lastKillerId,
    lastVictimId: room.lastVictimId,
    lastKillWeapon: room.lastKillWeapon,
    lastKillHead: room.lastKillHead === 1,
    lastKillDamage: room.lastKillDamage,
    lastDeathAt: room.lastDeathAt ? room.lastDeathAt.getTime() : null,
    players: players.map((p) => {
      const e = hotEntry(code, p.playerId);
      const nowMs = Date.now();
      return toPlayer(p, e ? nowMs - e.at : nowMs - p.updatedAt.getTime(), isOnline(code, p, nowMs), e);
    }),
    compactPlayers: [],
    throwEvents: recentThrows(code),
    meleeFxEvents: recentMeleeFx(code)
  };
}
function rateLimitedState(code, playerId, error, syncSeq = 0) {
  return {
    ok: false,
    error,
    code,
    playerId,
    myToken: "",
    hostId: "",
    status: "missing",
    mapId: "neon-forge",
    modeId: "ffa7",
    visibility: "private",
    aiDifficulty: "normal",
    syncSeq,
    invites: [],
    matchedExisting: false,
    totalPlayers: 7,
    playerCount: 0,
    bossId: "",
    bossMaxHp: 0,
    bossBrokenUntil: null,
    bossBarrageAt: null,
    bossBarrageSeed: 0,
    bossBarrageCount: 0,
    teamSize: 0,
    targetKills: 15,
    matchSeconds: 360,
    startedAt: null,
    seriesWins: 0,
    roundWins: [0, 0],
    roundNumber: 1,
    lastRoundWinner: -1,
    transitionAt: null,
    transitionKind: "",
    lastKillerId: "",
    lastVictimId: "",
    lastKillWeapon: "",
    lastKillHead: false,
    lastKillDamage: 0,
    lastDeathAt: null,
    players: [],
    compactPlayers: [],
    throwEvents: [],
    meleeFxEvents: []
  };
}
async function createRoomFor(ctx, args) {
  const db = ctx.db();
  let code = makeCode();
  for (let i = 0;i < 5; i++) {
    if (!await getRoom(ctx, code))
      break;
    code = makeCode();
  }
  const playerId = makeId();
  const token = makeId() + makeId();
  const now = new Date;
  const { map, mode, playerCount } = resolveConfig(args.mapId, args.modeId, args.playerCount);
  const team = mode.teamSize > 0 || isBossMode(mode) ? 0 : -1;
  await runBatch(db, [
    db.insert(rooms).values({
      code,
      hostId: playerId,
      status: "lobby",
      targetKills: mode.targetKills,
      mapId: map.id,
      modeId: mode.id,
      visibility: args.visibility,
      aiDifficulty: args.aiDifficulty ?? "normal",
      playerCount,
      bossId: "",
      bossMaxHp: isBossMode(mode) ? bossHpForPlayers(playerCount) : 0,
      createdAt: now,
      updatedAt: now
    }),
    db.insert(roomPlayers).values({
      roomCode: code,
      playerId,
      token,
      name: args.name,
      weapon: args.weapon,
      skinId: validHeldSkin(args.weapon, args.skin),
      isBot: 0,
      team,
      color: colorFor(mode, team, 0),
      hp: PLAYER_MAX_HP,
      ...spawnValues(map, mode, team, 0, playerCount),
      updatedAt: now
    })
  ]);
  markSeen(code, playerId);
  return roomState(ctx, code, playerId, token, false, true);
}
async function joinRoomFor(ctx, room, args, matchedExisting = false) {
  const code = room.code;
  const { map, mode } = roomConfig(room);
  if (room.status !== "lobby") {
    const s = await roomState(ctx, code, "");
    return { ...s, ok: false, error: "這場比賽已經開始，請等房主回到大廳再加入" };
  }
  if (room.visibility === "private") {
    const invites = await inviteNames(ctx, code);
    if (invites.length > 0 && !invites.some((n) => nameKey(n) === nameKey(args.name))) {
      const s = await roomState(ctx, code, "");
      return {
        ...s,
        ok: false,
        error: "這是指定玩家房間，你的名字不在邀請名單上，請用房主邀請的名字加入"
      };
    }
  }
  const loaded = await roomPlayers2(ctx, code);
  const pruned = await pruneStaleHumans(ctx, room, loaded);
  if (pruned.roomDeleted) {
    const s = await roomState(ctx, code, "");
    return { ...s, ok: false, error: "房間已結束（裡面的人都已離線），請請房主重新開房" };
  }
  const existing = pruned.players;
  if (args.prevPlayerId && args.prevToken) {
    const mine = existing.find((p) => p.playerId === args.prevPlayerId && p.isBot === 0 && p.token !== "" && p.token === args.prevToken);
    if (mine) {
      mine.weapon = args.weapon;
      mine.skinId = validHeldSkin(args.weapon, args.skin);
      mine.updatedAt = new Date;
      await ctx.db().update(roomPlayers).set({ weapon: args.weapon, skinId: mine.skinId, firing: 0, updatedAt: mine.updatedAt }).where(eq(roomPlayers.id, mine.id));
      markSeen(code, mine.playerId);
      return roomState(ctx, code, mine.playerId, mine.token, matchedExisting, room.hostId === mine.playerId);
    }
  }
  const sameName = existing.find((p) => p.isBot === 0 && nameKey(p.name) === nameKey(args.name));
  if (sameName) {
    if (seenAgeMs(code, sameName, Date.now()) <= SAME_NAME_REPLACE_MS) {
      const s = await roomState(ctx, code, "");
      return {
        ...s,
        ok: false,
        error: `「${args.name}」已經在房間裡連線中；如果你剛滑掉遊戲，等幾秒再加入，或換個名字`
      };
    }
    await ctx.db().delete(roomPlayers).where(eq(roomPlayers.id, sameName.id));
    dropHotPosition(code, sameName.playerId);
    dropSeen(code, sameName.playerId);
    existing.splice(existing.indexOf(sameName), 1);
    if (room.hostId === sameName.playerId) {
      const nextHost = existing.find((p) => p.isBot === 0);
      if (nextHost) {
        room.hostId = nextHost.playerId;
        await ctx.db().update(rooms).set({ hostId: nextHost.playerId, updatedAt: new Date }).where(eq(rooms.code, code));
      }
    }
    invalidateRoomCache(code);
  }
  const humans = existing.filter((p) => p.isBot === 0);
  const capacity = roomCapacity(room, mode);
  if (humans.length >= capacity) {
    const s = await roomState(ctx, code, "");
    return { ...s, ok: false, error: `房間已滿（${mode.label}，共 ${capacity} 人）` };
  }
  const playerId = makeId();
  const token = makeId() + makeId();
  const team = assignTeam(mode, existing);
  const slot = slotFor(mode, existing, team);
  await ctx.db().insert(roomPlayers).values({
    roomCode: code,
    playerId,
    token,
    name: args.name,
    weapon: args.weapon,
    skinId: validHeldSkin(args.weapon, args.skin),
    isBot: 0,
    team,
    color: colorFor(mode, team, slot),
    hp: PLAYER_MAX_HP,
    ...spawnValues(map, mode, team, slot, room.playerCount),
    updatedAt: new Date
  });
  markSeen(code, playerId);
  return roomState(ctx, code, playerId, token, matchedExisting);
}
async function hostRoom(ctx, args) {
  const code = args.code.toUpperCase();
  const room = await getRoom(ctx, code);
  if (!room)
    return { error: await roomState(ctx, code, args.playerId) };
  const caller = (await roomPlayers2(ctx, code)).find((p) => p.playerId === args.playerId);
  if (!caller || caller.isBot === 1 || caller.token === "" || caller.token !== args.token) {
    const s = await roomState(ctx, code, args.playerId);
    return { error: { ...s, ok: false, error: "身分驗證失敗" } };
  }
  if (room.hostId !== args.playerId) {
    const s = await roomState(ctx, code, args.playerId);
    return { error: { ...s, ok: false, error: "只有房主可以調整招募方式" } };
  }
  if (room.status === "playing") {
    const s = await roomState(ctx, code, args.playerId);
    return { error: { ...s, ok: false, error: "比賽進行中不能調整招募方式" } };
  }
  return { room };
}
async function syncRoomLocked(ctx, args) {
  const code = args.code.toUpperCase();
  const db = ctx.db();
  let cached = roomCache.get(code);
  if (!cached || Date.now() - cached.loadedAt > ROOM_CACHE_MS) {
    const room0 = await getRoom(ctx, code);
    if (!room0) {
      invalidateRoomCache(code);
      return roomState(ctx, code, args.playerId);
    }
    const players0 = await roomPlayers2(ctx, code);
    if (roomCache.size >= 256) {
      const cutoff = Date.now() - 30000;
      for (const [c, e] of roomCache)
        if (e.loadedAt < cutoff)
          roomCache.delete(c);
    }
    cached = { room: room0, players: players0, loadedAt: Date.now() };
    roomCache.set(code, cached);
  }
  const room = cached.room;
  const players = cached.players;
  const { map, mode } = roomConfig(room);
  const now = new Date;
  let byId = new Map(players.map((p) => [p.playerId, p]));
  const caller = byId.get(args.playerId);
  if (!caller || caller.isBot === 1 || caller.token === "" || caller.token !== args.token) {
    invalidateRoomCache(code);
    const s = await roomState(ctx, code, args.playerId);
    return { ...s, ok: false, error: "身分驗證失敗" };
  }
  markSeen(code, args.playerId);
  if (args.inGame && room.status === "playing")
    recordThrows(code, args.throws);
  if (args.inGame && room.status === "playing")
    recordMeleeFx(code, args.meleeFx);
  if (now.getTime() - (lastPruneAt.get(code) ?? 0) >= 2000) {
    lastPruneAt.set(code, now.getTime());
    const pruned = await pruneStaleHumans(ctx, room, players, args.playerId);
    if (pruned.pruned > 0) {
      byId = new Map(players.map((p) => [p.playerId, p]));
      roomCache.set(code, { room, players, loadedAt: Date.now() });
    }
  }
  const intermission = room.status === "playing" && room.startedAt !== null && now.getTime() < room.startedAt.getTime();
  const transitionPending = room.status === "playing" && room.transitionAt !== null;
  const live = room.status === "playing" && !intermission && !transitionPending;
  let lastKillerId = room.lastKillerId;
  let lastVictimId = room.lastVictimId;
  let lastKillWeapon = room.lastKillWeapon;
  let lastKillHead = room.lastKillHead;
  let lastKillDamage = room.lastKillDamage;
  let lastDeathAt = room.lastDeathAt;
  let lastKillChanged = false;
  const wasAlive = new Map(players.map((pl) => [pl.playerId, pl.alive === 1]));
  const writes = [];
  if (live && isBossMode(mode) && room.bossBrokenUntil !== null) {
    const restoreAt = room.bossBrokenUntil.getTime() + BOSS_SHIELD_RESTORE_DELAY_SECONDS * 1000;
    const boss = byId.get(room.bossId);
    if (boss && boss.alive === 1 && boss.shield <= 0 && now.getTime() >= restoreAt) {
      boss.shield = BOSS_SHIELD;
      room.bossBrokenUntil = null;
      writes.push(db.update(roomPlayers).set({ shield: BOSS_SHIELD }).where(eq(roomPlayers.id, boss.id)), db.update(rooms).set({ bossBrokenUntil: null, updatedAt: now }).where(eq(rooms.code, code)));
    }
  }
  for (const hit of live ? args.hits : []) {
    const target = byId.get(hit.targetId);
    const shooter = byId.get(hit.shooterId);
    if (!target || !shooter || target.alive !== 1 || shooter.alive !== 1 || hit.shooterId === hit.targetId)
      continue;
    if ((mode.teamSize > 0 || isBossMode(mode)) && normalizedTeam(mode, shooter.team) === normalizedTeam(mode, target.team)) {
      continue;
    }
    const shooterOwned = hit.shooterId === args.playerId || room.hostId === args.playerId && shooter.isBot === 1;
    if (!shooterOwned)
      continue;
    const targetIsBoss = isBossMode(mode) && target.playerId === room.bossId;
    const brokenFormActive = targetIsBoss && room.bossBrokenUntil !== null && now.getTime() < room.bossBrokenUntil.getTime();
    const settled = targetIsBoss ? applyBossShieldDamage(target.hp, target.shield, Math.round(hit.dmg), {
      brokenForm: brokenFormActive
    }) : null;
    if (settled?.brokeShield && settled.hp > 0) {
      room.bossBrokenUntil = new Date(now.getTime() + BOSS_BROKEN_FORM_SECONDS * 1000);
      writes.push(db.update(rooms).set({ bossBrokenUntil: room.bossBrokenUntil, updatedAt: now }).where(eq(rooms.code, code)));
    }
    const hp = settled ? settled.hp : Math.max(0, target.hp - Math.round(hit.dmg));
    const shield = settled ? settled.shield : target.shield;
    if (hp <= 0) {
      target.hp = 0;
      target.shield = shield;
      target.alive = 0;
      target.firing = 0;
      target.deaths += 1;
      target.roundDeaths += 1;
      target.respawnAt = mode.seriesWins > 0 || isBossMode(mode) ? null : new Date(now.getTime() + (target.isBot === 1 ? DEATH_ANIMATION_SECONDS : DEATH_CINEMATIC_SECONDS) * 1000);
      shooter.kills += 1;
      shooter.roundKills += 1;
      if (hit.head)
        shooter.headshotKills += 1;
      if (["blade", "dagger", "baton", "hammer", "spear", "axe", "twin", "sawblade", "saber"].includes(hit.weapon) || hit.weapon === "dagger-back" || hit.weapon === "saber-burn" || hit.weapon === "saw-bleed") {
        shooter.meleeKills += 1;
      }
      lastKillerId = shooter.playerId;
      lastVictimId = target.playerId;
      lastKillWeapon = hit.weapon || shooter.weapon;
      lastKillHead = hit.head ? 1 : 0;
      lastKillDamage = settled ? Math.round(settled.hpDamage) : Math.round(hit.dmg);
      lastDeathAt = now;
      lastKillChanged = true;
      writes.push(db.update(roomPlayers).set({
        hp: 0,
        shield,
        alive: 0,
        firing: 0,
        deaths: target.deaths,
        roundDeaths: target.roundDeaths,
        respawnAt: target.respawnAt
      }).where(eq(roomPlayers.id, target.id)), db.update(roomPlayers).set({ kills: shooter.kills, roundKills: shooter.roundKills, headshotKills: shooter.headshotKills, meleeKills: shooter.meleeKills }).where(eq(roomPlayers.id, shooter.id)));
    } else {
      target.hp = hp;
      target.shield = shield;
      writes.push(db.update(roomPlayers).set({ hp, shield }).where(eq(roomPlayers.id, target.id)));
    }
  }
  if (lastKillChanged) {
    room.lastKillerId = lastKillerId;
    room.lastVictimId = lastVictimId;
    room.lastKillWeapon = lastKillWeapon;
    room.lastKillHead = lastKillHead;
    room.lastKillDamage = lastKillDamage;
    room.lastDeathAt = lastDeathAt;
    room.updatedAt = now;
    writes.push(db.update(rooms).set({
      lastKillerId,
      lastVictimId,
      lastKillWeapon,
      lastKillHead,
      lastKillDamage,
      lastDeathAt,
      updatedAt: now
    }).where(eq(rooms.code, code)));
  }
  for (const p of players) {
    if (live && mode.seriesWins === 0 && !isBossMode(mode) && p.playerId !== room.bossId && p.alive === 0 && p.respawnAt && p.respawnAt.getTime() <= now.getTime()) {
      const spawn = safestSpawnValues(map, mode, p, players, room.playerCount);
      p.alive = 1;
      p.hp = PLAYER_MAX_HP;
      p.shield = 0;
      p.firing = 0;
      p.respawnAt = null;
      p.x = spawn.x;
      p.y = spawn.y;
      p.z = spawn.z;
      p.yaw = spawn.yaw;
      p.pitch = 0;
      p.updatedAt = now;
      writes.push(db.update(roomPlayers).set({ alive: 1, hp: PLAYER_MAX_HP, shield: 0, firing: 0, respawnAt: null, ...spawn, updatedAt: now }).where(eq(roomPlayers.id, p.id)));
    }
  }
  const seqKey = `${code}|${args.playerId}`;
  const prevSeq = lastClientSeq.get(seqKey);
  const stalePacket = args.seq > 0 && prevSeq !== undefined && now.getTime() - prevSeq.at < 30000 && args.seq <= prevSeq.seq;
  if (args.seq > 0 && !stalePacket) {
    if (lastClientSeq.size >= 512) {
      const cutoff = now.getTime() - 30000;
      for (const [k, v] of lastClientSeq)
        if (v.at < cutoff)
          lastClientSeq.delete(k);
    }
    lastClientSeq.set(seqKey, { seq: args.seq, at: now.getTime() });
  }
  const acceptPosition = (playerId) => !stalePacket && args.inGame && room.status === "playing" && !intermission && !transitionPending && wasAlive.get(playerId) === true;
  const acceptAim = (playerId) => !stalePacket && args.inGame && room.status === "playing" && wasAlive.get(playerId) === true;
  const nowMs = now.getTime();
  const recordPosition = (row, pos, yaw, pitch, weapon, skin, firing) => {
    row.x = pos.x;
    row.y = pos.y;
    row.z = pos.z;
    row.yaw = yaw;
    row.pitch = pitch;
    row.weapon = weapon;
    row.skinId = skin;
    row.firing = firing;
    const prev = hotEntry(code, row.playerId);
    let vx = 0;
    let vy = 0;
    let vz = 0;
    if (prev && nowMs - prev.at >= 20) {
      const dtSec = (nowMs - prev.at) / 1000;
      const dist = Math.hypot(pos.x - prev.x, pos.z - prev.z);
      if (dist <= 9) {
        vx = (pos.x - prev.x) / dtSec;
        vy = (pos.y - prev.y) / dtSec;
        vz = (pos.z - prev.z) / dtSec;
        const sp = Math.hypot(vx, vz);
        if (sp > 21) {
          vx *= 21 / sp;
          vz *= 21 / sp;
        }
        vy = Math.max(-16, Math.min(16, vy));
      }
    } else if (prev) {
      vx = prev.vx;
      vy = prev.vy;
      vz = prev.vz;
    }
    const entry = {
      x: pos.x,
      y: pos.y,
      z: pos.z,
      yaw,
      pitch,
      weapon,
      skin,
      firing,
      at: nowMs,
      seq: (prev?.seq ?? 0) + 1,
      vx,
      vy,
      vz,
      persistedAt: prev?.persistedAt ?? 0
    };
    setHotPosition(code, row.playerId, entry);
    const stateChanged = !prev || prev.weapon !== weapon || prev.skin !== skin;
    const jumped = prev !== undefined && Math.hypot(pos.x - prev.x, pos.z - prev.z) > 7;
    if (stateChanged || jumped || nowMs - entry.persistedAt >= HOT_PERSIST_MS) {
      entry.persistedAt = nowMs;
      row.updatedAt = now;
      writes.push(db.update(roomPlayers).set({
        x: pos.x,
        y: pos.y,
        z: pos.z,
        yaw,
        pitch,
        weapon,
        skinId: skin,
        firing,
        updatedAt: now
      }).where(eq(roomPlayers.id, row.id)));
    }
  };
  const me = byId.get(args.playerId);
  if (me && !args.inGame) {
    const heldSkin = validHeldSkin(args.weapon, args.skin);
    const weaponChanged = me.weapon !== args.weapon || me.skinId !== heldSkin;
    me.weapon = args.weapon;
    me.skinId = heldSkin;
    me.firing = 0;
    if (weaponChanged || nowMs - me.updatedAt.getTime() > 5000) {
      me.updatedAt = now;
      writes.push(db.update(roomPlayers).set({ weapon: args.weapon, skinId: heldSkin, firing: 0, updatedAt: now }).where(eq(roomPlayers.id, me.id)));
    }
  } else if (me && !stalePacket) {
    const pos = acceptPosition(me.playerId) ? clampToArena(map, args.x, args.y, args.z) : { x: me.x, y: me.y, z: me.z };
    const yaw = acceptAim(me.playerId) ? args.yaw : me.yaw;
    const pitch = acceptAim(me.playerId) ? args.pitch : me.pitch;
    recordPosition(me, pos, yaw, pitch, args.weapon, validHeldSkin(args.weapon, args.skin), live && me.alive === 1 && args.firing ? 1 : 0);
  }
  if (room.hostId === args.playerId && args.inGame && !stalePacket) {
    for (const b of args.bots) {
      const bot = byId.get(b.playerId);
      if (!bot || bot.isBot !== 1)
        continue;
      const pos = acceptPosition(bot.playerId) ? clampToArena(map, b.x, b.y, b.z) : { x: bot.x, y: bot.y, z: bot.z };
      const yaw = acceptAim(bot.playerId) ? b.yaw : bot.yaw;
      const pitch = acceptAim(bot.playerId) ? b.pitch : bot.pitch;
      recordPosition(bot, pos, yaw, pitch, bot.weapon, bot.skinId, live && bot.alive === 1 && b.firing ? 1 : 0);
    }
  }
  if (now.getTime() - room.updatedAt.getTime() > 600000) {
    room.updatedAt = now;
    writes.push(db.update(rooms).set({ updatedAt: now }).where(eq(rooms.code, code)));
  }
  await runBatch(db, writes);
  if (room.status === "playing" && room.transitionAt !== null && now.getTime() >= room.transitionAt.getTime()) {
    if (room.transitionKind === "nextRound") {
      const resetWrites = [];
      const teamCounts = [0, 0];
      for (const p of players) {
        const team = normalizedTeam(mode, p.team) === 1 ? 1 : 0;
        const slot = (teamCounts[team] = (teamCounts[team] ?? 0) + 1) - 1;
        resetWrites.push(db.update(roomPlayers).set({
          hp: PLAYER_MAX_HP,
          shield: 0,
          alive: 1,
          firing: 0,
          respawnAt: null,
          roundKills: 0,
          roundDeaths: 0,
          ...spawnValues(map, mode, team, slot),
          updatedAt: now
        }).where(eq(roomPlayers.id, p.id)));
      }
      resetWrites.push(db.update(rooms).set({
        roundNumber: room.roundNumber + 1,
        transitionAt: null,
        transitionKind: "",
        startedAt: new Date(now.getTime() + PREP_SECONDS * 1000),
        updatedAt: now
      }).where(eq(rooms.code, code)));
      await runBatch(db, resetWrites);
    } else {
      await db.update(rooms).set({
        status: "finished",
        transitionAt: null,
        transitionKind: "",
        updatedAt: now
      }).where(eq(rooms.code, code));
    }
    ctx.invalidateQueries();
    invalidateRoomCache(code);
    const transitionState = await roomState(ctx, code, args.playerId, "", false, room.hostId === args.playerId);
    return { ...transitionState, syncSeq: args.seq };
  }
  let stateDirty = false;
  if (live) {
    const timeUp = room.startedAt !== null && now.getTime() - room.startedAt.getTime() >= mode.matchSeconds * 1000;
    if (isBossMode(mode)) {
      const boss = players.find((p) => p.playerId === room.bossId);
      const bossDown = !boss || boss.alive !== 1;
      const huntersAlive = players.filter((p) => p.playerId !== room.bossId && p.alive === 1).length;
      const huntersWiped = huntersAlive === 0;
      if (bossDown || huntersWiped || timeUp) {
        stateDirty = true;
        const winner = bossDown ? 0 : 1;
        const cinematicEndsAt = lastDeathAt ? lastDeathAt.getTime() + DEATH_CINEMATIC_SECONDS * 1000 + 350 : 0;
        const transitionAtMs = bossDown ? now.getTime() : huntersWiped && lastKillChanged ? now.getTime() + DEATH_CINEMATIC_SECONDS * 1000 + 350 : Math.max(now.getTime(), cinematicEndsAt);
        if (transitionAtMs > now.getTime() + 75) {
          await db.update(rooms).set({
            lastRoundWinner: winner,
            transitionAt: new Date(transitionAtMs),
            transitionKind: "finished",
            updatedAt: now
          }).where(eq(rooms.code, code));
        } else {
          await db.update(rooms).set({ status: "finished", lastRoundWinner: winner, updatedAt: now }).where(eq(rooms.code, code));
        }
      }
    } else if (mode.seriesWins > 0) {
      const aliveCounts = [0, 0];
      const aliveHp = [0, 0];
      const roundScores = [0, 0];
      const totalKills = [0, 0];
      const totalDeaths = [0, 0];
      for (const p of players) {
        const team = normalizedTeam(mode, p.team) === 1 ? 1 : 0;
        if (p.alive === 1) {
          aliveCounts[team] += 1;
          aliveHp[team] += p.hp;
        }
        roundScores[team] += p.roundKills;
        totalKills[team] += p.kills;
        totalDeaths[team] += p.deaths;
      }
      const wiped = aliveCounts[0] === 0 || aliveCounts[1] === 0;
      if (wiped || timeUp) {
        stateDirty = true;
        let winner = -1;
        if (aliveCounts[0] !== aliveCounts[1]) {
          winner = aliveCounts[0] > aliveCounts[1] ? 0 : 1;
        } else if (aliveHp[0] !== aliveHp[1]) {
          winner = aliveHp[0] > aliveHp[1] ? 0 : 1;
        } else if (roundScores[0] !== roundScores[1]) {
          winner = roundScores[0] > roundScores[1] ? 0 : 1;
        }
        const roundWins = [room.roundWins0, room.roundWins1];
        if (winner === 0 || winner === 1)
          roundWins[winner] += 1;
        const reachedWins = winner >= 0 && (roundWins[winner] ?? 0) >= mode.seriesWins;
        const playedAllRounds = room.roundNumber >= seriesRounds(mode);
        const matchEnds = reachedWins || playedAllRounds;
        let matchWinner = winner;
        if (matchEnds && !reachedWins) {
          if (roundWins[0] !== roundWins[1]) {
            matchWinner = roundWins[0] > roundWins[1] ? 0 : 1;
          } else if (totalKills[0] !== totalKills[1]) {
            matchWinner = totalKills[0] > totalKills[1] ? 0 : 1;
          } else if (totalDeaths[0] !== totalDeaths[1]) {
            matchWinner = totalDeaths[0] < totalDeaths[1] ? 0 : 1;
          } else {
            matchWinner = -1;
          }
        }
        const cinematicEndsAt = lastDeathAt ? lastDeathAt.getTime() + DEATH_CINEMATIC_SECONDS * 1000 + 350 : 0;
        const transitionAtMs = wiped && lastKillChanged ? now.getTime() + DEATH_CINEMATIC_SECONDS * 1000 + 350 : Math.max(now.getTime(), cinematicEndsAt);
        if (transitionAtMs > now.getTime() + 75) {
          await db.update(rooms).set({
            roundWins0: roundWins[0],
            roundWins1: roundWins[1],
            lastRoundWinner: matchEnds ? matchWinner : winner,
            transitionAt: new Date(transitionAtMs),
            transitionKind: matchEnds ? "finished" : "nextRound",
            updatedAt: now
          }).where(eq(rooms.code, code));
        } else if (matchEnds) {
          await db.update(rooms).set({
            status: "finished",
            roundWins0: roundWins[0],
            roundWins1: roundWins[1],
            lastRoundWinner: matchWinner,
            updatedAt: now
          }).where(eq(rooms.code, code));
        } else {
          const resetWrites = [];
          const teamCounts = [0, 0];
          for (const p of players) {
            const team = normalizedTeam(mode, p.team) === 1 ? 1 : 0;
            const slot = (teamCounts[team] = (teamCounts[team] ?? 0) + 1) - 1;
            resetWrites.push(db.update(roomPlayers).set({
              hp: PLAYER_MAX_HP,
              shield: 0,
              alive: 1,
              firing: 0,
              respawnAt: null,
              roundKills: 0,
              roundDeaths: 0,
              ...spawnValues(map, mode, team, slot),
              updatedAt: now
            }).where(eq(roomPlayers.id, p.id)));
          }
          resetWrites.push(db.update(rooms).set({
            roundWins0: roundWins[0],
            roundWins1: roundWins[1],
            roundNumber: room.roundNumber + 1,
            lastRoundWinner: winner,
            startedAt: new Date(now.getTime() + PREP_SECONDS * 1000),
            updatedAt: now
          }).where(eq(rooms.code, code)));
          await runBatch(db, resetWrites);
        }
      }
    } else if (players.some((p) => p.kills >= room.targetKills) || timeUp) {
      stateDirty = true;
      const reachedTarget = players.some((p) => p.kills >= room.targetKills);
      const cinematicEndsAt = lastDeathAt ? lastDeathAt.getTime() + DEATH_CINEMATIC_SECONDS * 1000 + 350 : 0;
      const transitionAtMs = reachedTarget && lastKillChanged ? now.getTime() + DEATH_CINEMATIC_SECONDS * 1000 + 350 : Math.max(now.getTime(), cinematicEndsAt);
      if (transitionAtMs > now.getTime() + 75) {
        await db.update(rooms).set({
          transitionAt: new Date(transitionAtMs),
          transitionKind: "finished",
          updatedAt: now
        }).where(eq(rooms.code, code));
      } else {
        await db.update(rooms).set({ status: "finished", updatedAt: now }).where(eq(rooms.code, code));
      }
    }
  }
  if (stateDirty)
    invalidateRoomCache(code);
  const state = await roomState(ctx, code, args.playerId, "", false, room.hostId === args.playerId && room.status !== "playing", stateDirty ? undefined : { room, players });
  if (args.compact && args.inGame && !stateDirty && state.ok && args.rosterHash !== "" && args.rosterHash === rosterHashOf(players)) {
    const nowMs2 = Date.now();
    return {
      ...state,
      syncSeq: args.seq,
      players: [],
      compactPlayers: players.map((pl) => {
        const e = hotEntry(code, pl.playerId);
        const age = e ? nowMs2 - e.at : nowMs2 - pl.updatedAt.getTime();
        return [
          pl.playerId,
          r2(pl.x),
          r2(pl.y),
          r2(pl.z),
          r3(pl.yaw),
          r3(pl.pitch),
          pl.hp,
          pl.shield,
          pl.kills,
          pl.deaths,
          pl.roundKills,
          pl.roundDeaths,
          pl.alive,
          pl.firing,
          pl.weapon,
          Math.max(0, Math.min(2000, Math.round(age))),
          isOnline(code, pl, nowMs2) ? 1 : 0,
          e?.seq ?? 0,
          r2(e?.vx ?? 0),
          r2(e?.vy ?? 0),
          r2(e?.vz ?? 0),
          e?.skin ?? pl.skinId,
          pl.headshotKills,
          pl.meleeKills
        ];
      })
    };
  }
  return { ...state, syncSeq: args.seq };
}
var TARGET_REWARD_SCORE = 100;
var TARGET_REWARD_GEMS = 3;
var TARGET_TIME_LIMIT_SECONDS = 300;
var dailyProfileSchema = object({
  date: string2(),
  progress: object({
    kills: number2(),
    wins: number2(),
    matches: number2(),
    headshots: number2(),
    meleeKills: number2(),
    targetHits: number2(),
    trainingKillsCounted: number2()
  }),
  claimed: array(string2())
});
var accountProfileSchema = object({
  accountId: string2(),
  provider: _enum(["guest", "google"]),
  name: string2(),
  gems: number2(),
  skins: array(string2()),
  equippedSkins: record(string2(), string2()),
  daily: dailyProfileSchema,
  loadout: object({
    primary: string2(),
    secondary: string2(),
    melee: string2(),
    utility: string2()
  }),
  stats: object({
    matches: number2(),
    wins: number2(),
    kills: number2(),
    deaths: number2(),
    bestKills: number2()
  }),
  targetBest: number2()
});
var accountResponseSchema = object({
  ok: boolean2(),
  error: string2().optional(),
  transferCode: string2().optional(),
  transferCodeReissued: boolean2().optional(),
  created: boolean2().optional(),
  token: string2().optional(),
  profile: accountProfileSchema.nullable()
});
function parseStringArray(raw) {
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((v) => typeof v === "string").slice(0, 300) : [];
  } catch {
    return [];
  }
}
function parseJsonObject(raw) {
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}
function parseLoadout(raw) {
  const fallback = { primary: "ar", secondary: "pistol", melee: "blade", utility: "frag" };
  try {
    const parsed = JSON.parse(raw);
    return {
      primary: typeof parsed.primary === "string" ? parsed.primary : fallback.primary,
      secondary: typeof parsed.secondary === "string" ? parsed.secondary : fallback.secondary,
      melee: typeof parsed.melee === "string" ? parsed.melee : fallback.melee,
      utility: typeof parsed.utility === "string" ? parsed.utility : fallback.utility
    };
  } catch {
    return fallback;
  }
}
function accountDaily(row, now = new Date) {
  return dailyStateFor(row.dailyDate, row.dailyProgressJson, row.dailyClaimedJson, now);
}
function dailyValues(state) {
  return {
    dailyDate: state.date,
    dailyProgressJson: JSON.stringify(state.progress),
    dailyClaimedJson: JSON.stringify(state.claimed)
  };
}
function toAccountProfile(row) {
  const skins = sanitizeOwnedSkins(parseStringArray(row.skinsJson));
  const daily = accountDaily(row);
  return {
    accountId: row.id,
    provider: row.provider,
    name: row.name,
    gems: Math.max(0, Math.min(GEM_CAP, row.energy)),
    skins,
    equippedSkins: sanitizeEquippedSkins(parseJsonObject(row.equippedSkinsJson), new Set(skins)),
    daily: {
      date: daily.date,
      progress: {
        kills: daily.progress.kills,
        wins: daily.progress.wins,
        matches: daily.progress.matches,
        headshots: daily.progress.headshots,
        meleeKills: daily.progress.meleeKills,
        targetHits: daily.progress.targetHits,
        trainingKillsCounted: daily.progress.trainingKillsCounted
      },
      claimed: daily.claimed
    },
    loadout: parseLoadout(row.loadoutJson),
    stats: {
      matches: row.matches,
      wins: row.wins,
      kills: row.kills,
      deaths: row.deaths,
      bestKills: row.bestKills
    },
    targetBest: row.targetBest
  };
}
function secureRoll() {
  const bytes = new Uint32Array(1);
  crypto.getRandomValues(bytes);
  return (bytes[0] ?? 0) / 4294967296;
}
async function hashToken(token) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function makeSecret() {
  const bytes = new Uint8Array(24);
  crypto.getRandomValues(bytes);
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}
async function authedAccount(ctx, accountId, token) {
  if (!accountId || !token)
    return null;
  const rows = await ctx.db().select().from(accounts).where(eq(accounts.id, accountId)).limit(1);
  const row = rows[0];
  if (!row)
    return null;
  const hash = await hashToken(token);
  if (row.tokenHash && hash === row.tokenHash)
    return row;
  return parseStringArray(row.tokenHashesJson).includes(hash) ? row : null;
}
async function hashTransferCode(normalized) {
  return hashToken(`riftline-transfer:${normalized}`);
}
async function issueTransferCode(ctx, row) {
  const db = ctx.db();
  for (let attempt = 0;attempt < 8; attempt++) {
    const code = makeTransferCode();
    const hash = await hashTransferCode(code);
    const clash = await db.select({ id: accounts.id }).from(accounts).where(eq(accounts.transferCodeHash, hash)).limit(1);
    if (clash.length > 0)
      continue;
    await db.update(accounts).set({ transferCodeHash: hash, updatedAt: new Date }).where(eq(accounts.id, row.id));
    row.transferCodeHash = hash;
    return formatTransferCode(code);
  }
  throw new Error("帳號號碼產生失敗，請再試一次");
}
async function addSessionToken(ctx, row) {
  const token = makeSecret();
  const hash = await hashToken(token);
  const hashes = [
    hash,
    ...parseStringArray(row.tokenHashesJson).filter((h) => h !== hash)
  ].slice(0, 5);
  await ctx.db().update(accounts).set({ tokenHashesJson: JSON.stringify(hashes), updatedAt: new Date }).where(eq(accounts.id, row.id));
  row.tokenHashesJson = JSON.stringify(hashes);
  return token;
}
var transferFailures = new Map;
var transferGlobalFailures = [];
function transferLoginBlocked(codeHash) {
  const now = Date.now();
  const entry = transferFailures.get(codeHash);
  if (entry && entry.lockedUntil > now) {
    return `輸入錯誤太多次，請 ${Math.ceil((entry.lockedUntil - now) / 1000)} 秒後再試`;
  }
  transferGlobalFailures = transferGlobalFailures.filter((t) => now - t < 600000);
  if (transferGlobalFailures.length >= 40) {
    return "輸入錯誤太多次，請稍後再試";
  }
  return null;
}
function recordTransferFailure(codeHash) {
  const now = Date.now();
  transferGlobalFailures.push(now);
  const entry = transferFailures.get(codeHash) ?? { count: 0, lockedUntil: 0 };
  entry.count += 1;
  if (entry.count >= 5) {
    entry.lockedUntil = now + 15 * 60000;
    entry.count = 0;
  }
  if (transferFailures.size >= 512) {
    for (const [k, v] of transferFailures) {
      if (v.lockedUntil < now)
        transferFailures.delete(k);
    }
  }
  transferFailures.set(codeHash, entry);
}
var accountAuthRequest = {
  accountId: string2().max(64),
  token: string2().max(128)
};
var Actions = {
  getStats: defineAction({
    description: "讀取玩家累積戰績（場次、勝場、擊殺、死亡、單場最佳）。",
    request: object({}),
    response: object({
      matches: number2(),
      wins: number2(),
      kills: number2(),
      deaths: number2(),
      bestKills: number2()
    }),
    async handler(ctx) {
      const rows = await ctx.db().select().from(stats).where(eq(stats.id, 1)).limit(1);
      const r = rows[0];
      return {
        matches: r?.matches ?? 0,
        wins: r?.wins ?? 0,
        kills: r?.kills ?? 0,
        deaths: r?.deaths ?? 0,
        bestKills: r?.bestKills ?? 0
      };
    }
  }),
  recordMatch: defineAction({
    description: "把一場打完的比賽結果記入累積戰績。",
    request: object({
      kills: number2().int().min(0).max(999),
      deaths: number2().int().min(0).max(999),
      won: boolean2()
    }),
    response: object({ ok: boolean2() }),
    async handler(ctx, args) {
      const db = ctx.db();
      const rows = await db.select().from(stats).where(eq(stats.id, 1)).limit(1);
      const r = rows[0];
      const values = {
        id: 1,
        matches: (r?.matches ?? 0) + 1,
        wins: (r?.wins ?? 0) + (args.won ? 1 : 0),
        kills: (r?.kills ?? 0) + args.kills,
        deaths: (r?.deaths ?? 0) + args.deaths,
        bestKills: Math.max(r?.bestKills ?? 0, args.kills),
        updatedAt: new Date
      };
      if (r) {
        await db.update(stats).set(values).where(eq(stats.id, 1));
      } else {
        await db.insert(stats).values(values);
      }
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  ensureAccount: defineAction({
    description: "不用登入：有保存的帳號就直接讀回寶石、皮膚收藏、每日任務與配裝（舊訪客帳號自動配一組帳號號碼，進度保留，舊能量餘額 1:1 變成寶石），沒有就自動建立新帳號並隨機給一組每個人都不一樣的帳號號碼（引繼碼）。",
    request: object({
      accountId: string2().max(64).optional(),
      token: string2().max(128).optional(),
      needTransferCode: boolean2().default(false),
      name: string2().trim().min(1).max(12).default("裂空者"),
      gems: number2().int().min(0).max(GEM_CAP).default(0),
      loadout: object({
        primary: string2().max(24),
        secondary: string2().max(24),
        melee: string2().max(24),
        utility: string2().max(24)
      }).default({ primary: "ar", secondary: "pistol", melee: "blade", utility: "frag" }),
      stats: object({
        matches: number2().int().min(0).max(1e5),
        wins: number2().int().min(0).max(1e5),
        kills: number2().int().min(0).max(1e6),
        deaths: number2().int().min(0).max(1e6),
        bestKills: number2().int().min(0).max(999)
      }).default({ matches: 0, wins: 0, kills: 0, deaths: 0, bestKills: 0 })
    }),
    response: accountResponseSchema,
    async handler(ctx, args) {
      const db = ctx.db();
      if (args.accountId && args.token) {
        const row = await authedAccount(ctx, args.accountId, args.token);
        if (row) {
          let changed = false;
          const firstCode = !row.transferCodeHash;
          if (firstCode) {
            const merged = {
              energy: Math.max(row.energy, args.gems),
              matches: Math.max(row.matches, args.stats.matches),
              wins: Math.max(row.wins, args.stats.wins),
              kills: Math.max(row.kills, args.stats.kills),
              deaths: Math.max(row.deaths, args.stats.deaths),
              bestKills: Math.max(row.bestKills, args.stats.bestKills)
            };
            if (merged.energy !== row.energy || merged.matches !== row.matches || merged.wins !== row.wins || merged.kills !== row.kills || merged.deaths !== row.deaths || merged.bestKills !== row.bestKills) {
              await db.update(accounts).set({ ...merged, updatedAt: new Date }).where(eq(accounts.id, row.id));
              Object.assign(row, merged);
              changed = true;
            }
          }
          const reissued = !firstCode && args.needTransferCode;
          const transferCode = firstCode || reissued ? await issueTransferCode(ctx, row) : undefined;
          if (changed || transferCode)
            ctx.invalidateQueries();
          return {
            ok: true,
            created: false,
            transferCode,
            transferCodeReissued: reissued || undefined,
            profile: toAccountProfile(row)
          };
        }
      }
      if (!takeToken(`account:${rateKey(ctx, `name:${nameKey(args.name)}`)}`, 6, 6 / 60) || !takeToken("account:global", 300, 5)) {
        return { ok: false, error: "帳號建立太頻繁，請稍後再試", profile: null };
      }
      await sweepAbandonedRooms(ctx);
      const id = `acct-${makeSecret().slice(0, 16)}`;
      const token = makeSecret();
      const now = new Date;
      const row = {
        id,
        provider: "guest",
        providerSubject: null,
        tokenHash: await hashToken(token),
        tokenHashesJson: "[]",
        transferCodeHash: null,
        name: args.name,
        energy: args.gems,
        unlockedJson: "[]",
        loadoutJson: JSON.stringify(args.loadout),
        skinsJson: "[]",
        equippedSkinsJson: "{}",
        dailyDate: "",
        dailyProgressJson: "{}",
        dailyClaimedJson: "[]",
        lastDrawId: "",
        lastDrawJson: "{}",
        matches: args.stats.matches,
        wins: args.stats.wins,
        kills: args.stats.kills,
        deaths: args.stats.deaths,
        bestKills: args.stats.bestKills,
        targetBest: 0,
        claimedTargetRunsJson: "[]",
        createdAt: now,
        updatedAt: now
      };
      let transferCode = "";
      for (let attempt = 0;attempt < 8 && !transferCode; attempt++) {
        const code = makeTransferCode();
        const hash = await hashTransferCode(code);
        const clash = await db.select({ id: accounts.id }).from(accounts).where(eq(accounts.transferCodeHash, hash)).limit(1);
        if (clash.length > 0)
          continue;
        row.transferCodeHash = hash;
        transferCode = formatTransferCode(code);
      }
      if (!transferCode)
        throw new Error("帳號號碼產生失敗，請再試一次");
      await db.insert(accounts).values(row);
      ctx.invalidateQueries();
      return {
        ok: true,
        created: true,
        token,
        transferCode,
        profile: toAccountProfile(row)
      };
    }
  }),
  loginWithTransferCode: defineAction({
    description: "輸入帳號號碼（引繼碼）切換到那個帳號：載入他的寶石、皮膚收藏、每日任務、配裝、戰績與打靶最高分。號碼錯誤會被拒絕並限速。",
    request: object({
      code: string2().trim().min(1).max(40)
    }),
    response: accountResponseSchema,
    async handler(ctx, args) {
      const normalized = normalizeTransferCode(args.code);
      if (!normalized) {
        return {
          ok: false,
          error: "帳號號碼格式不對：是 16 碼英數字（XXXX-XXXX-XXXX-XXXX）",
          profile: null
        };
      }
      const hash = await hashTransferCode(normalized);
      const blocked = transferLoginBlocked(hash);
      if (blocked)
        return { ok: false, error: blocked, profile: null };
      const rows = await ctx.db().select().from(accounts).where(eq(accounts.transferCodeHash, hash)).limit(1);
      const row = rows[0];
      if (!row) {
        recordTransferFailure(hash);
        return {
          ok: false,
          error: "找不到這個帳號號碼，請確認有沒有打錯",
          profile: null
        };
      }
      transferFailures.delete(hash);
      const token = await addSessionToken(ctx, row);
      ctx.invalidateQueries();
      return {
        ok: true,
        created: false,
        token,
        transferCode: formatTransferCode(normalized),
        profile: toAccountProfile(row)
      };
    }
  }),
  refreshAccountProfile: defineAction({
    description: "重新讀取帳號的寶石、皮膚收藏與每日任務進度；跨過台北時間午夜時每日任務會在這裡重置。",
    request: object({ ...accountAuthRequest }),
    response: accountResponseSchema,
    async handler(ctx, args) {
      const row = await authedAccount(ctx, args.accountId, args.token);
      if (!row)
        return { ok: false, error: "帳號登入已失效", profile: null };
      const daily = accountDaily(row);
      if (daily.reset) {
        const values = { ...dailyValues(daily), updatedAt: new Date };
        await ctx.db().update(accounts).set(values).where(eq(accounts.id, row.id));
        Object.assign(row, values);
        ctx.invalidateQueries();
      }
      return { ok: true, profile: toAccountProfile(row) };
    }
  }),
  saveAccountProgress: defineAction({
    description: "把暱稱、配裝與已裝備皮膚保存到登入中的帳號。寶石與皮膚收藏只能由抽卡和每日任務在伺服器端增減，不能從這裡改。",
    request: object({
      ...accountAuthRequest,
      name: string2().trim().min(1).max(12),
      loadout: object({
        primary: string2().max(24),
        secondary: string2().max(24),
        melee: string2().max(24),
        utility: string2().max(24)
      }),
      equippedSkins: record(string2().max(24), string2().max(40)).optional()
    }),
    response: accountResponseSchema,
    async handler(ctx, args) {
      const row = await authedAccount(ctx, args.accountId, args.token);
      if (!row)
        return { ok: false, error: "帳號登入已失效", profile: null };
      const owned = new Set(sanitizeOwnedSkins(parseStringArray(row.skinsJson)));
      const values = {
        name: args.name,
        loadoutJson: JSON.stringify(args.loadout),
        equippedSkinsJson: args.equippedSkins ? JSON.stringify(sanitizeEquippedSkins(args.equippedSkins, owned)) : row.equippedSkinsJson,
        updatedAt: new Date
      };
      if (values.name !== row.name || values.loadoutJson !== row.loadoutJson || values.equippedSkinsJson !== row.equippedSkinsJson) {
        await ctx.db().update(accounts).set(values).where(eq(accounts.id, row.id));
        ctx.invalidateQueries();
      }
      return { ok: true, profile: toAccountProfile({ ...row, ...values }) };
    }
  }),
  equipSkin: defineAction({
    description: "裝備一件已收藏的武器皮膚（或免費的初始塗裝）；沒有收藏的皮膚會被拒絕。裝備後第一人稱與多人第三人稱都會套用。",
    request: object({
      ...accountAuthRequest,
      equipmentId: string2().max(24),
      skinId: string2().max(40)
    }),
    response: accountResponseSchema,
    async handler(ctx, args) {
      const row = await authedAccount(ctx, args.accountId, args.token);
      if (!row)
        return { ok: false, error: "帳號登入已失效", profile: null };
      const skin = skinById(args.skinId);
      if (!skin || skin.equipmentId !== args.equipmentId) {
        return { ok: false, error: "這個皮膚不屬於這件裝備", profile: toAccountProfile(row) };
      }
      const owned = new Set(sanitizeOwnedSkins(parseStringArray(row.skinsJson)));
      if (skin.rarity !== "common" && !owned.has(skin.id)) {
        return {
          ok: false,
          error: `你還沒有收藏「${skin.name}」，去抽卡試試手氣`,
          profile: toAccountProfile(row)
        };
      }
      const equipped = sanitizeEquippedSkins(parseJsonObject(row.equippedSkinsJson), owned);
      equipped[args.equipmentId] = skin.id;
      const values = {
        equippedSkinsJson: JSON.stringify(equipped),
        updatedAt: new Date
      };
      if (values.equippedSkinsJson !== row.equippedSkinsJson) {
        await ctx.db().update(accounts).set(values).where(eq(accounts.id, row.id));
        ctx.invalidateQueries();
      }
      return { ok: true, profile: toAccountProfile({ ...row, ...values }) };
    }
  }),
  drawSkin: defineAction({
    description: "武器皮膚抽卡：單抽花 10 顆寶石、十連抽花 100 顆寶石（count=10），伺服器依公開機率（稀有 55%、史詩 30%、傳說 12%、神話 3%）決定皮膚並一次扣款發獎；十連抽保證至少一張史詩以上。抽到已收藏的皮膚自動返還寶石（稀有 2、史詩 3、傳說 5、神話 8），同批重複也照樣返還。同一個 drawId 重試不會重複扣款。",
    request: object({
      ...accountAuthRequest,
      drawId: string2().min(8).max(80),
      count: union([literal(1), literal(10)]).optional()
    }),
    response: object({
      ok: boolean2(),
      error: string2().optional(),
      missing: number2(),
      skinId: string2(),
      duplicate: boolean2(),
      refund: number2(),
      cost: number2(),
      results: array(object({
        skinId: string2(),
        duplicate: boolean2(),
        refund: number2(),
        guaranteed: boolean2()
      })),
      profile: accountProfileSchema.nullable()
    }),
    async handler(ctx, args) {
      const count = args.count ?? 1;
      const cost = count === 10 ? GACHA_TEN_COST : GACHA_COST;
      const fail = (error, missing, profile) => ({
        ok: false,
        error,
        missing,
        skinId: "",
        duplicate: false,
        refund: 0,
        cost,
        results: [],
        profile
      });
      const storedResult = (row) => {
        const stored = parseJsonObject(row.lastDrawJson);
        const rawResults = Array.isArray(stored.results) ? stored.results : [];
        const results = rawResults.filter((r) => !!r && typeof r === "object" && !Array.isArray(r)).map((r) => ({
          skinId: typeof r.skinId === "string" ? r.skinId : "",
          duplicate: r.duplicate === true,
          refund: typeof r.refund === "number" ? r.refund : 0,
          guaranteed: r.guaranteed === true
        })).filter((r) => r.skinId);
        if (results.length === 0 && typeof stored.skinId === "string" && stored.skinId) {
          results.push({
            skinId: stored.skinId,
            duplicate: stored.duplicate === true,
            refund: typeof stored.refund === "number" ? stored.refund : 0,
            guaranteed: false
          });
        }
        return {
          ok: true,
          missing: 0,
          skinId: typeof stored.skinId === "string" ? stored.skinId : results[0]?.skinId ?? "",
          duplicate: stored.duplicate === true,
          refund: typeof stored.refund === "number" ? stored.refund : 0,
          cost: typeof stored.cost === "number" ? stored.cost : cost,
          results,
          profile: toAccountProfile(row)
        };
      };
      const row = await authedAccount(ctx, args.accountId, args.token);
      if (!row)
        return fail("帳號登入已失效", 0, null);
      if (row.lastDrawId === args.drawId)
        return storedResult(row);
      const gems = Math.max(0, Math.min(GEM_CAP, row.energy));
      if (gems < cost) {
        return fail(`寶石不足：${count === 10 ? "十連抽" : "抽一次"}要 ${cost} 顆，你有 ${gems} 顆，還差 ${cost - gems} 顆。去每日任務賺寶石吧`, cost - gems, toAccountProfile(row));
      }
      const rolled = Array.from({ length: count }, () => ({
        skin: rollSkin(secureRoll(), secureRoll()),
        guaranteed: false
      }));
      if (count === 10 && !rolled.some((r) => SKIN_RARITIES[r.skin.rarity].stage >= 2)) {
        rolled[rolled.length - 1] = {
          skin: rollGuaranteedEpicPlus(secureRoll(), secureRoll()),
          guaranteed: true
        };
      }
      const owned = sanitizeOwnedSkins(parseStringArray(row.skinsJson));
      const ownedSet = new Set(owned);
      let refundTotal = 0;
      const results = rolled.map(({ skin, guaranteed }) => {
        const duplicate = ownedSet.has(skin.id);
        const refund = duplicate ? SKIN_RARITIES[skin.rarity].duplicateRefund : 0;
        if (!duplicate)
          ownedSet.add(skin.id);
        refundTotal += refund;
        return { skinId: skin.id, duplicate, refund, guaranteed };
      });
      const best = [...rolled].sort((a, b) => SKIN_RARITIES[b.skin.rarity].stage - SKIN_RARITIES[a.skin.rarity].stage)[0];
      const nextGems = Math.min(GEM_CAP, gems - cost + refundTotal);
      const values = {
        energy: nextGems,
        skinsJson: JSON.stringify([...ownedSet]),
        lastDrawId: args.drawId,
        lastDrawJson: JSON.stringify({
          skinId: best?.skin.id ?? "",
          duplicate: results.find((r) => r.skinId === best?.skin.id)?.duplicate ?? false,
          refund: refundTotal,
          cost,
          results,
          gemsAfter: nextGems
        }),
        updatedAt: new Date
      };
      const updated = await ctx.db().update(accounts).set(values).where(and(eq(accounts.id, row.id), eq(accounts.energy, row.energy), eq(accounts.lastDrawId, row.lastDrawId))).returning({ id: accounts.id });
      if (updated.length === 0) {
        const fresh = await authedAccount(ctx, args.accountId, args.token);
        if (fresh && fresh.lastDrawId === args.drawId) {
          return storedResult(fresh);
        }
        return fail("抽卡忙線中，請再按一次", 0, fresh ? toAccountProfile(fresh) : null);
      }
      ctx.invalidateQueries();
      return {
        ok: true,
        missing: 0,
        skinId: best?.skin.id ?? "",
        duplicate: results.find((r) => r.skinId === best?.skin.id)?.duplicate ?? false,
        refund: refundTotal,
        cost,
        results,
        profile: toAccountProfile({ ...row, ...values })
      };
    }
  }),
  claimDailyTask: defineAction({
    description: "領取一個已完成的每日任務寶石獎勵；未完成或已領過會被拒絕，同一任務一天只能領一次（台北時間 00:00 重置）。",
    request: object({
      ...accountAuthRequest,
      taskId: string2().max(40)
    }),
    response: object({
      ok: boolean2(),
      error: string2().optional(),
      gained: number2(),
      profile: accountProfileSchema.nullable()
    }),
    async handler(ctx, args) {
      const row = await authedAccount(ctx, args.accountId, args.token);
      if (!row)
        return { ok: false, error: "帳號登入已失效", gained: 0, profile: null };
      const task = dailyTaskById(args.taskId);
      if (!task) {
        return { ok: false, error: "找不到這個每日任務", gained: 0, profile: toAccountProfile(row) };
      }
      const daily = accountDaily(row);
      if (daily.claimed.includes(task.id)) {
        return {
          ok: false,
          error: "這個任務今天已經領過了",
          gained: 0,
          profile: toAccountProfile(row)
        };
      }
      if (!isDailyTaskComplete(task, daily.progress)) {
        return {
          ok: false,
          error: `任務還沒完成：${task.title}（${daily.progress[task.metric]}/${task.target}）`,
          gained: 0,
          profile: toAccountProfile(row)
        };
      }
      const gems = Math.max(0, Math.min(GEM_CAP, row.energy));
      const nextGems = Math.min(GEM_CAP, gems + task.reward);
      const nextDaily = {
        ...daily,
        claimed: [...daily.claimed, task.id]
      };
      const values = {
        energy: nextGems,
        ...dailyValues(nextDaily),
        updatedAt: new Date
      };
      const updated = await ctx.db().update(accounts).set(values).where(and(eq(accounts.id, row.id), eq(accounts.dailyDate, row.dailyDate), eq(accounts.dailyClaimedJson, row.dailyClaimedJson), eq(accounts.energy, row.energy))).returning({ id: accounts.id });
      if (updated.length === 0) {
        const fresh = await authedAccount(ctx, args.accountId, args.token);
        return {
          ok: false,
          error: "這個任務剛剛已經領過了",
          gained: 0,
          profile: fresh ? toAccountProfile(fresh) : null
        };
      }
      ctx.invalidateQueries();
      return {
        ok: true,
        gained: nextGems - gems,
        profile: toAccountProfile({ ...row, ...values })
      };
    }
  }),
  recordAccountMatch: defineAction({
    description: "把一場正式比賽結果記入帳號戰績，並推進每日任務（擊殺、爆頭、近戰擊殺、勝場、場次）。贏場不再直接給寶石，寶石改由每日任務領取。訓練場不呼叫這個動作。",
    request: object({
      ...accountAuthRequest,
      eventId: string2().min(8).max(80).optional(),
      kills: number2().int().min(0).max(999),
      deaths: number2().int().min(0).max(999),
      headshotKills: number2().int().min(0).max(999).default(0),
      meleeKills: number2().int().min(0).max(999).default(0),
      won: boolean2()
    }),
    response: accountResponseSchema,
    async handler(ctx, args) {
      const row = await authedAccount(ctx, args.accountId, args.token);
      if (!row)
        return { ok: false, error: "帳號登入已失效", profile: null };
      const daily = accountDaily(row);
      const credited = creditDailyMatch(daily.progress, {
        eventId: args.eventId,
        kills: args.kills,
        headshotKills: args.headshotKills,
        meleeKills: args.meleeKills,
        won: args.won
      });
      if (!credited) {
        return { ok: true, profile: toAccountProfile(row) };
      }
      const values = {
        matches: row.matches + 1,
        wins: row.wins + (args.won ? 1 : 0),
        kills: row.kills + args.kills,
        deaths: row.deaths + args.deaths,
        bestKills: Math.max(row.bestKills, args.kills),
        ...dailyValues(daily),
        updatedAt: new Date
      };
      await ctx.db().update(accounts).set(values).where(eq(accounts.id, row.id));
      ctx.invalidateQueries();
      return { ok: true, profile: toAccountProfile({ ...row, ...values }) };
    }
  }),
  recordTrainingDaily: defineAction({
    description: "把訓練場 AI 對打的擊殺計入每日任務的擊殺／爆頭／近戰擊殺進度，每天最多計 15 個訓練擊殺，避免無限刷；訓練勝場與場次不計入每日任務，也不計正式戰績。",
    request: object({
      ...accountAuthRequest,
      eventId: string2().min(8).max(80),
      kills: number2().int().min(0).max(999),
      headshotKills: number2().int().min(0).max(999).default(0),
      meleeKills: number2().int().min(0).max(999).default(0)
    }),
    response: accountResponseSchema,
    async handler(ctx, args) {
      const row = await authedAccount(ctx, args.accountId, args.token);
      if (!row)
        return { ok: false, error: "帳號登入已失效", profile: null };
      const daily = accountDaily(row);
      const credited = creditDailyTraining(daily.progress, {
        eventId: args.eventId,
        kills: args.kills,
        headshotKills: args.headshotKills,
        meleeKills: args.meleeKills
      });
      if (!credited)
        return { ok: true, profile: toAccountProfile(row) };
      const values = { ...dailyValues(daily), updatedAt: new Date };
      await ctx.db().update(accounts).set(values).where(eq(accounts.id, row.id));
      ctx.invalidateQueries();
      return { ok: true, profile: toAccountProfile({ ...row, ...values }) };
    }
  }),
  claimTargetReward: defineAction({
    description: "打靶訓練在 5 分鐘內打到 100 個靶時領取 3 顆寶石；同一局只能領一次，寶石上限 9999。命中數同時計入每日任務。",
    request: object({
      ...accountAuthRequest,
      runId: string2().min(8).max(80),
      score: number2().int().min(0).max(1e5),
      elapsedSeconds: number2().min(0).max(3600)
    }),
    response: object({
      ok: boolean2(),
      error: string2().optional(),
      gained: number2(),
      alreadyClaimed: boolean2(),
      profile: accountProfileSchema.nullable()
    }),
    async handler(ctx, args) {
      const row = await authedAccount(ctx, args.accountId, args.token);
      if (!row)
        return { ok: false, error: "帳號登入已失效", gained: 0, alreadyClaimed: false, profile: null };
      const claimed = parseStringArray(row.claimedTargetRunsJson);
      const targetBest = Math.max(row.targetBest, args.score);
      const daily = accountDaily(row);
      creditDailyTarget(daily.progress, args.runId, args.score);
      if (claimed.includes(args.runId)) {
        const values = {
          targetBest,
          ...dailyValues(daily),
          updatedAt: new Date
        };
        await ctx.db().update(accounts).set(values).where(eq(accounts.id, row.id));
        ctx.invalidateQueries();
        return {
          ok: true,
          gained: 0,
          alreadyClaimed: true,
          profile: toAccountProfile({ ...row, ...values })
        };
      }
      if (args.score < TARGET_REWARD_SCORE || args.elapsedSeconds > TARGET_TIME_LIMIT_SECONDS) {
        const values = {
          targetBest,
          ...dailyValues(daily),
          updatedAt: new Date
        };
        await ctx.db().update(accounts).set(values).where(eq(accounts.id, row.id));
        ctx.invalidateQueries();
        return {
          ok: false,
          error: `要在 5 分鐘內打到 ${TARGET_REWARD_SCORE} 個靶才能領獎勵`,
          gained: 0,
          alreadyClaimed: false,
          profile: toAccountProfile({ ...row, ...values })
        };
      }
      const gems = Math.max(0, Math.min(GEM_CAP, row.energy));
      const nextGems = Math.min(GEM_CAP, gems + TARGET_REWARD_GEMS);
      const values = {
        energy: nextGems,
        targetBest,
        claimedTargetRunsJson: JSON.stringify([...claimed, args.runId].slice(-40)),
        ...dailyValues(daily),
        updatedAt: new Date
      };
      await ctx.db().update(accounts).set(values).where(eq(accounts.id, row.id));
      ctx.invalidateQueries();
      return {
        ok: true,
        gained: nextGems - gems,
        alreadyClaimed: false,
        profile: toAccountProfile({ ...row, ...values })
      };
    }
  }),
  recordTargetScore: defineAction({
    description: "保存打靶訓練的個人最高分到帳號，並把本局命中數計入每日任務（同一局重複回報只計增加的部分）。",
    request: object({
      ...accountAuthRequest,
      runId: string2().min(8).max(80).optional(),
      score: number2().int().min(0).max(1e5)
    }),
    response: accountResponseSchema,
    async handler(ctx, args) {
      const row = await authedAccount(ctx, args.accountId, args.token);
      if (!row)
        return { ok: false, error: "帳號登入已失效", profile: null };
      const targetBest = Math.max(row.targetBest, args.score);
      const daily = accountDaily(row);
      creditDailyTarget(daily.progress, args.runId ?? "", args.score);
      const values = {
        targetBest,
        ...dailyValues(daily),
        updatedAt: new Date
      };
      await ctx.db().update(accounts).set(values).where(eq(accounts.id, row.id));
      ctx.invalidateQueries();
      return { ok: true, profile: toAccountProfile({ ...row, ...values }) };
    }
  }),
  createRoom: defineAction({
    description: "依所選地圖與模式建立線上對戰房間（預設指定玩家房間，可改公開配對；超狂暴機器人來襲可選 4–8 人），回傳 6 碼房間代碼。",
    request: object({
      name: string2().trim().min(1).max(12),
      weapon: string2().max(16),
      skin: string2().max(40).default(""),
      mapId: _enum(MAP_IDS),
      modeId: _enum(MODE_IDS),
      visibility: _enum(["private", "public"]).default("private"),
      playerCount: number2().int().min(4).max(8).optional(),
      aiDifficulty: _enum(["easy", "normal", "hard", "hell"]).default("normal")
    }),
    response: roomStateResponse,
    async handler(ctx, args) {
      if (!takeToken(`create:${rateKey(ctx, `name:${nameKey(args.name)}`)}`, 8, 8 / 60) || !takeToken("create:global", 240, 4)) {
        return rateLimitedState("", "", "開房太頻繁，請稍後再試");
      }
      await sweepAbandonedRooms(ctx);
      return createRoomFor(ctx, args);
    }
  }),
  joinRoom: defineAction({
    description: "用 6 碼代碼加入線上對戰房間，依房間模式自動分配隊伍；指定玩家房間需名字在邀請名單上。重進同一房間會回收原本座位，不重複佔位。",
    request: object({
      code: string2().trim().min(4).max(8),
      name: string2().trim().min(1).max(12),
      weapon: string2().max(16),
      skin: string2().max(40).default(""),
      prevPlayerId: string2().max(40).optional(),
      prevToken: string2().max(80).optional()
    }),
    response: roomStateResponse,
    async handler(ctx, args) {
      const code = args.code.toUpperCase();
      const room = await getRoom(ctx, code);
      if (!room)
        return roomState(ctx, code, "");
      const joined = await joinRoomFor(ctx, room, args);
      invalidateRoomCache(code);
      return joined;
    }
  }),
  quickMatch: defineAction({
    description: "快速配對多人：加入同模式的公開配對房間（優先同地圖、人多的房間；超狂暴機器人來襲只配相同人數），沒有就開一間公開房間等其他玩家配對進來。AI 難度由房主決定，配進別人的房間就用該房的難度。",
    request: object({
      name: string2().trim().min(1).max(12),
      weapon: string2().max(16),
      skin: string2().max(40).default(""),
      mapId: _enum(MAP_IDS),
      modeId: _enum(MODE_IDS),
      playerCount: number2().int().min(4).max(8).optional(),
      aiDifficulty: _enum(["easy", "normal", "hard", "hell"]).default("normal")
    }),
    response: roomStateResponse,
    async handler(ctx, args) {
      const db = ctx.db();
      const mode = modeById(args.modeId);
      await sweepAbandonedRooms(ctx);
      const open = await db.select().from(rooms).where(and(eq(rooms.status, "lobby"), eq(rooms.visibility, "public"), eq(rooms.modeId, mode.id))).orderBy(desc(rooms.updatedAt)).limit(24);
      const candidates = [];
      for (const room of open) {
        if (isBossMode(mode) && clampBossPlayerCount(room.playerCount) !== clampBossPlayerCount(args.playerCount)) {
          continue;
        }
        const loaded = await roomPlayers2(ctx, room.code);
        const pruned = await pruneStaleHumans(ctx, room, loaded);
        if (pruned.roomDeleted)
          continue;
        const humans = pruned.players.filter((p) => p.isBot === 0);
        if (humans.length === 0 || humans.length >= roomCapacity(room, mode))
          continue;
        candidates.push({ room, humans: humans.length });
      }
      candidates.sort((a, b) => {
        const mapA = a.room.mapId === args.mapId ? 0 : 1;
        const mapB = b.room.mapId === args.mapId ? 0 : 1;
        if (mapA !== mapB)
          return mapA - mapB;
        if (a.humans !== b.humans)
          return b.humans - a.humans;
        return a.room.createdAt.getTime() - b.room.createdAt.getTime();
      });
      for (const candidate of candidates) {
        const joined = await joinRoomFor(ctx, candidate.room, args, true);
        if (joined.ok)
          return joined;
      }
      if (!takeToken(`create:${rateKey(ctx, `name:${nameKey(args.name)}`)}`, 8, 8 / 60) || !takeToken("create:global", 240, 4)) {
        return rateLimitedState("", "", "開房太頻繁，請稍後再試");
      }
      return createRoomFor(ctx, { ...args, visibility: "public" });
    }
  }),
  setRoomVisibility: defineAction({
    description: "房主切換招募方式：公開配對（任何人可快速配對進來）或指定玩家（只限邀請名單）。",
    request: object({
      code: string2().max(8),
      playerId: string2().max(40),
      token: string2().max(80),
      visibility: _enum(["private", "public"])
    }),
    response: roomStateResponse,
    async handler(ctx, args) {
      const gate = await hostRoom(ctx, args);
      if ("error" in gate)
        return gate.error;
      await ctx.db().update(rooms).set({
        visibility: args.visibility,
        status: "lobby",
        updatedAt: new Date
      }).where(eq(rooms.code, gate.room.code));
      ctx.invalidateQueries();
      return roomState(ctx, gate.room.code, args.playerId, "", false, true);
    }
  }),
  invitePlayer: defineAction({
    description: "房主邀請指定玩家：把名字加入邀請名單，房間改為指定玩家房間，只有名單上的名字能加入。",
    request: object({
      code: string2().max(8),
      playerId: string2().max(40),
      token: string2().max(80),
      name: string2().trim().min(1).max(12)
    }),
    response: roomStateResponse,
    async handler(ctx, args) {
      const gate = await hostRoom(ctx, args);
      if ("error" in gate)
        return gate.error;
      const room = gate.room;
      const fail = async (error) => {
        const s = await roomState(ctx, room.code, args.playerId, "", false, true);
        return { ...s, ok: false, error };
      };
      const players = await roomPlayers2(ctx, room.code);
      if (players.some((p) => p.isBot === 0 && nameKey(p.name) === nameKey(args.name))) {
        return fail(`「${args.name}」已經在房間裡了`);
      }
      const invites = await inviteNames(ctx, room.code);
      if (invites.some((n) => nameKey(n) === nameKey(args.name))) {
        return fail(`「${args.name}」已經在邀請名單上`);
      }
      if (invites.length >= 12)
        return fail("邀請名單最多 12 位玩家");
      const db = ctx.db();
      await db.insert(roomInvites).values({
        roomCode: room.code,
        playerName: args.name,
        nameKey: nameKey(args.name),
        createdAt: new Date
      });
      await db.update(rooms).set({ visibility: "private", status: "lobby", updatedAt: new Date }).where(eq(rooms.code, room.code));
      ctx.invalidateQueries();
      return roomState(ctx, room.code, args.playerId, "", false, true);
    }
  }),
  removeInvite: defineAction({
    description: "房主把一位玩家移出指定玩家邀請名單。",
    request: object({
      code: string2().max(8),
      playerId: string2().max(40),
      token: string2().max(80),
      name: string2().trim().min(1).max(12)
    }),
    response: roomStateResponse,
    async handler(ctx, args) {
      const gate = await hostRoom(ctx, args);
      if ("error" in gate)
        return gate.error;
      await ctx.db().delete(roomInvites).where(and(eq(roomInvites.roomCode, gate.room.code), eq(roomInvites.nameKey, nameKey(args.name))));
      ctx.invalidateQueries();
      return roomState(ctx, gate.room.code, args.playerId, "", false, true);
    }
  }),
  startRoom: defineAction({
    description: "房主開始比賽：重置分數，並依地圖與模式以 AI 補滿參戰者。",
    request: object({
      code: string2().max(8),
      playerId: string2().max(40),
      token: string2().max(80)
    }),
    response: roomStateResponse,
    async handler(ctx, args) {
      const code = args.code.toUpperCase();
      const room = await getRoom(ctx, code);
      if (!room)
        return roomState(ctx, code, args.playerId);
      const caller = (await roomPlayers2(ctx, code)).find((p) => p.playerId === args.playerId);
      if (!caller || caller.isBot === 1 || caller.token === "" || caller.token !== args.token) {
        const s = await roomState(ctx, code, args.playerId);
        return { ...s, ok: false, error: "身分驗證失敗" };
      }
      if (room.hostId !== args.playerId) {
        const s = await roomState(ctx, code, args.playerId);
        return { ...s, ok: false, error: "只有房主可以開始比賽" };
      }
      const db = ctx.db();
      const { map, mode } = roomConfig(room);
      markSeen(code, args.playerId);
      const loaded = await roomPlayers2(ctx, code);
      const existing = (await pruneStaleHumans(ctx, room, loaded, args.playerId)).players;
      const humans = existing.filter((p) => p.isBot === 0);
      const capacity = roomCapacity(room, mode);
      if (humans.length > capacity) {
        const s = await roomState(ctx, code, args.playerId);
        return { ...s, ok: false, error: `真人數超過 ${mode.label} 上限（${capacity} 人）` };
      }
      const bossMode = isBossMode(mode);
      const playerCount = bossMode ? capacity : 0;
      const bossMaxHp = bossMode ? bossHpForPlayers(playerCount) : 0;
      const rosterIds = [
        ...humans.map((p) => p.playerId),
        ...Array.from({ length: capacity - humans.length }, (_, i) => `bot-${i}`)
      ];
      const bossId = bossMode ? rosterIds[Math.floor(Math.random() * rosterIds.length)] ?? "" : "";
      dropHotPosition(code);
      invalidateRoomCache(code);
      const now = new Date;
      const writes = [];
      for (const p of existing) {
        if (p.isBot === 1) {
          writes.push(db.delete(roomPlayers).where(eq(roomPlayers.id, p.id)));
        }
      }
      const teamCounts = [0, 0];
      let ffaSlot = 0;
      for (const p of humans) {
        const isBoss = bossMode && p.playerId === bossId;
        const team = bossMode ? isBoss ? 1 : 0 : normalizedTeam(mode, p.team);
        const slot = bossMode ? ffaSlot++ : team >= 0 ? (teamCounts[team] = (teamCounts[team] ?? 0) + 1) - 1 : ffaSlot++;
        writes.push(db.update(roomPlayers).set({
          team,
          color: colorFor(mode, team, slot),
          hp: isBoss ? bossMaxHp : PLAYER_MAX_HP,
          shield: isBoss ? BOSS_SHIELD : 0,
          kills: 0,
          deaths: 0,
          headshotKills: 0,
          meleeKills: 0,
          roundKills: 0,
          roundDeaths: 0,
          alive: 1,
          firing: 0,
          respawnAt: null,
          ...spawnValues(map, mode, team, slot, playerCount),
          updatedAt: now
        }).where(eq(roomPlayers.id, p.id)));
      }
      let botIndex = 0;
      const addBot = (team, slot) => {
        const i = botIndex++;
        const isBoss = bossMode && `bot-${i}` === bossId;
        writes.push(db.insert(roomPlayers).values({
          roomCode: code,
          playerId: `bot-${i}`,
          name: BOT_NAMES[(humans.length + i) % BOT_NAMES.length] ?? `AI-${i}`,
          weapon: BOT_WEAPONS[i % BOT_WEAPONS.length] ?? "ar",
          skinId: `${BOT_WEAPONS[i % BOT_WEAPONS.length] ?? "ar"}:${["rare", "epic", "legendary", "rare", "epic", "mythic"][i % 6]}`,
          isBot: 1,
          team: bossMode ? isBoss ? 1 : 0 : team,
          color: colorFor(mode, team, slot),
          hp: isBoss ? bossMaxHp : PLAYER_MAX_HP,
          shield: isBoss ? BOSS_SHIELD : 0,
          ...spawnValues(map, mode, team, slot, playerCount),
          updatedAt: now
        }));
      };
      if (mode.teamSize > 0) {
        for (const team of [0, 1]) {
          for (let slot = teamCounts[team] ?? 0;slot < mode.teamSize; slot++) {
            addBot(team, slot);
          }
        }
      } else {
        for (let slot = humans.length;slot < capacity; slot++) {
          addBot(bossMode ? 0 : -1, slot);
        }
      }
      writes.push(db.update(rooms).set({
        status: "playing",
        targetKills: mode.targetKills,
        playerCount,
        bossId,
        bossMaxHp,
        bossBrokenUntil: null,
        bossBarrageAt: null,
        bossBarrageSeed: 0,
        bossBarrageCount: 0,
        roundWins0: 0,
        roundWins1: 0,
        roundNumber: 1,
        lastRoundWinner: -1,
        transitionAt: null,
        transitionKind: "",
        lastKillerId: "",
        lastVictimId: "",
        lastKillWeapon: "",
        lastKillHead: 0,
        lastKillDamage: 0,
        lastDeathAt: null,
        startedAt: new Date(Date.now() + (bossMode ? BOSS_INTRO_SECONDS : OPENING_SECONDS) * 1000),
        updatedAt: now
      }).where(eq(rooms.code, code)));
      await runBatch(db, writes);
      ctx.invalidateQueries();
      invalidateRoomCache(code);
      return roomState(ctx, code, args.playerId, "", false, true);
    }
  }),
  updateRoomSettings: defineAction({
    description: "房主在大廳切換地圖與模式（超狂暴機器人來襲可調整 4–8 人），並重新分配隊伍與出生點。",
    request: object({
      code: string2().max(8),
      playerId: string2().max(40),
      token: string2().max(80),
      mapId: _enum(MAP_IDS),
      modeId: _enum(MODE_IDS),
      playerCount: number2().int().min(4).max(8).optional(),
      aiDifficulty: _enum(["easy", "normal", "hard", "hell"]).optional()
    }),
    response: roomStateResponse,
    async handler(ctx, args) {
      const code = args.code.toUpperCase();
      const room = await getRoom(ctx, code);
      if (!room)
        return roomState(ctx, code, args.playerId);
      const existing = await roomPlayers2(ctx, code);
      const caller = existing.find((p) => p.playerId === args.playerId);
      if (!caller || caller.isBot === 1 || caller.token === "" || caller.token !== args.token) {
        const s = await roomState(ctx, code, args.playerId);
        return { ...s, ok: false, error: "身分驗證失敗" };
      }
      if (room.hostId !== args.playerId) {
        const s = await roomState(ctx, code, args.playerId);
        return { ...s, ok: false, error: "只有房主可以切換地圖與模式" };
      }
      if (room.status === "playing") {
        const s = await roomState(ctx, code, args.playerId);
        return { ...s, ok: false, error: "比賽進行中不能切換地圖與模式" };
      }
      const { map, mode, playerCount } = resolveConfig(args.mapId, args.modeId, args.playerCount);
      markSeen(code, args.playerId);
      const prunedSettings = await pruneStaleHumans(ctx, room, existing, args.playerId);
      const humans = prunedSettings.players.filter((p) => p.isBot === 0);
      const capacity = modeCapacity(mode, playerCount);
      if (humans.length > capacity) {
        const s = await roomState(ctx, code, args.playerId);
        return {
          ...s,
          ok: false,
          error: `目前有 ${humans.length} 名真人，超過 ${mode.label} 上限（${capacity} 人），請先提高人數或換模式`
        };
      }
      const db = ctx.db();
      const now = new Date;
      const writes = [];
      for (const p of existing) {
        if (p.isBot === 1) {
          writes.push(db.delete(roomPlayers).where(eq(roomPlayers.id, p.id)));
        }
      }
      const orderedHumans = [
        ...humans.filter((p) => p.playerId === room.hostId),
        ...humans.filter((p) => p.playerId !== room.hostId)
      ];
      const teamCounts = [0, 0];
      for (let i = 0;i < orderedHumans.length; i++) {
        const p = orderedHumans[i];
        if (!p)
          continue;
        const team = isBossMode(mode) ? 0 : mode.teamSize > 0 ? i % 2 : -1;
        const slot = team > 0 || team === 0 && mode.teamSize > 0 ? (teamCounts[team] = (teamCounts[team] ?? 0) + 1) - 1 : i;
        writes.push(db.update(roomPlayers).set({
          team,
          color: colorFor(mode, team, slot),
          hp: PLAYER_MAX_HP,
          shield: 0,
          kills: 0,
          deaths: 0,
          headshotKills: 0,
          meleeKills: 0,
          roundKills: 0,
          roundDeaths: 0,
          alive: 1,
          firing: 0,
          respawnAt: null,
          ...spawnValues(map, mode, team, slot, playerCount),
          updatedAt: now
        }).where(eq(roomPlayers.id, p.id)));
      }
      writes.push(db.update(rooms).set({
        status: "lobby",
        mapId: map.id,
        modeId: mode.id,
        aiDifficulty: args.aiDifficulty ?? room.aiDifficulty,
        targetKills: mode.targetKills,
        playerCount,
        bossId: "",
        bossMaxHp: isBossMode(mode) ? bossHpForPlayers(playerCount) : 0,
        bossBrokenUntil: null,
        bossBarrageAt: null,
        bossBarrageSeed: 0,
        bossBarrageCount: 0,
        roundWins0: 0,
        roundWins1: 0,
        roundNumber: 1,
        lastRoundWinner: -1,
        transitionAt: null,
        transitionKind: "",
        lastKillerId: "",
        lastVictimId: "",
        lastKillWeapon: "",
        lastKillHead: 0,
        lastKillDamage: 0,
        lastDeathAt: null,
        startedAt: null,
        updatedAt: now
      }).where(eq(rooms.code, code)));
      await runBatch(db, writes);
      ctx.invalidateQueries();
      return roomState(ctx, code, args.playerId, "", false, true);
    }
  }),
  syncRoom: defineAction({
    description: "同步自己的位置與命中事件（房主同時同步 AI），回傳全房間玩家狀態；伺服器結算傷害、擊殺與重生。",
    request: object({
      code: string2().max(8),
      seq: number2().int().min(0).max(2147483647).default(0),
      playerId: string2().max(40),
      token: string2().max(80),
      x: number2(),
      y: number2(),
      z: number2(),
      yaw: number2(),
      pitch: number2(),
      weapon: string2().max(16),
      skin: string2().max(40).default(""),
      firing: boolean2().default(false),
      inGame: boolean2().default(true),
      hits: array(object({
        shooterId: string2().max(40),
        targetId: string2().max(40),
        dmg: number2().min(0).max(600),
        weapon: string2().max(16).default(""),
        head: boolean2().default(false)
      })).max(40).default([]),
      compact: boolean2().default(false),
      rosterHash: string2().max(16).default(""),
      bots: array(object({
        playerId: string2().max(40),
        x: number2(),
        y: number2(),
        z: number2(),
        yaw: number2(),
        pitch: number2(),
        firing: boolean2().default(false)
      })).max(7).default([]),
      throws: array(object({
        id: string2().max(64),
        ownerId: string2().max(40),
        kind: string2().max(16),
        x: number2(),
        y: number2(),
        z: number2(),
        vx: number2(),
        vy: number2(),
        vz: number2()
      })).max(6).default([]),
      meleeFx: array(object({
        id: string2().max(64),
        ownerId: string2().max(40),
        kind: string2().max(24),
        targetId: string2().max(40),
        x: number2(),
        y: number2(),
        z: number2(),
        dx: number2(),
        dz: number2(),
        power: number2()
      })).max(24).default([])
    }),
    response: roomStateResponse,
    async handler(ctx, args) {
      const code = args.code.toUpperCase();
      if (!takeToken(`sync:${code}:${args.playerId}`, 60, 40)) {
        return rateLimitedState(code, args.playerId, "同步太頻繁", args.seq);
      }
      return withRoomLock(code, () => syncRoomLocked(ctx, args));
    }
  }),
  bossBarrage: defineAction({
    description: "狂暴模式特殊招：血量低於 500 的 Boss（或房主代 AI Boss）發射 6–7 顆飛彈到地圖隨機位置，伺服器蓋章發射時間與種子讓全房間同步。",
    request: object({
      code: string2().max(8),
      playerId: string2().max(40),
      token: string2().max(80)
    }),
    response: roomStateResponse,
    async handler(ctx, args) {
      const code = args.code.toUpperCase();
      const room = await getRoom(ctx, code);
      if (!room)
        return roomState(ctx, code, args.playerId);
      const { mode } = roomConfig(room);
      const players = await roomPlayers2(ctx, code);
      const caller = players.find((p) => p.playerId === args.playerId);
      if (!caller || caller.isBot === 1 || caller.token === "" || caller.token !== args.token) {
        const s = await roomState(ctx, code, args.playerId);
        return { ...s, ok: false, error: "身分驗證失敗" };
      }
      const boss = players.find((p) => p.playerId === room.bossId);
      const now = new Date;
      const live = room.status === "playing" && room.startedAt !== null && now.getTime() >= room.startedAt.getTime() && room.transitionAt === null;
      const authorized = args.playerId === room.bossId || room.hostId === args.playerId && boss?.isBot === 1;
      const enraged = !!boss && boss.alive === 1 && boss.hp > 0 && boss.hp < BOSS_ENRAGE_HP;
      const cooledDown = room.bossBarrageAt === null || now.getTime() - room.bossBarrageAt.getTime() >= 8000;
      if (!isBossMode(mode) || !live || !authorized || !enraged || !cooledDown) {
        return roomState(ctx, code, args.playerId);
      }
      const count = BOSS_MISSILE_MIN + Math.floor(Math.random() * (BOSS_MISSILE_MAX - BOSS_MISSILE_MIN + 1));
      const seed = Math.floor(Math.random() * 2147483647);
      await ctx.db().update(rooms).set({
        bossBarrageAt: now,
        bossBarrageSeed: seed,
        bossBarrageCount: count,
        updatedAt: now
      }).where(eq(rooms.code, code));
      invalidateRoomCache(code);
      ctx.invalidateQueries();
      return roomState(ctx, code, args.playerId);
    }
  }),
  leaveRoom: defineAction({
    description: "離開線上房間。",
    request: object({
      code: string2().max(8),
      playerId: string2().max(40),
      token: string2().max(80)
    }),
    response: object({ ok: boolean2() }),
    async handler(ctx, args) {
      const db = ctx.db();
      const code = args.code.toUpperCase();
      const room = await getRoom(ctx, code);
      const players = await roomPlayers2(ctx, code);
      const caller = players.find((p) => p.playerId === args.playerId && p.isBot === 0 && p.token !== "" && p.token === args.token);
      if (!room || !caller)
        return { ok: true };
      dropHotPosition(code, args.playerId);
      dropSeen(code, args.playerId);
      invalidateRoomCache(code);
      const writes = [
        db.delete(roomPlayers).where(and(eq(roomPlayers.roomCode, code), eq(roomPlayers.playerId, args.playerId), eq(roomPlayers.token, args.token)))
      ];
      const forfeit = forfeitWrite(ctx, room, [caller]);
      if (forfeit)
        writes.push(forfeit);
      const humansLeft = players.filter((p) => p.playerId !== args.playerId && p.isBot === 0);
      const nextHost = humansLeft[0];
      if (humansLeft.length === 0) {
        writes.push(db.delete(roomPlayers).where(eq(roomPlayers.roomCode, code)), db.delete(roomInvites).where(eq(roomInvites.roomCode, code)), db.delete(rooms).where(eq(rooms.code, code)));
        await runBatch(db, writes);
        dropHotPosition(code);
        dropSeen(code);
      } else {
        if (room.hostId === args.playerId && nextHost) {
          writes.push(db.update(rooms).set({ hostId: nextHost.playerId, updatedAt: new Date }).where(eq(rooms.code, code)));
        }
        await runBatch(db, writes);
      }
      ctx.invalidateQueries();
      return { ok: true };
    }
  })
};

// entry.ts
if (!globalThis.crypto) {
  globalThis.crypto = import_node_crypto.webcrypto;
}
var VERSION = "3.7";
var PORT = Number(process.env.PORT || 3000);
var ROOT_DIR = import_node_path.default.dirname(import_node_path.default.resolve(process.argv[1] || "server.js"));
var PUBLIC_DIR = import_node_path.default.join(ROOT_DIR, "public");
var DATA_FILE = process.env.RIFTLINE_DATA_FILE || import_node_path.default.join(ROOT_DIR, "riftline-data.json");
var tables = new Map;
var counters = new Map;
for (const t of Object.values(exports_schema)) {
  if (t && t.__table) {
    tables.set(t.__table, []);
    counters.set(t.__table, 1);
  }
}
var PERSIST_TABLES = ["accounts", "stats"];
var INDEX_COLS = {
  rooms: ["code", "id", "modeId"],
  room_players: ["roomCode", "id", "playerId"],
  room_invites: ["roomCode", "id", "nameKey"],
  accounts: ["id", "transferCodeHash"],
  stats: ["id"]
};
var tableIndexes = new Map;
for (const [name, cols] of Object.entries(INDEX_COLS)) {
  const byCol = new Map;
  for (const col of cols)
    byCol.set(col, new Map);
  tableIndexes.set(name, byCol);
}
function indexKey(v) {
  return v === null || typeof v === "string" || typeof v === "number" || typeof v === "boolean" ? v : undefined;
}
function indexAdd(name, row) {
  const byCol = tableIndexes.get(name);
  if (!byCol)
    return;
  for (const [col, idx] of byCol) {
    const key = indexKey(row[col]);
    if (key === undefined)
      continue;
    let bucket = idx.get(key);
    if (!bucket) {
      bucket = new Set;
      idx.set(key, bucket);
    }
    bucket.add(row);
  }
}
function indexRemove(name, row) {
  const byCol = tableIndexes.get(name);
  if (!byCol)
    return;
  for (const [col, idx] of byCol) {
    const key = indexKey(row[col]);
    if (key === undefined)
      continue;
    const bucket = idx.get(key);
    if (bucket) {
      bucket.delete(row);
      if (bucket.size === 0)
        idx.delete(key);
    }
  }
}
function collectEqs(pred, out) {
  if (!pred)
    return out;
  if (pred.__eqCol !== undefined)
    out.push(pred);
  if (Array.isArray(pred.__preds))
    for (const p of pred.__preds)
      collectEqs(p, out);
  return out;
}
function indexCandidates(name, pred) {
  const byCol = tableIndexes.get(name);
  if (!byCol || !pred)
    return null;
  let best = null;
  for (const eqPred of collectEqs(pred, [])) {
    const idx = byCol.get(eqPred.__eqCol);
    if (!idx)
      continue;
    const key = indexKey(eqPred.__eqVal);
    if (key === undefined)
      continue;
    const bucket = idx.get(key);
    const size = bucket ? bucket.size : 0;
    if (best === null || size < best.size)
      best = { bucket, size };
    if (size === 0)
      break;
  }
  if (best === null)
    return null;
  return best.bucket ? [...best.bucket] : [];
}
var persistDirty = new Map(PERSIST_TABLES.map((name) => [name, new Set]));
var persistRowJson = new WeakMap;
var saveTimer = null;
var saveInFlight = false;
var saveQueued = false;
function markPersistDirty(name, row) {
  persistDirty.get(name)?.add(row);
}
function buildSnapshot() {
  const parts = [];
  for (const name of PERSIST_TABLES) {
    const dirty = persistDirty.get(name);
    const rows = tables.get(name) || [];
    const rowParts = new Array(rows.length);
    for (let i = 0;i < rows.length; i++) {
      const row = rows[i];
      let json = dirty.has(row) ? undefined : persistRowJson.get(row);
      if (json === undefined) {
        json = JSON.stringify(row);
        persistRowJson.set(row, json);
      }
      rowParts[i] = json;
    }
    dirty.clear();
    parts.push(JSON.stringify(name) + ":[" + rowParts.join(",") + "]");
  }
  return "{" + parts.join(",") + "}";
}
function flushSaveAsync() {
  if (saveInFlight) {
    saveQueued = true;
    return;
  }
  saveInFlight = true;
  const tmpFile = DATA_FILE + ".tmp";
  const snapshot = PERSIST_TABLES.map((name) => {
    const dirty = persistDirty.get(name);
    persistDirty.set(name, new Set);
    return { name, rows: [...tables.get(name) || []], dirty };
  });
  const stream = import_node_fs.default.createWriteStream(tmpFile);
  stream.on("error", () => {
    saveInFlight = false;
  });
  const writeChunk = (chunk) => new Promise((resolve) => {
    if (stream.write(chunk))
      resolve();
    else
      stream.once("drain", resolve);
  });
  (async () => {
    try {
      await writeChunk("{");
      for (let t = 0;t < snapshot.length; t++) {
        const { name, rows, dirty } = snapshot[t];
        await writeChunk((t > 0 ? "," : "") + JSON.stringify(name) + ":[");
        for (let i = 0;i < rows.length; i += 500) {
          const parts = [];
          const end = Math.min(rows.length, i + 500);
          for (let j = i;j < end; j++) {
            const row = rows[j];
            let json = dirty.has(row) ? undefined : persistRowJson.get(row);
            if (json === undefined) {
              json = JSON.stringify(row);
              persistRowJson.set(row, json);
            }
            parts.push(json);
          }
          await writeChunk((i > 0 ? "," : "") + parts.join(","));
          await new Promise((resolve) => setImmediate(resolve));
        }
        await writeChunk("]");
      }
      await writeChunk("}");
      await new Promise((resolve) => stream.end(() => resolve()));
      await new Promise((resolve) => import_node_fs.default.rename(tmpFile, DATA_FILE, () => resolve()));
    } catch {}
    saveInFlight = false;
    if (saveQueued) {
      saveQueued = false;
      flushSaveAsync();
    }
  })();
}
function scheduleSave() {
  if (saveTimer)
    return;
  saveTimer = setTimeout(() => {
    saveTimer = null;
    flushSaveAsync();
  }, 500);
  saveTimer.unref?.();
}
function flushSaveSync() {
  try {
    const tmpFile = DATA_FILE + ".tmp";
    import_node_fs.default.writeFileSync(tmpFile, buildSnapshot());
    import_node_fs.default.renameSync(tmpFile, DATA_FILE);
  } catch {}
}
process.on("SIGTERM", () => {
  flushSaveSync();
  process.exit(0);
});
process.on("SIGINT", () => {
  flushSaveSync();
  process.exit(0);
});
try {
  const raw = JSON.parse(import_node_fs.default.readFileSync(DATA_FILE, "utf8"));
  for (const name of PERSIST_TABLES) {
    if (Array.isArray(raw[name])) {
      tables.set(name, raw[name].map((r) => {
        for (const k of Object.keys(r)) {
          if (k.endsWith("At") && typeof r[k] === "string")
            r[k] = new Date(r[k]);
        }
        return r;
      }));
    }
  }
} catch {}
for (const [name, rows] of tables)
  for (const row of rows)
    indexAdd(name, row);
for (const name of PERSIST_TABLES)
  for (const row of tables.get(name) || [])
    persistRowJson.set(row, JSON.stringify(row));
function lazy2(fn) {
  let done = false;
  let val;
  return {
    then(res, rej) {
      try {
        if (!done) {
          val = fn();
          done = true;
        }
      } catch (e) {
        return Promise.reject(e).then(res, rej);
      }
      return Promise.resolve(val).then(res, rej);
    }
  };
}

class MemDb {
  select(fields) {
    let table;
    let pred = null;
    let sorter = null;
    let lim = Infinity;
    const q = {
      from(t) {
        table = t;
        return q;
      },
      where(p) {
        pred = p;
        return q;
      },
      orderBy(s) {
        sorter = s;
        return q;
      },
      limit(n) {
        lim = n;
        return q;
      },
      then(res, rej) {
        try {
          const candidates = indexCandidates(table.__table, pred);
          const source = candidates ?? tables.get(table.__table) ?? [];
          let rows;
          const sorted = sorter?.__asc || sorter?.__desc;
          if (!pred) {
            rows = [...source];
          } else if (!sorted && lim !== Infinity) {
            rows = [];
            for (const row of source) {
              if (pred(row)) {
                rows.push(row);
                if (rows.length >= lim)
                  break;
              }
            }
            return Promise.resolve(project(rows)).then(res, rej);
          } else {
            rows = source.filter(pred);
          }
          if (sorter?.__asc) {
            const col = sorter.__asc;
            rows.sort((a, b) => a[col] > b[col] ? 1 : -1);
          } else if (sorter?.__desc) {
            const col = sorter.__desc;
            rows.sort((a, b) => a[col] < b[col] ? 1 : -1);
          }
          return Promise.resolve(project(rows.slice(0, lim))).then(res, rej);
        } catch (e) {
          return Promise.reject(e).then(res, rej);
        }
      }
    };
    function project(rows) {
      if (!fields)
        return rows;
      return rows.map((row) => {
        const out = {};
        for (const [key, col] of Object.entries(fields))
          out[key] = row[col.__col];
        return out;
      });
    }
    return q;
  }
  insert(table) {
    return {
      values: (vals) => lazy2(() => {
        const rows = tables.get(table.__table);
        for (const v of Array.isArray(vals) ? vals : [vals]) {
          const row = {};
          for (const [key, col] of Object.entries(table.__cols)) {
            if (v[key] !== undefined)
              row[key] = v[key];
            else if (col.__auto)
              row[key] = counters.get(table.__table);
            else if (col.__defaultFn)
              row[key] = col.__defaultFn();
            else if (col.__default !== undefined)
              row[key] = col.__default;
            else
              row[key] = null;
            if (col.__auto && typeof row[key] === "number") {
              counters.set(table.__table, Math.max(counters.get(table.__table), row[key] + 1));
            }
          }
          rows.push(row);
          indexAdd(table.__table, row);
          markPersistDirty(table.__table, row);
        }
        if (PERSIST_TABLES.includes(table.__table))
          scheduleSave();
      })
    };
  }
  update(table) {
    let setVals = {};
    const u = {
      set(v) {
        setVals = v;
        return u;
      },
      where: (pred) => {
        const exec = () => {
          const matched = [];
          const candidates = indexCandidates(table.__table, pred);
          const source = candidates ?? tables.get(table.__table) ?? [];
          for (const row of source) {
            if (!pred || pred(row)) {
              indexRemove(table.__table, row);
              Object.assign(row, setVals);
              indexAdd(table.__table, row);
              markPersistDirty(table.__table, row);
              matched.push(row);
            }
          }
          if (matched.length > 0 && PERSIST_TABLES.includes(table.__table))
            scheduleSave();
          return matched;
        };
        const base = lazy2(exec);
        base.returning = (fields) => lazy2(() => exec().map((row) => {
          const out = {};
          for (const [k, col] of Object.entries(fields))
            out[k] = row[col.__col];
          return out;
        }));
        return base;
      }
    };
    return u;
  }
  delete(table) {
    return {
      where: (pred) => lazy2(() => {
        const rows = tables.get(table.__table) || [];
        const candidates = indexCandidates(table.__table, pred);
        const doomed = new Set;
        for (const row of candidates ?? rows) {
          if (!pred || pred(row))
            doomed.add(row);
        }
        if (doomed.size > 0) {
          for (const row of doomed) {
            indexRemove(table.__table, row);
            persistDirty.get(table.__table)?.delete(row);
            persistRowJson.delete(row);
          }
          tables.set(table.__table, rows.filter((r) => !doomed.has(r)));
          if (PERSIST_TABLES.includes(table.__table))
            scheduleSave();
        }
      })
    };
  }
  async batch(items) {
    for (const item of items)
      await item;
    return [];
  }
}
var db = new MemDb;
var ctx = { db: () => db, invalidateQueries: () => {} };
var MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".json": "application/json; charset=utf-8",
  ".woff2": "font/woff2",
  ".glb": "model/gltf-binary"
};
var rateBuckets2 = new Map;
var rateLimitedCount = 0;
function rateAllow(key, burst, refillPerSec) {
  const now = Date.now();
  let bucket = rateBuckets2.get(key);
  if (!bucket) {
    if (rateBuckets2.size >= 50000) {
      for (const [k, b] of rateBuckets2)
        if (now - b.last > 600000)
          rateBuckets2.delete(k);
    }
    bucket = { tokens: burst, last: now };
    rateBuckets2.set(key, bucket);
  }
  bucket.tokens = Math.min(burst, bucket.tokens + (now - bucket.last) / 1000 * refillPerSec);
  bucket.last = now;
  if (bucket.tokens >= 1) {
    bucket.tokens -= 1;
    return true;
  }
  rateLimitedCount += 1;
  return false;
}
function clientIp(req) {
  const forwarded = String(req.headers["x-forwarded-for"] || "").split(",")[0]?.trim();
  const ip = forwarded || req.socket?.remoteAddress || "";
  return ip.slice(0, 64);
}
var MAX_ROOMS = Number(process.env.RIFTLINE_MAX_ROOMS || 1500);
function actionRateAllowed(req, action, args) {
  const ip = clientIp(req);
  if (action === "syncRoom") {
    const playerKey = "sync:" + String(args.code || "").toUpperCase() + "|" + String(args.playerId || "");
    return rateAllow(playerKey, 100, 45) && rateAllow("syncip:" + ip, 20000, 1e4);
  }
  if (action === "createRoom") {
    if ((tables.get("rooms") || []).length >= MAX_ROOMS)
      return false;
    return rateAllow("create:" + ip, 60, 20 / 60) && rateAllow("create:global", 600, 300 / 60);
  }
  if (action === "quickMatch") {
    return rateAllow("quick:" + ip, 60, 30 / 60);
  }
  if (action === "ensureAccount") {
    return rateAllow("ensure:" + ip, 300, 120 / 60) && rateAllow("ensure:global", 2000, 1000 / 60);
  }
  return true;
}
var ROOM_IDLE_MS = Number(process.env.RIFTLINE_ROOM_IDLE_MS || 6 * 3600000);
function cleanupAbandonedRooms() {
  try {
    const now = Date.now();
    const roomRows = tables.get("rooms") || [];
    const doomedCodes = [];
    for (const room of roomRows) {
      if (doomedCodes.length >= 200)
        break;
      const players = indexCandidates("room_players", {
        __eqCol: "roomCode",
        __eqVal: room.code
      }) || [];
      let humans = 0;
      let lastHumanAt = 0;
      for (const p of players) {
        if (p.isBot !== 0)
          continue;
        humans += 1;
        const at = p.updatedAt instanceof Date ? p.updatedAt.getTime() : 0;
        if (at > lastHumanAt)
          lastHumanAt = at;
      }
      const roomAt = room.updatedAt instanceof Date ? room.updatedAt.getTime() : 0;
      if (humans === 0 && now - roomAt > 3600000 || now - lastHumanAt > ROOM_IDLE_MS && now - roomAt > ROOM_IDLE_MS)
        doomedCodes.push(room.code);
    }
    if (doomedCodes.length > 0) {
      const doomed = new Set(doomedCodes);
      for (const name of ["room_players", "room_invites"]) {
        const rows = tables.get(name) || [];
        const kept = [];
        for (const row of rows) {
          if (doomed.has(row.roomCode))
            indexRemove(name, row);
          else
            kept.push(row);
        }
        tables.set(name, kept);
      }
      const keptRooms = [];
      for (const room of roomRows) {
        if (doomed.has(room.code))
          indexRemove("rooms", room);
        else
          keptRooms.push(room);
      }
      tables.set("rooms", keptRooms);
    }
    for (const [k, b] of rateBuckets2)
      if (now - b.last > 600000)
        rateBuckets2.delete(k);
  } catch {}
}
var cleanupTimer = setInterval(cleanupAbandonedRooms, 30000);
cleanupTimer.unref?.();
var CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, POST, OPTIONS",
  "access-control-allow-headers": "content-type, x-request-id"
};
function sendJson(req, res, status, body) {
  let buf = Buffer.from(JSON.stringify(body), "utf8");
  const headers = {
    ...CORS,
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    vary: "accept-encoding"
  };
  if (buf.length > 512 && /\bgzip\b/i.test(String(req.headers["accept-encoding"] || ""))) {
    try {
      buf = import_node_zlib.default.gzipSync(buf, { level: 1 });
      headers["content-encoding"] = "gzip";
    } catch {}
  }
  headers["content-length"] = buf.length;
  res.writeHead(status, headers);
  res.end(buf);
}
var gzipCache = new Map;
var staticCache = new Map;
function sendStatic(req, res, filePath, ext, content, cacheControl) {
  const headers = {
    ...CORS,
    "content-type": MIME[ext] || "application/octet-stream",
    "cache-control": cacheControl,
    vary: "accept-encoding"
  };
  let body = content;
  if (/\bgzip\b/i.test(String(req.headers["accept-encoding"] || "")) && [".html", ".js", ".css", ".svg", ".json"].includes(ext) && content.length > 1024) {
    try {
      const stat = import_node_fs.default.statSync(filePath);
      const key = `${filePath}:${stat.mtimeMs}:${stat.size}`;
      let cached = gzipCache.get(key);
      if (!cached) {
        cached = import_node_zlib.default.gzipSync(content, { level: 6 });
        if (gzipCache.size >= 8)
          gzipCache.clear();
        gzipCache.set(key, cached);
      }
      body = cached;
      headers["content-encoding"] = "gzip";
    } catch {
      body = content;
    }
  }
  headers["content-length"] = body.length;
  res.writeHead(200, headers);
  res.end(req.method === "HEAD" ? undefined : body);
}
var lastActionError = null;
var actionMap = Actions;
var server = import_node_http.default.createServer((req, res) => {
  req.on("error", () => {});
  res.on("error", () => {});
  let url;
  try {
    url = new URL(req.url || "/", "http://localhost");
  } catch {
    return sendJson(req, res, 400, { error: "請求格式錯誤" });
  }
  if (req.method === "OPTIONS") {
    res.writeHead(204, CORS);
    return res.end();
  }
  if (url.pathname === "/healthz") {
    return sendJson(req, res, 200, {
      ok: true,
      version: VERSION,
      rooms: (tables.get("rooms") || []).length,
      players: (tables.get("room_players") || []).length,
      accounts: (tables.get("accounts") || []).length,
      rateLimited: rateLimitedCount,
      lastActionError
    });
  }
  if (url.pathname === "/actions" && req.method === "POST") {
    let size = 0;
    let tooLarge = false;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > 256 * 1024)
        tooLarge = true;
      else
        chunks.push(chunk);
    });
    req.on("end", async () => {
      if (tooLarge)
        return sendJson(req, res, 413, { error: "請求太大" });
      let payload;
      try {
        const parsed = JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
        payload = parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
      } catch {
        return sendJson(req, res, 400, { error: "請求格式錯誤" });
      }
      const cfg = typeof payload.action === "string" ? actionMap[payload.action] : undefined;
      if (!cfg || typeof cfg.handler !== "function") {
        return sendJson(req, res, 404, {
          error: `未知動作：${String(payload.action)}`
        });
      }
      const rawArgs = payload.args && typeof payload.args === "object" && !Array.isArray(payload.args) ? payload.args : {};
      if (!actionRateAllowed(req, payload.action, rawArgs)) {
        return sendJson(req, res, 429, { error: "操作太頻繁，請稍後再試" });
      }
      try {
        let args = rawArgs;
        if (cfg.request?.parse)
          args = cfg.request.parse(args);
        const data = await cfg.handler(ctx, args);
        return sendJson(req, res, 200, { data });
      } catch (err) {
        const e = err;
        lastActionError = {
          action: String(payload.action),
          name: String(e?.name || "Error"),
          message: String(e?.message || err).slice(0, 300),
          at: new Date().toISOString()
        };
        if (e?.name === "ZodError") {
          return sendJson(req, res, 400, {
            error: "請求參數錯誤",
            detail: String(e?.message || "").slice(0, 500)
          });
        }
        console.error("action failed", payload.action, err);
        return sendJson(req, res, 500, { error: "伺服器發生錯誤，請稍後再試" });
      }
    });
    return;
  }
  if (req.method !== "GET" && req.method !== "HEAD") {
    return sendJson(req, res, 405, { error: "不支援的方法" });
  }
  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    return sendJson(req, res, 400, { error: "請求格式錯誤" });
  }
  if (pathname === "/")
    pathname = "/index.html";
  const baseName = import_node_path.default.posix.basename(pathname);
  const BLOCKED = new Set([
    "server.js",
    "package.json",
    "package-lock.json",
    "procfile",
    "render.yaml",
    "readme.md",
    ".gitignore",
    ".env",
    "riftline-data.json"
  ]);
  if (BLOCKED.has(baseName.toLowerCase()) || baseName.startsWith(".")) {
    return sendJson(req, res, 403, { error: "禁止存取" });
  }
  const ext = import_node_path.default.extname(baseName).toLowerCase();
  const candidates = [];
  if (Object.prototype.hasOwnProperty.call(MIME, ext)) {
    for (const candidate of [
      import_node_path.default.join(PUBLIC_DIR, pathname),
      import_node_path.default.join(ROOT_DIR, pathname),
      import_node_path.default.join(ROOT_DIR, baseName),
      import_node_path.default.join(PUBLIC_DIR, baseName)
    ]) {
      const normalized = import_node_path.default.normalize(candidate);
      if ((normalized === ROOT_DIR || normalized.startsWith(ROOT_DIR + import_node_path.default.sep)) && !candidates.includes(normalized))
        candidates.push(normalized);
    }
  }
  const indexCandidates = [
    import_node_path.default.join(PUBLIC_DIR, "index.html"),
    import_node_path.default.join(ROOT_DIR, "index.html")
  ];
  const tryRead = (files, index, onFound, onMissing) => {
    if (index >= files.length)
      return onMissing();
    const filePath = files[index];
    import_node_fs.default.stat(filePath, (statErr, stat) => {
      if (statErr || !stat.isFile())
        return tryRead(files, index + 1, onFound, onMissing);
      const cached = staticCache.get(filePath);
      if (cached && cached.mtimeMs === stat.mtimeMs && cached.size === stat.size) {
        return onFound(cached.content, filePath);
      }
      import_node_fs.default.readFile(filePath, (err, content) => {
        if (err)
          return tryRead(files, index + 1, onFound, onMissing);
        if (staticCache.size > 16)
          staticCache.clear();
        staticCache.set(filePath, {
          mtimeMs: stat.mtimeMs,
          size: stat.size,
          content
        });
        return onFound(content, filePath);
      });
    });
  };
  tryRead(candidates, 0, (content, filePath) => {
    const immutable = pathname.startsWith("/assets/") || /^(index|aether|atlas)-[a-z0-9]+\.(js|css|glb)$/i.test(baseName);
    sendStatic(req, res, filePath, ext, content, immutable ? "public, max-age=31536000, immutable" : "no-cache");
  }, () => {
    tryRead(indexCandidates, 0, (index, filePath) => {
      sendStatic(req, res, filePath, ".html", index, "no-cache");
    }, () => sendJson(req, res, 404, { error: "找不到檔案" }));
  });
});
server.on("connection", (socket) => {
  socket.setNoDelay(true);
  socket.on("error", () => {});
});
server.on("clientError", (err, socket) => {
  if (socket.writable)
    socket.end(`HTTP/1.1 400 Bad Request\r
Connection: close\r
\r
`);
  else
    socket.destroy();
});
server.maxConnections = 4096;
server.keepAliveTimeout = 65000;
server.headersTimeout = 66000;
server.requestTimeout = 30000;
server.listen(PORT, "0.0.0.0", () => {
  console.log(`裂空戰線 RIFTLINE ${VERSION} 伺服器已啟動： http://localhost:${PORT}`);
});
