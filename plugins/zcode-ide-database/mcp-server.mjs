import { createRequire as __zdbCreateRequire } from 'node:module'; const require = __zdbCreateRequire(import.meta.url);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/@ioredis/commands/built/commands.json
var require_commands = __commonJS({
  "node_modules/@ioredis/commands/built/commands.json"(exports, module) {
    module.exports = {
      acl: {
        arity: -2,
        flags: [],
        keyStart: 0,
        keyStop: 0,
        step: 0,
        subcommands: {
          cat: {
            arity: -2,
            flags: [
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          deluser: {
            arity: -3,
            flags: [
              "admin",
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_nodes",
            responsePolicy: "all_succeeded",
            step: 0
          },
          dryrun: {
            arity: -4,
            flags: [
              "admin",
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          genpass: {
            arity: -2,
            flags: [
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          getuser: {
            arity: 3,
            flags: [
              "admin",
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          help: {
            arity: 2,
            flags: [
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          list: {
            arity: 2,
            flags: [
              "admin",
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          load: {
            arity: 2,
            flags: [
              "admin",
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          log: {
            arity: -2,
            flags: [
              "admin",
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          save: {
            arity: 2,
            flags: [
              "admin",
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_nodes",
            responsePolicy: "all_succeeded",
            step: 0
          },
          setuser: {
            arity: -3,
            flags: [
              "admin",
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_nodes",
            responsePolicy: "all_succeeded",
            step: 0
          },
          users: {
            arity: 2,
            flags: [
              "admin",
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          whoami: {
            arity: 2,
            flags: [
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          }
        }
      },
      append: {
        arity: 3,
        flags: [
          "write",
          "denyoom",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      arcount: {
        arity: 2,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      ardel: {
        arity: -3,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      ardelrange: {
        arity: -4,
        flags: [
          "write"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      arget: {
        arity: 3,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      argetrange: {
        arity: 4,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      argrep: {
        arity: -6,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      arinfo: {
        arity: -2,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      arinsert: {
        arity: -3,
        flags: [
          "write",
          "denyoom",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      arlastitems: {
        arity: -3,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      arlen: {
        arity: 2,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      armget: {
        arity: -3,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      armset: {
        arity: -4,
        flags: [
          "write",
          "denyoom",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      arnext: {
        arity: 2,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      arop: {
        arity: -5,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      arring: {
        arity: -4,
        flags: [
          "write",
          "denyoom"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      arscan: {
        arity: -4,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      arseek: {
        arity: 3,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      arset: {
        arity: -4,
        flags: [
          "write",
          "denyoom",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      asking: {
        arity: 1,
        flags: [
          "fast"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      auth: {
        arity: -2,
        flags: [
          "noscript",
          "loading",
          "stale",
          "fast",
          "no_auth",
          "allow_busy"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      backup: {
        arity: 2,
        flags: [],
        keyStart: 0,
        keyStop: 0,
        step: 0,
        subcommands: {
          abort: {
            arity: 2,
            flags: [
              "admin",
              "noscript"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          cleanup: {
            arity: 2,
            flags: [
              "admin",
              "noscript"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          help: {
            arity: 2,
            flags: [
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          list: {
            arity: 2,
            flags: [
              "admin",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          seal: {
            arity: 2,
            flags: [
              "admin",
              "noscript"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          start: {
            arity: 2,
            flags: [
              "admin",
              "noscript"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          status: {
            arity: 2,
            flags: [
              "admin",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          }
        }
      },
      bgrewriteaof: {
        arity: 1,
        flags: [
          "admin",
          "noscript",
          "no_async_loading"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      bgsave: {
        arity: -1,
        flags: [
          "admin",
          "noscript",
          "no_async_loading"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      bitcount: {
        arity: -2,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      bitfield: {
        arity: -2,
        flags: [
          "write",
          "denyoom"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      bitfield_ro: {
        arity: -2,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      bitop: {
        arity: -4,
        flags: [
          "write",
          "denyoom"
        ],
        keyStart: 2,
        keyStop: -1,
        step: 1
      },
      bitpos: {
        arity: -3,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      bitrangeintarray: {
        arity: -4,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      bless: {
        arity: -2,
        flags: [],
        keyStart: 0,
        keyStop: 0,
        step: 0,
        subcommands: {
          clear: {
            arity: 4,
            flags: [
              "write",
              "fast"
            ],
            keyStart: 2,
            keyStop: 2,
            step: 1
          },
          get: {
            arity: 3,
            flags: [
              "fast"
            ],
            keyStart: 2,
            keyStop: 2,
            step: 1
          },
          scan: {
            arity: -4,
            flags: [],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "special",
            responsePolicy: "special",
            step: 0
          },
          set: {
            arity: 4,
            flags: [
              "write",
              "denyoom",
              "fast"
            ],
            keyStart: 2,
            keyStop: 2,
            step: 1
          }
        }
      },
      blmove: {
        arity: 6,
        flags: [
          "write",
          "denyoom",
          "blocking"
        ],
        keyStart: 1,
        keyStop: 2,
        step: 1
      },
      blmovem: {
        arity: -6,
        flags: [
          "write",
          "denyoom",
          "blocking"
        ],
        keyStart: 1,
        keyStop: 2,
        step: 1
      },
      blmpop: {
        arity: -5,
        flags: [
          "write",
          "blocking",
          "movablekeys"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      blpop: {
        arity: -3,
        flags: [
          "write",
          "blocking"
        ],
        keyStart: 1,
        keyStop: -2,
        step: 1
      },
      brpop: {
        arity: -3,
        flags: [
          "write",
          "blocking"
        ],
        keyStart: 1,
        keyStop: -2,
        step: 1
      },
      brpoplpush: {
        arity: 4,
        flags: [
          "write",
          "denyoom",
          "blocking"
        ],
        keyStart: 1,
        keyStop: 2,
        step: 1
      },
      bzmove: {
        arity: -5,
        flags: [
          "write",
          "denyoom",
          "blocking"
        ],
        keyStart: 1,
        keyStop: 2,
        step: 1
      },
      bzmpop: {
        arity: -5,
        flags: [
          "write",
          "blocking",
          "movablekeys"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      bzpopmax: {
        arity: -3,
        flags: [
          "write",
          "blocking",
          "fast"
        ],
        keyStart: 1,
        keyStop: -2,
        step: 1
      },
      bzpopmin: {
        arity: -3,
        flags: [
          "write",
          "blocking",
          "fast"
        ],
        keyStart: 1,
        keyStop: -2,
        step: 1
      },
      client: {
        arity: -2,
        flags: [],
        keyStart: 0,
        keyStop: 0,
        step: 0,
        subcommands: {
          caching: {
            arity: 3,
            flags: [
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          getname: {
            arity: 2,
            flags: [
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          getredir: {
            arity: 2,
            flags: [
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          help: {
            arity: 2,
            flags: [
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          id: {
            arity: 2,
            flags: [
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          info: {
            arity: 2,
            flags: [
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          kill: {
            arity: -3,
            flags: [
              "admin",
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          list: {
            arity: -2,
            flags: [
              "admin",
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          "no-evict": {
            arity: 3,
            flags: [
              "admin",
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          "no-touch": {
            arity: 3,
            flags: [
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          pause: {
            arity: -3,
            flags: [
              "admin",
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          reply: {
            arity: 3,
            flags: [
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          setinfo: {
            arity: 4,
            flags: [
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_nodes",
            responsePolicy: "all_succeeded",
            step: 0
          },
          setname: {
            arity: 3,
            flags: [
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_nodes",
            responsePolicy: "all_succeeded",
            step: 0
          },
          tracking: {
            arity: -3,
            flags: [
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          trackinginfo: {
            arity: 2,
            flags: [
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          unblock: {
            arity: -3,
            flags: [
              "admin",
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          unpause: {
            arity: 2,
            flags: [
              "admin",
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          }
        }
      },
      cluster: {
        arity: -2,
        flags: [],
        keyStart: 0,
        keyStop: 0,
        step: 0,
        subcommands: {
          addslots: {
            arity: -3,
            flags: [
              "admin",
              "stale",
              "no_async_loading"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          addslotsrange: {
            arity: -4,
            flags: [
              "admin",
              "stale",
              "no_async_loading"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          bumpepoch: {
            arity: 2,
            flags: [
              "admin",
              "stale",
              "no_async_loading"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          "count-failure-reports": {
            arity: 3,
            flags: [
              "admin",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          countkeysinslot: {
            arity: 3,
            flags: [
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          delslots: {
            arity: -3,
            flags: [
              "admin",
              "stale",
              "no_async_loading"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          delslotsrange: {
            arity: -4,
            flags: [
              "admin",
              "stale",
              "no_async_loading"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          failover: {
            arity: -2,
            flags: [
              "admin",
              "stale",
              "no_async_loading"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          flushslots: {
            arity: 2,
            flags: [
              "admin",
              "stale",
              "no_async_loading"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          forget: {
            arity: 3,
            flags: [
              "admin",
              "stale",
              "no_async_loading"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          getkeysinslot: {
            arity: 4,
            flags: [
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          help: {
            arity: 2,
            flags: [
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          info: {
            arity: 2,
            flags: [
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          keyslot: {
            arity: 3,
            flags: [
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          links: {
            arity: 2,
            flags: [
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          meet: {
            arity: -4,
            flags: [
              "admin",
              "stale",
              "no_async_loading"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          migration: {
            arity: -4,
            flags: [
              "admin",
              "stale",
              "no_async_loading"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          myid: {
            arity: 2,
            flags: [
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          myshardid: {
            arity: 2,
            flags: [
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          nodes: {
            arity: 2,
            flags: [
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          replicas: {
            arity: 3,
            flags: [
              "admin",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          replicate: {
            arity: 3,
            flags: [
              "admin",
              "stale",
              "no_async_loading"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          reset: {
            arity: -2,
            flags: [
              "admin",
              "noscript",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          saveconfig: {
            arity: 2,
            flags: [
              "admin",
              "stale",
              "no_async_loading"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          "set-config-epoch": {
            arity: 3,
            flags: [
              "admin",
              "stale",
              "no_async_loading"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          setslot: {
            arity: -4,
            flags: [
              "admin",
              "stale",
              "no_async_loading"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          shards: {
            arity: 2,
            flags: [
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          slaves: {
            arity: 3,
            flags: [
              "admin",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          "slot-stats": {
            arity: -4,
            flags: [
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_shards",
            step: 0
          },
          slots: {
            arity: 2,
            flags: [
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          syncslots: {
            arity: -3,
            flags: [
              "admin",
              "stale",
              "no_async_loading"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          }
        }
      },
      command: {
        arity: -1,
        flags: [
          "loading",
          "stale"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0,
        subcommands: {
          count: {
            arity: 2,
            flags: [
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          docs: {
            arity: -2,
            flags: [
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          getkeys: {
            arity: -3,
            flags: [
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          getkeysandflags: {
            arity: -3,
            flags: [
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          help: {
            arity: 2,
            flags: [
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          info: {
            arity: -2,
            flags: [
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          list: {
            arity: -2,
            flags: [
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          }
        }
      },
      config: {
        arity: -2,
        flags: [],
        keyStart: 0,
        keyStop: 0,
        step: 0,
        subcommands: {
          get: {
            arity: -3,
            flags: [
              "admin",
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          help: {
            arity: 2,
            flags: [
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          resetstat: {
            arity: 2,
            flags: [
              "admin",
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_nodes",
            responsePolicy: "all_succeeded",
            step: 0
          },
          rewrite: {
            arity: 2,
            flags: [
              "admin",
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_nodes",
            responsePolicy: "all_succeeded",
            step: 0
          },
          set: {
            arity: -4,
            flags: [
              "admin",
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_nodes",
            responsePolicy: "all_succeeded",
            step: 0
          }
        }
      },
      copy: {
        arity: -3,
        flags: [
          "write",
          "denyoom"
        ],
        keyStart: 1,
        keyStop: 2,
        step: 1
      },
      dbsize: {
        arity: 1,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 0,
        keyStop: 0,
        requestPolicy: "all_shards",
        responsePolicy: "agg_sum",
        step: 0
      },
      debug: {
        arity: -2,
        flags: [
          "admin",
          "noscript",
          "loading",
          "stale"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      decr: {
        arity: 2,
        flags: [
          "write",
          "denyoom",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      decrby: {
        arity: 3,
        flags: [
          "write",
          "denyoom",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      del: {
        arity: -2,
        flags: [
          "write"
        ],
        keyStart: 1,
        keyStop: -1,
        requestPolicy: "multi_shard",
        responsePolicy: "agg_sum",
        step: 1
      },
      delex: {
        arity: -2,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      digest: {
        arity: 2,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      discard: {
        arity: 1,
        flags: [
          "noscript",
          "loading",
          "stale",
          "fast",
          "allow_busy"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      dump: {
        arity: 2,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      echo: {
        arity: 2,
        flags: [
          "loading",
          "stale",
          "fast"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      eval: {
        arity: -3,
        flags: [
          "noscript",
          "stale",
          "skip_monitor",
          "no_mandatory_keys",
          "movablekeys",
          "script_runner"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      eval_ro: {
        arity: -3,
        flags: [
          "readonly",
          "noscript",
          "stale",
          "skip_monitor",
          "no_mandatory_keys",
          "movablekeys",
          "script_runner"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      evalsha: {
        arity: -3,
        flags: [
          "noscript",
          "stale",
          "skip_monitor",
          "no_mandatory_keys",
          "movablekeys",
          "script_runner"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      evalsha_ro: {
        arity: -3,
        flags: [
          "readonly",
          "noscript",
          "stale",
          "skip_monitor",
          "no_mandatory_keys",
          "movablekeys",
          "script_runner"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      exec: {
        arity: 1,
        flags: [
          "noscript",
          "loading",
          "stale",
          "skip_slowlog"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      exists: {
        arity: -2,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: -1,
        requestPolicy: "multi_shard",
        responsePolicy: "agg_sum",
        step: 1
      },
      expire: {
        arity: -3,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      expireat: {
        arity: -3,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      expiretime: {
        arity: 2,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      failover: {
        arity: -1,
        flags: [
          "admin",
          "noscript",
          "stale"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      fcall: {
        arity: -3,
        flags: [
          "noscript",
          "stale",
          "skip_monitor",
          "no_mandatory_keys",
          "movablekeys",
          "script_runner"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      fcall_ro: {
        arity: -3,
        flags: [
          "readonly",
          "noscript",
          "stale",
          "skip_monitor",
          "no_mandatory_keys",
          "movablekeys",
          "script_runner"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      flushall: {
        arity: -1,
        flags: [
          "write"
        ],
        keyStart: 0,
        keyStop: 0,
        requestPolicy: "all_shards",
        responsePolicy: "all_succeeded",
        step: 0
      },
      flushdb: {
        arity: -1,
        flags: [
          "write"
        ],
        keyStart: 0,
        keyStop: 0,
        requestPolicy: "all_shards",
        responsePolicy: "all_succeeded",
        step: 0
      },
      function: {
        arity: -2,
        flags: [],
        keyStart: 0,
        keyStop: 0,
        step: 0,
        subcommands: {
          delete: {
            arity: 3,
            flags: [
              "write",
              "noscript"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_shards",
            responsePolicy: "all_succeeded",
            step: 0
          },
          dump: {
            arity: 2,
            flags: [
              "noscript"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          flush: {
            arity: -2,
            flags: [
              "write",
              "noscript"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_shards",
            responsePolicy: "all_succeeded",
            step: 0
          },
          help: {
            arity: 2,
            flags: [
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          kill: {
            arity: 2,
            flags: [
              "noscript",
              "allow_busy"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_shards",
            responsePolicy: "one_succeeded",
            step: 0
          },
          list: {
            arity: -2,
            flags: [
              "noscript"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          load: {
            arity: -3,
            flags: [
              "write",
              "denyoom",
              "noscript"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_shards",
            responsePolicy: "all_succeeded",
            step: 0
          },
          restore: {
            arity: -3,
            flags: [
              "write",
              "denyoom",
              "noscript"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_shards",
            responsePolicy: "all_succeeded",
            step: 0
          },
          stats: {
            arity: 2,
            flags: [
              "noscript",
              "allow_busy"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_shards",
            responsePolicy: "special",
            step: 0
          }
        }
      },
      geoadd: {
        arity: -5,
        flags: [
          "write",
          "denyoom"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      geodist: {
        arity: -4,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      geohash: {
        arity: -2,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      geopos: {
        arity: -2,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      georadius: {
        arity: -6,
        flags: [
          "write",
          "denyoom",
          "movablekeys"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      georadius_ro: {
        arity: -6,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      georadiusbymember: {
        arity: -5,
        flags: [
          "write",
          "denyoom",
          "movablekeys"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      georadiusbymember_ro: {
        arity: -5,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      geosearch: {
        arity: -7,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      geosearchstore: {
        arity: -8,
        flags: [
          "write",
          "denyoom"
        ],
        keyStart: 1,
        keyStop: 2,
        step: 1
      },
      get: {
        arity: 2,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      getbit: {
        arity: 3,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      getdel: {
        arity: 2,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      getex: {
        arity: -2,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      getrange: {
        arity: 4,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      getset: {
        arity: 3,
        flags: [
          "write",
          "denyoom",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      hdel: {
        arity: -3,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      hello: {
        arity: -1,
        flags: [
          "noscript",
          "loading",
          "stale",
          "fast",
          "no_auth",
          "allow_busy"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      hexists: {
        arity: 3,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      hexpire: {
        arity: -6,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      hexpireat: {
        arity: -6,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      hexpiretime: {
        arity: -5,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      hget: {
        arity: 3,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      hgetall: {
        arity: 2,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      hgetdel: {
        arity: -5,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      hgetex: {
        arity: -5,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      himport: {
        arity: -2,
        flags: [],
        keyStart: 0,
        keyStop: 0,
        step: 0,
        subcommands: {
          discard: {
            arity: 3,
            flags: [],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_shards",
            step: 0
          },
          discardall: {
            arity: 2,
            flags: [],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_shards",
            step: 0
          },
          prepare: {
            arity: -4,
            flags: [
              "denyoom"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_shards",
            step: 0
          },
          set: {
            arity: -5,
            flags: [
              "write",
              "denyoom"
            ],
            keyStart: 2,
            keyStop: 2,
            step: 1
          }
        }
      },
      hincrby: {
        arity: 4,
        flags: [
          "write",
          "denyoom",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      hincrbyfloat: {
        arity: 4,
        flags: [
          "write",
          "denyoom",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      hkeys: {
        arity: 2,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      hlen: {
        arity: 2,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      hmget: {
        arity: -3,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      hmset: {
        arity: -4,
        flags: [
          "write",
          "denyoom",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      hotkeys: {
        arity: -2,
        flags: [],
        keyStart: 0,
        keyStop: 0,
        step: 0,
        subcommands: {
          get: {
            arity: 2,
            flags: [
              "admin",
              "noscript"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "special",
            responsePolicy: "special",
            step: 0
          },
          help: {
            arity: 2,
            flags: [
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          reset: {
            arity: 2,
            flags: [
              "admin",
              "noscript"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "special",
            step: 0
          },
          start: {
            arity: -2,
            flags: [
              "admin",
              "noscript"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "special",
            step: 0
          },
          stop: {
            arity: 2,
            flags: [
              "admin",
              "noscript"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "special",
            step: 0
          }
        }
      },
      hpersist: {
        arity: -5,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      hpexpire: {
        arity: -6,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      hpexpireat: {
        arity: -6,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      hpexpiretime: {
        arity: -5,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      hpttl: {
        arity: -5,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      hrandfield: {
        arity: -2,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      hscan: {
        arity: -3,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      hset: {
        arity: -4,
        flags: [
          "write",
          "denyoom",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      hsetex: {
        arity: -6,
        flags: [
          "write",
          "denyoom",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      hsetnx: {
        arity: 4,
        flags: [
          "write",
          "denyoom",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      hstrlen: {
        arity: 3,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      httl: {
        arity: -5,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      hvals: {
        arity: 2,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      incr: {
        arity: 2,
        flags: [
          "write",
          "denyoom",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      incrby: {
        arity: 3,
        flags: [
          "write",
          "denyoom",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      incrbyfloat: {
        arity: 3,
        flags: [
          "write",
          "denyoom",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      increx: {
        arity: -2,
        flags: [
          "write",
          "denyoom",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      info: {
        arity: -1,
        flags: [
          "loading",
          "stale"
        ],
        keyStart: 0,
        keyStop: 0,
        requestPolicy: "all_shards",
        responsePolicy: "special",
        step: 0
      },
      keys: {
        arity: 2,
        flags: [
          "readonly"
        ],
        keyStart: 0,
        keyStop: 0,
        requestPolicy: "all_shards",
        step: 0
      },
      lastsave: {
        arity: 1,
        flags: [
          "loading",
          "stale",
          "fast"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      latency: {
        arity: -2,
        flags: [],
        keyStart: 0,
        keyStop: 0,
        step: 0,
        subcommands: {
          doctor: {
            arity: 2,
            flags: [
              "admin",
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_nodes",
            responsePolicy: "special",
            step: 0
          },
          graph: {
            arity: 3,
            flags: [
              "admin",
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_nodes",
            responsePolicy: "special",
            step: 0
          },
          help: {
            arity: 2,
            flags: [
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          histogram: {
            arity: -2,
            flags: [
              "admin",
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_nodes",
            responsePolicy: "special",
            step: 0
          },
          history: {
            arity: 3,
            flags: [
              "admin",
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_nodes",
            responsePolicy: "special",
            step: 0
          },
          latest: {
            arity: 2,
            flags: [
              "admin",
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_nodes",
            responsePolicy: "special",
            step: 0
          },
          reset: {
            arity: -2,
            flags: [
              "admin",
              "noscript",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_nodes",
            responsePolicy: "agg_sum",
            step: 0
          }
        }
      },
      lcs: {
        arity: -3,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 2,
        step: 1
      },
      lindex: {
        arity: 3,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      linsert: {
        arity: 5,
        flags: [
          "write",
          "denyoom"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      llen: {
        arity: 2,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      lmove: {
        arity: 5,
        flags: [
          "write",
          "denyoom"
        ],
        keyStart: 1,
        keyStop: 2,
        step: 1
      },
      lmovem: {
        arity: -5,
        flags: [
          "write",
          "denyoom"
        ],
        keyStart: 1,
        keyStop: 2,
        step: 1
      },
      lmpop: {
        arity: -4,
        flags: [
          "write",
          "movablekeys"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      lolwut: {
        arity: -1,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      lpop: {
        arity: -2,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      lpos: {
        arity: -3,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      lpush: {
        arity: -3,
        flags: [
          "write",
          "denyoom",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      lpushx: {
        arity: -3,
        flags: [
          "write",
          "denyoom",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      lrange: {
        arity: 4,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      lrem: {
        arity: 4,
        flags: [
          "write"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      lset: {
        arity: 4,
        flags: [
          "write",
          "denyoom"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      ltrim: {
        arity: 4,
        flags: [
          "write"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      memory: {
        arity: -2,
        flags: [],
        keyStart: 0,
        keyStop: 0,
        step: 0,
        subcommands: {
          doctor: {
            arity: 2,
            flags: [],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_shards",
            responsePolicy: "special",
            step: 0
          },
          help: {
            arity: 2,
            flags: [
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          "malloc-stats": {
            arity: 2,
            flags: [],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_shards",
            responsePolicy: "special",
            step: 0
          },
          purge: {
            arity: 2,
            flags: [],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_shards",
            responsePolicy: "all_succeeded",
            step: 0
          },
          stats: {
            arity: 2,
            flags: [],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_shards",
            responsePolicy: "special",
            step: 0
          },
          usage: {
            arity: -3,
            flags: [
              "readonly"
            ],
            keyStart: 2,
            keyStop: 2,
            step: 1
          }
        }
      },
      mget: {
        arity: -2,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: -1,
        requestPolicy: "multi_shard",
        step: 1
      },
      migrate: {
        arity: -6,
        flags: [
          "write",
          "movablekeys"
        ],
        keyStart: 3,
        keyStop: 3,
        step: 1
      },
      module: {
        arity: -2,
        flags: [],
        keyStart: 0,
        keyStop: 0,
        step: 0,
        subcommands: {
          help: {
            arity: 2,
            flags: [
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          list: {
            arity: 2,
            flags: [
              "admin",
              "noscript"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          load: {
            arity: -3,
            flags: [
              "admin",
              "noscript",
              "no_async_loading"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          loadex: {
            arity: -3,
            flags: [
              "admin",
              "noscript",
              "no_async_loading"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          unload: {
            arity: 3,
            flags: [
              "admin",
              "noscript",
              "no_async_loading"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          }
        }
      },
      monitor: {
        arity: 1,
        flags: [
          "admin",
          "noscript",
          "loading",
          "stale"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      move: {
        arity: 3,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      mset: {
        arity: -3,
        flags: [
          "write",
          "denyoom"
        ],
        keyStart: 1,
        keyStop: -1,
        requestPolicy: "multi_shard",
        responsePolicy: "all_succeeded",
        step: 2
      },
      msetex: {
        arity: -4,
        flags: [
          "write",
          "denyoom",
          "movablekeys"
        ],
        keyStart: 0,
        keyStop: 0,
        requestPolicy: "multi_shard",
        responsePolicy: "all_succeeded",
        step: 0
      },
      msetnx: {
        arity: -3,
        flags: [
          "write",
          "denyoom"
        ],
        keyStart: 1,
        keyStop: -1,
        step: 2
      },
      multi: {
        arity: 1,
        flags: [
          "noscript",
          "loading",
          "stale",
          "fast",
          "allow_busy"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      object: {
        arity: -2,
        flags: [],
        keyStart: 0,
        keyStop: 0,
        step: 0,
        subcommands: {
          encoding: {
            arity: 3,
            flags: [
              "readonly"
            ],
            keyStart: 2,
            keyStop: 2,
            step: 1
          },
          freq: {
            arity: 3,
            flags: [
              "readonly"
            ],
            keyStart: 2,
            keyStop: 2,
            step: 1
          },
          help: {
            arity: 2,
            flags: [
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          idletime: {
            arity: 3,
            flags: [
              "readonly"
            ],
            keyStart: 2,
            keyStop: 2,
            step: 1
          },
          refcount: {
            arity: 3,
            flags: [
              "readonly"
            ],
            keyStart: 2,
            keyStop: 2,
            step: 1
          }
        }
      },
      persist: {
        arity: 2,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      pexpire: {
        arity: -3,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      pexpireat: {
        arity: -3,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      pexpiretime: {
        arity: 2,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      pfadd: {
        arity: -2,
        flags: [
          "write",
          "denyoom",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      pfcount: {
        arity: -2,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: -1,
        step: 1
      },
      pfdebug: {
        arity: 3,
        flags: [
          "write",
          "denyoom",
          "admin"
        ],
        keyStart: 2,
        keyStop: 2,
        step: 1
      },
      pfmerge: {
        arity: -2,
        flags: [
          "write",
          "denyoom"
        ],
        keyStart: 1,
        keyStop: -1,
        step: 1
      },
      pfselftest: {
        arity: 1,
        flags: [
          "admin"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      ping: {
        arity: -1,
        flags: [
          "fast"
        ],
        keyStart: 0,
        keyStop: 0,
        requestPolicy: "all_shards",
        responsePolicy: "all_succeeded",
        step: 0
      },
      psetex: {
        arity: 4,
        flags: [
          "write",
          "denyoom"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      psubscribe: {
        arity: -2,
        flags: [
          "denyoom",
          "pubsub",
          "noscript",
          "loading",
          "stale"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      psync: {
        arity: -3,
        flags: [
          "admin",
          "noscript",
          "no_async_loading",
          "no_multi"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      pttl: {
        arity: 2,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      publish: {
        arity: 3,
        flags: [
          "pubsub",
          "loading",
          "stale",
          "fast"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      pubsub: {
        arity: -2,
        flags: [],
        keyStart: 0,
        keyStop: 0,
        step: 0,
        subcommands: {
          channels: {
            arity: -2,
            flags: [
              "pubsub",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          help: {
            arity: 2,
            flags: [
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          numpat: {
            arity: 2,
            flags: [
              "pubsub",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          numsub: {
            arity: -2,
            flags: [
              "pubsub",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          shardchannels: {
            arity: -2,
            flags: [
              "pubsub",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          shardnumsub: {
            arity: -2,
            flags: [
              "pubsub",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          }
        }
      },
      punsubscribe: {
        arity: -1,
        flags: [
          "pubsub",
          "noscript",
          "loading",
          "stale"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      quit: {
        arity: -1,
        flags: [
          "noscript",
          "loading",
          "stale",
          "fast",
          "no_auth",
          "allow_busy"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      randomkey: {
        arity: 1,
        flags: [
          "readonly"
        ],
        keyStart: 0,
        keyStop: 0,
        requestPolicy: "all_shards",
        responsePolicy: "special",
        step: 0
      },
      readonly: {
        arity: 1,
        flags: [
          "loading",
          "stale",
          "fast"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      readwrite: {
        arity: 1,
        flags: [
          "loading",
          "stale",
          "fast"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      rename: {
        arity: 3,
        flags: [
          "write"
        ],
        keyStart: 1,
        keyStop: 2,
        step: 1
      },
      renamenx: {
        arity: 3,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 2,
        step: 1
      },
      replconf: {
        arity: -1,
        flags: [
          "admin",
          "noscript",
          "loading",
          "stale",
          "allow_busy"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      replicaof: {
        arity: 3,
        flags: [
          "admin",
          "noscript",
          "stale",
          "no_async_loading"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      reset: {
        arity: 1,
        flags: [
          "noscript",
          "loading",
          "stale",
          "fast",
          "no_auth",
          "allow_busy"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      restore: {
        arity: -4,
        flags: [
          "write",
          "denyoom"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      "restore-asking": {
        arity: -4,
        flags: [
          "write",
          "denyoom",
          "asking"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      role: {
        arity: 1,
        flags: [
          "noscript",
          "loading",
          "stale",
          "fast"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      rpop: {
        arity: -2,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      rpoplpush: {
        arity: 3,
        flags: [
          "write",
          "denyoom"
        ],
        keyStart: 1,
        keyStop: 2,
        step: 1
      },
      rpush: {
        arity: -3,
        flags: [
          "write",
          "denyoom",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      rpushx: {
        arity: -3,
        flags: [
          "write",
          "denyoom",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      sadd: {
        arity: -3,
        flags: [
          "write",
          "denyoom",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      saddex: {
        arity: -5,
        flags: [
          "write",
          "denyoom",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      save: {
        arity: 1,
        flags: [
          "admin",
          "noscript",
          "no_async_loading",
          "no_multi"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      scan: {
        arity: -2,
        flags: [
          "readonly"
        ],
        keyStart: 0,
        keyStop: 0,
        requestPolicy: "special",
        responsePolicy: "special",
        step: 0
      },
      scard: {
        arity: 2,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      script: {
        arity: -2,
        flags: [],
        keyStart: 0,
        keyStop: 0,
        step: 0,
        subcommands: {
          debug: {
            arity: 3,
            flags: [
              "noscript"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          exists: {
            arity: -3,
            flags: [
              "noscript"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_shards",
            responsePolicy: "agg_logical_and",
            step: 0
          },
          flush: {
            arity: -2,
            flags: [
              "noscript"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_nodes",
            responsePolicy: "all_succeeded",
            step: 0
          },
          help: {
            arity: 2,
            flags: [
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          kill: {
            arity: 2,
            flags: [
              "noscript",
              "allow_busy"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_shards",
            responsePolicy: "one_succeeded",
            step: 0
          },
          load: {
            arity: 3,
            flags: [
              "noscript",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_nodes",
            responsePolicy: "all_succeeded",
            step: 0
          }
        }
      },
      sdiff: {
        arity: -2,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: -1,
        step: 1
      },
      sdiffcard: {
        arity: -3,
        flags: [
          "readonly",
          "movablekeys"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      sdiffstore: {
        arity: -3,
        flags: [
          "write",
          "denyoom"
        ],
        keyStart: 1,
        keyStop: -1,
        step: 1
      },
      select: {
        arity: 2,
        flags: [
          "loading",
          "stale",
          "fast"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      set: {
        arity: -3,
        flags: [
          "write",
          "denyoom"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      setbit: {
        arity: 4,
        flags: [
          "write",
          "denyoom"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      setex: {
        arity: 4,
        flags: [
          "write",
          "denyoom"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      setnx: {
        arity: 3,
        flags: [
          "write",
          "denyoom",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      setrange: {
        arity: 4,
        flags: [
          "write",
          "denyoom"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      sexpire: {
        arity: -6,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      sexpireat: {
        arity: -6,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      sexpiretime: {
        arity: -5,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      shutdown: {
        arity: -1,
        flags: [
          "admin",
          "noscript",
          "loading",
          "stale",
          "no_multi",
          "allow_busy"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      sinter: {
        arity: -2,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: -1,
        step: 1
      },
      sintercard: {
        arity: -3,
        flags: [
          "readonly",
          "movablekeys"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      sinterstore: {
        arity: -3,
        flags: [
          "write",
          "denyoom"
        ],
        keyStart: 1,
        keyStop: -1,
        step: 1
      },
      sismember: {
        arity: 3,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      slaveof: {
        arity: 3,
        flags: [
          "admin",
          "noscript",
          "stale",
          "no_async_loading"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      slowlog: {
        arity: -2,
        flags: [],
        keyStart: 0,
        keyStop: 0,
        step: 0,
        subcommands: {
          get: {
            arity: -2,
            flags: [
              "admin",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_nodes",
            step: 0
          },
          help: {
            arity: 2,
            flags: [
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          len: {
            arity: 2,
            flags: [
              "admin",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_nodes",
            responsePolicy: "agg_sum",
            step: 0
          },
          reset: {
            arity: 2,
            flags: [
              "admin",
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            requestPolicy: "all_nodes",
            responsePolicy: "all_succeeded",
            step: 0
          }
        }
      },
      smembers: {
        arity: 2,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      smismember: {
        arity: -3,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      smove: {
        arity: 4,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 2,
        step: 1
      },
      sort: {
        arity: -2,
        flags: [
          "write",
          "denyoom",
          "movablekeys"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      sort_ro: {
        arity: -2,
        flags: [
          "readonly",
          "movablekeys"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      spersist: {
        arity: -5,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      spexpire: {
        arity: -6,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      spexpireat: {
        arity: -6,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      spexpiretime: {
        arity: -5,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      spop: {
        arity: -2,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      spttl: {
        arity: -5,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      spublish: {
        arity: 3,
        flags: [
          "pubsub",
          "loading",
          "stale",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      srandmember: {
        arity: -2,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      srem: {
        arity: -3,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      sscan: {
        arity: -3,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      ssubscribe: {
        arity: -2,
        flags: [
          "denyoom",
          "pubsub",
          "noscript",
          "loading",
          "stale"
        ],
        keyStart: 1,
        keyStop: -1,
        step: 1
      },
      strlen: {
        arity: 2,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      sttl: {
        arity: -5,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      subscribe: {
        arity: -2,
        flags: [
          "denyoom",
          "pubsub",
          "noscript",
          "loading",
          "stale"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      substr: {
        arity: 4,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      sunion: {
        arity: -2,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: -1,
        step: 1
      },
      sunioncard: {
        arity: -3,
        flags: [
          "readonly",
          "movablekeys"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      sunionstore: {
        arity: -3,
        flags: [
          "write",
          "denyoom"
        ],
        keyStart: 1,
        keyStop: -1,
        step: 1
      },
      sunsubscribe: {
        arity: -1,
        flags: [
          "pubsub",
          "noscript",
          "loading",
          "stale"
        ],
        keyStart: 1,
        keyStop: -1,
        step: 1
      },
      swapdb: {
        arity: 3,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      sync: {
        arity: 1,
        flags: [
          "admin",
          "noscript",
          "no_async_loading",
          "no_multi"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      time: {
        arity: 1,
        flags: [
          "loading",
          "stale",
          "fast"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      touch: {
        arity: -2,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: -1,
        requestPolicy: "multi_shard",
        responsePolicy: "agg_sum",
        step: 1
      },
      trimslots: {
        arity: -5,
        flags: [
          "write"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      ttl: {
        arity: 2,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      type: {
        arity: 2,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      unlink: {
        arity: -2,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: -1,
        requestPolicy: "multi_shard",
        responsePolicy: "agg_sum",
        step: 1
      },
      unsubscribe: {
        arity: -1,
        flags: [
          "pubsub",
          "noscript",
          "loading",
          "stale"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      unwatch: {
        arity: 1,
        flags: [
          "noscript",
          "loading",
          "stale",
          "fast",
          "allow_busy"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      vadd: {
        arity: -5,
        flags: [
          "write",
          "denyoom",
          "module"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      vcard: {
        arity: 2,
        flags: [
          "readonly",
          "module",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      vdim: {
        arity: 2,
        flags: [
          "readonly",
          "module",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      vemb: {
        arity: -3,
        flags: [
          "readonly",
          "module",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      vgetattr: {
        arity: 3,
        flags: [
          "readonly",
          "module",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      vinfo: {
        arity: 2,
        flags: [
          "readonly",
          "module",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      vismember: {
        arity: 3,
        flags: [
          "readonly",
          "module"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      vlinks: {
        arity: -3,
        flags: [
          "readonly",
          "module",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      vrandmember: {
        arity: -2,
        flags: [
          "readonly",
          "module"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      vrange: {
        arity: -4,
        flags: [
          "readonly",
          "module"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      vrem: {
        arity: 3,
        flags: [
          "write",
          "module"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      vsetattr: {
        arity: 4,
        flags: [
          "write",
          "module",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      vsim: {
        arity: -4,
        flags: [
          "readonly",
          "module"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      wait: {
        arity: 3,
        flags: [
          "blocking"
        ],
        keyStart: 0,
        keyStop: 0,
        requestPolicy: "all_shards",
        responsePolicy: "agg_min",
        step: 0
      },
      waitaof: {
        arity: 4,
        flags: [
          "blocking"
        ],
        keyStart: 0,
        keyStop: 0,
        requestPolicy: "all_shards",
        responsePolicy: "agg_min",
        step: 0
      },
      watch: {
        arity: -2,
        flags: [
          "noscript",
          "loading",
          "stale",
          "fast",
          "allow_busy"
        ],
        keyStart: 1,
        keyStop: -1,
        step: 1
      },
      xack: {
        arity: -4,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      xackdel: {
        arity: -6,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      xadd: {
        arity: -5,
        flags: [
          "write",
          "denyoom",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      xautoclaim: {
        arity: -6,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      xcfgset: {
        arity: -2,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      xclaim: {
        arity: -6,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      xdel: {
        arity: -3,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      xdelex: {
        arity: -5,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      xgroup: {
        arity: -2,
        flags: [],
        keyStart: 0,
        keyStop: 0,
        step: 0,
        subcommands: {
          create: {
            arity: -5,
            flags: [
              "write",
              "denyoom"
            ],
            keyStart: 2,
            keyStop: 2,
            step: 1
          },
          createconsumer: {
            arity: 5,
            flags: [
              "write",
              "denyoom"
            ],
            keyStart: 2,
            keyStop: 2,
            step: 1
          },
          delconsumer: {
            arity: 5,
            flags: [
              "write"
            ],
            keyStart: 2,
            keyStop: 2,
            step: 1
          },
          destroy: {
            arity: 4,
            flags: [
              "write"
            ],
            keyStart: 2,
            keyStop: 2,
            step: 1
          },
          help: {
            arity: 2,
            flags: [
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          setid: {
            arity: -5,
            flags: [
              "write"
            ],
            keyStart: 2,
            keyStop: 2,
            step: 1
          }
        }
      },
      xidmprecord: {
        arity: 5,
        flags: [
          "write",
          "denyoom",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      xinfo: {
        arity: -2,
        flags: [],
        keyStart: 0,
        keyStop: 0,
        step: 0,
        subcommands: {
          consumers: {
            arity: 4,
            flags: [
              "readonly"
            ],
            keyStart: 2,
            keyStop: 2,
            step: 1
          },
          groups: {
            arity: 3,
            flags: [
              "readonly"
            ],
            keyStart: 2,
            keyStop: 2,
            step: 1
          },
          help: {
            arity: 2,
            flags: [
              "loading",
              "stale"
            ],
            keyStart: 0,
            keyStop: 0,
            step: 0
          },
          stream: {
            arity: -3,
            flags: [
              "readonly"
            ],
            keyStart: 2,
            keyStop: 2,
            step: 1
          }
        }
      },
      xlen: {
        arity: 2,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      xnack: {
        arity: -7,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      xpending: {
        arity: -3,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      xrange: {
        arity: -4,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      xread: {
        arity: -4,
        flags: [
          "readonly",
          "blocking",
          "movablekeys"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      xreadgroup: {
        arity: -7,
        flags: [
          "write",
          "blocking",
          "movablekeys"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      xrevrange: {
        arity: -4,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      xsetid: {
        arity: -3,
        flags: [
          "write",
          "denyoom",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      xtrim: {
        arity: -4,
        flags: [
          "write"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      zadd: {
        arity: -4,
        flags: [
          "write",
          "denyoom",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      zcard: {
        arity: 2,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      zcount: {
        arity: 4,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      zdiff: {
        arity: -3,
        flags: [
          "readonly",
          "movablekeys"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      zdiffstore: {
        arity: -4,
        flags: [
          "write",
          "denyoom",
          "movablekeys"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      zincrby: {
        arity: 4,
        flags: [
          "write",
          "denyoom",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      zinter: {
        arity: -3,
        flags: [
          "readonly",
          "movablekeys"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      zintercard: {
        arity: -3,
        flags: [
          "readonly",
          "movablekeys"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      zinterstore: {
        arity: -4,
        flags: [
          "write",
          "denyoom",
          "movablekeys"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      zlexcount: {
        arity: 4,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      zmove: {
        arity: -4,
        flags: [
          "write",
          "denyoom"
        ],
        keyStart: 1,
        keyStop: 2,
        step: 1
      },
      zmovemember: {
        arity: -6,
        flags: [
          "write",
          "denyoom"
        ],
        keyStart: 1,
        keyStop: 2,
        step: 1
      },
      zmpop: {
        arity: -4,
        flags: [
          "write",
          "movablekeys"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      zmscore: {
        arity: -3,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      zpopmax: {
        arity: -2,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      zpopmin: {
        arity: -2,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      zrandmember: {
        arity: -2,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      zrange: {
        arity: -4,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      zrangebylex: {
        arity: -4,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      zrangebyscore: {
        arity: -4,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      zrangestore: {
        arity: -5,
        flags: [
          "write",
          "denyoom"
        ],
        keyStart: 1,
        keyStop: 2,
        step: 1
      },
      zrank: {
        arity: -3,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      zrem: {
        arity: -3,
        flags: [
          "write",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      zremrangebylex: {
        arity: 4,
        flags: [
          "write"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      zremrangebyrank: {
        arity: 4,
        flags: [
          "write"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      zremrangebyscore: {
        arity: 4,
        flags: [
          "write"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      zrevrange: {
        arity: -4,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      zrevrangebylex: {
        arity: -4,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      zrevrangebyscore: {
        arity: -4,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      zrevrank: {
        arity: -3,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      zscan: {
        arity: -3,
        flags: [
          "readonly"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      zscore: {
        arity: 3,
        flags: [
          "readonly",
          "fast"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      },
      zunion: {
        arity: -3,
        flags: [
          "readonly",
          "movablekeys"
        ],
        keyStart: 0,
        keyStop: 0,
        step: 0
      },
      zunionstore: {
        arity: -4,
        flags: [
          "write",
          "denyoom",
          "movablekeys"
        ],
        keyStart: 1,
        keyStop: 1,
        step: 1
      }
    };
  }
});

// node_modules/@ioredis/commands/built/index.js
var require_built = __commonJS({
  "node_modules/@ioredis/commands/built/index.js"(exports) {
    "use strict";
    var __importDefault = exports && exports.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.list = void 0;
    exports.exists = exists;
    exports.hasFlag = hasFlag;
    exports.getKeyIndexes = getKeyIndexes;
    var commands_json_1 = __importDefault(require_commands());
    var commandMetadata = commands_json_1.default;
    exports.list = Object.keys(commandMetadata);
    var flags = {};
    exports.list.forEach((commandName) => {
      flags[commandName] = commandMetadata[commandName].flags.reduce(function(flags2, flag) {
        flags2[flag] = true;
        return flags2;
      }, {});
    });
    function exists(commandName, options) {
      commandName = (options === null || options === void 0 ? void 0 : options.caseInsensitive) ? String(commandName).toLowerCase() : commandName;
      return Boolean(commandMetadata[commandName]);
    }
    function hasFlag(commandName, flag, options) {
      commandName = (options === null || options === void 0 ? void 0 : options.nameCaseInsensitive) ? String(commandName).toLowerCase() : commandName;
      if (!flags[commandName]) {
        throw new Error("Unknown command " + commandName);
      }
      return Boolean(flags[commandName][flag]);
    }
    function getKeyIndexes(commandName, args, options) {
      commandName = (options === null || options === void 0 ? void 0 : options.nameCaseInsensitive) ? String(commandName).toLowerCase() : commandName;
      const command = commandMetadata[commandName];
      if (!command) {
        throw new Error("Unknown command " + commandName);
      }
      if (!Array.isArray(args)) {
        throw new Error("Expect args to be an array");
      }
      let resolvedCommand = command;
      for (let i = 0; i < args.length && resolvedCommand.subcommands; i++) {
        const subcommand = resolvedCommand.subcommands[String(args[i]).toLowerCase()];
        if (!subcommand) {
          break;
        }
        resolvedCommand = subcommand;
      }
      const keys = [];
      const parseExternalKey = Boolean(options && options.parseExternalKey);
      const takeDynamicKeys = (args2, startIndex) => {
        const keys2 = [];
        const keyStop = Number(args2[startIndex]);
        for (let i = 0; i < keyStop; i++) {
          keys2.push(i + startIndex + 1);
        }
        return keys2;
      };
      const takeKeyAfterToken = (args2, startIndex, token) => {
        for (let i = startIndex; i < args2.length - 1; i += 1) {
          if (String(args2[i]).toLowerCase() === token.toLowerCase()) {
            return i + 1;
          }
        }
        return null;
      };
      switch (commandName) {
        case "zunionstore":
        case "zinterstore":
        case "zdiffstore":
          keys.push(0, ...takeDynamicKeys(args, 1));
          break;
        case "eval":
        case "evalsha":
        case "eval_ro":
        case "evalsha_ro":
        case "fcall":
        case "fcall_ro":
        case "blmpop":
        case "bzmpop":
          keys.push(...takeDynamicKeys(args, 1));
          break;
        case "sdiffcard":
        case "sintercard":
        case "sunioncard":
        case "lmpop":
        case "zunion":
        case "zinter":
        case "zmpop":
        case "zintercard":
        case "zdiff": {
          keys.push(...takeDynamicKeys(args, 0));
          break;
        }
        case "msetex": {
          const numKeys = Number(args[0]);
          for (let i = 0; i < numKeys; i++) {
            keys.push(1 + i * 2);
          }
          break;
        }
        case "georadius": {
          keys.push(0);
          const storeKey = takeKeyAfterToken(args, 5, "STORE");
          if (storeKey)
            keys.push(storeKey);
          const distKey = takeKeyAfterToken(args, 5, "STOREDIST");
          if (distKey)
            keys.push(distKey);
          break;
        }
        case "georadiusbymember": {
          keys.push(0);
          const storeKey = takeKeyAfterToken(args, 4, "STORE");
          if (storeKey)
            keys.push(storeKey);
          const distKey = takeKeyAfterToken(args, 4, "STOREDIST");
          if (distKey)
            keys.push(distKey);
          break;
        }
        case "sort":
        case "sort_ro":
          keys.push(0);
          for (let i = 1; i < args.length - 1; i++) {
            let arg = args[i];
            if (typeof arg !== "string") {
              continue;
            }
            const directive = arg.toUpperCase();
            if (directive === "GET") {
              i += 1;
              arg = args[i];
              if (arg !== "#") {
                if (parseExternalKey) {
                  keys.push([i, getExternalKeyNameLength(arg)]);
                } else {
                  keys.push(i);
                }
              }
            } else if (directive === "BY") {
              i += 1;
              if (parseExternalKey) {
                keys.push([i, getExternalKeyNameLength(args[i])]);
              } else {
                keys.push(i);
              }
            } else if (directive === "STORE") {
              i += 1;
              keys.push(i);
            }
          }
          break;
        case "migrate":
          if (args[2] === "") {
            for (let i = 5; i < args.length - 1; i++) {
              const arg = args[i];
              if (typeof arg === "string" && arg.toUpperCase() === "KEYS") {
                for (let j = i + 1; j < args.length; j++) {
                  keys.push(j);
                }
                break;
              }
            }
          } else {
            keys.push(2);
          }
          break;
        case "xreadgroup":
        case "xread":
          for (let i = commandName === "xread" ? 0 : 3; i < args.length - 1; i++) {
            if (String(args[i]).toUpperCase() === "STREAMS") {
              for (let j = i + 1; j <= i + (args.length - 1 - i) / 2; j++) {
                keys.push(j);
              }
              break;
            }
          }
          break;
        default:
          if (resolvedCommand.step > 0) {
            const keyStart = resolvedCommand.keyStart - 1;
            const keyStop = resolvedCommand.keyStop > 0 ? resolvedCommand.keyStop : args.length + resolvedCommand.keyStop + 1;
            for (let i = keyStart; i < keyStop; i += resolvedCommand.step) {
              keys.push(i);
            }
          }
          break;
      }
      return keys;
    }
    function getExternalKeyNameLength(key) {
      if (typeof key !== "string") {
        key = String(key);
      }
      const hashPos = key.indexOf("->");
      return hashPos === -1 ? key.length : hashPos;
    }
  }
});

// node_modules/redis-errors/lib/old.js
var require_old = __commonJS({
  "node_modules/redis-errors/lib/old.js"(exports, module) {
    "use strict";
    var assert = __require("assert");
    var util = __require("util");
    function RedisError(message) {
      Object.defineProperty(this, "message", {
        value: message || "",
        configurable: true,
        writable: true
      });
      Error.captureStackTrace(this, this.constructor);
    }
    util.inherits(RedisError, Error);
    Object.defineProperty(RedisError.prototype, "name", {
      value: "RedisError",
      configurable: true,
      writable: true
    });
    function ParserError(message, buffer, offset) {
      assert(buffer);
      assert.strictEqual(typeof offset, "number");
      Object.defineProperty(this, "message", {
        value: message || "",
        configurable: true,
        writable: true
      });
      const tmp = Error.stackTraceLimit;
      Error.stackTraceLimit = 2;
      Error.captureStackTrace(this, this.constructor);
      Error.stackTraceLimit = tmp;
      this.offset = offset;
      this.buffer = buffer;
    }
    util.inherits(ParserError, RedisError);
    Object.defineProperty(ParserError.prototype, "name", {
      value: "ParserError",
      configurable: true,
      writable: true
    });
    function ReplyError(message) {
      Object.defineProperty(this, "message", {
        value: message || "",
        configurable: true,
        writable: true
      });
      const tmp = Error.stackTraceLimit;
      Error.stackTraceLimit = 2;
      Error.captureStackTrace(this, this.constructor);
      Error.stackTraceLimit = tmp;
    }
    util.inherits(ReplyError, RedisError);
    Object.defineProperty(ReplyError.prototype, "name", {
      value: "ReplyError",
      configurable: true,
      writable: true
    });
    function AbortError(message) {
      Object.defineProperty(this, "message", {
        value: message || "",
        configurable: true,
        writable: true
      });
      Error.captureStackTrace(this, this.constructor);
    }
    util.inherits(AbortError, RedisError);
    Object.defineProperty(AbortError.prototype, "name", {
      value: "AbortError",
      configurable: true,
      writable: true
    });
    function InterruptError(message) {
      Object.defineProperty(this, "message", {
        value: message || "",
        configurable: true,
        writable: true
      });
      Error.captureStackTrace(this, this.constructor);
    }
    util.inherits(InterruptError, AbortError);
    Object.defineProperty(InterruptError.prototype, "name", {
      value: "InterruptError",
      configurable: true,
      writable: true
    });
    module.exports = {
      RedisError,
      ParserError,
      ReplyError,
      AbortError,
      InterruptError
    };
  }
});

// node_modules/redis-errors/lib/modern.js
var require_modern = __commonJS({
  "node_modules/redis-errors/lib/modern.js"(exports, module) {
    "use strict";
    var assert = __require("assert");
    var RedisError = class extends Error {
      get name() {
        return this.constructor.name;
      }
    };
    var ParserError = class extends RedisError {
      constructor(message, buffer, offset) {
        assert(buffer);
        assert.strictEqual(typeof offset, "number");
        const tmp = Error.stackTraceLimit;
        Error.stackTraceLimit = 2;
        super(message);
        Error.stackTraceLimit = tmp;
        this.offset = offset;
        this.buffer = buffer;
      }
      get name() {
        return this.constructor.name;
      }
    };
    var ReplyError = class extends RedisError {
      constructor(message) {
        const tmp = Error.stackTraceLimit;
        Error.stackTraceLimit = 2;
        super(message);
        Error.stackTraceLimit = tmp;
      }
      get name() {
        return this.constructor.name;
      }
    };
    var AbortError = class extends RedisError {
      get name() {
        return this.constructor.name;
      }
    };
    var InterruptError = class extends AbortError {
      get name() {
        return this.constructor.name;
      }
    };
    module.exports = {
      RedisError,
      ParserError,
      ReplyError,
      AbortError,
      InterruptError
    };
  }
});

// node_modules/redis-errors/index.js
var require_redis_errors = __commonJS({
  "node_modules/redis-errors/index.js"(exports, module) {
    "use strict";
    var Errors = process.version.charCodeAt(1) < 55 && process.version.charCodeAt(2) === 46 ? require_old() : require_modern();
    module.exports = Errors;
  }
});

// node_modules/standard-as-callback/built/utils.js
var require_utils = __commonJS({
  "node_modules/standard-as-callback/built/utils.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.tryCatch = exports.errorObj = void 0;
    exports.errorObj = { e: {} };
    var tryCatchTarget;
    function tryCatcher(err, val) {
      try {
        const target = tryCatchTarget;
        tryCatchTarget = null;
        return target.apply(this, arguments);
      } catch (e) {
        exports.errorObj.e = e;
        return exports.errorObj;
      }
    }
    function tryCatch(fn) {
      tryCatchTarget = fn;
      return tryCatcher;
    }
    exports.tryCatch = tryCatch;
  }
});

// node_modules/standard-as-callback/built/index.js
var require_built2 = __commonJS({
  "node_modules/standard-as-callback/built/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var utils_1 = require_utils();
    function throwLater(e) {
      setTimeout(function() {
        throw e;
      }, 0);
    }
    function asCallback(promise, nodeback, options) {
      if (typeof nodeback === "function") {
        promise.then((val) => {
          let ret;
          if (options !== void 0 && Object(options).spread && Array.isArray(val)) {
            ret = utils_1.tryCatch(nodeback).apply(void 0, [null].concat(val));
          } else {
            ret = val === void 0 ? utils_1.tryCatch(nodeback)(null) : utils_1.tryCatch(nodeback)(null, val);
          }
          if (ret === utils_1.errorObj) {
            throwLater(ret.e);
          }
        }, (cause) => {
          if (!cause) {
            const newReason = new Error(cause + "");
            Object.assign(newReason, { cause });
            cause = newReason;
          }
          const ret = utils_1.tryCatch(nodeback)(cause);
          if (ret === utils_1.errorObj) {
            throwLater(ret.e);
          }
        });
      }
      return promise;
    }
    exports.default = asCallback;
  }
});

// node_modules/ioredis/built/utils/calculateSlot.js
var require_calculateSlot = __commonJS({
  "node_modules/ioredis/built/utils/calculateSlot.js"(exports, module) {
    "use strict";
    var lookup = [
      0,
      4129,
      8258,
      12387,
      16516,
      20645,
      24774,
      28903,
      33032,
      37161,
      41290,
      45419,
      49548,
      53677,
      57806,
      61935,
      4657,
      528,
      12915,
      8786,
      21173,
      17044,
      29431,
      25302,
      37689,
      33560,
      45947,
      41818,
      54205,
      50076,
      62463,
      58334,
      9314,
      13379,
      1056,
      5121,
      25830,
      29895,
      17572,
      21637,
      42346,
      46411,
      34088,
      38153,
      58862,
      62927,
      50604,
      54669,
      13907,
      9842,
      5649,
      1584,
      30423,
      26358,
      22165,
      18100,
      46939,
      42874,
      38681,
      34616,
      63455,
      59390,
      55197,
      51132,
      18628,
      22757,
      26758,
      30887,
      2112,
      6241,
      10242,
      14371,
      51660,
      55789,
      59790,
      63919,
      35144,
      39273,
      43274,
      47403,
      23285,
      19156,
      31415,
      27286,
      6769,
      2640,
      14899,
      10770,
      56317,
      52188,
      64447,
      60318,
      39801,
      35672,
      47931,
      43802,
      27814,
      31879,
      19684,
      23749,
      11298,
      15363,
      3168,
      7233,
      60846,
      64911,
      52716,
      56781,
      44330,
      48395,
      36200,
      40265,
      32407,
      28342,
      24277,
      20212,
      15891,
      11826,
      7761,
      3696,
      65439,
      61374,
      57309,
      53244,
      48923,
      44858,
      40793,
      36728,
      37256,
      33193,
      45514,
      41451,
      53516,
      49453,
      61774,
      57711,
      4224,
      161,
      12482,
      8419,
      20484,
      16421,
      28742,
      24679,
      33721,
      37784,
      41979,
      46042,
      49981,
      54044,
      58239,
      62302,
      689,
      4752,
      8947,
      13010,
      16949,
      21012,
      25207,
      29270,
      46570,
      42443,
      38312,
      34185,
      62830,
      58703,
      54572,
      50445,
      13538,
      9411,
      5280,
      1153,
      29798,
      25671,
      21540,
      17413,
      42971,
      47098,
      34713,
      38840,
      59231,
      63358,
      50973,
      55100,
      9939,
      14066,
      1681,
      5808,
      26199,
      30326,
      17941,
      22068,
      55628,
      51565,
      63758,
      59695,
      39368,
      35305,
      47498,
      43435,
      22596,
      18533,
      30726,
      26663,
      6336,
      2273,
      14466,
      10403,
      52093,
      56156,
      60223,
      64286,
      35833,
      39896,
      43963,
      48026,
      19061,
      23124,
      27191,
      31254,
      2801,
      6864,
      10931,
      14994,
      64814,
      60687,
      56684,
      52557,
      48554,
      44427,
      40424,
      36297,
      31782,
      27655,
      23652,
      19525,
      15522,
      11395,
      7392,
      3265,
      61215,
      65342,
      53085,
      57212,
      44955,
      49082,
      36825,
      40952,
      28183,
      32310,
      20053,
      24180,
      11923,
      16050,
      3793,
      7920
    ];
    function toUTF8Array(str) {
      let char;
      let i = 0;
      let p = 0;
      const utf8 = [];
      const len = str.length;
      for (; i < len; i++) {
        char = str.charCodeAt(i);
        if (char < 128) {
          utf8[p++] = char;
        } else if (char < 2048) {
          utf8[p++] = char >> 6 | 192;
          utf8[p++] = char & 63 | 128;
        } else if ((char & 64512) === 55296 && i + 1 < str.length && (str.charCodeAt(i + 1) & 64512) === 56320) {
          char = 65536 + ((char & 1023) << 10) + (str.charCodeAt(++i) & 1023);
          utf8[p++] = char >> 18 | 240;
          utf8[p++] = char >> 12 & 63 | 128;
          utf8[p++] = char >> 6 & 63 | 128;
          utf8[p++] = char & 63 | 128;
        } else {
          if ((char & 63488) === 55296) {
            char = 65533;
          }
          utf8[p++] = char >> 12 | 224;
          utf8[p++] = char >> 6 & 63 | 128;
          utf8[p++] = char & 63 | 128;
        }
      }
      return utf8;
    }
    function generate(str) {
      let char;
      let i = 0;
      let start = -1;
      let done = false;
      let result = 0;
      let resultHash = 0;
      const utf8 = typeof str === "string" ? toUTF8Array(str) : str;
      const len = utf8.length;
      while (i < len) {
        char = utf8[i++];
        if (done || start === -1) {
          if (!done && char === 123) {
            start = i;
          }
        } else if (char !== 125) {
          resultHash = lookup[(char ^ resultHash >> 8) & 255] ^ resultHash << 8;
        } else if (i - 1 !== start) {
          return resultHash & 16383;
        } else {
          done = true;
        }
        result = lookup[(char ^ result >> 8) & 255] ^ result << 8;
      }
      return result & 16383;
    }
    var calculateSlot = generate;
    calculateSlot.generateMulti = function generateMulti(keys) {
      let i = 1;
      const len = keys.length;
      const base = generate(keys[0]);
      while (i < len) {
        if (generate(keys[i++]) !== base)
          return -1;
      }
      return base;
    };
    module.exports = calculateSlot;
  }
});

// node_modules/ioredis/built/utils/defaults.js
var require_defaults = __commonJS({
  "node_modules/ioredis/built/utils/defaults.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.defaults = void 0;
    var IS_UNSIGNED_INTEGER = /^(?:0|[1-9]\d*)$/;
    function isNil(value) {
      return value == null;
    }
    function eq(value, other) {
      return value === other || Number.isNaN(value) && Number.isNaN(other);
    }
    function isLength(value) {
      return Number.isSafeInteger(value) && value >= 0;
    }
    function isArrayLike(value) {
      return value != null && typeof value !== "function" && isLength(value.length);
    }
    function isObject(value) {
      return value !== null && (typeof value === "object" || typeof value === "function");
    }
    function isIndex(value, length = Number.MAX_SAFE_INTEGER) {
      switch (typeof value) {
        case "number":
          return Number.isInteger(value) && value >= 0 && value < length;
        case "symbol":
          return false;
        case "string":
          return IS_UNSIGNED_INTEGER.test(value);
      }
    }
    function isIterateeCall(value, index, object) {
      if (!isObject(object)) {
        return false;
      }
      if (typeof index === "number" && isArrayLike(object) && isIndex(index) && index < object.length || typeof index === "string" && index in object) {
        return eq(object[index], value);
      }
      return false;
    }
    function defaults(object, ...sources) {
      object = Object(object);
      const objectProto = Object.prototype;
      let length = sources.length;
      const guard = length > 2 ? sources[2] : void 0;
      if (guard && isIterateeCall(sources[0], sources[1], guard)) {
        length = 1;
      }
      for (let i = 0; i < length; i++) {
        if (isNil(sources[i])) {
          continue;
        }
        const source = sources[i];
        for (const key in source) {
          const value = object[key];
          if (value === void 0 || !objectProto.hasOwnProperty.call(object, key) && eq(value, objectProto[key])) {
            object[key] = source[key];
          }
        }
      }
      return object;
    }
    exports.defaults = defaults;
  }
});

// node_modules/ioredis/built/utils/isArguments.js
var require_isArguments = __commonJS({
  "node_modules/ioredis/built/utils/isArguments.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.isArguments = void 0;
    function getTag(value) {
      if (value == null) {
        return value === void 0 ? "[object Undefined]" : "[object Null]";
      }
      return Object.prototype.toString.call(value);
    }
    function isArguments(value) {
      return value !== null && typeof value === "object" && getTag(value) === "[object Arguments]";
    }
    exports.isArguments = isArguments;
  }
});

// node_modules/ioredis/built/utils/lodash.js
var require_lodash = __commonJS({
  "node_modules/ioredis/built/utils/lodash.js"(exports) {
    "use strict";
    var __createBinding = exports && exports.__createBinding || (Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    }));
    var __exportStar = exports && exports.__exportStar || function(m, exports2) {
      for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p)) __createBinding(exports2, m, p);
    };
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.noop = void 0;
    function noop() {
    }
    exports.noop = noop;
    __exportStar(require_defaults(), exports);
    __exportStar(require_isArguments(), exports);
  }
});

// node_modules/ms/index.js
var require_ms = __commonJS({
  "node_modules/ms/index.js"(exports, module) {
    var s = 1e3;
    var m = s * 60;
    var h = m * 60;
    var d = h * 24;
    var w = d * 7;
    var y = d * 365.25;
    module.exports = function(val, options) {
      options = options || {};
      var type = typeof val;
      if (type === "string" && val.length > 0) {
        return parse(val);
      } else if (type === "number" && isFinite(val)) {
        return options.long ? fmtLong(val) : fmtShort(val);
      }
      throw new Error(
        "val is not a non-empty string or a valid number. val=" + JSON.stringify(val)
      );
    };
    function parse(str) {
      str = String(str);
      if (str.length > 100) {
        return;
      }
      var match = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(
        str
      );
      if (!match) {
        return;
      }
      var n = parseFloat(match[1]);
      var type = (match[2] || "ms").toLowerCase();
      switch (type) {
        case "years":
        case "year":
        case "yrs":
        case "yr":
        case "y":
          return n * y;
        case "weeks":
        case "week":
        case "w":
          return n * w;
        case "days":
        case "day":
        case "d":
          return n * d;
        case "hours":
        case "hour":
        case "hrs":
        case "hr":
        case "h":
          return n * h;
        case "minutes":
        case "minute":
        case "mins":
        case "min":
        case "m":
          return n * m;
        case "seconds":
        case "second":
        case "secs":
        case "sec":
        case "s":
          return n * s;
        case "milliseconds":
        case "millisecond":
        case "msecs":
        case "msec":
        case "ms":
          return n;
        default:
          return void 0;
      }
    }
    function fmtShort(ms) {
      var msAbs = Math.abs(ms);
      if (msAbs >= d) {
        return Math.round(ms / d) + "d";
      }
      if (msAbs >= h) {
        return Math.round(ms / h) + "h";
      }
      if (msAbs >= m) {
        return Math.round(ms / m) + "m";
      }
      if (msAbs >= s) {
        return Math.round(ms / s) + "s";
      }
      return ms + "ms";
    }
    function fmtLong(ms) {
      var msAbs = Math.abs(ms);
      if (msAbs >= d) {
        return plural(ms, msAbs, d, "day");
      }
      if (msAbs >= h) {
        return plural(ms, msAbs, h, "hour");
      }
      if (msAbs >= m) {
        return plural(ms, msAbs, m, "minute");
      }
      if (msAbs >= s) {
        return plural(ms, msAbs, s, "second");
      }
      return ms + " ms";
    }
    function plural(ms, msAbs, n, name) {
      var isPlural = msAbs >= n * 1.5;
      return Math.round(ms / n) + " " + name + (isPlural ? "s" : "");
    }
  }
});

// node_modules/debug/src/common.js
var require_common = __commonJS({
  "node_modules/debug/src/common.js"(exports, module) {
    function setup(env) {
      createDebug.debug = createDebug;
      createDebug.default = createDebug;
      createDebug.coerce = coerce;
      createDebug.disable = disable;
      createDebug.enable = enable;
      createDebug.enabled = enabled;
      createDebug.humanize = require_ms();
      createDebug.destroy = destroy;
      Object.keys(env).forEach((key) => {
        createDebug[key] = env[key];
      });
      createDebug.names = [];
      createDebug.skips = [];
      createDebug.formatters = {};
      function selectColor(namespace) {
        let hash = 0;
        for (let i = 0; i < namespace.length; i++) {
          hash = (hash << 5) - hash + namespace.charCodeAt(i);
          hash |= 0;
        }
        return createDebug.colors[Math.abs(hash) % createDebug.colors.length];
      }
      createDebug.selectColor = selectColor;
      function createDebug(namespace) {
        let prevTime;
        let enableOverride = null;
        let namespacesCache;
        let enabledCache;
        function debug(...args) {
          if (!debug.enabled) {
            return;
          }
          const self = debug;
          const curr = Number(/* @__PURE__ */ new Date());
          const ms = curr - (prevTime || curr);
          self.diff = ms;
          self.prev = prevTime;
          self.curr = curr;
          prevTime = curr;
          args[0] = createDebug.coerce(args[0]);
          if (typeof args[0] !== "string") {
            args.unshift("%O");
          }
          let index = 0;
          args[0] = args[0].replace(/%([a-zA-Z%])/g, (match, format) => {
            if (match === "%%") {
              return "%";
            }
            index++;
            const formatter = createDebug.formatters[format];
            if (typeof formatter === "function") {
              const val = args[index];
              match = formatter.call(self, val);
              args.splice(index, 1);
              index--;
            }
            return match;
          });
          createDebug.formatArgs.call(self, args);
          const logFn = self.log || createDebug.log;
          logFn.apply(self, args);
        }
        debug.namespace = namespace;
        debug.useColors = createDebug.useColors();
        debug.color = createDebug.selectColor(namespace);
        debug.extend = extend;
        debug.destroy = createDebug.destroy;
        Object.defineProperty(debug, "enabled", {
          enumerable: true,
          configurable: false,
          get: () => {
            if (enableOverride !== null) {
              return enableOverride;
            }
            if (namespacesCache !== createDebug.namespaces) {
              namespacesCache = createDebug.namespaces;
              enabledCache = createDebug.enabled(namespace);
            }
            return enabledCache;
          },
          set: (v) => {
            enableOverride = v;
          }
        });
        if (typeof createDebug.init === "function") {
          createDebug.init(debug);
        }
        return debug;
      }
      function extend(namespace, delimiter) {
        const newDebug = createDebug(this.namespace + (typeof delimiter === "undefined" ? ":" : delimiter) + namespace);
        newDebug.log = this.log;
        return newDebug;
      }
      function enable(namespaces) {
        createDebug.save(namespaces);
        createDebug.namespaces = namespaces;
        createDebug.names = [];
        createDebug.skips = [];
        const split = (typeof namespaces === "string" ? namespaces : "").trim().replace(/\s+/g, ",").split(",").filter(Boolean);
        for (const ns of split) {
          if (ns[0] === "-") {
            createDebug.skips.push(ns.slice(1));
          } else {
            createDebug.names.push(ns);
          }
        }
      }
      function matchesTemplate(search, template) {
        let searchIndex = 0;
        let templateIndex = 0;
        let starIndex = -1;
        let matchIndex = 0;
        while (searchIndex < search.length) {
          if (templateIndex < template.length && (template[templateIndex] === search[searchIndex] || template[templateIndex] === "*")) {
            if (template[templateIndex] === "*") {
              starIndex = templateIndex;
              matchIndex = searchIndex;
              templateIndex++;
            } else {
              searchIndex++;
              templateIndex++;
            }
          } else if (starIndex !== -1) {
            templateIndex = starIndex + 1;
            matchIndex++;
            searchIndex = matchIndex;
          } else {
            return false;
          }
        }
        while (templateIndex < template.length && template[templateIndex] === "*") {
          templateIndex++;
        }
        return templateIndex === template.length;
      }
      function disable() {
        const namespaces = [
          ...createDebug.names,
          ...createDebug.skips.map((namespace) => "-" + namespace)
        ].join(",");
        createDebug.enable("");
        return namespaces;
      }
      function enabled(name) {
        for (const skip of createDebug.skips) {
          if (matchesTemplate(name, skip)) {
            return false;
          }
        }
        for (const ns of createDebug.names) {
          if (matchesTemplate(name, ns)) {
            return true;
          }
        }
        return false;
      }
      function coerce(val) {
        if (val instanceof Error) {
          return val.stack || val.message;
        }
        return val;
      }
      function destroy() {
        console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
      }
      createDebug.enable(createDebug.load());
      return createDebug;
    }
    module.exports = setup;
  }
});

// node_modules/debug/src/browser.js
var require_browser = __commonJS({
  "node_modules/debug/src/browser.js"(exports, module) {
    exports.formatArgs = formatArgs;
    exports.save = save;
    exports.load = load;
    exports.useColors = useColors;
    exports.storage = localstorage();
    exports.destroy = /* @__PURE__ */ (() => {
      let warned = false;
      return () => {
        if (!warned) {
          warned = true;
          console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
        }
      };
    })();
    exports.colors = [
      "#0000CC",
      "#0000FF",
      "#0033CC",
      "#0033FF",
      "#0066CC",
      "#0066FF",
      "#0099CC",
      "#0099FF",
      "#00CC00",
      "#00CC33",
      "#00CC66",
      "#00CC99",
      "#00CCCC",
      "#00CCFF",
      "#3300CC",
      "#3300FF",
      "#3333CC",
      "#3333FF",
      "#3366CC",
      "#3366FF",
      "#3399CC",
      "#3399FF",
      "#33CC00",
      "#33CC33",
      "#33CC66",
      "#33CC99",
      "#33CCCC",
      "#33CCFF",
      "#6600CC",
      "#6600FF",
      "#6633CC",
      "#6633FF",
      "#66CC00",
      "#66CC33",
      "#9900CC",
      "#9900FF",
      "#9933CC",
      "#9933FF",
      "#99CC00",
      "#99CC33",
      "#CC0000",
      "#CC0033",
      "#CC0066",
      "#CC0099",
      "#CC00CC",
      "#CC00FF",
      "#CC3300",
      "#CC3333",
      "#CC3366",
      "#CC3399",
      "#CC33CC",
      "#CC33FF",
      "#CC6600",
      "#CC6633",
      "#CC9900",
      "#CC9933",
      "#CCCC00",
      "#CCCC33",
      "#FF0000",
      "#FF0033",
      "#FF0066",
      "#FF0099",
      "#FF00CC",
      "#FF00FF",
      "#FF3300",
      "#FF3333",
      "#FF3366",
      "#FF3399",
      "#FF33CC",
      "#FF33FF",
      "#FF6600",
      "#FF6633",
      "#FF9900",
      "#FF9933",
      "#FFCC00",
      "#FFCC33"
    ];
    function useColors() {
      if (typeof window !== "undefined" && window.process && (window.process.type === "renderer" || window.process.__nwjs)) {
        return true;
      }
      if (typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/)) {
        return false;
      }
      let m;
      return typeof document !== "undefined" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || // Is firebug? http://stackoverflow.com/a/398120/376773
      typeof window !== "undefined" && window.console && (window.console.firebug || window.console.exception && window.console.table) || // Is firefox >= v31?
      // https://developer.mozilla.org/en-US/docs/Tools/Web_Console#Styling_messages
      typeof navigator !== "undefined" && navigator.userAgent && (m = navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/)) && parseInt(m[1], 10) >= 31 || // Double check webkit in userAgent just in case we are in a worker
      typeof navigator !== "undefined" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
    }
    function formatArgs(args) {
      args[0] = (this.useColors ? "%c" : "") + this.namespace + (this.useColors ? " %c" : " ") + args[0] + (this.useColors ? "%c " : " ") + "+" + module.exports.humanize(this.diff);
      if (!this.useColors) {
        return;
      }
      const c = "color: " + this.color;
      args.splice(1, 0, c, "color: inherit");
      let index = 0;
      let lastC = 0;
      args[0].replace(/%[a-zA-Z%]/g, (match) => {
        if (match === "%%") {
          return;
        }
        index++;
        if (match === "%c") {
          lastC = index;
        }
      });
      args.splice(lastC, 0, c);
    }
    exports.log = console.debug || console.log || (() => {
    });
    function save(namespaces) {
      try {
        if (namespaces) {
          exports.storage.setItem("debug", namespaces);
        } else {
          exports.storage.removeItem("debug");
        }
      } catch (error) {
      }
    }
    function load() {
      let r;
      try {
        r = exports.storage.getItem("debug") || exports.storage.getItem("DEBUG");
      } catch (error) {
      }
      if (!r && typeof process !== "undefined" && "env" in process) {
        r = process.env.DEBUG;
      }
      return r;
    }
    function localstorage() {
      try {
        return localStorage;
      } catch (error) {
      }
    }
    module.exports = require_common()(exports);
    var { formatters } = module.exports;
    formatters.j = function(v) {
      try {
        return JSON.stringify(v);
      } catch (error) {
        return "[UnexpectedJSONParseError]: " + error.message;
      }
    };
  }
});

// node_modules/debug/src/node.js
var require_node = __commonJS({
  "node_modules/debug/src/node.js"(exports, module) {
    var tty = __require("tty");
    var util = __require("util");
    exports.init = init;
    exports.log = log2;
    exports.formatArgs = formatArgs;
    exports.save = save;
    exports.load = load;
    exports.useColors = useColors;
    exports.destroy = util.deprecate(
      () => {
      },
      "Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."
    );
    exports.colors = [6, 2, 3, 4, 5, 1];
    try {
      const supportsColor = __require("supports-color");
      if (supportsColor && (supportsColor.stderr || supportsColor).level >= 2) {
        exports.colors = [
          20,
          21,
          26,
          27,
          32,
          33,
          38,
          39,
          40,
          41,
          42,
          43,
          44,
          45,
          56,
          57,
          62,
          63,
          68,
          69,
          74,
          75,
          76,
          77,
          78,
          79,
          80,
          81,
          92,
          93,
          98,
          99,
          112,
          113,
          128,
          129,
          134,
          135,
          148,
          149,
          160,
          161,
          162,
          163,
          164,
          165,
          166,
          167,
          168,
          169,
          170,
          171,
          172,
          173,
          178,
          179,
          184,
          185,
          196,
          197,
          198,
          199,
          200,
          201,
          202,
          203,
          204,
          205,
          206,
          207,
          208,
          209,
          214,
          215,
          220,
          221
        ];
      }
    } catch (error) {
    }
    exports.inspectOpts = Object.keys(process.env).filter((key) => {
      return /^debug_/i.test(key);
    }).reduce((obj, key) => {
      const prop = key.substring(6).toLowerCase().replace(/_([a-z])/g, (_, k) => {
        return k.toUpperCase();
      });
      let val = process.env[key];
      if (/^(yes|on|true|enabled)$/i.test(val)) {
        val = true;
      } else if (/^(no|off|false|disabled)$/i.test(val)) {
        val = false;
      } else if (val === "null") {
        val = null;
      } else {
        val = Number(val);
      }
      obj[prop] = val;
      return obj;
    }, {});
    function useColors() {
      return "colors" in exports.inspectOpts ? Boolean(exports.inspectOpts.colors) : tty.isatty(process.stderr.fd);
    }
    function formatArgs(args) {
      const { namespace: name, useColors: useColors2 } = this;
      if (useColors2) {
        const c = this.color;
        const colorCode = "\x1B[3" + (c < 8 ? c : "8;5;" + c);
        const prefix = `  ${colorCode};1m${name} \x1B[0m`;
        args[0] = prefix + args[0].split("\n").join("\n" + prefix);
        args.push(colorCode + "m+" + module.exports.humanize(this.diff) + "\x1B[0m");
      } else {
        args[0] = getDate() + name + " " + args[0];
      }
    }
    function getDate() {
      if (exports.inspectOpts.hideDate) {
        return "";
      }
      return (/* @__PURE__ */ new Date()).toISOString() + " ";
    }
    function log2(...args) {
      return process.stderr.write(util.formatWithOptions(exports.inspectOpts, ...args) + "\n");
    }
    function save(namespaces) {
      if (namespaces) {
        process.env.DEBUG = namespaces;
      } else {
        delete process.env.DEBUG;
      }
    }
    function load() {
      return process.env.DEBUG;
    }
    function init(debug) {
      debug.inspectOpts = {};
      const keys = Object.keys(exports.inspectOpts);
      for (let i = 0; i < keys.length; i++) {
        debug.inspectOpts[keys[i]] = exports.inspectOpts[keys[i]];
      }
    }
    module.exports = require_common()(exports);
    var { formatters } = module.exports;
    formatters.o = function(v) {
      this.inspectOpts.colors = this.useColors;
      return util.inspect(v, this.inspectOpts).split("\n").map((str) => str.trim()).join(" ");
    };
    formatters.O = function(v) {
      this.inspectOpts.colors = this.useColors;
      return util.inspect(v, this.inspectOpts);
    };
  }
});

// node_modules/debug/src/index.js
var require_src = __commonJS({
  "node_modules/debug/src/index.js"(exports, module) {
    if (typeof process === "undefined" || process.type === "renderer" || process.browser === true || process.__nwjs) {
      module.exports = require_browser();
    } else {
      module.exports = require_node();
    }
  }
});

// node_modules/ioredis/built/utils/debug.js
var require_debug = __commonJS({
  "node_modules/ioredis/built/utils/debug.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.genRedactedString = exports.getStringValue = exports.MAX_ARGUMENT_LENGTH = void 0;
    var debug_1 = require_src();
    var MAX_ARGUMENT_LENGTH = 200;
    exports.MAX_ARGUMENT_LENGTH = MAX_ARGUMENT_LENGTH;
    var NAMESPACE_PREFIX = "ioredis";
    function getStringValue(v) {
      if (v === null) {
        return;
      }
      switch (typeof v) {
        case "boolean":
          return;
        case "number":
          return;
        case "object":
          if (Buffer.isBuffer(v)) {
            return v.toString("hex");
          }
          if (Array.isArray(v)) {
            return v.join(",");
          }
          try {
            return JSON.stringify(v);
          } catch (e) {
            return;
          }
        case "string":
          return v;
      }
    }
    exports.getStringValue = getStringValue;
    function genRedactedString(str, maxLen) {
      const { length } = str;
      return length <= maxLen ? str : str.slice(0, maxLen) + ' ... <REDACTED full-length="' + length + '">';
    }
    exports.genRedactedString = genRedactedString;
    function genDebugFunction(namespace) {
      const fn = (0, debug_1.default)(`${NAMESPACE_PREFIX}:${namespace}`);
      function wrappedDebug(...args) {
        if (!fn.enabled) {
          return;
        }
        for (let i = 1; i < args.length; i++) {
          const str = getStringValue(args[i]);
          if (typeof str === "string" && str.length > MAX_ARGUMENT_LENGTH) {
            args[i] = genRedactedString(str, MAX_ARGUMENT_LENGTH);
          }
        }
        return fn.apply(null, args);
      }
      Object.defineProperties(wrappedDebug, {
        namespace: {
          get() {
            return fn.namespace;
          }
        },
        enabled: {
          get() {
            return fn.enabled;
          }
        },
        destroy: {
          get() {
            return fn.destroy;
          }
        },
        log: {
          get() {
            return fn.log;
          },
          set(l) {
            fn.log = l;
          }
        }
      });
      return wrappedDebug;
    }
    exports.default = genDebugFunction;
  }
});

// node_modules/ioredis/built/constants/TLSProfiles.js
var require_TLSProfiles = __commonJS({
  "node_modules/ioredis/built/constants/TLSProfiles.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var RedisCloudCA = `-----BEGIN CERTIFICATE-----
MIIDTzCCAjegAwIBAgIJAKSVpiDswLcwMA0GCSqGSIb3DQEBBQUAMD4xFjAUBgNV
BAoMDUdhcmFudGlhIERhdGExJDAiBgNVBAMMG1NTTCBDZXJ0aWZpY2F0aW9uIEF1
dGhvcml0eTAeFw0xMzEwMDExMjE0NTVaFw0yMzA5MjkxMjE0NTVaMD4xFjAUBgNV
BAoMDUdhcmFudGlhIERhdGExJDAiBgNVBAMMG1NTTCBDZXJ0aWZpY2F0aW9uIEF1
dGhvcml0eTCCASIwDQYJKoZIhvcNAQEBBQADggEPADCCAQoCggEBALZqkh/DczWP
JnxnHLQ7QL0T4B4CDKWBKCcisriGbA6ZePWVNo4hfKQC6JrzfR+081NeD6VcWUiz
rmd+jtPhIY4c+WVQYm5PKaN6DT1imYdxQw7aqO5j2KUCEh/cznpLxeSHoTxlR34E
QwF28Wl3eg2vc5ct8LjU3eozWVk3gb7alx9mSA2SgmuX5lEQawl++rSjsBStemY2
BDwOpAMXIrdEyP/cVn8mkvi/BDs5M5G+09j0gfhyCzRWMQ7Hn71u1eolRxwVxgi3
TMn+/vTaFSqxKjgck6zuAYjBRPaHe7qLxHNr1So/Mc9nPy+3wHebFwbIcnUojwbp
4nctkWbjb2cCAwEAAaNQME4wHQYDVR0OBBYEFP1whtcrydmW3ZJeuSoKZIKjze3w
MB8GA1UdIwQYMBaAFP1whtcrydmW3ZJeuSoKZIKjze3wMAwGA1UdEwQFMAMBAf8w
DQYJKoZIhvcNAQEFBQADggEBAG2erXhwRAa7+ZOBs0B6X57Hwyd1R4kfmXcs0rta
lbPpvgULSiB+TCbf3EbhJnHGyvdCY1tvlffLjdA7HJ0PCOn+YYLBA0pTU/dyvrN6
Su8NuS5yubnt9mb13nDGYo1rnt0YRfxN+8DM3fXIVr038A30UlPX2Ou1ExFJT0MZ
uFKY6ZvLdI6/1cbgmguMlAhM+DhKyV6Sr5699LM3zqeI816pZmlREETYkGr91q7k
BpXJu/dtHaGxg1ZGu6w/PCsYGUcECWENYD4VQPd8N32JjOfu6vEgoEAwfPP+3oGp
Z4m3ewACcWOAenqflb+cQYC4PsF7qbXDmRaWrbKntOlZ3n0=
-----END CERTIFICATE-----
-----BEGIN CERTIFICATE-----
MIIGMTCCBBmgAwIBAgICEAAwDQYJKoZIhvcNAQELBQAwajELMAkGA1UEBhMCVVMx
CzAJBgNVBAgMAkNBMQswCQYDVQQHDAJDQTESMBAGA1UECgwJUmVkaXNMYWJzMS0w
KwYDVQQDDCRSZWRpc0xhYnMgUm9vdCBDZXJ0aWZpY2F0ZSBBdXRob3JpdHkwHhcN
MTgwMjI1MTUzNzM3WhcNMjgwMjIzMTUzNzM3WjBfMQswCQYDVQQGEwJVUzELMAkG
A1UECAwCQ0ExEjAQBgNVBAoMCVJlZGlzTGFiczEvMC0GA1UEAwwmUkNQIEludGVy
bWVkaWF0ZSBDZXJ0aWZpY2F0ZSBBdXRob3JpdHkwggIiMA0GCSqGSIb3DQEBAQUA
A4ICDwAwggIKAoICAQDf9dqbxc8Bq7Ctq9rWcxrGNKKHivqLAFpPq02yLPx6fsOv
Tq7GsDChAYBBc4v7Y2Ap9RD5Vs3dIhEANcnolf27QwrG9RMnnvzk8pCvp1o6zSU4
VuOE1W66/O1/7e2rVxyrnTcP7UgK43zNIXu7+tiAqWsO92uSnuMoGPGpeaUm1jym
hjWKtkAwDFSqvHY+XL5qDVBEjeUe+WHkYUg40cAXjusAqgm2hZt29c2wnVrxW25W
P0meNlzHGFdA2AC5z54iRiqj57dTfBTkHoBczQxcyw6hhzxZQ4e5I5zOKjXXEhZN
r0tA3YC14CTabKRus/JmZieyZzRgEy2oti64tmLYTqSlAD78pRL40VNoaSYetXLw
hhNsXCHgWaY6d5bLOc/aIQMAV5oLvZQKvuXAF1IDmhPA+bZbpWipp0zagf1P1H3s
UzsMdn2KM0ejzgotbtNlj5TcrVwpmvE3ktvUAuA+hi3FkVx1US+2Gsp5x4YOzJ7u
P1WPk6ShF0JgnJH2ILdj6kttTWwFzH17keSFICWDfH/+kM+k7Y1v3EXMQXE7y0T9
MjvJskz6d/nv+sQhY04xt64xFMGTnZjlJMzfQNi7zWFLTZnDD0lPowq7l3YiPoTT
t5Xky83lu0KZsZBo0WlWaDG00gLVdtRgVbcuSWxpi5BdLb1kRab66JptWjxwXQID
AQABo4HrMIHoMDoGA1UdHwQzMDEwL6AtoCuGKWh0dHBzOi8vcmwtY2Etc2VydmVy
LnJlZGlzbGFicy5jb20vdjEvY3JsMEYGCCsGAQUFBwEBBDowODA2BggrBgEFBQcw
AYYqaHR0cHM6Ly9ybC1jYS1zZXJ2ZXIucmVkaXNsYWJzLmNvbS92MS9vY3NwMB0G
A1UdDgQWBBQHar5OKvQUpP2qWt6mckzToeCOHDAfBgNVHSMEGDAWgBQi42wH6hM4
L2sujEvLM0/u8lRXTzASBgNVHRMBAf8ECDAGAQH/AgEAMA4GA1UdDwEB/wQEAwIB
hjANBgkqhkiG9w0BAQsFAAOCAgEAirEn/iTsAKyhd+pu2W3Z5NjCko4NPU0EYUbr
AP7+POK2rzjIrJO3nFYQ/LLuC7KCXG+2qwan2SAOGmqWst13Y+WHp44Kae0kaChW
vcYLXXSoGQGC8QuFSNUdaeg3RbMDYFT04dOkqufeWVccoHVxyTSg9eD8LZuHn5jw
7QDLiEECBmIJHk5Eeo2TAZrx4Yx6ufSUX5HeVjlAzqwtAqdt99uCJ/EL8bgpWbe+
XoSpvUv0SEC1I1dCAhCKAvRlIOA6VBcmzg5Am12KzkqTul12/VEFIgzqu0Zy2Jbc
AUPrYVu/+tOGXQaijy7YgwH8P8n3s7ZeUa1VABJHcxrxYduDDJBLZi+MjheUDaZ1
jQRHYevI2tlqeSBqdPKG4zBY5lS0GiAlmuze5oENt0P3XboHoZPHiqcK3VECgTVh
/BkJcuudETSJcZDmQ8YfoKfBzRQNg2sv/hwvUv73Ss51Sco8GEt2lD8uEdib1Q6z
zDT5lXJowSzOD5ZA9OGDjnSRL+2riNtKWKEqvtEG3VBJoBzu9GoxbAc7wIZLxmli
iF5a/Zf5X+UXD3s4TMmy6C4QZJpAA2egsSQCnraWO2ULhh7iXMysSkF/nzVfZn43
iqpaB8++9a37hWq14ZmOv0TJIDz//b2+KC4VFXWQ5W5QC6whsjT+OlG4p5ZYG0jo
616pxqo=
-----END CERTIFICATE-----
-----BEGIN CERTIFICATE-----
MIIFujCCA6KgAwIBAgIJAJ1aTT1lu2ScMA0GCSqGSIb3DQEBCwUAMGoxCzAJBgNV
BAYTAlVTMQswCQYDVQQIDAJDQTELMAkGA1UEBwwCQ0ExEjAQBgNVBAoMCVJlZGlz
TGFiczEtMCsGA1UEAwwkUmVkaXNMYWJzIFJvb3QgQ2VydGlmaWNhdGUgQXV0aG9y
aXR5MB4XDTE4MDIyNTE1MjA0MloXDTM4MDIyMDE1MjA0MlowajELMAkGA1UEBhMC
VVMxCzAJBgNVBAgMAkNBMQswCQYDVQQHDAJDQTESMBAGA1UECgwJUmVkaXNMYWJz
MS0wKwYDVQQDDCRSZWRpc0xhYnMgUm9vdCBDZXJ0aWZpY2F0ZSBBdXRob3JpdHkw
ggIiMA0GCSqGSIb3DQEBAQUAA4ICDwAwggIKAoICAQDLEjXy7YrbN5Waau5cd6g1
G5C2tMmeTpZ0duFAPxNU4oE3RHS5gGiok346fUXuUxbZ6QkuzeN2/2Z+RmRcJhQY
Dm0ZgdG4x59An1TJfnzKKoWj8ISmoHS/TGNBdFzXV7FYNLBuqZouqePI6ReC6Qhl
pp45huV32Q3a6IDrrvx7Wo5ZczEQeFNbCeCOQYNDdTmCyEkHqc2AGo8eoIlSTutT
ULOC7R5gzJVTS0e1hesQ7jmqHjbO+VQS1NAL4/5K6cuTEqUl+XhVhPdLWBXJQ5ag
54qhX4v+ojLzeU1R/Vc6NjMvVtptWY6JihpgplprN0Yh2556ewcXMeturcKgXfGJ
xeYzsjzXerEjrVocX5V8BNrg64NlifzTMKNOOv4fVZszq1SIHR8F9ROrqiOdh8iC
JpUbLpXH9hWCSEO6VRMB2xJoKu3cgl63kF30s77x7wLFMEHiwsQRKxooE1UhgS9K
2sO4TlQ1eWUvFvHSTVDQDlGQ6zu4qjbOpb3Q8bQwoK+ai2alkXVR4Ltxe9QlgYK3
StsnPhruzZGA0wbXdpw0bnM+YdlEm5ffSTpNIfgHeaa7Dtb801FtA71ZlH7A6TaI
SIQuUST9EKmv7xrJyx0W1pGoPOLw5T029aTjnICSLdtV9bLwysrLhIYG5bnPq78B
cS+jZHFGzD7PUVGQD01nOQIDAQABo2MwYTAdBgNVHQ4EFgQUIuNsB+oTOC9rLoxL
yzNP7vJUV08wHwYDVR0jBBgwFoAUIuNsB+oTOC9rLoxLyzNP7vJUV08wDwYDVR0T
AQH/BAUwAwEB/zAOBgNVHQ8BAf8EBAMCAYYwDQYJKoZIhvcNAQELBQADggIBAHfg
z5pMNUAKdMzK1aS1EDdK9yKz4qicILz5czSLj1mC7HKDRy8cVADUxEICis++CsCu
rYOvyCVergHQLREcxPq4rc5Nq1uj6J6649NEeh4WazOOjL4ZfQ1jVznMbGy+fJm3
3Hoelv6jWRG9iqeJZja7/1s6YC6bWymI/OY1e4wUKeNHAo+Vger7MlHV+RuabaX+
hSJ8bJAM59NCM7AgMTQpJCncrcdLeceYniGy5Q/qt2b5mJkQVkIdy4TPGGB+AXDJ
D0q3I/JDRkDUFNFdeW0js7fHdsvCR7O3tJy5zIgEV/o/BCkmJVtuwPYOrw/yOlKj
TY/U7ATAx9VFF6/vYEOMYSmrZlFX+98L6nJtwDqfLB5VTltqZ4H/KBxGE3IRSt9l
FXy40U+LnXzhhW+7VBAvyYX8GEXhHkKU8Gqk1xitrqfBXY74xKgyUSTolFSfFVgj
mcM/X4K45bka+qpkj7Kfv/8D4j6aZekwhN2ly6hhC1SmQ8qjMjpG/mrWOSSHZFmf
ybu9iD2AYHeIOkshIl6xYIa++Q/00/vs46IzAbQyriOi0XxlSMMVtPx0Q3isp+ji
n8Mq9eOuxYOEQ4of8twUkUDd528iwGtEdwf0Q01UyT84S62N8AySl1ZBKXJz6W4F
UhWfa/HQYOAPDdEjNgnVwLI23b8t0TozyCWw7q8h
-----END CERTIFICATE-----

-----BEGIN CERTIFICATE-----
MIIEjzCCA3egAwIBAgIQe55B/ALCKJDZtdNT8kD6hTANBgkqhkiG9w0BAQsFADBM
MSAwHgYDVQQLExdHbG9iYWxTaWduIFJvb3QgQ0EgLSBSMzETMBEGA1UEChMKR2xv
YmFsU2lnbjETMBEGA1UEAxMKR2xvYmFsU2lnbjAeFw0yMjAxMjYxMjAwMDBaFw0y
NTAxMjYwMDAwMDBaMFgxCzAJBgNVBAYTAkJFMRkwFwYDVQQKExBHbG9iYWxTaWdu
IG52LXNhMS4wLAYDVQQDEyVHbG9iYWxTaWduIEF0bGFzIFIzIE9WIFRMUyBDQSAy
MDIyIFEyMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAmGmg1LW9b7Lf
8zDD83yBDTEkt+FOxKJZqF4veWc5KZsQj9HfnUS2e5nj/E+JImlGPsQuoiosLuXD
BVBNAMcUFa11buFMGMeEMwiTmCXoXRrXQmH0qjpOfKgYc5gHG3BsRGaRrf7VR4eg
ofNMG9wUBw4/g/TT7+bQJdA4NfE7Y4d5gEryZiBGB/swaX6Jp/8MF4TgUmOWmalK
dZCKyb4sPGQFRTtElk67F7vU+wdGcrcOx1tDcIB0ncjLPMnaFicagl+daWGsKqTh
counQb6QJtYHa91KvCfKWocMxQ7OIbB5UARLPmC4CJ1/f8YFm35ebfzAeULYdGXu
jE9CLor0OwIDAQABo4IBXzCCAVswDgYDVR0PAQH/BAQDAgGGMB0GA1UdJQQWMBQG
CCsGAQUFBwMBBggrBgEFBQcDAjASBgNVHRMBAf8ECDAGAQH/AgEAMB0GA1UdDgQW
BBSH5Zq7a7B/t95GfJWkDBpA8HHqdjAfBgNVHSMEGDAWgBSP8Et/qC5FJK5NUPpj
move4t0bvDB7BggrBgEFBQcBAQRvMG0wLgYIKwYBBQUHMAGGImh0dHA6Ly9vY3Nw
Mi5nbG9iYWxzaWduLmNvbS9yb290cjMwOwYIKwYBBQUHMAKGL2h0dHA6Ly9zZWN1
cmUuZ2xvYmFsc2lnbi5jb20vY2FjZXJ0L3Jvb3QtcjMuY3J0MDYGA1UdHwQvMC0w
K6ApoCeGJWh0dHA6Ly9jcmwuZ2xvYmFsc2lnbi5jb20vcm9vdC1yMy5jcmwwIQYD
VR0gBBowGDAIBgZngQwBAgIwDAYKKwYBBAGgMgoBAjANBgkqhkiG9w0BAQsFAAOC
AQEAKRic9/f+nmhQU/wz04APZLjgG5OgsuUOyUEZjKVhNGDwxGTvKhyXGGAMW2B/
3bRi+aElpXwoxu3pL6fkElbX3B0BeS5LoDtxkyiVEBMZ8m+sXbocwlPyxrPbX6mY
0rVIvnuUeBH8X0L5IwfpNVvKnBIilTbcebfHyXkPezGwz7E1yhUULjJFm2bt0SdX
y+4X/WeiiYIv+fTVgZZgl+/2MKIsu/qdBJc3f3TvJ8nz+Eax1zgZmww+RSQWeOj3
15Iw6Z5FX+NwzY/Ab+9PosR5UosSeq+9HhtaxZttXG1nVh+avYPGYddWmiMT90J5
ZgKnO/Fx2hBgTxhOTMYaD312kg==
-----END CERTIFICATE-----

-----BEGIN CERTIFICATE-----
MIIDXzCCAkegAwIBAgILBAAAAAABIVhTCKIwDQYJKoZIhvcNAQELBQAwTDEgMB4G
A1UECxMXR2xvYmFsU2lnbiBSb290IENBIC0gUjMxEzARBgNVBAoTCkdsb2JhbFNp
Z24xEzARBgNVBAMTCkdsb2JhbFNpZ24wHhcNMDkwMzE4MTAwMDAwWhcNMjkwMzE4
MTAwMDAwWjBMMSAwHgYDVQQLExdHbG9iYWxTaWduIFJvb3QgQ0EgLSBSMzETMBEG
A1UEChMKR2xvYmFsU2lnbjETMBEGA1UEAxMKR2xvYmFsU2lnbjCCASIwDQYJKoZI
hvcNAQEBBQADggEPADCCAQoCggEBAMwldpB5BngiFvXAg7aEyiie/QV2EcWtiHL8
RgJDx7KKnQRfJMsuS+FggkbhUqsMgUdwbN1k0ev1LKMPgj0MK66X17YUhhB5uzsT
gHeMCOFJ0mpiLx9e+pZo34knlTifBtc+ycsmWQ1z3rDI6SYOgxXG71uL0gRgykmm
KPZpO/bLyCiR5Z2KYVc3rHQU3HTgOu5yLy6c+9C7v/U9AOEGM+iCK65TpjoWc4zd
QQ4gOsC0p6Hpsk+QLjJg6VfLuQSSaGjlOCZgdbKfd/+RFO+uIEn8rUAVSNECMWEZ
XriX7613t2Saer9fwRPvm2L7DWzgVGkWqQPabumDk3F2xmmFghcCAwEAAaNCMEAw
DgYDVR0PAQH/BAQDAgEGMA8GA1UdEwEB/wQFMAMBAf8wHQYDVR0OBBYEFI/wS3+o
LkUkrk1Q+mOai97i3Ru8MA0GCSqGSIb3DQEBCwUAA4IBAQBLQNvAUKr+yAzv95ZU
RUm7lgAJQayzE4aGKAczymvmdLm6AC2upArT9fHxD4q/c2dKg8dEe3jgr25sbwMp
jjM5RcOO5LlXbKr8EpbsU8Yt5CRsuZRj+9xTaGdWPoO4zzUhw8lo/s7awlOqzJCK
6fBdRoyV3XpYKBovHd7NADdBj+1EbddTKJd+82cEHhXXipa0095MJ6RMG3NzdvQX
mcIfeg7jLQitChws/zyrVQ4PkX4268NXSb7hLi18YIvDQVETI53O9zJrlAGomecs
Mx86OyXShkDOOyyGeMlhLxS67ttVb9+E7gUJTb0o2HLO02JQZR7rkpeDMdmztcpH
WD9f
-----END CERTIFICATE-----`;
    var TLSProfiles = {
      RedisCloudFixed: { ca: RedisCloudCA },
      RedisCloudFlexible: { ca: RedisCloudCA }
    };
    exports.default = TLSProfiles;
  }
});

// node_modules/ioredis/built/utils/index.js
var require_utils2 = __commonJS({
  "node_modules/ioredis/built/utils/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.noop = exports.isArguments = exports.defaults = exports.Debug = exports.zipMap = exports.isResp2SubscriberMode = exports.CONNECTION_CLOSED_ERROR_MSG = exports.shuffle = exports.sample = exports.resolveTLSProfile = exports.parseURL = exports.optimizeErrorStack = exports.toError = exports.toArg = exports.convertMapToArray = exports.convertObjectToArray = exports.timeout = exports.packObject = exports.isInt = exports.wrapMultiResult = exports.convertBufferToString = void 0;
    var lodash_1 = require_lodash();
    Object.defineProperty(exports, "defaults", { enumerable: true, get: function() {
      return lodash_1.defaults;
    } });
    Object.defineProperty(exports, "isArguments", { enumerable: true, get: function() {
      return lodash_1.isArguments;
    } });
    Object.defineProperty(exports, "noop", { enumerable: true, get: function() {
      return lodash_1.noop;
    } });
    var debug_1 = require_debug();
    exports.Debug = debug_1.default;
    var TLSProfiles_1 = require_TLSProfiles();
    function convertBufferToString(value, encoding) {
      if (value instanceof Buffer) {
        return value.toString(encoding);
      }
      if (Array.isArray(value)) {
        const length = value.length;
        const res = Array(length);
        for (let i = 0; i < length; ++i) {
          res[i] = value[i] instanceof Buffer && encoding === "utf8" ? value[i].toString() : convertBufferToString(value[i], encoding);
        }
        return res;
      }
      if (isPlainObject(value)) {
        const keys = Object.keys(value);
        const res = {};
        for (const element of keys) {
          const item = value[element];
          const converted = item instanceof Buffer && encoding === "utf8" ? item.toString() : convertBufferToString(item, encoding);
          if (element === "__proto__" || element === "constructor") {
            Object.defineProperty(res, element, {
              value: converted,
              configurable: true,
              enumerable: true,
              writable: true
            });
          } else {
            res[element] = converted;
          }
        }
        return res;
      }
      return value;
    }
    exports.convertBufferToString = convertBufferToString;
    function isPlainObject(value) {
      if (value === null || typeof value !== "object") {
        return false;
      }
      const proto = Object.getPrototypeOf(value);
      return proto === Object.prototype || proto === null;
    }
    function wrapMultiResult(arr) {
      if (!arr) {
        return null;
      }
      const result = [];
      const length = arr.length;
      for (let i = 0; i < length; ++i) {
        const item = arr[i];
        if (item instanceof Error) {
          result.push([item]);
        } else {
          result.push([null, item]);
        }
      }
      return result;
    }
    exports.wrapMultiResult = wrapMultiResult;
    function isInt(value) {
      const x = parseFloat(value);
      return !isNaN(value) && (x | 0) === x;
    }
    exports.isInt = isInt;
    function packObject(array) {
      const result = {};
      const length = array.length;
      for (let i = 1; i < length; i += 2) {
        result[array[i - 1]] = array[i];
      }
      return result;
    }
    exports.packObject = packObject;
    function timeout(callback, timeout2) {
      let timer = null;
      const run = function() {
        if (timer) {
          clearTimeout(timer);
          timer = null;
          callback.apply(this, arguments);
        }
      };
      timer = setTimeout(run, timeout2, new Error("timeout"));
      return run;
    }
    exports.timeout = timeout;
    function convertObjectToArray(obj) {
      const result = [];
      const keys = Object.keys(obj);
      for (let i = 0, l = keys.length; i < l; i++) {
        result.push(keys[i], obj[keys[i]]);
      }
      return result;
    }
    exports.convertObjectToArray = convertObjectToArray;
    function convertMapToArray(map) {
      const result = [];
      let pos = 0;
      map.forEach(function(value, key) {
        result[pos] = key;
        result[pos + 1] = value;
        pos += 2;
      });
      return result;
    }
    exports.convertMapToArray = convertMapToArray;
    function toArg(arg) {
      if (arg === null || typeof arg === "undefined") {
        return "";
      }
      if (typeof arg === "number" && Number.isInteger(arg) && !Number.isSafeInteger(arg)) {
        return BigInt(arg).toString();
      }
      return String(arg);
    }
    exports.toArg = toArg;
    function toError(value) {
      return value instanceof Error ? value : new Error(String(value));
    }
    exports.toError = toError;
    function optimizeErrorStack(error, friendlyStack, filterPath) {
      const stacks = friendlyStack.split("\n");
      let lines = "";
      let i;
      for (i = 1; i < stacks.length; ++i) {
        if (stacks[i].indexOf(filterPath) === -1) {
          break;
        }
      }
      for (let j = i; j < stacks.length; ++j) {
        lines += "\n" + stacks[j];
      }
      if (error.stack) {
        const pos = error.stack.indexOf("\n");
        error.stack = error.stack.slice(0, pos) + lines;
      }
      return error;
    }
    exports.optimizeErrorStack = optimizeErrorStack;
    function parseURL(url) {
      if (isInt(url)) {
        return { port: url };
      }
      const rawUrl = url;
      const hasProtocol = /^rediss?:\/\//i.test(rawUrl);
      const isProtocolRelative = rawUrl.startsWith("//");
      if (rawUrl[0] === "/" && !isProtocolRelative) {
        const qIdx = rawUrl.indexOf("?");
        const result2 = {
          path: qIdx === -1 ? rawUrl : rawUrl.slice(0, qIdx)
        };
        if (qIdx !== -1) {
          const options2 = {};
          const params = new URLSearchParams(rawUrl.slice(qIdx + 1));
          params.forEach((value, key) => {
            options2[key] = parseURLQueryItem(key, value);
          });
          (0, lodash_1.defaults)(result2, options2);
        }
        return result2;
      }
      let parsed;
      if (hasProtocol) {
        parsed = new URL(rawUrl);
      } else if (isProtocolRelative) {
        parsed = new URL("redis:" + rawUrl);
      } else {
        parsed = new URL("redis://" + rawUrl);
      }
      const options = {};
      parsed.searchParams.forEach((value, key) => {
        options[key] = parseURLQueryItem(key, value);
      });
      const result = {};
      if (parsed.username || parsed.password) {
        result.username = decodeURIComponent(parsed.username);
        result.password = decodeURIComponent(parsed.password);
      }
      if (parsed.pathname && parsed.pathname !== "/") {
        if (hasProtocol || isProtocolRelative) {
          if (parsed.pathname.length > 1) {
            result.db = parsed.pathname.slice(1);
          }
        } else {
          result.path = parsed.pathname;
        }
      }
      if (parsed.hostname) {
        result.host = parsed.hostname.replace(/^\[|\]$/g, "");
      }
      if (parsed.port) {
        result.port = parsed.port;
      }
      (0, lodash_1.defaults)(result, options);
      return result;
    }
    exports.parseURL = parseURL;
    function parseURLQueryItem(key, value) {
      if (key === "family") {
        const intFamily = Number.parseInt(value, 10);
        if (!Number.isNaN(intFamily)) {
          return intFamily;
        }
      }
      return value;
    }
    function resolveTLSProfile(options) {
      let tls = options?.tls;
      if (typeof tls === "string")
        tls = { profile: tls };
      const profile = TLSProfiles_1.default[tls?.profile];
      if (profile) {
        tls = Object.assign({}, profile, tls);
        delete tls.profile;
        options = Object.assign({}, options, { tls });
      }
      return options;
    }
    exports.resolveTLSProfile = resolveTLSProfile;
    function sample(array, from = 0) {
      const length = array.length;
      if (from >= length) {
        return null;
      }
      return array[from + Math.floor(Math.random() * (length - from))];
    }
    exports.sample = sample;
    function shuffle(array) {
      let counter = array.length;
      while (counter > 0) {
        const index = Math.floor(Math.random() * counter);
        counter--;
        [array[counter], array[index]] = [array[index], array[counter]];
      }
      return array;
    }
    exports.shuffle = shuffle;
    exports.CONNECTION_CLOSED_ERROR_MSG = "Connection is closed.";
    function isResp2SubscriberMode(condition) {
      return Boolean(condition?.subscriber) && condition?.protocol !== 3;
    }
    exports.isResp2SubscriberMode = isResp2SubscriberMode;
    function zipMap(keys, values) {
      const map = /* @__PURE__ */ new Map();
      keys.forEach((key, index) => {
        map.set(key, values[index]);
      });
      return map;
    }
    exports.zipMap = zipMap;
  }
});

// node_modules/ioredis/built/utils/argumentParsers.js
var require_argumentParsers = __commonJS({
  "node_modules/ioredis/built/utils/argumentParsers.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.parseBlockOption = exports.parseSecondsArgument = void 0;
    var parseNumberArgument = (arg) => {
      if (typeof arg === "number") {
        return arg;
      }
      if (Buffer.isBuffer(arg)) {
        return parseNumberArgument(arg.toString());
      }
      if (typeof arg === "string") {
        const value = Number(arg);
        return Number.isFinite(value) ? value : void 0;
      }
      return void 0;
    };
    var parseStringArgument = (arg) => {
      if (typeof arg === "string") {
        return arg;
      }
      if (Buffer.isBuffer(arg)) {
        return arg.toString();
      }
      return void 0;
    };
    var parseSecondsArgument = (arg) => {
      const value = parseNumberArgument(arg);
      if (value === void 0) {
        return void 0;
      }
      if (value <= 0) {
        return 0;
      }
      return value * 1e3;
    };
    exports.parseSecondsArgument = parseSecondsArgument;
    var parseBlockOption = (args) => {
      for (let i = 0; i < args.length; i++) {
        const token = parseStringArgument(args[i]);
        if (token && token.toLowerCase() === "block") {
          const duration = parseNumberArgument(args[i + 1]);
          if (duration === void 0) {
            return void 0;
          }
          if (duration <= 0) {
            return 0;
          }
          return duration;
        }
      }
      return null;
    };
    exports.parseBlockOption = parseBlockOption;
  }
});

// node_modules/ioredis/built/replyTransformers.js
var require_replyTransformers = __commonJS({
  "node_modules/ioredis/built/replyTransformers.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.sortedSetWithScorePairCommands = exports.transformStreamReadReply = exports.transformPairReply = exports.transformVsimReply = exports.wrapStreamMapPairs = exports.flattenNestedArrayItems = exports.passthroughReplyTransformer = void 0;
    var passthroughReplyTransformer = function(result) {
      return result;
    };
    exports.passthroughReplyTransformer = passthroughReplyTransformer;
    var flattenNestedArrayItems = function(result) {
      if (!Array.isArray(result)) {
        return result;
      }
      let flat = null;
      for (let i = 0; i < result.length; i++) {
        const item = result[i];
        if (Array.isArray(item)) {
          if (!flat) {
            flat = result.slice(0, i);
          }
          flat.push(...item);
        } else if (flat) {
          flat.push(item);
        }
      }
      return flat ?? result;
    };
    exports.flattenNestedArrayItems = flattenNestedArrayItems;
    var flattenPairTransformers = {
      2: {
        legacy: exports.passthroughReplyTransformer,
        resp3: exports.passthroughReplyTransformer
      },
      3: {
        legacy: exports.flattenNestedArrayItems,
        resp3: exports.passthroughReplyTransformer
      }
    };
    var vsimTransformers = {
      2: {
        legacy: exports.flattenNestedArrayItems,
        resp3: exports.passthroughReplyTransformer
      },
      3: {
        legacy: exports.flattenNestedArrayItems,
        resp3: exports.passthroughReplyTransformer
      }
    };
    var wrapStreamMapPairs = function(result) {
      if (!Array.isArray(result)) {
        return result;
      }
      const wrapped = [];
      for (let i = 0; i < result.length; i += 2) {
        wrapped.push([result[i], result[i + 1]]);
      }
      return wrapped;
    };
    exports.wrapStreamMapPairs = wrapStreamMapPairs;
    var streamReadTransformers = {
      2: {
        legacy: exports.passthroughReplyTransformer,
        resp3: exports.passthroughReplyTransformer
      },
      3: {
        legacy: exports.wrapStreamMapPairs,
        resp3: exports.passthroughReplyTransformer
      }
    };
    var transformVsimReply = function(result, context) {
      return vsimTransformers[context.protocol][context.replyMapping](result, context);
    };
    exports.transformVsimReply = transformVsimReply;
    var transformPairReply = function(result, context) {
      return flattenPairTransformers[context.protocol][context.replyMapping](result, context);
    };
    exports.transformPairReply = transformPairReply;
    var transformStreamReadReply = function(result, context) {
      return streamReadTransformers[context.protocol][context.replyMapping](result, context);
    };
    exports.transformStreamReadReply = transformStreamReadReply;
    exports.sortedSetWithScorePairCommands = [
      "zdiff",
      "zinter",
      "zpopmax",
      "zpopmin",
      "zunion",
      "zrandmember",
      "zrange",
      "zrangebyscore",
      "zrevrange",
      "zrevrangebyscore"
    ];
  }
});

// node_modules/ioredis/built/Command.js
var require_Command = __commonJS({
  "node_modules/ioredis/built/Command.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var commands_1 = require_built();
    var calculateSlot = require_calculateSlot();
    var standard_as_callback_1 = require_built2();
    var utils_1 = require_utils2();
    var argumentParsers_1 = require_argumentParsers();
    var replyTransformers_1 = require_replyTransformers();
    var caseInsensitiveReplyTransformers = /* @__PURE__ */ new Set([
      replyTransformers_1.transformPairReply,
      replyTransformers_1.transformStreamReadReply,
      replyTransformers_1.transformVsimReply
    ]);
    var Command = class _Command {
      static {
        this.FLAGS = {
          VALID_IN_SUBSCRIBER_MODE: [
            "subscribe",
            "psubscribe",
            "unsubscribe",
            "punsubscribe",
            "ssubscribe",
            "sunsubscribe",
            "ping",
            "quit"
          ],
          VALID_IN_MONITOR_MODE: ["monitor", "auth"],
          ENTER_SUBSCRIBER_MODE: ["subscribe", "psubscribe", "ssubscribe"],
          EXIT_SUBSCRIBER_MODE: ["unsubscribe", "punsubscribe", "sunsubscribe"],
          WILL_DISCONNECT: ["quit"],
          HANDSHAKE_COMMANDS: [
            "auth",
            "hello",
            "select",
            "client",
            "readonly",
            "info"
          ],
          IGNORE_RECONNECT_ON_ERROR: ["client"],
          BLOCKING_COMMANDS: [
            "blpop",
            "brpop",
            "brpoplpush",
            "blmove",
            "blmovem",
            "bzmove",
            "bzpopmin",
            "bzpopmax",
            "bzmpop",
            "blmpop",
            "xread",
            "xreadgroup"
          ],
          LAST_ARG_TIMEOUT_COMMANDS: [
            "blpop",
            "brpop",
            "brpoplpush",
            "blmove",
            "bzpopmin",
            "bzpopmax"
          ],
          FIRST_ARG_TIMEOUT_COMMANDS: ["bzmpop", "blmpop"],
          BLOCK_OPTION_COMMANDS: ["xread", "xreadgroup"],
          SENSITIVE_ARGS_COMMANDS: [
            "auth",
            "hello",
            "migrate",
            "acl",
            "config",
            "sentinel"
          ]
        };
      }
      static {
        this._transformer = {
          argument: {},
          reply: {}
        };
      }
      /**
       * Check whether the command has the flag
       */
      static checkFlag(flagName, commandName) {
        commandName = commandName.toLowerCase();
        return !!this.getFlagMap()[flagName][commandName];
      }
      /**
       * Returns the arguments of a command with credentials replaced by `"[REDACTED]"`,
       * so that the command can be attached to errors and logged safely:
       *
       * - `AUTH`: all arguments
       * - `HELLO ... AUTH username password`: the username and the password
       * - `MIGRATE ... AUTH password` / `AUTH2 username password`: the credentials
       * - `ACL SETUSER username ...rules`: the password rules (`>`, `<`, `#` and `!`)
       * - `CONFIG SET parameter value ...`: the values
       * - `SENTINEL SET master option value ...`: the values of `auth-pass` and `auth-user`
       * - `SENTINEL CONFIG SET parameter value ...`: the values
       *
       * Other commands get their arguments back unchanged.
       */
      static redactSensitiveArgs(commandName, args) {
        if (!_Command.checkFlag("SENSITIVE_ARGS_COMMANDS", commandName)) {
          return args;
        }
        const token = (index) => index < args.length ? String(args[index]).toLowerCase() : void 0;
        const redacted = args.slice();
        const redact = (index) => {
          if (index < redacted.length) {
            redacted[index] = "[REDACTED]";
          }
        };
        const redactParameterValues = (start) => {
          const malformed = (args.length - start) % 2 !== 0;
          for (let i = start; i < args.length; i++) {
            if (malformed || (i - start) % 2 === 1) {
              redact(i);
            }
          }
        };
        switch (commandName.toLowerCase()) {
          case "auth":
            return args.map(() => "[REDACTED]");
          case "hello":
            for (let i = 0; i < args.length; i++) {
              if (token(i) === "auth") {
                redact(i + 1);
                redact(i + 2);
                i += 2;
              } else if (token(i) === "setname") {
                i += 1;
              }
            }
            return redacted;
          case "migrate":
            for (let i = 3; i < args.length; i++) {
              if (token(i) === "auth") {
                redact(i + 1);
                i += 1;
              } else if (token(i) === "auth2") {
                redact(i + 1);
                redact(i + 2);
                i += 2;
              } else if (token(i) === "keys") {
                break;
              }
            }
            return redacted;
          case "acl":
            if (token(0) === "setuser") {
              for (let i = 2; i < args.length; i++) {
                if (/^[><#!]/.test(String(args[i]))) {
                  redact(i);
                }
              }
            }
            return redacted;
          case "config":
            if (token(0) === "set") {
              redactParameterValues(1);
            }
            return redacted;
          case "sentinel":
            if (token(0) === "set") {
              for (let i = 2; i < args.length; i++) {
                if (token(i) === "auth-pass" || token(i) === "auth-user") {
                  redact(i + 1);
                  i += 1;
                }
              }
            } else if (token(0) === "config" && token(1) === "set") {
              redactParameterValues(2);
            }
            return redacted;
          default:
            return args;
        }
      }
      static setArgumentTransformer(name, func) {
        this._transformer.argument[name] = func;
      }
      static setReplyTransformer(name, func) {
        this._transformer.reply[name] = func;
      }
      static getFlagMap() {
        if (!this.flagMap) {
          this.flagMap = Object.keys(_Command.FLAGS).reduce((map, flagName) => {
            map[flagName] = {};
            _Command.FLAGS[flagName].forEach((commandName) => {
              map[flagName][commandName] = true;
            });
            return map;
          }, {});
        }
        return this.flagMap;
      }
      /**
       * Creates an instance of Command.
       * @param name Command name
       * @param args An array of command arguments
       * @param options
       * @param callback The callback that handles the response.
       * If omit, the response will be handled via Promise
       */
      constructor(name, args = [], options = {}, callback) {
        this.name = name;
        this.inTransaction = false;
        this.isTraced = false;
        this.isResolved = false;
        this.isSettled = false;
        this.transformed = false;
        this.replyEncoding = options.replyEncoding;
        this.protocol = 2;
        this.replyMapping = "legacy";
        this.errorStack = options.errorStack;
        this.args = args.flat();
        this.callback = callback;
        this.initPromise();
        if (options.keyPrefix) {
          const isBufferKeyPrefix = options.keyPrefix instanceof Buffer;
          let keyPrefixBuffer = isBufferKeyPrefix ? options.keyPrefix : null;
          this._iterateKeys((key) => {
            if (key instanceof Buffer) {
              if (keyPrefixBuffer === null) {
                keyPrefixBuffer = Buffer.from(options.keyPrefix);
              }
              return Buffer.concat([keyPrefixBuffer, key]);
            } else if (isBufferKeyPrefix) {
              return Buffer.concat([options.keyPrefix, Buffer.from(String(key))]);
            }
            return options.keyPrefix + key;
          });
        }
        if (options.readOnly) {
          this.isReadOnly = true;
        }
      }
      getSlot() {
        if (typeof this.slot === "undefined") {
          const key = this.getKeys()[0];
          this.slot = key == null ? null : calculateSlot(key);
        }
        return this.slot;
      }
      getKeys() {
        return this._iterateKeys();
      }
      setReplyContext(context) {
        this.protocol = context?.protocol ?? 2;
        this.replyMapping = context?.replyMapping ?? "legacy";
      }
      /**
       * Convert command to writable buffer or string
       */
      toWritable(_socket) {
        let result;
        const commandStr = "*" + (this.args.length + 1) + "\r\n$" + Buffer.byteLength(this.name) + "\r\n" + this.name + "\r\n";
        if (this.bufferMode) {
          const buffers = new MixedBuffers();
          buffers.push(commandStr);
          for (let i = 0; i < this.args.length; ++i) {
            const arg = this.args[i];
            if (arg instanceof Buffer) {
              if (arg.length === 0) {
                buffers.push("$0\r\n\r\n");
              } else {
                buffers.push("$" + arg.length + "\r\n");
                buffers.push(arg);
                buffers.push("\r\n");
              }
            } else {
              buffers.push("$" + Buffer.byteLength(arg) + "\r\n" + arg + "\r\n");
            }
          }
          result = buffers.toBuffer();
        } else {
          result = commandStr;
          for (let i = 0; i < this.args.length; ++i) {
            const arg = this.args[i];
            result += "$" + Buffer.byteLength(arg) + "\r\n" + arg + "\r\n";
          }
        }
        return result;
      }
      stringifyArguments() {
        for (let i = 0; i < this.args.length; ++i) {
          const arg = this.args[i];
          if (typeof arg === "string") {
          } else if (arg instanceof Buffer) {
            this.bufferMode = true;
          } else {
            this.args[i] = (0, utils_1.toArg)(arg);
          }
        }
      }
      /**
       * Convert buffer/buffer[] to string/string[],
       * and apply reply transformer.
       */
      transformReply(result) {
        if (this.replyEncoding) {
          result = (0, utils_1.convertBufferToString)(result, this.replyEncoding);
        }
        let transformer = _Command._transformer.reply[this.name];
        if (!transformer) {
          const lowercaseTransformer = _Command._transformer.reply[this.name.toLowerCase()];
          if (caseInsensitiveReplyTransformers.has(lowercaseTransformer)) {
            transformer = lowercaseTransformer;
          }
        }
        if (transformer) {
          result = transformer(result, {
            commandName: this.name,
            protocol: this.protocol,
            replyMapping: this.replyMapping
          });
        }
        return result;
      }
      /**
       * Set the wait time before terminating the attempt to execute a command
       * and generating an error.
       */
      setTimeout(ms, createTimeoutError) {
        if (!this._commandTimeoutTimer) {
          this._commandDeadline = Date.now() + ms;
          this._commandTimeoutTimer = setTimeout(() => {
            if (!this.isSettled) {
              this.reject(createTimeoutError ? createTimeoutError() : new Error("Command timed out"));
            }
          }, ms);
        }
      }
      /**
       * Extend a running command timeout so that it expires no earlier than
       * `ms` from now. The deadline is only ever extended, never shortened, and
       * a command without a running timeout is left untouched. The timeout error
       * is always replaced, even when the deadline stays unchanged.
       */
      extendTimeout(ms, createTimeoutError) {
        if (!this._commandTimeoutTimer || this.isSettled) {
          return;
        }
        const proposed = Date.now() + ms;
        const deadline = this._commandDeadline === void 0 ? proposed : Math.max(this._commandDeadline, proposed);
        clearTimeout(this._commandTimeoutTimer);
        this._commandDeadline = deadline;
        this._commandTimeoutTimer = setTimeout(() => {
          if (!this.isSettled) {
            this.reject(createTimeoutError ? createTimeoutError() : new Error("Command timed out"));
          }
        }, deadline - Date.now());
      }
      /**
       * Set a timeout for blocking commands.
       * When the timeout expires, the command resolves with null (matching Redis behavior).
       * This handles the case of undetectable network failures (e.g., docker network disconnect)
       * where the TCP connection becomes a zombie and no close event fires.
       */
      setBlockingTimeout(ms) {
        if (ms <= 0) {
          return;
        }
        if (this._blockingTimeoutTimer) {
          clearTimeout(this._blockingTimeoutTimer);
          this._blockingTimeoutTimer = void 0;
        }
        const now = Date.now();
        if (this._blockingDeadline === void 0) {
          this._blockingDeadline = now + ms;
        }
        const remaining = this._blockingDeadline - now;
        if (remaining <= 0) {
          this.resolve(null);
          return;
        }
        this._blockingTimeoutTimer = setTimeout(() => {
          if (this.isSettled) {
            this._blockingTimeoutTimer = void 0;
            return;
          }
          this._blockingTimeoutTimer = void 0;
          this.resolve(null);
        }, remaining);
      }
      /**
       * Extract the blocking timeout from the command arguments.
       *
       * @returns The timeout in seconds, null for indefinite blocking (timeout of 0),
       *          or undefined if this is not a blocking command
       */
      extractBlockingTimeout() {
        const args = this.args;
        if (!args || args.length === 0) {
          return void 0;
        }
        const name = this.name.toLowerCase();
        if (name === "blmovem") {
          return (0, argumentParsers_1.parseSecondsArgument)(args[4]);
        }
        if (name === "bzmove") {
          return (0, argumentParsers_1.parseSecondsArgument)(args[3]);
        }
        if (_Command.checkFlag("LAST_ARG_TIMEOUT_COMMANDS", name)) {
          return (0, argumentParsers_1.parseSecondsArgument)(args[args.length - 1]);
        }
        if (_Command.checkFlag("FIRST_ARG_TIMEOUT_COMMANDS", name)) {
          return (0, argumentParsers_1.parseSecondsArgument)(args[0]);
        }
        if (_Command.checkFlag("BLOCK_OPTION_COMMANDS", name)) {
          return (0, argumentParsers_1.parseBlockOption)(args);
        }
        return void 0;
      }
      _clearTimers() {
        const existingTimer = this._commandTimeoutTimer;
        if (existingTimer) {
          clearTimeout(existingTimer);
          delete this._commandTimeoutTimer;
        }
        const blockingTimer = this._blockingTimeoutTimer;
        if (blockingTimer) {
          clearTimeout(blockingTimer);
          delete this._blockingTimeoutTimer;
        }
      }
      initPromise() {
        this.isResolved = false;
        this.isSettled = false;
        const promise = new Promise((resolve4, reject) => {
          if (!this.transformed) {
            this.transformed = true;
            const transformer = _Command._transformer.argument[this.name];
            if (transformer) {
              this.args = transformer(this.args);
            }
            this.stringifyArguments();
          }
          this.resolve = this._convertValue(resolve4);
          this.reject = (err) => {
            this._clearTimers();
            this.isSettled = true;
            if (this.errorStack) {
              reject((0, utils_1.optimizeErrorStack)(err, this.errorStack.stack, __dirname));
            } else {
              reject(err);
            }
          };
        });
        this.promise = (0, standard_as_callback_1.default)(promise, this.callback);
      }
      /**
       * Iterate through the command arguments that are considered keys.
       */
      _iterateKeys(transform = (key) => key) {
        if (typeof this.keys === "undefined") {
          this.keys = [];
          if ((0, commands_1.exists)(this.name, { caseInsensitive: true })) {
            const keyIndexes = (0, commands_1.getKeyIndexes)(this.name, this.args, {
              nameCaseInsensitive: true
            });
            for (const index of keyIndexes) {
              this.args[index] = transform(this.args[index]);
              this.keys.push(this.args[index]);
            }
          }
        }
        return this.keys;
      }
      /**
       * Convert the value from buffer to the target encoding.
       */
      _convertValue(resolve4) {
        return (value) => {
          try {
            this._clearTimers();
            resolve4(this.transformReply(value));
            this.isResolved = true;
            this.isSettled = true;
          } catch (err) {
            this.reject(err);
          }
          return this.promise;
        };
      }
    };
    exports.default = Command;
    var msetArgumentTransformer = function(args) {
      if (args.length === 1) {
        if (args[0] instanceof Map) {
          return (0, utils_1.convertMapToArray)(args[0]);
        }
        if (typeof args[0] === "object" && args[0] !== null) {
          return (0, utils_1.convertObjectToArray)(args[0]);
        }
      }
      return args;
    };
    var hsetArgumentTransformer = function(args) {
      if (args.length === 2) {
        if (args[1] instanceof Map) {
          return [args[0]].concat((0, utils_1.convertMapToArray)(args[1]));
        }
        if (typeof args[1] === "object" && args[1] !== null) {
          return [args[0]].concat((0, utils_1.convertObjectToArray)(args[1]));
        }
      }
      return args;
    };
    Command.setArgumentTransformer("mset", msetArgumentTransformer);
    Command.setArgumentTransformer("msetnx", msetArgumentTransformer);
    Command.setArgumentTransformer("hset", hsetArgumentTransformer);
    Command.setArgumentTransformer("hmset", hsetArgumentTransformer);
    Command.setReplyTransformer("hgetall", function(result) {
      if (Array.isArray(result)) {
        const obj = {};
        for (let i = 0; i < result.length; i += 2) {
          const key = result[i];
          const value = result[i + 1];
          if (key in obj) {
            Object.defineProperty(obj, key, {
              value,
              configurable: true,
              enumerable: true,
              writable: true
            });
          } else {
            obj[key] = value;
          }
        }
        return obj;
      }
      return result;
    });
    Command.setReplyTransformer("vsim", replyTransformers_1.transformVsimReply);
    Command.setReplyTransformer("hrandfield", replyTransformers_1.transformPairReply);
    Command.setReplyTransformer("xread", replyTransformers_1.transformStreamReadReply);
    Command.setReplyTransformer("xreadgroup", replyTransformers_1.transformStreamReadReply);
    for (const command of replyTransformers_1.sortedSetWithScorePairCommands) {
      Command.setReplyTransformer(command, replyTransformers_1.transformPairReply);
    }
    var MixedBuffers = class {
      constructor() {
        this.length = 0;
        this.items = [];
      }
      push(x) {
        this.length += Buffer.byteLength(x);
        this.items.push(x);
      }
      toBuffer() {
        const result = Buffer.allocUnsafe(this.length);
        let offset = 0;
        for (const item of this.items) {
          const length = Buffer.byteLength(item);
          Buffer.isBuffer(item) ? item.copy(result, offset) : result.write(item, offset, length);
          offset += length;
        }
        return result;
      }
    };
  }
});

// node_modules/ioredis/built/errors/ClusterAllFailedError.js
var require_ClusterAllFailedError = __commonJS({
  "node_modules/ioredis/built/errors/ClusterAllFailedError.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var redis_errors_1 = require_redis_errors();
    var ClusterAllFailedError = class extends redis_errors_1.RedisError {
      static {
        this.defaultMessage = "Failed to refresh slots cache.";
      }
      constructor(message, lastNodeError) {
        super(message);
        this.lastNodeError = lastNodeError;
        Error.captureStackTrace(this, this.constructor);
      }
      get name() {
        return this.constructor.name;
      }
    };
    exports.default = ClusterAllFailedError;
  }
});

// node_modules/ioredis/built/ScanStream.js
var require_ScanStream = __commonJS({
  "node_modules/ioredis/built/ScanStream.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var stream_1 = __require("stream");
    var ScanStream = class extends stream_1.Readable {
      constructor(opt) {
        super(opt);
        this.opt = opt;
        this._redisCursor = "0";
        this._redisDrained = false;
      }
      _read() {
        if (this._redisDrained) {
          this.push(null);
          return;
        }
        const args = [this._redisCursor];
        if (this.opt.key !== void 0) {
          args.unshift(this.opt.key);
        }
        if (this.opt.match !== void 0) {
          args.push("MATCH", this.opt.match);
        }
        if (this.opt.type) {
          args.push("TYPE", this.opt.type);
        }
        if (this.opt.count) {
          args.push("COUNT", String(this.opt.count));
        }
        if (this.opt.noValues) {
          args.push("NOVALUES");
        }
        this.opt.redis[this.opt.command](args, (err, res) => {
          if (err) {
            this.emit("error", err);
            return;
          }
          this._redisCursor = res[0] instanceof Buffer ? res[0].toString() : res[0];
          if (this._redisCursor === "0") {
            this._redisDrained = true;
          }
          this.push(res[1]);
        });
      }
      close() {
        this._redisDrained = true;
      }
    };
    exports.default = ScanStream;
  }
});

// node_modules/ioredis/built/cluster/util.js
var require_util = __commonJS({
  "node_modules/ioredis/built/cluster/util.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getConnectionName = exports.weightSrvRecords = exports.groupSrvRecords = exports.getUniqueHostnamesFromOptions = exports.normalizeNodeOptions = exports.nodeKeyToRedisOptions = exports.getNodeKey = exports.waitForRedisReady = void 0;
    var utils_1 = require_utils2();
    var net_1 = __require("net");
    function waitForRedisReady(redis) {
      if (redis.status === "ready") {
        return Promise.resolve();
      }
      if (redis.status === "wait") {
        return redis.connect();
      }
      if (redis.status === "end") {
        return Promise.reject(new Error(utils_1.CONNECTION_CLOSED_ERROR_MSG));
      }
      return new Promise((resolve4, reject) => {
        const onReady = () => {
          redis.removeListener("end", onEnd);
          resolve4();
        };
        const onEnd = () => {
          redis.removeListener("ready", onReady);
          reject(new Error(utils_1.CONNECTION_CLOSED_ERROR_MSG));
        };
        redis.once("ready", onReady);
        redis.once("end", onEnd);
      });
    }
    exports.waitForRedisReady = waitForRedisReady;
    function getNodeKey(node) {
      node.port = node.port || 6379;
      node.host = node.host || "127.0.0.1";
      return node.host + ":" + node.port;
    }
    exports.getNodeKey = getNodeKey;
    function nodeKeyToRedisOptions(nodeKey) {
      const portIndex = nodeKey.lastIndexOf(":");
      if (portIndex === -1) {
        throw new Error(`Invalid node key ${nodeKey}`);
      }
      return {
        host: nodeKey.slice(0, portIndex),
        port: Number(nodeKey.slice(portIndex + 1))
      };
    }
    exports.nodeKeyToRedisOptions = nodeKeyToRedisOptions;
    function normalizeNodeOptions(nodes) {
      return nodes.map((node) => {
        const options = {};
        if (typeof node === "object") {
          Object.assign(options, node);
        } else if (typeof node === "string") {
          Object.assign(options, (0, utils_1.parseURL)(node));
        } else if (typeof node === "number") {
          options.port = node;
        } else {
          throw new Error("Invalid argument " + node);
        }
        if (typeof options.port === "string") {
          options.port = parseInt(options.port, 10);
        }
        delete options.db;
        if (!options.port) {
          options.port = 6379;
        }
        if (!options.host) {
          options.host = "127.0.0.1";
        }
        return (0, utils_1.resolveTLSProfile)(options);
      });
    }
    exports.normalizeNodeOptions = normalizeNodeOptions;
    function getUniqueHostnamesFromOptions(nodes) {
      const uniqueHostsMap = {};
      nodes.forEach((node) => {
        uniqueHostsMap[node.host] = true;
      });
      return Object.keys(uniqueHostsMap).filter((host) => !(0, net_1.isIP)(host));
    }
    exports.getUniqueHostnamesFromOptions = getUniqueHostnamesFromOptions;
    function groupSrvRecords(records) {
      const recordsByPriority = {};
      for (const record of records) {
        if (!recordsByPriority.hasOwnProperty(record.priority)) {
          recordsByPriority[record.priority] = {
            totalWeight: record.weight,
            records: [record]
          };
        } else {
          recordsByPriority[record.priority].totalWeight += record.weight;
          recordsByPriority[record.priority].records.push(record);
        }
      }
      return recordsByPriority;
    }
    exports.groupSrvRecords = groupSrvRecords;
    function weightSrvRecords(recordsGroup) {
      if (recordsGroup.records.length === 1) {
        recordsGroup.totalWeight = 0;
        return recordsGroup.records.shift();
      }
      const random = Math.floor(Math.random() * (recordsGroup.totalWeight + recordsGroup.records.length));
      let total = 0;
      for (const [i, record] of recordsGroup.records.entries()) {
        total += 1 + record.weight;
        if (total > random) {
          recordsGroup.totalWeight -= record.weight;
          recordsGroup.records.splice(i, 1);
          return record;
        }
      }
    }
    exports.weightSrvRecords = weightSrvRecords;
    function getConnectionName(component, nodeConnectionName) {
      const prefix = `ioredis-cluster(${component})`;
      return nodeConnectionName ? `${prefix}:${nodeConnectionName}` : prefix;
    }
    exports.getConnectionName = getConnectionName;
  }
});

// node_modules/ioredis/built/autoPipelining.js
var require_autoPipelining = __commonJS({
  "node_modules/ioredis/built/autoPipelining.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.executeWithAutoPipelining = exports.getFirstValueInFlattenedArray = exports.shouldUseAutoPipelining = exports.notAllowedAutoPipelineCommands = exports.kCallbacks = exports.kExec = void 0;
    var lodash_1 = require_lodash();
    var calculateSlot = require_calculateSlot();
    var standard_as_callback_1 = require_built2();
    var commands_1 = require_built();
    exports.kExec = /* @__PURE__ */ Symbol("exec");
    exports.kCallbacks = /* @__PURE__ */ Symbol("callbacks");
    exports.notAllowedAutoPipelineCommands = [
      "auth",
      "info",
      "script",
      "quit",
      "cluster",
      "pipeline",
      "multi",
      "subscribe",
      "psubscribe",
      "unsubscribe",
      "punsubscribe",
      "ssubscribe",
      "sunsubscribe",
      "select",
      "client",
      "hello",
      "readonly",
      "himport"
    ];
    function executeAutoPipeline(client, slotKey) {
      if (client._runningAutoPipelines.has(slotKey)) {
        return;
      }
      if (!client._autoPipelines.has(slotKey)) {
        return;
      }
      client._runningAutoPipelines.add(slotKey);
      const pipeline = client._autoPipelines.get(slotKey);
      client._autoPipelines.delete(slotKey);
      const callbacks = pipeline[exports.kCallbacks];
      pipeline[exports.kCallbacks] = null;
      pipeline.exec(function(err, results) {
        client._runningAutoPipelines.delete(slotKey);
        if (err) {
          for (let i = 0; i < callbacks.length; i++) {
            process.nextTick(callbacks[i], err);
          }
        } else {
          for (let i = 0; i < callbacks.length; i++) {
            process.nextTick(callbacks[i], ...results[i]);
          }
        }
        if (client._autoPipelines.has(slotKey)) {
          executeAutoPipeline(client, slotKey);
        }
      });
    }
    function shouldUseAutoPipelining(client, functionName, commandName) {
      return functionName && client.options.enableAutoPipelining && !client.isPipeline && !exports.notAllowedAutoPipelineCommands.includes(commandName) && !client.options.autoPipeliningIgnoredCommands.includes(commandName);
    }
    exports.shouldUseAutoPipelining = shouldUseAutoPipelining;
    function getFirstValueInFlattenedArray(args) {
      for (let i = 0; i < args.length; i++) {
        const arg = args[i];
        if (typeof arg === "string") {
          return arg;
        } else if (Array.isArray(arg) || (0, lodash_1.isArguments)(arg)) {
          if (arg.length === 0) {
            continue;
          }
          return arg[0];
        }
        const flattened = [arg].flat();
        if (flattened.length > 0) {
          return flattened[0];
        }
      }
      return void 0;
    }
    exports.getFirstValueInFlattenedArray = getFirstValueInFlattenedArray;
    function getFirstKeyForCommand(commandName, args) {
      if ((0, commands_1.exists)(commandName, { caseInsensitive: true })) {
        const flattenedArgs = args.flat();
        const keyIndexes = (0, commands_1.getKeyIndexes)(commandName, flattenedArgs, {
          nameCaseInsensitive: true
        });
        if (keyIndexes.length) {
          const key = flattenedArgs[keyIndexes[0]];
          if (key instanceof Map) {
            return key.keys().next().value;
          }
          if (typeof key === "object" && key !== null && !Buffer.isBuffer(key)) {
            return Object.keys(key)[0];
          }
          return key;
        }
      }
      return getFirstValueInFlattenedArray(args);
    }
    function executeWithAutoPipelining(client, functionName, commandName, args, callback) {
      if (client.isCluster && !client.slots.length) {
        if (client.status === "wait")
          client.connect().catch(lodash_1.noop);
        return (0, standard_as_callback_1.default)(new Promise(function(resolve4, reject) {
          client.delayUntilReady((err) => {
            if (err) {
              reject(err);
              return;
            }
            executeWithAutoPipelining(client, functionName, commandName, args, null).then(resolve4, reject);
          });
        }), callback);
      }
      let slotKey = "main";
      if (client.isCluster) {
        const prefix = client.options.keyPrefix || "";
        const key = getFirstKeyForCommand(commandName, args);
        const slot = Buffer.isBuffer(key) ? calculateSlot(Buffer.concat([Buffer.from(prefix), key])) : calculateSlot(`${prefix}${key}`);
        const nodeKeys = client.slots[slot];
        slotKey = nodeKeys ? nodeKeys.join(",") : `#slot:${slot}`;
      }
      if (client.isCluster && client.options.scaleReads !== "master") {
        const isReadOnly = (0, commands_1.exists)(commandName) && (0, commands_1.hasFlag)(commandName, "readonly");
        slotKey += isReadOnly ? ":read" : ":write";
      }
      if (!client._autoPipelines.has(slotKey)) {
        const pipeline2 = client.pipeline();
        pipeline2[exports.kExec] = false;
        pipeline2[exports.kCallbacks] = [];
        client._autoPipelines.set(slotKey, pipeline2);
      }
      const pipeline = client._autoPipelines.get(slotKey);
      if (!pipeline[exports.kExec]) {
        pipeline[exports.kExec] = true;
        setImmediate(executeAutoPipeline, client, slotKey);
      }
      const autoPipelinePromise = new Promise(function(resolve4, reject) {
        if (functionName === "call" || functionName === "callBuffer") {
          args.unshift(commandName);
        }
        const isDynamicCommand = Object.prototype.hasOwnProperty.call(client.scriptsSet, commandName) || client.addedBuiltinSet.has(commandName);
        const command = isDynamicCommand ? client[functionName] : pipeline[functionName];
        command.call(pipeline, ...args);
        pipeline[exports.kCallbacks].push(function(err, value) {
          if (err) {
            reject(err);
            return;
          }
          resolve4(value);
        });
      });
      return (0, standard_as_callback_1.default)(autoPipelinePromise, callback);
    }
    exports.executeWithAutoPipelining = executeWithAutoPipelining;
  }
});

// node_modules/ioredis/built/Script.js
var require_Script = __commonJS({
  "node_modules/ioredis/built/Script.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var crypto_1 = __require("crypto");
    var Command_1 = require_Command();
    var standard_as_callback_1 = require_built2();
    var Script = class {
      constructor(lua, numberOfKeys = null, keyPrefix = "", readOnly = false) {
        this.lua = lua;
        this.numberOfKeys = numberOfKeys;
        this.keyPrefix = keyPrefix;
        this.readOnly = readOnly;
        this.sha = (0, crypto_1.createHash)("sha1").update(lua).digest("hex");
        const sha = this.sha;
        const socketHasScriptLoaded = /* @__PURE__ */ new WeakSet();
        this.Command = class CustomScriptCommand extends Command_1.default {
          toWritable(socket) {
            const origReject = this.reject;
            this.reject = (err) => {
              if (err.message.indexOf("NOSCRIPT") !== -1) {
                socketHasScriptLoaded.delete(socket);
              }
              origReject.call(this, err);
            };
            if (!socketHasScriptLoaded.has(socket)) {
              socketHasScriptLoaded.add(socket);
              this.name = "eval";
              this.args[0] = lua;
            } else if (this.name === "eval") {
              this.name = "evalsha";
              this.args[0] = sha;
            }
            return super.toWritable(socket);
          }
        };
      }
      execute(container, args, options, callback) {
        if (typeof this.numberOfKeys === "number") {
          args.unshift(this.numberOfKeys);
        }
        if (this.keyPrefix) {
          options.keyPrefix = this.keyPrefix;
        }
        if (this.readOnly) {
          options.readOnly = true;
        }
        const evalsha = new this.Command("evalsha", [this.sha, ...args], options);
        evalsha.promise = evalsha.promise.catch((err) => {
          if (err.message.indexOf("NOSCRIPT") === -1) {
            throw err;
          }
          const resend = new this.Command("evalsha", [this.sha, ...args], options);
          const client = container.isPipeline ? container.redis : container;
          return client.sendCommand(resend);
        });
        (0, standard_as_callback_1.default)(evalsha.promise, callback);
        return container.sendCommand(evalsha);
      }
    };
    exports.default = Script;
  }
});

// node_modules/ioredis/built/utils/Commander.js
var require_Commander = __commonJS({
  "node_modules/ioredis/built/utils/Commander.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var commands_1 = require_built();
    var autoPipelining_1 = require_autoPipelining();
    var Command_1 = require_Command();
    var Script_1 = require_Script();
    var Commander = class {
      constructor() {
        this.options = {};
        this.scriptsSet = {};
        this.addedBuiltinSet = /* @__PURE__ */ new Set();
      }
      /**
       * Return supported builtin commands
       */
      getBuiltinCommands() {
        return commands.slice(0);
      }
      /**
       * Create a builtin command
       */
      createBuiltinCommand(commandName) {
        return {
          string: generateFunction(null, commandName, "utf8"),
          buffer: generateFunction(null, commandName, null)
        };
      }
      /**
       * Create add builtin command
       */
      addBuiltinCommand(commandName) {
        this.addedBuiltinSet.add(commandName);
        this[commandName] = generateFunction(commandName, commandName, "utf8");
        this[commandName + "Buffer"] = generateFunction(commandName + "Buffer", commandName, null);
      }
      /**
       * Define a custom command using lua script
       */
      defineCommand(name, definition) {
        const script = new Script_1.default(definition.lua, definition.numberOfKeys, this.options.keyPrefix, definition.readOnly);
        this.scriptsSet[name] = script;
        this[name] = generateScriptingFunction(name, name, script, "utf8");
        this[name + "Buffer"] = generateScriptingFunction(name + "Buffer", name, script, null);
      }
      /**
       * @ignore
       */
      sendCommand(command, stream, node) {
        throw new Error('"sendCommand" is not implemented');
      }
    };
    var commands = commands_1.list.filter((command) => command !== "monitor");
    commands.push("sentinel");
    commands.forEach(function(commandName) {
      Commander.prototype[commandName] = generateFunction(commandName, commandName, "utf8");
      Commander.prototype[commandName + "Buffer"] = generateFunction(commandName + "Buffer", commandName, null);
    });
    Commander.prototype.call = generateFunction("call", "utf8");
    Commander.prototype.callBuffer = generateFunction("callBuffer", null);
    Commander.prototype.send_command = Commander.prototype.call;
    function generateFunction(functionName, _commandName, _encoding) {
      if (typeof _encoding === "undefined") {
        _encoding = _commandName;
        _commandName = null;
      }
      return function(...args) {
        const commandName = _commandName || args.shift();
        let callback = args[args.length - 1];
        if (typeof callback === "function") {
          args.pop();
        } else {
          callback = void 0;
        }
        const options = {
          errorStack: this.options.showFriendlyErrorStack ? new Error() : void 0,
          keyPrefix: this.options.keyPrefix,
          replyEncoding: _encoding
        };
        if (!(0, autoPipelining_1.shouldUseAutoPipelining)(this, functionName, commandName)) {
          return this.sendCommand(
            // @ts-expect-error
            new Command_1.default(commandName, args, options, callback)
          );
        }
        return (0, autoPipelining_1.executeWithAutoPipelining)(
          this,
          functionName,
          commandName,
          // @ts-expect-error
          args,
          callback
        );
      };
    }
    function generateScriptingFunction(functionName, commandName, script, encoding) {
      return function(...args) {
        const callback = typeof args[args.length - 1] === "function" ? args.pop() : void 0;
        const options = {
          replyEncoding: encoding
        };
        if (this.options.showFriendlyErrorStack) {
          options.errorStack = new Error();
        }
        if (!(0, autoPipelining_1.shouldUseAutoPipelining)(this, functionName, commandName)) {
          return script.execute(this, args, options, callback);
        }
        return (0, autoPipelining_1.executeWithAutoPipelining)(this, functionName, commandName, args, callback);
      };
    }
    exports.default = Commander;
  }
});

// node_modules/ioredis/built/himport/HimportCoordinator.js
var require_HimportCoordinator = __commonJS({
  "node_modules/ioredis/built/himport/HimportCoordinator.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.interceptHimportControlCommand = exports.isHimportControlCommand = exports.isInternalHimportCommand = exports.unbindHimportCoordinator = exports.setHimportRole = exports.interceptHimportPipeline = exports.interceptHimportCommand = exports.getHimportBinding = exports.bindHimportCoordinator = exports.cloneHimportFieldsets = exports.hasHimportCoordinator = void 0;
    var Command_1 = require_Command();
    var utils_1 = require_utils2();
    exports.hasHimportCoordinator = /* @__PURE__ */ Symbol("hasHimportCoordinator");
    var bindings = /* @__PURE__ */ new WeakMap();
    var internalCommands = /* @__PURE__ */ new WeakSet();
    var debug = (0, utils_1.Debug)("himport");
    function copyValue(value) {
      return value instanceof Buffer ? Buffer.from(value) : value;
    }
    function canonicalize(value) {
      return Buffer.from(value).toString("base64");
    }
    function commandToken(value) {
      if (value === void 0) {
        return "";
      }
      return Buffer.isBuffer(value) ? value.toString("utf8").toUpperCase() : String(value).toUpperCase();
    }
    function cloneHimportFieldsets(fieldsets) {
      if (fieldsets === void 0) {
        return void 0;
      }
      if (!Array.isArray(fieldsets)) {
        throw new TypeError("himportFieldsets must be an array");
      }
      const names = /* @__PURE__ */ new Set();
      const copied = fieldsets.map((fieldset) => {
        if (!fieldset || typeof fieldset !== "object") {
          throw new TypeError("Each HIMPORT fieldset must be an object");
        }
        if (typeof fieldset.name !== "string" && !Buffer.isBuffer(fieldset.name)) {
          throw new TypeError("Each HIMPORT fieldset name must be a string or Buffer");
        }
        if (!Array.isArray(fieldset.fields)) {
          throw new TypeError("Each HIMPORT fieldset fields value must be an array");
        }
        const name = copyValue(fieldset.name);
        const canonicalName = canonicalize(name);
        if (names.has(canonicalName)) {
          throw new TypeError("Duplicate HIMPORT fieldset name");
        }
        names.add(canonicalName);
        const fields = fieldset.fields.map((field) => {
          if (typeof field !== "string" && !Buffer.isBuffer(field)) {
            throw new TypeError("Each HIMPORT field must be a string or Buffer");
          }
          return copyValue(field);
        });
        return Object.freeze({
          name,
          fields: Object.freeze(fields)
        });
      });
      return Object.freeze(copied);
    }
    exports.cloneHimportFieldsets = cloneHimportFieldsets;
    var HimportCoordinator = class {
      constructor(fieldsets) {
        this.definitionsByName = /* @__PURE__ */ new Map();
        this.sessions = /* @__PURE__ */ new WeakMap();
        this.managedSets = /* @__PURE__ */ new WeakMap();
        this.definitions = fieldsets.map((fieldset) => {
          const definition = {
            canonicalName: canonicalize(fieldset.name),
            name: fieldset.name,
            fields: fieldset.fields
          };
          this.definitionsByName.set(definition.canonicalName, definition);
          return definition;
        });
      }
      get size() {
        return this.definitions.length;
      }
      beginSession(connection) {
        this.sessions.set(connection, {
          fieldsets: /* @__PURE__ */ new Map()
        });
      }
      detach(connection) {
        this.sessions.delete(connection);
      }
      invalidate(connection) {
        const session = this.sessions.get(connection);
        if (session) {
          session.fieldsets.clear();
        }
      }
      getDefinitions() {
        return this.definitions;
      }
      classify(command) {
        const existing = this.managedSets.get(command);
        if (existing) {
          return existing;
        }
        if (command.name.toLowerCase() !== "himport" || commandToken(command.args[0]) !== "SET") {
          return void 0;
        }
        const fieldsetName = command.args[2];
        if (typeof fieldsetName !== "string" && !Buffer.isBuffer(fieldsetName)) {
          return void 0;
        }
        const definition = this.definitionsByName.get(canonicalize(fieldsetName));
        if (!definition) {
          return void 0;
        }
        const context = {
          definition,
          recoveryAttempts: 0,
          recoveryInstalled: false
        };
        this.managedSets.set(command, context);
        return context;
      }
      prepareCommand(connection, command) {
        const context = this.classify(command);
        if (!context) {
          return void 0;
        }
        return this.ensurePrepared(connection, context.definition);
      }
      hasManagedSet(commands) {
        return commands.some((command) => this.classify(command) !== void 0);
      }
      prepareCommands(connection, commands) {
        const preparations = /* @__PURE__ */ new Set();
        for (const command of commands) {
          const preparation = this.prepareCommand(connection, command);
          if (preparation) {
            preparations.add(preparation);
          }
        }
        if (preparations.size === 0) {
          return void 0;
        }
        return Promise.all(preparations).then(() => void 0);
      }
      interceptCommand(connection, command, ready, resumeSend) {
        if (command.isSettled) {
          return true;
        }
        if (command.name.toLowerCase() === "reset") {
          this.invalidate(connection);
        }
        const managedSet = this.classify(command);
        if (!managedSet) {
          return false;
        }
        this.installRecovery(connection, command, resumeSend);
        const maySend = this.consumeAllowedSend(connection, command);
        if (!ready || maySend) {
          return false;
        }
        const preparation = this.prepareCommand(connection, command);
        if (!preparation) {
          return false;
        }
        preparation.then(() => {
          if (command.isSettled) {
            return;
          }
          try {
            this.allowNextSend(connection, command);
            resumeSend();
          } catch (error) {
            command.reject(error);
          }
        }, (error) => {
          if (!command.isSettled) {
            command.reject(error);
          }
        });
        return true;
      }
      allowNextSend(connection, command) {
        const context = this.classify(command);
        if (context) {
          context.sendWithoutPreparationOn = connection;
        }
      }
      consumeAllowedSend(connection, command) {
        const context = this.managedSets.get(command);
        if (context?.sendWithoutPreparationOn !== connection) {
          return false;
        }
        context.sendWithoutPreparationOn = void 0;
        return true;
      }
      installRecovery(connection, command, resumeSend) {
        const context = this.classify(command);
        if (!context) {
          return;
        }
        context.lastConnection = connection;
        context.resumeSend = resumeSend;
        if (context.recoveryInstalled) {
          return;
        }
        context.recoveryInstalled = true;
        const reject = command.reject;
        command.reject = (error) => {
          if (command.isSettled) {
            return;
          }
          const recoveryConnection = context.lastConnection;
          const recoverySend = context.resumeSend;
          if (context.recoveryAttempts > 0 || !recoveryConnection || !recoverySend || !isMissingFieldsetError(error)) {
            reject.call(command, error);
            return;
          }
          context.recoveryAttempts += 1;
          this.markUnprepared(recoveryConnection, context.definition);
          const preparation = this.ensurePrepared(recoveryConnection, context.definition);
          Promise.resolve(preparation).then(() => {
            if (command.isSettled) {
              return;
            }
            try {
              this.allowNextSend(recoveryConnection, command);
              recoverySend();
            } catch (sendError) {
              reject.call(command, sendError);
            }
          }, (preparationError) => {
            if (!command.isSettled) {
              reject.call(command, preparationError);
            }
          });
        };
      }
      ensurePrepared(connection, definition) {
        const session = this.getSession(connection);
        const current = session.fieldsets.get(definition.canonicalName);
        if (current?.status === "prepared") {
          return void 0;
        }
        if (current?.status === "preparing") {
          return current.promise;
        }
        const command = new Command_1.default("himport", [
          "PREPARE",
          definition.name,
          ...definition.fields
        ]);
        internalCommands.add(command);
        const promise = Promise.resolve(connection.sendCommand(command)).then(() => {
          if (this.sessions.get(connection) !== session) {
            return this.ensurePrepared(connection, definition) ?? Promise.resolve();
          }
          const latest = session.fieldsets.get(definition.canonicalName);
          if (latest?.status === "preparing" && latest.promise === promise) {
            session.fieldsets.set(definition.canonicalName, {
              status: "prepared"
            });
          }
        }, (error) => {
          if (this.sessions.get(connection) !== session) {
            return this.ensurePrepared(connection, definition) ?? Promise.resolve();
          }
          const latest = session.fieldsets.get(definition.canonicalName);
          if (latest?.status === "preparing" && latest.promise === promise) {
            session.fieldsets.delete(definition.canonicalName);
          }
          throw error;
        });
        session.fieldsets.set(definition.canonicalName, {
          status: "preparing",
          promise
        });
        return promise;
      }
      getSession(connection) {
        let session = this.sessions.get(connection);
        if (!session) {
          session = {
            fieldsets: /* @__PURE__ */ new Map()
          };
          this.sessions.set(connection, session);
        }
        return session;
      }
      markUnprepared(connection, definition) {
        const fieldsets = this.getSession(connection).fieldsets;
        if (fieldsets.get(definition.canonicalName)?.status === "prepared") {
          fieldsets.delete(definition.canonicalName);
        }
      }
    };
    exports.default = HimportCoordinator;
    function bindHimportCoordinator(owner, coordinator, role) {
      bindings.set(owner, { coordinator, role });
      owner[exports.hasHimportCoordinator] = true;
    }
    exports.bindHimportCoordinator = bindHimportCoordinator;
    function getHimportBinding(owner) {
      return bindings.get(owner);
    }
    exports.getHimportBinding = getHimportBinding;
    function interceptHimportCommand(connection, command, ready, resumeSend) {
      const binding = bindings.get(connection);
      if (!binding || binding.role === "replica" || isInternalHimportCommand(command)) {
        return false;
      }
      return binding.coordinator.interceptCommand(connection, command, ready, resumeSend);
    }
    exports.interceptHimportCommand = interceptHimportCommand;
    function interceptHimportPipeline({ owner, commands, slot, preferredNodeKey, setDestination, resume, reject }) {
      const binding = bindings.get(owner);
      if (!binding || !binding.coordinator.hasManagedSet(commands)) {
        return false;
      }
      let connection = owner;
      if (binding.role === "cluster") {
        const nodeKey = preferredNodeKey ?? owner.slots?.[slot]?.[0];
        const connectionPool = owner.connectionPool;
        const clusterConnection = nodeKey && connectionPool?.getInstanceByKey(nodeKey) || connectionPool?.getSampleInstance("master");
        if (!clusterConnection) {
          reject(new Error("No master node is available for the pipeline"));
          return true;
        }
        connection = clusterConnection;
        setDestination(connection);
      }
      const preparation = binding.coordinator.prepareCommands(connection, commands);
      if (!preparation) {
        return false;
      }
      preparation.then(() => {
        try {
          resume();
        } catch (error) {
          reject(error);
        }
      }, (error) => {
        reject(error);
      });
      return true;
    }
    exports.interceptHimportPipeline = interceptHimportPipeline;
    function setHimportRole(owner, role) {
      const binding = bindings.get(owner);
      if (binding) {
        binding.role = role;
      }
    }
    exports.setHimportRole = setHimportRole;
    function unbindHimportCoordinator(owner) {
      const binding = bindings.get(owner);
      if (binding) {
        binding.coordinator.detach(owner);
        bindings.delete(owner);
      }
      owner[exports.hasHimportCoordinator] = false;
    }
    exports.unbindHimportCoordinator = unbindHimportCoordinator;
    function isInternalHimportCommand(command) {
      return internalCommands.has(command);
    }
    exports.isInternalHimportCommand = isInternalHimportCommand;
    function isHimportControlCommand(command) {
      if (command.name.toLowerCase() !== "himport") {
        return false;
      }
      return ["PREPARE", "DISCARD", "DISCARDALL"].includes(commandToken(command.args[0]));
    }
    exports.isHimportControlCommand = isHimportControlCommand;
    function interceptHimportControlCommand(connections, command) {
      if (!isHimportControlCommand(command) || connections.length === 0) {
        return false;
      }
      const replies = connections.map((connection) => {
        const clone = new Command_1.default(command.name, command.args);
        connection.sendCommand(clone);
        return clone.promise;
      });
      Promise.allSettled(replies).then((results) => {
        let firstReply;
        let hasFirstReply = false;
        for (const result of results) {
          if (result.status === "rejected") {
            command.reject(result.reason);
            return;
          }
          if (!hasFirstReply) {
            firstReply = result.value;
            hasFirstReply = true;
          } else if (String(result.value) !== String(firstReply)) {
            debug("divergent HIMPORT reply across masters (%s != %s)", result.value, firstReply);
          }
        }
        command.resolve(firstReply);
      });
      return true;
    }
    exports.interceptHimportControlCommand = interceptHimportControlCommand;
    function isMissingFieldsetError(error) {
      return error.message.toLowerCase().includes("no such fieldset");
    }
  }
});

// node_modules/ioredis/built/Pipeline.js
var require_Pipeline = __commonJS({
  "node_modules/ioredis/built/Pipeline.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var calculateSlot = require_calculateSlot();
    var commands_1 = require_built();
    var standard_as_callback_1 = require_built2();
    var util_1 = __require("util");
    var Command_1 = require_Command();
    var buffer_1 = __require("buffer");
    var utils_1 = require_utils2();
    var util_2 = require_util();
    var Commander_1 = require_Commander();
    var HimportCoordinator_1 = require_HimportCoordinator();
    function generateMultiWithNodes(redis, keys) {
      const slot = calculateSlot(keys[0]);
      const target = redis._groupsBySlot[slot];
      for (let i = 1; i < keys.length; i++) {
        if (redis._groupsBySlot[calculateSlot(keys[i])] !== target) {
          return -1;
        }
      }
      return slot;
    }
    function isRedirectionError(err) {
      const code = typeof err?.message === "string" && err.message.split(" ")[0];
      return code === "MOVED" || code === "ASK" || code === "TRYAGAIN";
    }
    function isReadOnly(command) {
      return (0, commands_1.exists)(command.name, { caseInsensitive: true }) && (0, commands_1.hasFlag)(command.name, "readonly", { nameCaseInsensitive: true });
    }
    function resendOnRedirection(cluster, command, node) {
      const reject = command.reject;
      command.reject = function(err) {
        command.reject = reject;
        if (!isRedirectionError(err)) {
          reject.call(command, err);
          return;
        }
        command.pipelineIndex = void 0;
        command.redirection = { error: err, from: node.redis };
        cluster.sendCommand(command);
      };
    }
    var Pipeline = class extends Commander_1.default {
      constructor(redis) {
        super();
        this.redis = redis;
        this.isPipeline = true;
        this.replyPending = 0;
        this._queue = [];
        this._result = [];
        this._transactions = 0;
        this._shaToScript = {};
        this.isCluster = this.redis.constructor.name === "Cluster" || this.redis.isCluster;
        this.options = redis.options;
        Object.keys(redis.scriptsSet).forEach((name) => {
          const script = redis.scriptsSet[name];
          this._shaToScript[script.sha] = script;
          this[name] = redis[name];
          this[name + "Buffer"] = redis[name + "Buffer"];
        });
        redis.addedBuiltinSet.forEach((name) => {
          this[name] = redis[name];
          this[name + "Buffer"] = redis[name + "Buffer"];
        });
        this.promise = new Promise((resolve4, reject) => {
          this.resolve = resolve4;
          this.reject = reject;
        });
        const _this = this;
        Object.defineProperty(this, "length", {
          get: function() {
            return _this._queue.length;
          }
        });
      }
      fillResult(value, position) {
        if (this._queue[position].name === "exec" && Array.isArray(value[1])) {
          const execLength = value[1].length;
          for (let i = 0; i < execLength; i++) {
            if (value[1][i] instanceof Error) {
              continue;
            }
            const cmd = this._queue[position - (execLength - i)];
            try {
              value[1][i] = cmd.transformReply(value[1][i]);
            } catch (err) {
              value[1][i] = err;
            }
          }
        }
        this._result[position] = value;
        if (--this.replyPending) {
          return;
        }
        if (this.isCluster) {
          let retriable = true;
          let commonError;
          for (let i = 0; i < this._result.length; ++i) {
            const error = this._result[i][0];
            const command = this._queue[i];
            if (error) {
              if (command.name === "exec" && error.message === "EXECABORT Transaction discarded because of previous errors.") {
                continue;
              }
              if (!commonError) {
                commonError = {
                  name: error.name,
                  message: error.message
                };
              } else if (commonError.name !== error.name || commonError.message !== error.message) {
                retriable = false;
                break;
              }
            } else if (!command.inTransaction && !isReadOnly(command)) {
              retriable = false;
              break;
            }
          }
          if (commonError && retriable) {
            const _this = this;
            const errv = commonError.message.split(" ");
            const queue = this._queue;
            let inTransaction = false;
            this._queue = [];
            for (let i = 0; i < queue.length; ++i) {
              if (errv[0] === "ASK" && !inTransaction && queue[i].name !== "asking" && (!queue[i - 1] || queue[i - 1].name !== "asking")) {
                const asking = new Command_1.default("asking");
                asking.ignore = true;
                this.sendCommand(asking);
              }
              queue[i].initPromise();
              this.sendCommand(queue[i]);
              inTransaction = queue[i].inTransaction;
            }
            let matched = true;
            if (typeof this.leftRedirections === "undefined") {
              this.leftRedirections = {};
            }
            const exec = function() {
              _this.exec();
            };
            const cluster = this.redis;
            cluster.handleError(commonError, this.leftRedirections, {
              moved: function(slot, key) {
                const mapped = cluster["natMapper"](key);
                const mappedKey = (0, util_2.getNodeKey)(mapped);
                cluster["connectionPool"].findOrCreate(mapped);
                _this.preferKey = mappedKey;
                if (cluster.slots[slot]) {
                  if (cluster.slots[slot][0] !== mappedKey) {
                    cluster.slots[slot] = [mappedKey];
                  }
                } else {
                  cluster.slots[slot] = [mappedKey];
                }
                cluster._groupsBySlot[slot] = cluster._groupsIds[cluster.slots[slot].join(";")];
                cluster.refreshSlotsCache();
                _this.exec();
              },
              ask: function(_slot, key) {
                const mapped = cluster["natMapper"](key);
                cluster["connectionPool"].findOrCreate(mapped);
                _this.preferKey = (0, util_2.getNodeKey)(mapped);
                _this.exec();
              },
              tryagain: exec,
              clusterDown: exec,
              connectionClosed: exec,
              maxRedirections: () => {
                matched = false;
              },
              defaults: () => {
                matched = false;
              }
            });
            if (matched) {
              return;
            }
          }
        }
        let ignoredCount = 0;
        for (let i = 0; i < this._queue.length - ignoredCount; ++i) {
          if (this._queue[i + ignoredCount].ignore) {
            ignoredCount += 1;
          }
          this._result[i] = this._result[i + ignoredCount];
        }
        this.resolve(this._result.slice(0, this._result.length - ignoredCount));
      }
      sendCommand(command) {
        if (this._transactions > 0) {
          command.inTransaction = true;
        }
        const position = this._queue.length;
        command.pipelineIndex = position;
        command.promise.then((result) => {
          this.fillResult([null, result], position);
        }).catch((error) => {
          this.fillResult([error], position);
        });
        this._queue.push(command);
        return this;
      }
      addBatch(commands) {
        let command, commandName, args;
        for (let i = 0; i < commands.length; ++i) {
          command = commands[i];
          commandName = command[0];
          args = command.slice(1);
          this[commandName].apply(this, args);
        }
        return this;
      }
    };
    exports.default = Pipeline;
    var multi = Pipeline.prototype.multi;
    Pipeline.prototype.multi = function() {
      this._transactions += 1;
      return multi.apply(this, arguments);
    };
    var execBuffer = Pipeline.prototype.execBuffer;
    Pipeline.prototype.execBuffer = (0, util_1.deprecate)(function() {
      if (this._transactions > 0) {
        this._transactions -= 1;
      }
      return execBuffer.apply(this, arguments);
    }, "Pipeline#execBuffer: Use Pipeline#exec instead");
    Pipeline.prototype.exec = function(callback) {
      if (this.isCluster && !this.redis.slots.length) {
        if (this.redis.status === "wait")
          this.redis.connect().catch(utils_1.noop);
        if (callback && !this.nodeifiedPromise) {
          this.nodeifiedPromise = true;
          (0, standard_as_callback_1.default)(this.promise, callback);
        }
        this.redis.delayUntilReady((err) => {
          if (err) {
            this.reject(err);
            return;
          }
          this.exec(callback);
        });
        return this.promise;
      }
      if (this._transactions > 0) {
        this._transactions -= 1;
        return execBuffer.apply(this, arguments);
      }
      if (!this.nodeifiedPromise) {
        this.nodeifiedPromise = true;
        (0, standard_as_callback_1.default)(this.promise, callback);
      }
      if (!this._queue.length) {
        this.resolve([]);
      }
      let pipelineSlot;
      if (this.isCluster) {
        const sampleKeys = [];
        for (let i = 0; i < this._queue.length; i++) {
          const keys = this._queue[i].getKeys();
          if (keys.length) {
            sampleKeys.push(keys[0]);
          }
          if (keys.length && calculateSlot.generateMulti(keys) < 0) {
            this.reject(new Error("All the keys in a pipeline command should belong to the same slot"));
            return this.promise;
          }
        }
        if (sampleKeys.length) {
          pipelineSlot = generateMultiWithNodes(this.redis, sampleKeys);
          if (pipelineSlot < 0) {
            this.reject(new Error("All keys in the pipeline should belong to the same slots allocation group"));
            return this.promise;
          }
        } else {
          pipelineSlot = Math.random() * 16384 | 0;
        }
      }
      const _this = this;
      let node;
      const himportIntercepted = (0, HimportCoordinator_1.interceptHimportPipeline)({
        owner: _this.redis,
        commands: _this._queue,
        slot: pipelineSlot,
        preferredNodeKey: _this.preferKey,
        setDestination(connection) {
          node = {
            slot: pipelineSlot,
            redis: connection
          };
        },
        resume: execPipeline,
        reject(error) {
          _this.reject(error);
        }
      });
      if (!himportIntercepted) {
        execPipeline();
      }
      return this.promise;
      function execPipeline() {
        let writePending = _this.replyPending = _this._queue.length;
        if (_this.isCluster && !node) {
          node = {
            slot: pipelineSlot,
            redis: _this.redis.connectionPool.nodes.all[_this.preferKey]
          };
        }
        let data = "";
        let buffers;
        const stream = {
          isPipeline: true,
          containsMulti: _this._queue.some((command) => command.name === "multi"),
          destination: _this.isCluster ? node : { redis: _this.redis },
          write(writable) {
            if (typeof writable !== "string") {
              if (!buffers) {
                buffers = [];
              }
              if (data) {
                buffers.push(Buffer.from(data, "utf8"));
                data = "";
              }
              buffers.push(writable);
            } else {
              if (data.length + writable.length >= buffer_1.constants.MAX_STRING_LENGTH) {
                if (!buffers) {
                  buffers = [];
                }
                if (data) {
                  buffers.push(Buffer.from(data, "utf8"));
                  data = "";
                }
              }
              data += writable;
            }
            if (!--writePending) {
              if (buffers) {
                if (data) {
                  buffers.push(Buffer.from(data, "utf8"));
                }
                stream.destination.redis.stream.write(Buffer.concat(buffers));
              } else {
                stream.destination.redis.stream.write(data);
              }
              writePending = _this._queue.length;
              data = "";
              buffers = void 0;
            }
          }
        };
        const resendRedirected = _this.isCluster && _this.redis.options.maxRedirections > 0;
        for (let i = 0; i < _this._queue.length; ++i) {
          const command = _this._queue[i];
          if (resendRedirected && !command.ignore && !command.inTransaction && command.name !== "exec" && (!stream.containsMulti || isReadOnly(command))) {
            resendOnRedirection(_this.redis, command, node);
          }
          _this.redis.sendCommand(command, stream, node);
        }
        return _this.promise;
      }
    };
  }
});

// node_modules/ioredis/built/tracing.js
var require_tracing = __commonJS({
  "node_modules/ioredis/built/tracing.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.traceConnect = exports.traceBatch = exports.traceCommand = exports.sanitizeArgs = void 0;
    var SERIALIZATION_SUBSETS = [
      { regex: /^ECHO/i, args: 0 },
      {
        regex: /^(GETSET|LPUSH|MSET|PFA|PSETEX|PUBLISH|RPUSH|SADD|SET|SPUBLISH|XADD|ZADD)/i,
        args: 1
      },
      { regex: /^(HSET|HMSET|LSET|LINSERT)/i, args: 2 },
      {
        regex: /^(ACL|BIT|B[LRZ]|CLIENT|CLUSTER|CONFIG|COMMAND|DECR|DEL|EVAL|EX|FUNCTION|GEO|GET|HINCR|HMGET|HSCAN|INCR|L[TRLM]|MEMORY|P[EFISTU]|RPOP|S[CDIMORSU]|XACK|X[CDGILPRT]|Z[CDILMPRS])/i,
        args: -1
      }
    ];
    function sanitizeArgs(commandName, args) {
      let allowedArgCount = 0;
      for (const subset of SERIALIZATION_SUBSETS) {
        if (subset.regex.test(commandName)) {
          allowedArgCount = subset.args;
          break;
        }
      }
      if (allowedArgCount === -1) {
        return args.map((a) => String(a));
      }
      const result = [];
      for (let i = 0; i < args.length; i++) {
        if (i < allowedArgCount) {
          result.push(String(args[i]));
        } else {
          result.push("?");
        }
      }
      return result;
    }
    exports.sanitizeArgs = sanitizeArgs;
    var dc = (() => {
      try {
        return "getBuiltinModule" in process ? process.getBuiltinModule("node:diagnostics_channel") : __require("node:diagnostics_channel");
      } catch {
        return void 0;
      }
    })();
    var hasTracingChannel = dc && typeof dc.tracingChannel === "function";
    var commandChannel = hasTracingChannel ? dc.tracingChannel("ioredis:command") : void 0;
    var batchChannel = hasTracingChannel ? dc.tracingChannel("ioredis:batch") : void 0;
    var connectChannel = hasTracingChannel ? dc.tracingChannel("ioredis:connect") : void 0;
    function shouldTrace(channel) {
      return !!channel && channel.hasSubscribers !== false;
    }
    var noop = () => {
    };
    function traceCommand(fn, contextFactory) {
      if (!shouldTrace(commandChannel))
        return fn();
      const traced = commandChannel.tracePromise(fn, contextFactory());
      traced.catch(noop);
      return traced;
    }
    exports.traceCommand = traceCommand;
    function traceBatch(fn, contextFactory) {
      if (!shouldTrace(batchChannel))
        return fn();
      const traced = batchChannel.tracePromise(fn, contextFactory());
      traced.catch(noop);
      return traced;
    }
    exports.traceBatch = traceBatch;
    function traceConnect(fn, contextFactory) {
      if (!shouldTrace(connectChannel))
        return fn();
      return connectChannel.tracePromise(fn, contextFactory());
    }
    exports.traceConnect = traceConnect;
  }
});

// node_modules/ioredis/built/transaction.js
var require_transaction = __commonJS({
  "node_modules/ioredis/built/transaction.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.addTransactionSupport = void 0;
    var utils_1 = require_utils2();
    var standard_as_callback_1 = require_built2();
    var Pipeline_1 = require_Pipeline();
    var tracing_1 = require_tracing();
    function addTransactionSupport(redis) {
      redis.pipeline = function(commands) {
        const pipeline = new Pipeline_1.default(this);
        if (Array.isArray(commands)) {
          pipeline.addBatch(commands);
        }
        return pipeline;
      };
      const { multi } = redis;
      redis.multi = function(commands, options) {
        if (typeof options === "undefined" && !Array.isArray(commands)) {
          options = commands;
          commands = null;
        }
        if (options && options.pipeline === false) {
          return multi.call(this);
        }
        const pipeline = new Pipeline_1.default(this);
        pipeline.multi();
        if (Array.isArray(commands)) {
          pipeline.addBatch(commands);
        }
        const exec2 = pipeline.exec;
        pipeline.exec = function(callback) {
          if (this.isCluster && !this.redis.slots.length) {
            if (this.redis.status === "wait")
              this.redis.connect().catch(utils_1.noop);
            return (0, standard_as_callback_1.default)(new Promise((resolve4, reject) => {
              this.redis.delayUntilReady((err) => {
                if (err) {
                  reject(err);
                  return;
                }
                this.exec(pipeline).then(resolve4, reject);
              });
            }), callback);
          }
          if (this._transactions > 0) {
            exec2.call(pipeline);
          }
          if (this.nodeifiedPromise) {
            return exec2.call(pipeline);
          }
          const batchSize = Math.max(pipeline.length - 2, 0);
          const execAndUnwrap = () => exec2.call(pipeline).then(function(result) {
            const execResult = result[result.length - 1];
            if (typeof execResult === "undefined") {
              throw new Error("Pipeline cannot be used to send any commands when the `exec()` has been called on it.");
            }
            if (execResult[0]) {
              execResult[0].previousErrors = [];
              for (let i = 0; i < result.length - 1; ++i) {
                if (result[i][0] && result[i][0] !== execResult[0]) {
                  execResult[0].previousErrors.push(result[i][0]);
                }
              }
              throw execResult[0];
            }
            return (0, utils_1.wrapMultiResult)(execResult[1]);
          });
          const promise = "_buildBatchContext" in this.redis ? (0, tracing_1.traceBatch)(execAndUnwrap, () => this.redis._buildBatchContext(batchSize)) : execAndUnwrap();
          return (0, standard_as_callback_1.default)(promise, callback);
        };
        const { execBuffer } = pipeline;
        pipeline.execBuffer = function(callback) {
          if (this._transactions > 0) {
            execBuffer.call(pipeline);
          }
          return pipeline.exec(callback);
        };
        return pipeline;
      };
      const { exec } = redis;
      redis.exec = function(callback) {
        return (0, standard_as_callback_1.default)(exec.call(this).then(function(results) {
          if (Array.isArray(results)) {
            results = (0, utils_1.wrapMultiResult)(results);
          }
          return results;
        }), callback);
      };
    }
    exports.addTransactionSupport = addTransactionSupport;
  }
});

// node_modules/ioredis/built/utils/applyMixin.js
var require_applyMixin = __commonJS({
  "node_modules/ioredis/built/utils/applyMixin.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    function applyMixin(derivedConstructor, mixinConstructor) {
      Object.getOwnPropertyNames(mixinConstructor.prototype).forEach((name) => {
        Object.defineProperty(derivedConstructor.prototype, name, Object.getOwnPropertyDescriptor(mixinConstructor.prototype, name));
      });
    }
    exports.default = applyMixin;
  }
});

// node_modules/ioredis/built/cluster/ClusterOptions.js
var require_ClusterOptions = __commonJS({
  "node_modules/ioredis/built/cluster/ClusterOptions.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.DEFAULT_CLUSTER_OPTIONS = void 0;
    var dns_1 = __require("dns");
    exports.DEFAULT_CLUSTER_OPTIONS = {
      clusterRetryStrategy: (times) => Math.min(100 + times * 2, 2e3),
      clusterNodeRetryStrategy: null,
      enableOfflineQueue: true,
      commandTimeoutIncludesOfflineQueue: false,
      enableReadyCheck: true,
      scaleReads: "master",
      subscriberNodeRole: "all",
      maxRedirections: 16,
      retryDelayOnMoved: 0,
      retryDelayOnFailover: 100,
      retryDelayOnClusterDown: 100,
      retryDelayOnTryAgain: 100,
      slotsRefreshTimeout: 1e3,
      useSRVRecords: false,
      resolveSrv: dns_1.resolveSrv,
      dnsLookup: dns_1.lookup,
      enableAutoPipelining: false,
      autoPipeliningIgnoredCommands: [],
      shardedSubscribers: false,
      shardedSubscriberHealthCheckInterval: 1e4
    };
  }
});

// node_modules/ioredis/built/cluster/ClusterSubscriber.js
var require_ClusterSubscriber = __commonJS({
  "node_modules/ioredis/built/cluster/ClusterSubscriber.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var util_1 = require_util();
    var utils_1 = require_utils2();
    var Redis_1 = require_Redis();
    var debug = (0, utils_1.Debug)("cluster:subscriber");
    var ClusterSubscriber = class {
      constructor(connectionPool, emitter, subscriberNodeRole = "all", isSharded = false) {
        this.connectionPool = connectionPool;
        this.emitter = emitter;
        this.subscriberNodeRole = subscriberNodeRole;
        this.isSharded = isSharded;
        this.started = false;
        this.subscriber = null;
        this.slotRange = [];
        this.onSubscriberEnd = () => {
          if (!this.started) {
            debug("subscriber has disconnected, but ClusterSubscriber is not started, so not reconnecting.");
            return;
          }
          debug("subscriber has disconnected, selecting a new one...");
          this.selectSubscriber();
        };
        this.connectionPool.on("-node", (_, key) => {
          if (!this.started || !this.subscriber) {
            return;
          }
          if ((0, util_1.getNodeKey)(this.subscriber.options) === key) {
            debug("subscriber has left, selecting a new one...");
            this.selectSubscriber();
          }
        });
        this.connectionPool.on("+node", () => {
          if (!this.started || this.subscriber || this.subscriberNodeRole !== "all") {
            return;
          }
          debug("a new node is discovered and there is no subscriber, selecting a new one...");
          this.selectSubscriber();
        });
      }
      getInstance() {
        return this.subscriber;
      }
      /**
       * Associate this subscriber to a specific slot range.
       *
       * Returns the range or an empty array if the slot range couldn't be associated.
       *
       * BTW: This is more for debugging and testing purposes.
       *
       * @param range
       */
      associateSlotRange(range) {
        if (this.isSharded) {
          this.slotRange = range;
        }
        return this.slotRange;
      }
      start() {
        this.started = true;
        this.selectSubscriber();
        debug("started");
      }
      stop() {
        this.started = false;
        if (this.subscriber) {
          this.subscriber.disconnect();
          this.subscriber = null;
        }
      }
      isStarted() {
        return this.started;
      }
      selectSubscriberIfNeeded() {
        if (!this.started || this.subscriber) {
          return;
        }
        this.selectSubscriber();
      }
      selectSubscriber() {
        const lastActiveSubscriber = this.lastActiveSubscriber;
        if (lastActiveSubscriber) {
          lastActiveSubscriber.off("end", this.onSubscriberEnd);
          lastActiveSubscriber.disconnect();
        }
        if (this.subscriber) {
          this.subscriber.off("end", this.onSubscriberEnd);
          this.subscriber.disconnect();
        }
        const sampleNode = (0, utils_1.sample)(this.connectionPool.getNodes(this.subscriberNodeRole));
        if (!sampleNode) {
          debug("selecting subscriber failed since there is no node discovered in the cluster yet");
          this.subscriber = null;
          return;
        }
        const { options } = sampleNode;
        debug("selected a subscriber %s:%s", options.host, options.port);
        let connectionPrefix = "subscriber";
        if (this.isSharded)
          connectionPrefix = "ssubscriber";
        this.subscriber = new Redis_1.default({
          port: options.port,
          host: options.host,
          username: options.username,
          password: options.password,
          connectTimeout: options.connectTimeout,
          socketTimeout: options.socketTimeout,
          keepAlive: options.keepAlive,
          noDelay: options.noDelay,
          family: options.family,
          enableReadyCheck: true,
          connectionName: (0, util_1.getConnectionName)(connectionPrefix, options.connectionName),
          lazyConnect: true,
          tls: options.tls,
          protocol: options.protocol,
          replyMapping: options.replyMapping,
          // Don't try to reconnect the subscriber connection. If the connection fails
          // we will get an end event (handled below), at which point we'll pick a new
          // node from the pool and try to connect to that as the subscriber connection.
          retryStrategy: null,
          // Maintenance notifications are currently only supported on standalone
          // clients.
          maintNotifications: "disabled"
        });
        this.subscriber.on("error", utils_1.noop);
        this.subscriber.on("moved", () => {
          this.emitter.emit("forceRefresh");
        });
        this.subscriber.once("end", this.onSubscriberEnd);
        const previousChannels = { subscribe: [], psubscribe: [], ssubscribe: [] };
        if (lastActiveSubscriber) {
          const condition = lastActiveSubscriber.condition || lastActiveSubscriber.prevCondition;
          if (condition && condition.subscriber) {
            previousChannels.subscribe = condition.subscriber.channels("subscribe");
            previousChannels.psubscribe = condition.subscriber.channels("psubscribe");
            previousChannels.ssubscribe = condition.subscriber.channels("ssubscribe");
          }
        }
        if (previousChannels.subscribe.length || previousChannels.psubscribe.length || previousChannels.ssubscribe.length) {
          let pending = 0;
          for (const type of ["subscribe", "psubscribe", "ssubscribe"]) {
            const channels = previousChannels[type];
            if (channels.length == 0) {
              continue;
            }
            debug("%s %d channels", type, channels.length);
            if (type === "ssubscribe") {
              for (const channel of channels) {
                pending += 1;
                this.subscriber[type](channel).then(() => {
                  if (!--pending) {
                    this.lastActiveSubscriber = this.subscriber;
                  }
                }).catch(() => {
                  debug("failed to ssubscribe to channel: %s", channel);
                });
              }
            } else {
              pending += 1;
              this.subscriber[type](channels).then(() => {
                if (!--pending) {
                  this.lastActiveSubscriber = this.subscriber;
                }
              }).catch(() => {
                debug("failed to %s %d channels", type, channels.length);
              });
            }
          }
        } else {
          this.lastActiveSubscriber = this.subscriber;
        }
        for (const event of [
          "message",
          "messageBuffer"
        ]) {
          this.subscriber.on(event, (arg1, arg2) => {
            this.emitter.emit(event, arg1, arg2);
          });
        }
        for (const event of ["pmessage", "pmessageBuffer"]) {
          this.subscriber.on(event, (arg1, arg2, arg3) => {
            this.emitter.emit(event, arg1, arg2, arg3);
          });
        }
        if (this.isSharded == true) {
          for (const event of [
            "smessage",
            "smessageBuffer"
          ]) {
            this.subscriber.on(event, (arg1, arg2) => {
              this.emitter.emit(event, arg1, arg2);
            });
          }
        }
      }
    };
    exports.default = ClusterSubscriber;
  }
});

// node_modules/ioredis/built/cluster/ConnectionPool.js
var require_ConnectionPool = __commonJS({
  "node_modules/ioredis/built/cluster/ConnectionPool.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var events_1 = __require("events");
    var utils_1 = require_utils2();
    var util_1 = require_util();
    var Redis_1 = require_Redis();
    var debug = (0, utils_1.Debug)("cluster:connectionPool");
    var ConnectionPool = class extends events_1.EventEmitter {
      constructor(redisOptions, clusterNodeRetryStrategy = null, hooks = {}) {
        super();
        this.redisOptions = redisOptions;
        this.clusterNodeRetryStrategy = clusterNodeRetryStrategy;
        this.hooks = hooks;
        this.nodes = {
          all: {},
          master: {},
          slave: {}
        };
        this.specifiedOptions = {};
        this.drained = true;
      }
      getNodes(role = "all") {
        const nodes = this.nodes[role];
        return Object.keys(nodes).map((key) => nodes[key]);
      }
      getInstanceByKey(key) {
        return this.nodes.all[key];
      }
      getSampleInstance(role) {
        const keys = Object.keys(this.nodes[role]);
        const sampleKey = (0, utils_1.sample)(keys);
        return this.nodes[role][sampleKey];
      }
      /**
       * Add a master node to the pool
       * @param node
       */
      addMasterNode(node) {
        const key = (0, util_1.getNodeKey)(node.options);
        const redis = this.createRedisFromOptions(node, node.options.readOnly);
        if (!node.options.readOnly) {
          this.nodes.all[key] = redis;
          this.nodes.master[key] = redis;
          this.drained = false;
          return true;
        }
        return false;
      }
      /**
       * Creates a Redis connection instance from the node options
       * @param node
       * @param readOnly
       */
      createRedisFromOptions(node, readOnly) {
        const redis = new Redis_1.default((0, utils_1.defaults)({
          // By default, never try to reconnect when a node is lost,
          // instead, waiting for a `MOVED` error and fetching slots again.
          // When `clusterNodeRetryStrategy` is set, use it to allow
          // reconnection (e.g. for replica nodes that restart without
          // any slot changes).
          retryStrategy: typeof this.clusterNodeRetryStrategy === "function" ? this.clusterNodeRetryStrategy : null,
          // Offline queue should be enabled so that
          // we don't need to wait for the `ready` event
          // before sending commands to the node.
          enableOfflineQueue: true,
          readOnly,
          // Maintenance notifications are currently only supported on
          // standalone clients.
          maintNotifications: "disabled"
        }, node, this.redisOptions, { lazyConnect: true }));
        this.hooks.onCreate?.(redis, readOnly);
        return redis;
      }
      /**
       * Find or create a connection to the node
       */
      findOrCreate(node, readOnly = false) {
        const key = (0, util_1.getNodeKey)(node);
        readOnly = Boolean(readOnly);
        if (this.specifiedOptions[key]) {
          Object.assign(node, this.specifiedOptions[key]);
        } else {
          this.specifiedOptions[key] = node;
        }
        let redis;
        if (this.nodes.all[key]) {
          redis = this.nodes.all[key];
          if (redis.options.readOnly !== readOnly) {
            redis.options.readOnly = readOnly;
            debug("Change role of %s to %s", key, readOnly ? "slave" : "master");
            redis[readOnly ? "readonly" : "readwrite"]().catch(utils_1.noop);
            if (readOnly) {
              delete this.nodes.master[key];
              this.nodes.slave[key] = redis;
            } else {
              delete this.nodes.slave[key];
              this.nodes.master[key] = redis;
            }
            this.hooks.onRoleChange?.(redis, key, readOnly);
          }
        } else {
          debug("Connecting to %s as %s", key, readOnly ? "slave" : "master");
          redis = this.createRedisFromOptions(node, readOnly);
          this.nodes.all[key] = redis;
          this.nodes[readOnly ? "slave" : "master"][key] = redis;
          this.drained = false;
          redis.once("end", () => {
            if (this.nodes.all[key] && this.nodes.all[key] !== redis) {
              return;
            }
            this.removeNode(key);
            this.emit("-node", redis, key);
            if (!this.drained && !Object.keys(this.nodes.all).length) {
              this.drained = true;
              this.emit("drain");
            }
          });
          this.emit("+node", redis, key);
          redis.on("error", (error) => {
            this.emit("nodeError", error, key);
          });
        }
        return redis;
      }
      /**
       * Replace the connection to the node with a fresh one. Used when the
       * existing connection is known to be stale, e.g. after a MOVED redirect
       * that points back at the node it came from.
       */
      recreate(node, readOnly = false) {
        const key = (0, util_1.getNodeKey)(node);
        const existing = this.nodes.all[key];
        if (existing) {
          debug("Recreating connection to %s", key);
          this.removeNode(key);
          existing.disconnect();
        }
        const redis = this.findOrCreate(node, readOnly);
        if (existing) {
          this.emit("-node", existing, key);
        }
        return redis;
      }
      /**
       * Reset the pool with a set of nodes.
       * The old node will be removed.
       */
      reset(nodes) {
        debug("Reset with %O", nodes);
        const newNodes = {};
        nodes.forEach((node) => {
          const key = (0, util_1.getNodeKey)(node);
          if (!(node.readOnly && newNodes[key])) {
            newNodes[key] = node;
          }
        });
        Object.keys(this.nodes.all).forEach((key) => {
          if (!newNodes[key]) {
            debug("Disconnect %s because the node does not hold any slot", key);
            this.nodes.all[key].disconnect();
            this.removeNode(key);
          }
        });
        Object.keys(newNodes).forEach((key) => {
          const node = newNodes[key];
          this.findOrCreate(node, node.readOnly);
        });
      }
      /**
       * Remove a node from the pool.
       */
      removeNode(key) {
        const { nodes } = this;
        if (nodes.all[key]) {
          debug("Remove %s from the pool", key);
          this.hooks.onRemove?.(nodes.all[key]);
          delete nodes.all[key];
        }
        delete nodes.master[key];
        delete nodes.slave[key];
      }
    };
    exports.default = ConnectionPool;
  }
});

// node_modules/denque/index.js
var require_denque = __commonJS({
  "node_modules/denque/index.js"(exports, module) {
    "use strict";
    function Denque(array, options) {
      var options = options || {};
      this._capacity = options.capacity;
      this._head = 0;
      this._tail = 0;
      if (Array.isArray(array)) {
        this._fromArray(array);
      } else {
        this._capacityMask = 3;
        this._list = new Array(4);
      }
    }
    Denque.prototype.peekAt = function peekAt(index) {
      var i = index;
      if (i !== (i | 0)) {
        return void 0;
      }
      var len = this.size();
      if (i >= len || i < -len) return void 0;
      if (i < 0) i += len;
      i = this._head + i & this._capacityMask;
      return this._list[i];
    };
    Denque.prototype.get = function get(i) {
      return this.peekAt(i);
    };
    Denque.prototype.peek = function peek() {
      if (this._head === this._tail) return void 0;
      return this._list[this._head];
    };
    Denque.prototype.peekFront = function peekFront() {
      return this.peek();
    };
    Denque.prototype.peekBack = function peekBack() {
      return this.peekAt(-1);
    };
    Object.defineProperty(Denque.prototype, "length", {
      get: function length() {
        return this.size();
      }
    });
    Denque.prototype.size = function size() {
      if (this._head === this._tail) return 0;
      if (this._head < this._tail) return this._tail - this._head;
      else return this._capacityMask + 1 - (this._head - this._tail);
    };
    Denque.prototype.unshift = function unshift(item) {
      if (arguments.length === 0) return this.size();
      var len = this._list.length;
      this._head = this._head - 1 + len & this._capacityMask;
      this._list[this._head] = item;
      if (this._tail === this._head) this._growArray();
      if (this._capacity && this.size() > this._capacity) this.pop();
      if (this._head < this._tail) return this._tail - this._head;
      else return this._capacityMask + 1 - (this._head - this._tail);
    };
    Denque.prototype.shift = function shift() {
      var head = this._head;
      if (head === this._tail) return void 0;
      var item = this._list[head];
      this._list[head] = void 0;
      this._head = head + 1 & this._capacityMask;
      if (head < 2 && this._tail > 1e4 && this._tail <= this._list.length >>> 2) this._shrinkArray();
      return item;
    };
    Denque.prototype.push = function push(item) {
      if (arguments.length === 0) return this.size();
      var tail = this._tail;
      this._list[tail] = item;
      this._tail = tail + 1 & this._capacityMask;
      if (this._tail === this._head) {
        this._growArray();
      }
      if (this._capacity && this.size() > this._capacity) {
        this.shift();
      }
      if (this._head < this._tail) return this._tail - this._head;
      else return this._capacityMask + 1 - (this._head - this._tail);
    };
    Denque.prototype.pop = function pop() {
      var tail = this._tail;
      if (tail === this._head) return void 0;
      var len = this._list.length;
      this._tail = tail - 1 + len & this._capacityMask;
      var item = this._list[this._tail];
      this._list[this._tail] = void 0;
      if (this._head < 2 && tail > 1e4 && tail <= len >>> 2) this._shrinkArray();
      return item;
    };
    Denque.prototype.removeOne = function removeOne(index) {
      var i = index;
      if (i !== (i | 0)) {
        return void 0;
      }
      if (this._head === this._tail) return void 0;
      var size = this.size();
      var len = this._list.length;
      if (i >= size || i < -size) return void 0;
      if (i < 0) i += size;
      i = this._head + i & this._capacityMask;
      var item = this._list[i];
      var k;
      if (index < size / 2) {
        for (k = index; k > 0; k--) {
          this._list[i] = this._list[i = i - 1 + len & this._capacityMask];
        }
        this._list[i] = void 0;
        this._head = this._head + 1 + len & this._capacityMask;
      } else {
        for (k = size - 1 - index; k > 0; k--) {
          this._list[i] = this._list[i = i + 1 + len & this._capacityMask];
        }
        this._list[i] = void 0;
        this._tail = this._tail - 1 + len & this._capacityMask;
      }
      return item;
    };
    Denque.prototype.remove = function remove(index, count) {
      var i = index;
      var removed;
      var del_count = count;
      if (i !== (i | 0)) {
        return void 0;
      }
      if (this._head === this._tail) return void 0;
      var size = this.size();
      var len = this._list.length;
      if (i >= size || i < -size || count < 1) return void 0;
      if (i < 0) i += size;
      if (count === 1 || !count) {
        removed = new Array(1);
        removed[0] = this.removeOne(i);
        return removed;
      }
      if (i === 0 && i + count >= size) {
        removed = this.toArray();
        this.clear();
        return removed;
      }
      if (i + count > size) count = size - i;
      var k;
      removed = new Array(count);
      for (k = 0; k < count; k++) {
        removed[k] = this._list[this._head + i + k & this._capacityMask];
      }
      i = this._head + i & this._capacityMask;
      if (index + count === size) {
        this._tail = this._tail - count + len & this._capacityMask;
        for (k = count; k > 0; k--) {
          this._list[i = i + 1 + len & this._capacityMask] = void 0;
        }
        return removed;
      }
      if (index === 0) {
        this._head = this._head + count + len & this._capacityMask;
        for (k = count - 1; k > 0; k--) {
          this._list[i = i + 1 + len & this._capacityMask] = void 0;
        }
        return removed;
      }
      if (i < size / 2) {
        this._head = this._head + index + count + len & this._capacityMask;
        for (k = index; k > 0; k--) {
          this.unshift(this._list[i = i - 1 + len & this._capacityMask]);
        }
        i = this._head - 1 + len & this._capacityMask;
        while (del_count > 0) {
          this._list[i = i - 1 + len & this._capacityMask] = void 0;
          del_count--;
        }
        if (index < 0) this._tail = i;
      } else {
        this._tail = i;
        i = i + count + len & this._capacityMask;
        for (k = size - (count + index); k > 0; k--) {
          this.push(this._list[i++]);
        }
        i = this._tail;
        while (del_count > 0) {
          this._list[i = i + 1 + len & this._capacityMask] = void 0;
          del_count--;
        }
      }
      if (this._head < 2 && this._tail > 1e4 && this._tail <= len >>> 2) this._shrinkArray();
      return removed;
    };
    Denque.prototype.splice = function splice(index, count) {
      var i = index;
      if (i !== (i | 0)) {
        return void 0;
      }
      var size = this.size();
      if (i < 0) i += size;
      if (i > size) return void 0;
      if (arguments.length > 2) {
        var k;
        var temp;
        var removed;
        var arg_len = arguments.length;
        var len = this._list.length;
        var arguments_index = 2;
        if (!size || i < size / 2) {
          temp = new Array(i);
          for (k = 0; k < i; k++) {
            temp[k] = this._list[this._head + k & this._capacityMask];
          }
          if (count === 0) {
            removed = [];
            if (i > 0) {
              this._head = this._head + i + len & this._capacityMask;
            }
          } else {
            removed = this.remove(i, count);
            this._head = this._head + i + len & this._capacityMask;
          }
          while (arg_len > arguments_index) {
            this.unshift(arguments[--arg_len]);
          }
          for (k = i; k > 0; k--) {
            this.unshift(temp[k - 1]);
          }
        } else {
          temp = new Array(size - (i + count));
          var leng = temp.length;
          for (k = 0; k < leng; k++) {
            temp[k] = this._list[this._head + i + count + k & this._capacityMask];
          }
          if (count === 0) {
            removed = [];
            if (i != size) {
              this._tail = this._head + i + len & this._capacityMask;
            }
          } else {
            removed = this.remove(i, count);
            this._tail = this._tail - leng + len & this._capacityMask;
          }
          while (arguments_index < arg_len) {
            this.push(arguments[arguments_index++]);
          }
          for (k = 0; k < leng; k++) {
            this.push(temp[k]);
          }
        }
        return removed;
      } else {
        return this.remove(i, count);
      }
    };
    Denque.prototype.clear = function clear() {
      this._list = new Array(this._list.length);
      this._head = 0;
      this._tail = 0;
    };
    Denque.prototype.isEmpty = function isEmpty() {
      return this._head === this._tail;
    };
    Denque.prototype.toArray = function toArray() {
      return this._copyArray(false);
    };
    Denque.prototype._fromArray = function _fromArray(array) {
      var length = array.length;
      var capacity = this._nextPowerOf2(length);
      this._list = new Array(capacity);
      this._capacityMask = capacity - 1;
      this._tail = length;
      for (var i = 0; i < length; i++) this._list[i] = array[i];
    };
    Denque.prototype._copyArray = function _copyArray(fullCopy, size) {
      var src = this._list;
      var capacity = src.length;
      var length = this.length;
      size = size | length;
      if (size == length && this._head < this._tail) {
        return this._list.slice(this._head, this._tail);
      }
      var dest = new Array(size);
      var k = 0;
      var i;
      if (fullCopy || this._head > this._tail) {
        for (i = this._head; i < capacity; i++) dest[k++] = src[i];
        for (i = 0; i < this._tail; i++) dest[k++] = src[i];
      } else {
        for (i = this._head; i < this._tail; i++) dest[k++] = src[i];
      }
      return dest;
    };
    Denque.prototype._growArray = function _growArray() {
      if (this._head != 0) {
        var newList = this._copyArray(true, this._list.length << 1);
        this._tail = this._list.length;
        this._head = 0;
        this._list = newList;
      } else {
        this._tail = this._list.length;
        this._list.length <<= 1;
      }
      this._capacityMask = this._capacityMask << 1 | 1;
    };
    Denque.prototype._shrinkArray = function _shrinkArray() {
      this._list.length >>>= 1;
      this._capacityMask >>>= 1;
    };
    Denque.prototype._nextPowerOf2 = function _nextPowerOf2(num) {
      var log2 = Math.log(num) / Math.log(2);
      var nextPow2 = 1 << log2 + 1;
      return Math.max(nextPow2, 4);
    };
    module.exports = Denque;
  }
});

// node_modules/ioredis/built/cluster/DelayQueue.js
var require_DelayQueue = __commonJS({
  "node_modules/ioredis/built/cluster/DelayQueue.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var utils_1 = require_utils2();
    var Deque = require_denque();
    var debug = (0, utils_1.Debug)("delayqueue");
    var DelayQueue = class {
      constructor() {
        this.queues = {};
        this.timeouts = {};
      }
      /**
       * Add a new item to the queue
       *
       * @param bucket bucket name
       * @param item function that will run later
       * @param options
       */
      push(bucket, item, options) {
        const callback = options.callback || process.nextTick;
        if (!this.queues[bucket]) {
          this.queues[bucket] = new Deque();
        }
        const queue = this.queues[bucket];
        queue.push(item);
        if (!this.timeouts[bucket]) {
          this.timeouts[bucket] = setTimeout(() => {
            callback(() => {
              this.timeouts[bucket] = null;
              this.execute(bucket);
            });
          }, options.timeout);
        }
      }
      execute(bucket) {
        const queue = this.queues[bucket];
        if (!queue) {
          return;
        }
        const { length } = queue;
        if (!length) {
          return;
        }
        debug("send %d commands in %s queue", length, bucket);
        this.queues[bucket] = null;
        while (queue.length > 0) {
          queue.shift()();
        }
      }
    };
    exports.default = DelayQueue;
  }
});

// node_modules/ioredis/built/cluster/ShardedSubscriberHealthCheck.js
var require_ShardedSubscriberHealthCheck = __commonJS({
  "node_modules/ioredis/built/cluster/ShardedSubscriberHealthCheck.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var redis_errors_1 = require_redis_errors();
    var Command_1 = require_Command();
    var utils_1 = require_utils2();
    var debug = (0, utils_1.Debug)("cluster:subscriberGroup:shardedSubscriber:healthCheck");
    var FIRST_PING_JITTER_MIN_MS = 50;
    var FIRST_PING_JITTER_MAX_MS = 200;
    var ShardedSubscriberHealthCheck = class {
      constructor(instance, intervalMs, nodeKey) {
        this.instance = instance;
        this.intervalMs = intervalMs;
        this.nodeKey = nodeKey;
        this.ready = false;
        this.stop = () => {
          clearTimeout(this.timer);
          this.timer = void 0;
          this.ready = false;
          this.pendingPing = void 0;
        };
        this.arm = () => {
          this.stop();
          this.timer = setTimeout(this.onFire, this.intervalMs);
        };
        this.onReady = () => {
          this.ready = true;
          if (!this.timer) {
            return;
          }
          clearTimeout(this.timer);
          const jitterMs = FIRST_PING_JITTER_MIN_MS + Math.floor(Math.random() * (FIRST_PING_JITTER_MAX_MS - FIRST_PING_JITTER_MIN_MS));
          this.timer = setTimeout(this.onFire, this.intervalMs + jitterMs);
        };
        this.onFire = () => {
          if (!this.ready || this.pendingPing) {
            const what = this.ready ? "PING" : "handshake";
            this.stop();
            debug("%s left %s unanswered for %dms, disconnecting", this.nodeKey, what, this.intervalMs);
            this.instance.disconnect();
            return;
          }
          const ping = new Command_1.default("PING");
          this.pendingPing = ping;
          const answered = () => {
            if (this.pendingPing === ping) {
              this.pendingPing = void 0;
            }
          };
          ping.promise.then(answered, (err) => {
            if (err instanceof redis_errors_1.ReplyError) {
              answered();
            }
          });
          this.instance.sendCommand(ping);
          ping.extendTimeout(this.intervalMs);
          this.timer = setTimeout(this.onFire, this.intervalMs);
        };
        instance.on("connect", this.arm);
        instance.on("ready", this.onReady);
        instance.on("close", this.stop);
      }
    };
    exports.default = ShardedSubscriberHealthCheck;
  }
});

// node_modules/ioredis/built/cluster/ShardedSubscriber.js
var require_ShardedSubscriber = __commonJS({
  "node_modules/ioredis/built/cluster/ShardedSubscriber.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var util_1 = require_util();
    var utils_1 = require_utils2();
    var Redis_1 = require_Redis();
    var ShardedSubscriberHealthCheck_1 = require_ShardedSubscriberHealthCheck();
    var debug = (0, utils_1.Debug)("cluster:subscriberGroup:shardedSubscriber");
    var SubscriberStatus = {
      IDLE: "idle",
      STARTING: "starting",
      CONNECTED: "connected",
      STOPPING: "stopping",
      ENDED: "ended"
    };
    var ALLOWED_STATUS_UPDATES = {
      [SubscriberStatus.IDLE]: [
        SubscriberStatus.STARTING,
        SubscriberStatus.STOPPING,
        SubscriberStatus.ENDED
      ],
      [SubscriberStatus.STARTING]: [
        SubscriberStatus.CONNECTED,
        SubscriberStatus.STOPPING,
        SubscriberStatus.ENDED
      ],
      [SubscriberStatus.CONNECTED]: [
        SubscriberStatus.STOPPING,
        SubscriberStatus.ENDED
      ],
      [SubscriberStatus.STOPPING]: [SubscriberStatus.ENDED],
      [SubscriberStatus.ENDED]: []
    };
    var ShardedSubscriber = class {
      constructor(emitter, options, redisOptions, healthCheckInterval) {
        this.emitter = emitter;
        this.status = SubscriberStatus.IDLE;
        this.instance = null;
        this.connectPromise = null;
        this.finishStart = null;
        this.messageListeners = /* @__PURE__ */ new Map();
        this.onEnd = () => {
          const wasConnected = this.status === SubscriberStatus.CONNECTED;
          this.updateStatus(SubscriberStatus.ENDED);
          this.emitter.emit("-node", this.instance, this.nodeKey);
          if (wasConnected) {
            this.emitter.emit("subscriberLost", this.nodeKey);
          }
        };
        this.onError = (error) => {
          this.emitter.emit("nodeError", error, this.nodeKey);
        };
        this.onMoved = () => {
          this.emitter.emit("moved");
        };
        this.instance = new Redis_1.default((0, utils_1.defaults)({
          enableReadyCheck: false,
          enableOfflineQueue: true,
          connectionName: (0, util_1.getConnectionName)("ssubscriber", options.connectionName),
          /**
           * Disable auto reconnection for subscribers.
           * The ClusterSubscriberGroup will handle the reconnection.
           */
          retryStrategy: null,
          lazyConnect: true,
          // Maintenance notifications are currently only supported on
          // standalone clients.
          maintNotifications: "disabled",
          // The Cluster applies `keyPrefix` before a command gets here, and
          // the channels to restore after a reconnect are tracked with it, so
          // this connection must not prefix them again.
          keyPrefix: ""
        }, options, redisOptions));
        this.lazyConnect = redisOptions?.lazyConnect ?? true;
        this.nodeKey = (0, util_1.getNodeKey)(options);
        this.instance.on("end", this.onEnd);
        this.instance.on("error", this.onError);
        this.instance.on("moved", this.onMoved);
        for (const event of ["smessage", "smessageBuffer"]) {
          const listener = (...args) => {
            this.emitter.emit(event, ...args);
          };
          this.messageListeners.set(event, listener);
          this.instance.on(event, listener);
        }
        this.healthCheck = healthCheckInterval ? new ShardedSubscriberHealthCheck_1.default(this.instance, healthCheckInterval, this.nodeKey) : null;
      }
      async start() {
        if (this.connectPromise) {
          return this.connectPromise;
        }
        if (this.status === SubscriberStatus.STARTING || this.status === SubscriberStatus.CONNECTED) {
          return;
        }
        if (this.status === SubscriberStatus.ENDED || !this.instance) {
          throw new Error(`Sharded subscriber ${this.nodeKey} cannot be restarted once ended.`);
        }
        this.updateStatus(SubscriberStatus.STARTING);
        const stopped = new Promise((resolve4) => {
          this.finishStart = resolve4;
        });
        this.connectPromise = Promise.race([this.instance.connect(), stopped]);
        try {
          await this.connectPromise;
          this.updateStatus(SubscriberStatus.CONNECTED);
        } catch (err) {
          this.updateStatus(SubscriberStatus.ENDED);
          throw err;
        } finally {
          this.finishStart = null;
          this.connectPromise = null;
        }
      }
      stop() {
        this.healthCheck?.stop();
        this.updateStatus(SubscriberStatus.STOPPING);
        if (this.finishStart) {
          this.finishStart();
        }
        if (this.instance) {
          this.instance.disconnect();
          this.instance.removeAllListeners();
          this.messageListeners.clear();
          this.instance = null;
        }
        this.updateStatus(SubscriberStatus.ENDED);
        debug("stopped %s", this.nodeKey);
      }
      isStarted() {
        return [
          SubscriberStatus.CONNECTED,
          SubscriberStatus.STARTING
        ].includes(this.status);
      }
      get subscriberStatus() {
        return this.status;
      }
      isHealthy() {
        return (this.status === SubscriberStatus.IDLE || this.status === SubscriberStatus.CONNECTED || this.status === SubscriberStatus.STARTING) && this.instance !== null;
      }
      getInstance() {
        return this.instance;
      }
      getNodeKey() {
        return this.nodeKey;
      }
      isLazyConnect() {
        return this.lazyConnect;
      }
      updateStatus(nextStatus) {
        if (this.status === nextStatus) {
          return;
        }
        if (!ALLOWED_STATUS_UPDATES[this.status].includes(nextStatus)) {
          debug("Invalid status transition for %s: %s -> %s", this.nodeKey, this.status, nextStatus);
          return;
        }
        this.status = nextStatus;
      }
    };
    exports.default = ShardedSubscriber;
  }
});

// node_modules/ioredis/built/cluster/ClusterSubscriberGroup.js
var require_ClusterSubscriberGroup = __commonJS({
  "node_modules/ioredis/built/cluster/ClusterSubscriberGroup.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var redis_errors_1 = require_redis_errors();
    var utils_1 = require_utils2();
    var util_1 = require_util();
    var calculateSlot = require_calculateSlot();
    var ShardedSubscriber_1 = require_ShardedSubscriber();
    var debug = (0, utils_1.Debug)("cluster:subscriberGroup");
    var TRANSIENT_REPLY_ERROR = /^(MOVED|ASK|TRYAGAIN|CLUSTERDOWN|LOADING) /;
    var ClusterSubscriberGroup = class _ClusterSubscriberGroup {
      static {
        this.MAX_RETRY_ATTEMPTS = 10;
      }
      static {
        this.MAX_BACKOFF_MS = 2e3;
      }
      static {
        this.BASE_BACKOFF_MS = 100;
      }
      /**
       * Register callbacks
       *
       * @param cluster
       */
      constructor(subscriberGroupEmitter, options) {
        this.subscriberGroupEmitter = subscriberGroupEmitter;
        this.options = options;
        this.shardedSubscribers = /* @__PURE__ */ new Map();
        this.clusterSlots = [];
        this.subscriberToSlotsIndex = /* @__PURE__ */ new Map();
        this.channels = /* @__PURE__ */ new Map();
        this.failedAttemptsByNode = /* @__PURE__ */ new Map();
        this.unsubscribedSlots = /* @__PURE__ */ new Set();
        this.resubscribeAttempts = 0;
        this.resubscribeRetryTimer = null;
        this.isResubscribeRetryDue = false;
        this.subscribersAwaitingReady = /* @__PURE__ */ new WeakSet();
        this.isResetting = false;
        this.pendingReset = null;
        this.handleSubscriberConnectFailed = (error, nodeKey) => {
          const currentAttempts = this.failedAttemptsByNode.get(nodeKey) || 0;
          const failedAttempts = currentAttempts + 1;
          this.failedAttemptsByNode.set(nodeKey, failedAttempts);
          const delay = this.backoffDelay(failedAttempts);
          debug("Failed to connect subscriber for %s. Refreshing slots in %dms", nodeKey, delay);
          this.subscriberGroupEmitter.emit("subscriberConnectFailed", {
            delay,
            error
          });
        };
        this.handleSubscriberConnectSucceeded = (sub) => {
          if (sub.subscriberStatus === "connected") {
            this.failedAttemptsByNode.delete(sub.getNodeKey());
          }
        };
      }
      /**
       * Get the responsible subscriber.
       *
       * @param slot
       */
      getResponsibleSubscriber(slot) {
        const nodeKey = this.clusterSlots[slot][0];
        const sub = this.shardedSubscribers.get(nodeKey);
        if (sub && sub.subscriberStatus === "idle") {
          sub.start().then(() => {
            this.handleSubscriberConnectSucceeded(sub);
          }).catch((err) => {
            this.handleSubscriberConnectFailed(err, sub.getNodeKey());
          });
        }
        return sub;
      }
      /**
       * Adds a channel for which this subscriber group is responsible
       *
       * @param channels
       */
      addChannels(channels) {
        const slot = calculateSlot(channels[0]);
        for (const c of channels) {
          if (calculateSlot(c) !== slot) {
            return -1;
          }
        }
        const currChannels = this.channels.get(slot);
        if (!currChannels) {
          this.channels.set(slot, channels);
        } else {
          this.channels.set(slot, currChannels.concat(channels));
        }
        return Array.from(this.channels.values()).reduce((sum, array) => sum + array.length, 0);
      }
      /**
       * Removes channels for which the subscriber group is responsible by optionally unsubscribing
       * @param channels
       */
      removeChannels(channels) {
        const slot = calculateSlot(channels[0]);
        for (const c of channels) {
          if (calculateSlot(c) !== slot) {
            return -1;
          }
        }
        const slotChannels = this.channels.get(slot);
        if (slotChannels) {
          const updatedChannels = slotChannels.filter((c) => !channels.some((channel) => typeof c === "string" && typeof channel === "string" ? c === channel : Buffer.from(c).equals(Buffer.from(channel))));
          this.channels.set(slot, updatedChannels);
          if (updatedChannels.length === 0) {
            this.markSlotResubscribed(slot);
          }
        }
        return Array.from(this.channels.values()).reduce((sum, array) => sum + array.length, 0);
      }
      /**
       * Unsubscribe every sharded subscriber from all of its shard channels.
       *
       * A zero-argument `SUNSUBSCRIBE` carries no channel to compute a target slot
       * from, so it can't be routed to a single subscriber. Redis unsubscribes the
       * connection from all of its shard channels in that case; we mirror that by
       * fanning the command out to every subscriber that currently holds channels.
       *
       * @returns the number of remaining shard subscriptions (always 0)
       */
      async sunsubscribeAll() {
        const pending = [];
        for (const [nodeKey, subscriber] of this.shardedSubscribers) {
          if (!this.hasSubscribedChannels(nodeKey)) {
            continue;
          }
          const redis = subscriber.getInstance();
          if (!redis) {
            continue;
          }
          const result = redis.sunsubscribe();
          if (redis.status === "ready") {
            pending.push({ nodeKey, result });
          } else {
            result.catch(() => {
            });
          }
        }
        const settled = await Promise.allSettled(pending.map((p) => p.result));
        const failed = pending.filter((_, i) => settled[i].status === "rejected");
        if (failed.length > 0) {
          throw new Error(`SUNSUBSCRIBE failed on ${failed.map((p) => p.nodeKey).join(", ")}`);
        }
        this.channels.clear();
        this.clearResubscribeRetry();
        return 0;
      }
      /**
       * Disconnect all subscribers and clear some of the internal state.
       */
      stop() {
        for (const s of this.shardedSubscribers.values()) {
          s.stop();
        }
        this.pendingReset = null;
        this.clearResubscribeRetry();
        this.shardedSubscribers.clear();
        this.subscriberToSlotsIndex.clear();
      }
      /**
       * Start all not yet started subscribers
       */
      start() {
        const startPromises = [];
        for (const s of this.shardedSubscribers.values()) {
          if (this.shouldStartSubscriber(s)) {
            startPromises.push(s.start().then(() => {
              this.handleSubscriberConnectSucceeded(s);
            }).catch((err) => {
              this.handleSubscriberConnectFailed(err, s.getNodeKey());
            }));
            this.subscriberGroupEmitter.emit("+subscriber");
          }
        }
        return Promise.all(startPromises);
      }
      /**
       * Resets the subscriber group by disconnecting all subscribers that are no longer needed and connecting new ones.
       */
      async reset(clusterSlots, clusterNodes) {
        if (this.isResetting) {
          this.pendingReset = { slots: clusterSlots, nodes: clusterNodes };
          return;
        }
        this.isResetting = true;
        try {
          const hasTopologyChanged = this._refreshSlots(clusterSlots);
          const hasFailedSubscribers = this.hasUnhealthySubscribers();
          const isResubscribeRetryDue = this.isResubscribeRetryDue;
          this.isResubscribeRetryDue = false;
          if (!hasTopologyChanged && !hasFailedSubscribers && !isResubscribeRetryDue) {
            debug("No topology change detected or failed subscribers. Skipping reset.");
            return;
          }
          for (const [nodeKey, shardedSubscriber] of this.shardedSubscribers) {
            if (
              // If the subscriber is still responsible for a slot range and is healthy then keep it
              this.subscriberToSlotsIndex.has(nodeKey) && shardedSubscriber.isHealthy()
            ) {
              debug("Skipping deleting subscriber for %s", nodeKey);
              continue;
            }
            debug("Removing subscriber for %s", nodeKey);
            shardedSubscriber.stop();
            this.shardedSubscribers.delete(nodeKey);
            this.subscriberGroupEmitter.emit("-subscriber");
          }
          const startPromises = [];
          for (const [nodeKey, _] of this.subscriberToSlotsIndex) {
            const existingSubscriber = this.shardedSubscribers.get(nodeKey);
            if (existingSubscriber && existingSubscriber.isHealthy()) {
              debug("Skipping creating new subscriber for %s", nodeKey);
              if (!existingSubscriber.isStarted() && this.shouldStartSubscriber(existingSubscriber)) {
                startPromises.push(existingSubscriber.start().then(() => {
                  this.handleSubscriberConnectSucceeded(existingSubscriber);
                }).catch((error) => {
                  this.handleSubscriberConnectFailed(error, nodeKey);
                }));
              }
              continue;
            }
            if (existingSubscriber && !existingSubscriber.isHealthy()) {
              debug("Replacing subscriber for %s", nodeKey);
              existingSubscriber.stop();
              this.shardedSubscribers.delete(nodeKey);
              this.subscriberGroupEmitter.emit("-subscriber");
            }
            debug("Creating new subscriber for %s", nodeKey);
            const redis = clusterNodes.find((node) => {
              return (0, util_1.getNodeKey)(node.options) === nodeKey;
            });
            if (!redis) {
              debug("Failed to find node for key %s", nodeKey);
              continue;
            }
            const sub = new ShardedSubscriber_1.default(this.subscriberGroupEmitter, redis.options, this.options.redisOptions, this.options.shardedSubscriberHealthCheckInterval);
            this.shardedSubscribers.set(nodeKey, sub);
            if (this.shouldStartSubscriber(sub)) {
              startPromises.push(sub.start().then(() => {
                this.handleSubscriberConnectSucceeded(sub);
              }).catch((error) => {
                this.handleSubscriberConnectFailed(error, nodeKey);
              }));
            }
            this.subscriberGroupEmitter.emit("+subscriber");
          }
          await Promise.all(startPromises);
          this._resubscribe();
          this.subscriberGroupEmitter.emit("subscribersReady");
        } finally {
          this.isResetting = false;
          if (this.pendingReset) {
            const { slots, nodes } = this.pendingReset;
            this.pendingReset = null;
            await this.reset(slots, nodes);
          }
        }
      }
      /**
       * Refreshes the subscriber-related slot ranges
       *
       * Returns false if no refresh was needed
       *
       * @param targetSlots
       */
      _refreshSlots(targetSlots) {
        if (this._slotsAreEqual(targetSlots) && this.subscriberToSlotsIndex.size > 0) {
          debug("Nothing to refresh because the new cluster map is equal to the previous one.");
          return false;
        }
        debug("Refreshing the slots of the subscriber group.");
        this.subscriberToSlotsIndex = /* @__PURE__ */ new Map();
        for (let slot = 0; slot < targetSlots.length; slot++) {
          const node = targetSlots[slot][0];
          if (!this.subscriberToSlotsIndex.has(node)) {
            this.subscriberToSlotsIndex.set(node, []);
          }
          this.subscriberToSlotsIndex.get(node).push(Number(slot));
        }
        this.clusterSlots = JSON.parse(JSON.stringify(targetSlots));
        return true;
      }
      /**
       * Resubscribes to the previous channels
       *
       * A subscriber that is still connecting gets a single "ready" listener, no
       * matter how many resets run before it is ready. Its slots and channels are
       * read when it becomes ready, so they reflect the latest state.
       *
       * @private
       */
      _resubscribe() {
        for (const [nodeKey, s] of this.shardedSubscribers) {
          const redis = s.getInstance();
          if (!redis || redis.status === "end" || !this.hasSubscribedChannels(nodeKey)) {
            continue;
          }
          if (redis.status === "ready") {
            this.resubscribeSubscriber(s, nodeKey);
          } else if (!this.subscribersAwaitingReady.has(s)) {
            this.subscribersAwaitingReady.add(s);
            redis.once("ready", () => {
              this.subscribersAwaitingReady.delete(s);
              this.resubscribeSubscriber(s, nodeKey);
            });
          }
        }
      }
      /**
       * Sends SSUBSCRIBE for every slot of the subscriber that has channels.
       */
      resubscribeSubscriber(s, nodeKey) {
        const redis = s.getInstance();
        if (!redis) {
          return;
        }
        for (const ss of this.subscriberToSlotsIndex.get(nodeKey) ?? []) {
          const channels = this.channels.get(ss);
          if (!channels?.length) {
            continue;
          }
          const isCurrent = () => this.shardedSubscribers.get(nodeKey) === s && this.clusterSlots[ss]?.[0] === nodeKey;
          redis.ssubscribe(...channels).then(() => {
            if (isCurrent()) {
              this.markSlotResubscribed(ss);
            }
          }, (err) => {
            if (isCurrent()) {
              this.handleResubscribeFailed(err, ss, nodeKey);
            }
          });
        }
      }
      /**
       * Deep equality of the cluster slots objects
       *
       * @param other
       * @private
       */
      _slotsAreEqual(other) {
        if (this.clusterSlots === void 0) {
          return false;
        } else {
          return JSON.stringify(this.clusterSlots) === JSON.stringify(other);
        }
      }
      /**
       * Checks if any subscribers are in an unhealthy state.
       *
       * A subscriber is considered unhealthy if:
       * - It exists but is not started (failed/disconnected)
       * - It's missing entirely for a node that should have one
       *
       * @returns true if any subscribers need to be recreated
       */
      hasUnhealthySubscribers() {
        const hasFailedSubscribers = Array.from(this.shardedSubscribers.values()).some((sub) => !sub.isHealthy());
        const hasMissingSubscribers = Array.from(this.subscriberToSlotsIndex.keys()).some((nodeKey) => !this.shardedSubscribers.has(nodeKey));
        return hasFailedSubscribers || hasMissingSubscribers;
      }
      backoffDelay(failedAttempts) {
        const attempts = Math.min(failedAttempts, _ClusterSubscriberGroup.MAX_RETRY_ATTEMPTS);
        const backoff = Math.min(_ClusterSubscriberGroup.BASE_BACKOFF_MS * 2 ** attempts, _ClusterSubscriberGroup.MAX_BACKOFF_MS);
        const jitter = Math.floor((Math.random() - 0.5) * (backoff * 0.5));
        return Math.max(0, backoff + jitter);
      }
      markSlotResubscribed(slot) {
        this.unsubscribedSlots.delete(slot);
        if (this.unsubscribedSlots.size === 0) {
          this.clearResubscribeRetry();
        }
      }
      clearResubscribeRetry() {
        this.unsubscribedSlots.clear();
        this.resubscribeAttempts = 0;
        this.isResubscribeRetryDue = false;
        if (this.resubscribeRetryTimer) {
          clearTimeout(this.resubscribeRetryTimer);
          this.resubscribeRetryTimer = null;
        }
      }
      /**
       * Handles a failed resubscribe. The slot stays marked until a later
       * resubscribe succeeds, and a slots refresh is requested after a backoff so
       * that reset() runs again. A node can answer MOVED while still listing
       * itself as the slot owner, so the refresh may need several attempts.
       *
       * An error reply that a retry cannot fix (for example NOPERM) means the
       * slot's channels stay unsubscribed, so it is reported to the application
       * instead of being retried.
       *
       * A local error is not retried. A closed connection ends the subscriber,
       * and the reset that follows replaces it and resubscribes its slots. A
       * timed-out SSUBSCRIBE still runs if the node is alive, and if the node is
       * stuck, a resend would only queue behind it. Finding a stuck connection is
       * the job of the health check.
       */
      handleResubscribeFailed(error, slot, nodeKey) {
        debug("Failed to ssubscribe on node %s: %s", nodeKey, error);
        if (!this.channels.get(slot)?.length) {
          return;
        }
        if (!(error instanceof redis_errors_1.ReplyError)) {
          return;
        }
        if (!TRANSIENT_REPLY_ERROR.test(error.message)) {
          this.subscriberGroupEmitter.emit("resubscribeError", error);
          return;
        }
        this.unsubscribedSlots.add(slot);
        if (this.resubscribeRetryTimer) {
          return;
        }
        this.resubscribeAttempts += 1;
        const delay = this.backoffDelay(this.resubscribeAttempts);
        debug("Retrying resubscribe by refreshing slots in %dms", delay);
        this.resubscribeRetryTimer = setTimeout(() => {
          this.resubscribeRetryTimer = null;
          this.isResubscribeRetryDue = true;
          this.subscriberGroupEmitter.emit("resubscribeRetry");
        }, delay);
      }
      shouldStartSubscriber(sub) {
        if (sub.isStarted()) {
          return false;
        }
        if (!sub.isLazyConnect()) {
          return true;
        }
        return this.hasSubscribedChannels(sub.getNodeKey());
      }
      /**
       * Whether the subscriber owning `nodeKey` currently holds any active channels.
       */
      hasSubscribedChannels(nodeKey) {
        const subscriberSlots = this.subscriberToSlotsIndex.get(nodeKey);
        if (!subscriberSlots) {
          return false;
        }
        return subscriberSlots.some((slot) => {
          const channels = this.channels.get(slot);
          return Boolean(channels && channels.length > 0);
        });
      }
    };
    exports.default = ClusterSubscriberGroup;
  }
});

// node_modules/ioredis/built/cluster/index.js
var require_cluster = __commonJS({
  "node_modules/ioredis/built/cluster/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var commands_1 = require_built();
    var events_1 = __require("events");
    var redis_errors_1 = require_redis_errors();
    var standard_as_callback_1 = require_built2();
    var Command_1 = require_Command();
    var ClusterAllFailedError_1 = require_ClusterAllFailedError();
    var Redis_1 = require_Redis();
    var ScanStream_1 = require_ScanStream();
    var transaction_1 = require_transaction();
    var utils_1 = require_utils2();
    var applyMixin_1 = require_applyMixin();
    var Commander_1 = require_Commander();
    var ClusterOptions_1 = require_ClusterOptions();
    var ClusterSubscriber_1 = require_ClusterSubscriber();
    var ConnectionPool_1 = require_ConnectionPool();
    var DelayQueue_1 = require_DelayQueue();
    var util_1 = require_util();
    var Deque = require_denque();
    var ClusterSubscriberGroup_1 = require_ClusterSubscriberGroup();
    var HimportCoordinator_1 = require_HimportCoordinator();
    var debug = (0, utils_1.Debug)("cluster");
    var REJECT_OVERWRITTEN_PROMISES = /* @__PURE__ */ new WeakSet();
    var Cluster = class _Cluster extends Commander_1.default {
      /**
       * Creates an instance of Cluster.
       */
      //TODO: Add an option that enables or disables sharded PubSub
      // `redisOptions.replyMapping` carries the `ReplyMapping` class type parameter
      // so RESP3 return shapes are inferred from the options literal at construction,
      // mirroring the single-node `Redis` constructor.
      constructor(startupNodes, options = {}) {
        super();
        this.slots = [];
        this._groupsIds = {};
        this._groupsBySlot = Array(16384);
        this.isCluster = true;
        this.retryAttempts = 0;
        this.delayQueue = new DelayQueue_1.default();
        this.offlineQueue = new Deque();
        this.isRefreshing = false;
        this._refreshSlotsCacheCallbacks = [];
        this._autoPipelines = /* @__PURE__ */ new Map();
        this._runningAutoPipelines = /* @__PURE__ */ new Set();
        this._readyDelayedCallbacks = [];
        this.connectionEpoch = 0;
        events_1.EventEmitter.call(this);
        this.startupNodes = startupNodes;
        this.options = (0, utils_1.defaults)({}, options, ClusterOptions_1.DEFAULT_CLUSTER_OPTIONS, this.options);
        this.options.himportFieldsets = (0, HimportCoordinator_1.cloneHimportFieldsets)(this.options.himportFieldsets);
        const himportCoordinator = this.options.himportFieldsets?.length ? new HimportCoordinator_1.default(this.options.himportFieldsets) : void 0;
        if (himportCoordinator) {
          (0, HimportCoordinator_1.bindHimportCoordinator)(this, himportCoordinator, "cluster");
        }
        if (this.options.shardedSubscribers) {
          this.createShardedSubscriberGroup();
        }
        if (this.options.redisOptions && this.options.redisOptions.keyPrefix && !this.options.keyPrefix) {
          this.options.keyPrefix = this.options.redisOptions.keyPrefix;
        }
        if (typeof this.options.scaleReads !== "function" && ["all", "master", "slave"].indexOf(this.options.scaleReads) === -1) {
          throw new Error('Invalid option scaleReads "' + this.options.scaleReads + '". Expected "all", "master", "slave" or a custom function');
        }
        if (["all", "master", "slave"].indexOf(this.options.subscriberNodeRole) === -1) {
          throw new Error('Invalid option subscriberNodeRole "' + this.options.subscriberNodeRole + '". Expected "all", "master" or "slave"');
        }
        const MIN_HEALTH_CHECK_INTERVAL_MS = 1e3;
        const healthCheckInterval = this.options.shardedSubscriberHealthCheckInterval;
        if (healthCheckInterval !== null && !(typeof healthCheckInterval === "number" && Number.isFinite(healthCheckInterval) && healthCheckInterval >= MIN_HEALTH_CHECK_INTERVAL_MS)) {
          throw new Error('Invalid option shardedSubscriberHealthCheckInterval "' + healthCheckInterval + `". Expected null or a number of at least ${MIN_HEALTH_CHECK_INTERVAL_MS}`);
        }
        const redisOptions = { ...this.options.redisOptions ?? {} };
        delete redisOptions.himportFieldsets;
        this.connectionPool = new ConnectionPool_1.default(redisOptions, this.options.clusterNodeRetryStrategy, himportCoordinator ? {
          onCreate: (redis, readOnly) => {
            (0, HimportCoordinator_1.bindHimportCoordinator)(redis, himportCoordinator, readOnly ? "replica" : "master");
          },
          onRoleChange: (redis, key, readOnly) => {
            (0, HimportCoordinator_1.setHimportRole)(redis, readOnly ? "replica" : "master");
            himportCoordinator.invalidate(redis);
            if (!readOnly) {
              (0, util_1.waitForRedisReady)(redis).then(() => {
                for (const definition of himportCoordinator.getDefinitions()) {
                  const preparation = himportCoordinator.ensurePrepared(redis, definition);
                  preparation?.catch((error) => {
                    this.emit("node error", error, key);
                  });
                }
              }, (error) => {
                this.emit("node error", error, key);
              });
            }
          },
          onRemove: (redis) => {
            (0, HimportCoordinator_1.unbindHimportCoordinator)(redis);
          }
        } : void 0);
        this.connectionPool.on("-node", (redis, key) => {
          this.emit("-node", redis);
        });
        this.connectionPool.on("+node", (redis) => {
          this.emit("+node", redis);
        });
        this.connectionPool.on("drain", () => {
          if (this.status === "end") {
            return;
          }
          this.setStatus("close");
        });
        this.connectionPool.on("nodeError", (error, key) => {
          this.emit("node error", error, key);
        });
        this.subscriber = new ClusterSubscriber_1.default(this.connectionPool, this, this.options.subscriberNodeRole);
        if (this.options.scripts) {
          Object.entries(this.options.scripts).forEach(([name, definition]) => {
            this.defineCommand(name, definition);
          });
        }
        if (this.options.lazyConnect) {
          this.setStatus("wait");
        } else {
          this.connect().catch((err) => {
            debug("connecting failed: %s", err);
          });
        }
      }
      /**
       * Connect to a cluster
       */
      connect() {
        return new Promise((resolve4, reject) => {
          if (this.status === "connecting" || this.status === "connect" || this.status === "ready") {
            reject(new Error("Redis is already connecting/connected"));
            return;
          }
          if (this.status === "end") {
            this.retryAttempts = 0;
            if (this.options.shardedSubscribers) {
              this.subscriberGroupEmitter.removeAllListeners();
              this.addSubscriberGroupListeners();
            }
          }
          const epoch = ++this.connectionEpoch;
          this.setStatus("connecting");
          this.resolveStartupNodeHostnames().then((nodes) => {
            if (this.connectionEpoch !== epoch) {
              debug("discard connecting after resolving startup nodes because epoch not match: %d != %d", epoch, this.connectionEpoch);
              reject(new redis_errors_1.RedisError("Connection is discarded because a new connection is made"));
              return;
            }
            if (this.status !== "connecting") {
              debug("discard connecting after resolving startup nodes because the status changed to %s", this.status);
              reject(new redis_errors_1.RedisError("Connection is aborted"));
              this.handleAbortedConnect();
              return;
            }
            this.connectionPool.reset(nodes);
            if (this.options.shardedSubscribers) {
              this.shardedSubscribers.reset(this.slots, this.connectionPool.getNodes("all")).catch((err) => {
                debug("Error while starting subscribers: %s", err);
              });
            }
            const readyHandler = () => {
              this.setStatus("ready");
              this.retryAttempts = 0;
              this.executeOfflineCommands();
              this.resetNodesRefreshInterval();
              resolve4();
            };
            let closeListener = void 0;
            const refreshListener = () => {
              this.invokeReadyDelayedCallbacks(void 0);
              this.removeListener("close", closeListener);
              this.manuallyClosing = false;
              this.setStatus("connect");
              if (this.options.subscriberNodeRole !== "all" && !this.subscriber.isStarted()) {
                this.subscriber.start();
              }
              if (this.options.enableReadyCheck) {
                this.readyCheck((err, fail3) => {
                  if (err || fail3) {
                    debug("Ready check failed (%s). Reconnecting...", err || fail3);
                    if (this.status === "connect") {
                      this.disconnect(true);
                    }
                  } else {
                    readyHandler();
                  }
                });
              } else {
                readyHandler();
              }
            };
            closeListener = () => {
              const error = new Error("None of startup nodes is available");
              this.removeListener("refresh", refreshListener);
              this.invokeReadyDelayedCallbacks(error);
              reject(error);
            };
            this.once("refresh", refreshListener);
            this.once("close", closeListener);
            this.once("close", this.handleCloseEvent.bind(this));
            this.refreshSlotsCache((err) => {
              if (err && err.message === ClusterAllFailedError_1.default.defaultMessage) {
                Redis_1.default.prototype.silentEmit.call(this, "error", err);
                this.connectionPool.reset([]);
              }
            });
            if (this.options.subscriberNodeRole === "all") {
              this.subscriber.start();
            }
            if (this.options.shardedSubscribers) {
              this.shardedSubscribers.start().catch((err) => {
                debug("Error while starting subscribers: %s", err);
              });
            }
          }).catch((err) => {
            this.setStatus("close");
            this.handleCloseEvent(err);
            this.invokeReadyDelayedCallbacks(err);
            reject(err);
          });
        });
      }
      /**
       * Disconnect from every node in the cluster.
       */
      disconnect(reconnect = false) {
        const status = this.status;
        this.setStatus("disconnecting");
        if (!reconnect) {
          this.manuallyClosing = true;
        }
        if (this.reconnectTimeout && !reconnect) {
          clearTimeout(this.reconnectTimeout);
          this.reconnectTimeout = null;
          debug("Canceled reconnecting attempts");
        }
        this.clearNodesRefreshInterval();
        this.subscriber.stop();
        if (this.options.shardedSubscribers) {
          this.shardedSubscribers.stop();
        }
        if (status === "wait" || status === "reconnecting" && !reconnect) {
          this.setStatus("close");
          this.handleCloseEvent();
        } else {
          this.connectionPool.reset([]);
        }
      }
      /**
       * Quit the cluster gracefully.
       */
      quit(callback) {
        const status = this.status;
        this.setStatus("disconnecting");
        this.manuallyClosing = true;
        if (this.reconnectTimeout) {
          clearTimeout(this.reconnectTimeout);
          this.reconnectTimeout = null;
        }
        this.clearNodesRefreshInterval();
        this.subscriber.stop();
        if (this.options.shardedSubscribers) {
          this.shardedSubscribers.stop();
        }
        if (status === "wait" || status === "reconnecting") {
          const ret = (0, standard_as_callback_1.default)(Promise.resolve("OK"), callback);
          setImmediate(function() {
            this.setStatus("close");
            this.handleCloseEvent();
          }.bind(this));
          return ret;
        }
        return (0, standard_as_callback_1.default)(Promise.all(this.nodes().map((node) => node.quit().catch((err) => {
          if (err.message === utils_1.CONNECTION_CLOSED_ERROR_MSG) {
            return "OK";
          }
          throw err;
        }))).then(() => "OK"), callback);
      }
      /**
       * Create a new instance with the same startup nodes and options as the current one.
       *
       * @example
       * ```js
       * var cluster = new Redis.Cluster([{ host: "127.0.0.1", port: "30001" }]);
       * var anotherCluster = cluster.duplicate();
       * ```
       */
      duplicate(overrideStartupNodes = [], overrideOptions) {
        const startupNodes = overrideStartupNodes.length > 0 ? overrideStartupNodes : this.startupNodes.slice(0);
        const options = Object.assign({}, this.options, overrideOptions);
        if (this.options.redisOptions && overrideOptions?.redisOptions) {
          options.redisOptions = Object.assign({}, this.options.redisOptions, overrideOptions.redisOptions);
        }
        return new _Cluster(startupNodes, options);
      }
      /**
       * Get nodes with the specified role
       */
      nodes(role = "all") {
        if (role !== "all" && role !== "master" && role !== "slave") {
          throw new Error('Invalid role "' + role + '". Expected "all", "master" or "slave"');
        }
        return this.connectionPool.getNodes(role);
      }
      /**
       * This is needed in order not to install a listener for each auto pipeline
       *
       * @ignore
       */
      delayUntilReady(callback) {
        this._readyDelayedCallbacks.push(callback);
      }
      /**
       * Get the number of commands queued in automatic pipelines.
       *
       * This is not available (and returns 0) until the cluster is connected and slots information have been received.
       */
      get autoPipelineQueueSize() {
        let queued = 0;
        for (const pipeline of this._autoPipelines.values()) {
          queued += pipeline.length;
        }
        return queued;
      }
      /**
       * Refresh the slot cache
       *
       * @ignore
       */
      refreshSlotsCache(callback) {
        if (callback) {
          this._refreshSlotsCacheCallbacks.push(callback);
        }
        if (this.isRefreshing) {
          return;
        }
        this.isRefreshing = true;
        const _this = this;
        const wrapper = (error) => {
          this.isRefreshing = false;
          for (const callback2 of this._refreshSlotsCacheCallbacks) {
            callback2(error);
          }
          this._refreshSlotsCacheCallbacks = [];
        };
        const nodes = (0, utils_1.shuffle)(this.connectionPool.getNodes());
        let lastNodeError = null;
        function tryNode(index) {
          if (index === nodes.length) {
            const error = new ClusterAllFailedError_1.default(ClusterAllFailedError_1.default.defaultMessage, lastNodeError);
            return wrapper(error);
          }
          const node = nodes[index];
          const key = `${node.options.host}:${node.options.port}`;
          debug("getting slot cache from %s", key);
          _this.getInfoFromNode(node, function(err) {
            switch (_this.status) {
              case "close":
              case "end":
                return wrapper(new Error("Cluster is disconnected."));
              case "disconnecting":
                return wrapper(new Error("Cluster is disconnecting."));
            }
            if (err) {
              _this.emit("node error", err, key);
              lastNodeError = err;
              tryNode(index + 1);
            } else {
              _this.emit("refresh");
              wrapper();
            }
          });
        }
        tryNode(0);
      }
      /**
       * @ignore
       */
      sendCommand(command, stream, node) {
        if (this.status === "wait") {
          this.connect().catch(utils_1.noop);
        }
        if (this.status === "end") {
          command.reject(new Error(utils_1.CONNECTION_CLOSED_ERROR_MSG));
          return command.promise;
        }
        if (!stream && !node && this.status === "ready" && (0, HimportCoordinator_1.isHimportControlCommand)(command) && (0, HimportCoordinator_1.interceptHimportControlCommand)(this.connectionPool.getNodes("master"), command)) {
          return command.promise;
        }
        let to = this.options.scaleReads;
        if (to !== "master") {
          const isCommandReadOnly = command.isReadOnly || (0, commands_1.exists)(command.name) && (0, commands_1.hasFlag)(command.name, "readonly");
          if (!isCommandReadOnly) {
            to = "master";
          }
        }
        if (node) {
          node.to = node.to || to;
          to = node.to;
        }
        let targetSlot = node ? node.slot : command.getSlot();
        const ttl = {};
        const _this = this;
        let lastRedis = null;
        if (!node && !REJECT_OVERWRITTEN_PROMISES.has(command.promise)) {
          REJECT_OVERWRITTEN_PROMISES.add(command.promise);
          const reject = command.reject;
          command.reject = function(err) {
            const partialTry = tryConnection.bind(null, true);
            _this.handleError(err, ttl, {
              moved: function(slot, key) {
                debug("command %s is moved to %s", command.name, key);
                targetSlot = Number(slot);
                const mapped = _this.natMapper(key);
                const mappedKey = (0, util_1.getNodeKey)(mapped);
                if (_this.slots[slot]) {
                  _this.slots[slot][0] = mappedKey;
                } else {
                  _this.slots[slot] = [mappedKey];
                }
                _this._groupsBySlot[slot] = _this._groupsIds[_this.slots[slot].join(";")];
                if (lastRedis && (0, util_1.getNodeKey)(lastRedis.options) === mappedKey && _this.connectionPool.getInstanceByKey(mappedKey) === lastRedis) {
                  debug("MOVED redirect points back at %s; recreating its connection", mappedKey);
                  _this.connectionPool.recreate(mapped);
                } else {
                  _this.connectionPool.findOrCreate(mapped);
                }
                tryConnection();
                debug("refreshing slot caches... (triggered by MOVED error)");
                _this.refreshSlotsCache();
              },
              ask: function(slot, key) {
                debug("command %s is required to ask %s:%s", command.name, key);
                const mapped = _this.natMapper(key);
                _this.connectionPool.findOrCreate(mapped);
                tryConnection(false, `${mapped.host}:${mapped.port}`);
              },
              tryagain: partialTry,
              clusterDown: partialTry,
              connectionClosed: partialTry,
              maxRedirections: function(redirectionError) {
                reject.call(command, redirectionError);
              },
              defaults: function() {
                reject.call(command, err);
              }
            });
          };
          const redirection = command.redirection;
          if (redirection) {
            command.redirection = void 0;
            lastRedis = redirection.from;
            command.reject(redirection.error);
            return command.promise;
          }
        }
        tryConnection();
        function tryConnection(random, asking) {
          if (_this.status === "end") {
            command.reject(new redis_errors_1.AbortError("Cluster is ended."));
            return;
          }
          let redis;
          if (_this.status === "ready" || command.name === "cluster") {
            if (node && node.redis) {
              redis = node.redis;
            } else if (Command_1.default.checkFlag("ENTER_SUBSCRIBER_MODE", command.name) || Command_1.default.checkFlag("EXIT_SUBSCRIBER_MODE", command.name)) {
              if (_this.options.shardedSubscribers && (command.name == "ssubscribe" || command.name == "sunsubscribe")) {
                if (command.name == "sunsubscribe" && command.getKeys().length === 0) {
                  _this.shardedSubscribers.sunsubscribeAll().then((count) => command.resolve(count)).catch((err) => command.reject(err));
                  return;
                }
                const sub = _this.shardedSubscribers.getResponsibleSubscriber(targetSlot);
                if (!sub) {
                  command.reject(new redis_errors_1.AbortError(`No sharded subscriber for slot: ${targetSlot}`));
                  return;
                }
                let status = -1;
                if (command.name == "ssubscribe") {
                  status = _this.shardedSubscribers.addChannels(command.getKeys());
                }
                if (command.name == "sunsubscribe") {
                  status = _this.shardedSubscribers.removeChannels(command.getKeys());
                }
                if (status !== -1) {
                  redis = sub.getInstance();
                } else {
                  command.reject(new redis_errors_1.AbortError("Possible CROSSSLOT error: All channels must hash to the same slot"));
                }
              } else {
                redis = _this.subscriber.getInstance();
                if (!redis && _this.options.subscriberNodeRole !== "all") {
                  command.reject(new redis_errors_1.AbortError(`No node matching subscriberNodeRole "${_this.options.subscriberNodeRole}" is available for the cluster subscriber`));
                  return;
                }
              }
              if (!redis) {
                command.reject(new redis_errors_1.AbortError("No subscriber for the cluster"));
                return;
              }
            } else {
              if (!random) {
                if (typeof targetSlot === "number" && _this.slots[targetSlot]) {
                  const nodeKeys = _this.slots[targetSlot];
                  if (typeof to === "function") {
                    const nodes = nodeKeys.map(function(key) {
                      return _this.connectionPool.getInstanceByKey(key);
                    });
                    redis = to(nodes, command);
                    if (Array.isArray(redis)) {
                      redis = (0, utils_1.sample)(redis);
                    }
                    if (!redis) {
                      redis = nodes[0];
                    }
                  } else {
                    let key;
                    if (to === "all") {
                      key = (0, utils_1.sample)(nodeKeys);
                    } else if (to === "slave" && nodeKeys.length > 1) {
                      key = (0, utils_1.sample)(nodeKeys, 1);
                    } else {
                      key = nodeKeys[0];
                    }
                    redis = _this.connectionPool.getInstanceByKey(key);
                  }
                }
                if (asking) {
                  redis = _this.connectionPool.getInstanceByKey(asking);
                }
              }
              if (!redis && typeof to !== "function") {
                redis = _this.connectionPool.getSampleInstance(to);
              }
              if (!redis && to === "master" && _this.status === "ready") {
                if (!(_this.options.retryDelayOnFailover > 0) || !(_this.options.maxRedirections > 0)) {
                  _this.refreshSlotsCache();
                }
                command.reject(new Error(utils_1.CONNECTION_CLOSED_ERROR_MSG));
                return;
              }
              if (!redis) {
                redis = _this.connectionPool.getSampleInstance("all");
              }
              if (redis && !stream && !_this.options.enableOfflineQueue && redis.status !== "ready" && redis.status !== "wait") {
                command.reject(new Error(utils_1.CONNECTION_CLOSED_ERROR_MSG));
                return;
              }
            }
            if (node && !node.redis) {
              node.redis = redis;
            }
          }
          if (!redis && _this.options.enableOfflineQueue) {
            const commandTimeout = _this.options.redisOptions?.commandTimeout;
            if (_this.options.commandTimeoutIncludesOfflineQueue && !stream && typeof commandTimeout === "number" && !Command_1.default.checkFlag("ENTER_SUBSCRIBER_MODE", command.name) && !Command_1.default.checkFlag("EXIT_SUBSCRIBER_MODE", command.name)) {
              command.setTimeout(commandTimeout);
            }
            _this.offlineQueue.push({
              command,
              stream,
              node
            });
            return;
          }
          if (!redis) {
            command.reject(new Error("Cluster isn't ready and enableOfflineQueue options is false"));
            return;
          }
          lastRedis = redis;
          if (asking) {
            const himportBinding = (0, HimportCoordinator_1.getHimportBinding)(redis);
            const managedSet = !stream && himportBinding?.role === "master" ? himportBinding.coordinator.classify(command) : void 0;
            if (managedSet) {
              (0, util_1.waitForRedisReady)(redis).then(() => {
                if (command.isSettled) {
                  return;
                }
                const preparation = himportBinding.coordinator.prepareCommand(redis, command);
                return preparation ?? Promise.resolve();
              }).then(() => {
                if (command.isSettled) {
                  return;
                }
                himportBinding.coordinator.allowNextSend(redis, command);
                redis.asking();
                redis.sendCommand(command, stream);
              }, (error) => {
                if (!command.isSettled) {
                  command.reject(error);
                }
              });
              return;
            }
            redis.asking();
          }
          redis.sendCommand(command, stream);
        }
        return command.promise;
      }
      sscanStream(key, options) {
        return this.createScanStream("sscan", { key, options });
      }
      sscanBufferStream(key, options) {
        return this.createScanStream("sscanBuffer", { key, options });
      }
      hscanStream(key, options) {
        return this.createScanStream("hscan", { key, options });
      }
      hscanBufferStream(key, options) {
        return this.createScanStream("hscanBuffer", { key, options });
      }
      zscanStream(key, options) {
        return this.createScanStream("zscan", { key, options });
      }
      zscanBufferStream(key, options) {
        return this.createScanStream("zscanBuffer", { key, options });
      }
      /**
       * @ignore
       */
      handleError(error, ttl, handlers) {
        if (typeof ttl.value === "undefined") {
          ttl.value = this.options.maxRedirections;
        } else {
          ttl.value -= 1;
        }
        if (ttl.value <= 0) {
          handlers.maxRedirections(new Error("Too many Cluster redirections. Last error: " + error));
          return;
        }
        const errv = error.message.split(" ");
        if (errv[0] === "MOVED") {
          const slot = Number(errv[1]);
          if (!Number.isInteger(slot) || slot < 0 || slot >= 16384) {
            handlers.defaults();
            return;
          }
          const timeout = this.options.retryDelayOnMoved;
          if (timeout && typeof timeout === "number") {
            this.delayQueue.push("moved", handlers.moved.bind(null, slot, errv[2]), { timeout });
          } else {
            handlers.moved(slot, errv[2]);
          }
        } else if (errv[0] === "ASK") {
          handlers.ask(errv[1], errv[2]);
        } else if (errv[0] === "TRYAGAIN") {
          this.delayQueue.push("tryagain", handlers.tryagain, {
            timeout: this.options.retryDelayOnTryAgain
          });
        } else if (errv[0] === "CLUSTERDOWN" && this.options.retryDelayOnClusterDown > 0) {
          this.delayQueue.push("clusterdown", handlers.connectionClosed, {
            timeout: this.options.retryDelayOnClusterDown,
            callback: this.refreshSlotsCache.bind(this)
          });
        } else if (error.message === utils_1.CONNECTION_CLOSED_ERROR_MSG && this.options.retryDelayOnFailover > 0 && this.status === "ready") {
          this.delayQueue.push("failover", handlers.connectionClosed, {
            timeout: this.options.retryDelayOnFailover,
            callback: this.refreshSlotsCache.bind(this)
          });
        } else {
          handlers.defaults();
        }
      }
      resetOfflineQueue() {
        this.offlineQueue = new Deque();
      }
      clearNodesRefreshInterval() {
        if (this.slotsTimer) {
          clearTimeout(this.slotsTimer);
          this.slotsTimer = null;
        }
      }
      resetNodesRefreshInterval() {
        if (this.slotsTimer || !this.options.slotsRefreshInterval) {
          return;
        }
        const nextRound = () => {
          const timer = setTimeout(() => {
            debug('refreshing slot caches... (triggered by "slotsRefreshInterval" option)');
            this.refreshSlotsCache(() => {
              if (this.slotsTimer === timer) {
                nextRound();
              }
            });
          }, this.options.slotsRefreshInterval);
          this.slotsTimer = timer;
        };
        nextRound();
      }
      /**
       * Change cluster instance's status
       */
      setStatus(status, arg) {
        debug("status: %s -> %s", this.status || "[empty]", status);
        this.status = status;
        process.nextTick(() => {
          this.emit(status, arg);
        });
      }
      /**
       * Called when connect() gives up because the status changed while it was
       * resolving the startup nodes. connect() has not registered its "close"
       * listeners yet, so in two cases nothing else would move the cluster out of
       * its current status:
       * - "close": the late "end" of a node removed by a previous disconnection
       *   made the pool emit "drain";
       * - "disconnecting" with an empty pool: disconnect() or quit() was called,
       *   and no node is left to emit "drain".
       */
      handleAbortedConnect() {
        if (this.status === "disconnecting" && !this.connectionPool.getNodes().length) {
          this.setStatus("close");
        }
        if (this.status === "close") {
          this.invokeReadyDelayedCallbacks(new Error("None of startup nodes is available"));
          this.handleCloseEvent();
        }
      }
      /**
       * Called when closed to check whether a reconnection should be made
       */
      handleCloseEvent(reason) {
        if (reason) {
          debug("closed because %s", reason);
        }
        let retryDelay;
        if (!this.manuallyClosing && typeof this.options.clusterRetryStrategy === "function") {
          retryDelay = this.options.clusterRetryStrategy.call(this, ++this.retryAttempts, reason);
        }
        if (typeof retryDelay === "number") {
          this.setStatus("reconnecting", retryDelay);
          this.reconnectTimeout = setTimeout(() => {
            this.reconnectTimeout = null;
            debug("Cluster is disconnected. Retrying after %dms", retryDelay);
            this.connect().catch(function(err) {
              debug("Got error %s when reconnecting. Ignoring...", err);
            });
          }, retryDelay);
        } else {
          if (this.options.shardedSubscribers) {
            this.subscriberGroupEmitter?.removeAllListeners();
          }
          this.setStatus("end");
          this.flushQueue(new Error("None of startup nodes is available"));
        }
      }
      /**
       * Flush offline queue with error.
       */
      flushQueue(error) {
        let item;
        while (item = this.offlineQueue.shift()) {
          item.command.reject(error);
        }
      }
      executeOfflineCommands() {
        if (this.offlineQueue.length) {
          debug("send %d commands in offline queue", this.offlineQueue.length);
          const offlineQueue = this.offlineQueue;
          this.resetOfflineQueue();
          let item;
          while (item = offlineQueue.shift()) {
            if (this.options.commandTimeoutIncludesOfflineQueue && typeof this.options.redisOptions?.commandTimeout === "number" && !item.stream && item.command.isSettled) {
              continue;
            }
            this.sendCommand(item.command, item.stream, item.node);
          }
        }
      }
      natMapper(nodeKey) {
        const key = typeof nodeKey === "string" ? nodeKey : `${nodeKey.host}:${nodeKey.port}`;
        let mapped = null;
        if (this.options.natMap && typeof this.options.natMap === "function") {
          mapped = this.options.natMap(key);
        } else if (this.options.natMap && typeof this.options.natMap === "object") {
          mapped = this.options.natMap[key];
        }
        if (mapped) {
          debug("NAT mapping %s -> %O", key, mapped);
          return Object.assign({}, mapped);
        }
        return typeof nodeKey === "string" ? (0, util_1.nodeKeyToRedisOptions)(nodeKey) : nodeKey;
      }
      getInfoFromNode(redis, callback) {
        if (!redis) {
          return callback(new Error("Node is disconnected"));
        }
        const duplicatedConnection = redis.duplicate({
          enableOfflineQueue: true,
          enableReadyCheck: false,
          retryStrategy: null,
          maintNotifications: "disabled",
          protocol: 2,
          replyMapping: "legacy",
          stringNumbers: false,
          connectionName: (0, util_1.getConnectionName)("refresher", this.options.redisOptions && this.options.redisOptions.connectionName)
        });
        duplicatedConnection.on("error", utils_1.noop);
        duplicatedConnection.cluster("SLOTS", (0, utils_1.timeout)((err, result) => {
          duplicatedConnection.disconnect();
          if (err) {
            debug("error encountered running CLUSTER.SLOTS: %s", err);
            return callback(err);
          }
          if (this.status === "disconnecting" || this.status === "close" || this.status === "end") {
            debug("ignore CLUSTER.SLOTS results (count: %d) since cluster status is %s", result.length, this.status);
            callback();
            return;
          }
          const nodes = [];
          debug("cluster slots result count: %d", result.length);
          for (let i = 0; i < result.length; ++i) {
            const items = result[i];
            const slotRangeStart = items[0];
            const slotRangeEnd = items[1];
            const keys = [];
            for (let j2 = 2; j2 < items.length; j2++) {
              if (!items[j2][0]) {
                continue;
              }
              const node = this.natMapper({
                host: items[j2][0],
                port: items[j2][1]
              });
              node.readOnly = j2 !== 2;
              nodes.push(node);
              keys.push(node.host + ":" + node.port);
            }
            debug("cluster slots result [%d]: slots %d~%d served by %s", i, slotRangeStart, slotRangeEnd, keys);
            for (let slot = slotRangeStart; slot <= slotRangeEnd; slot++) {
              this.slots[slot] = keys;
            }
          }
          this._groupsIds = /* @__PURE__ */ Object.create(null);
          let j = 0;
          for (let i = 0; i < 16384; i++) {
            const target = (this.slots[i] || []).join(";");
            if (!target.length) {
              this._groupsBySlot[i] = void 0;
              continue;
            }
            if (!this._groupsIds[target]) {
              this._groupsIds[target] = ++j;
            }
            this._groupsBySlot[i] = this._groupsIds[target];
          }
          this.connectionPool.reset(nodes);
          this.subscriber.selectSubscriberIfNeeded();
          if (this.options.shardedSubscribers) {
            this.shardedSubscribers.reset(this.slots, this.connectionPool.getNodes("all")).catch((err2) => {
              debug("Error while starting subscribers: %s", err2);
            });
          }
          callback();
        }, this.options.slotsRefreshTimeout));
      }
      invokeReadyDelayedCallbacks(err) {
        for (const c of this._readyDelayedCallbacks) {
          process.nextTick(c, err);
        }
        this._readyDelayedCallbacks = [];
      }
      /**
       * Check whether Cluster is able to process commands
       */
      readyCheck(callback) {
        this.cluster("INFO", (err, res) => {
          if (err) {
            return callback(err);
          }
          if (typeof res !== "string") {
            return callback();
          }
          let state;
          const lines = res.split("\r\n");
          for (let i = 0; i < lines.length; ++i) {
            const parts = lines[i].split(":");
            if (parts[0] === "cluster_state") {
              state = parts[1];
              break;
            }
          }
          if (state === "fail") {
            debug("cluster state not ok (%s)", state);
            callback(null, state);
          } else {
            callback();
          }
        });
      }
      resolveSrv(hostname) {
        return new Promise((resolve4, reject) => {
          this.options.resolveSrv(hostname, (err, records) => {
            if (err) {
              return reject(err);
            }
            const self = this, groupedRecords = (0, util_1.groupSrvRecords)(records), sortedKeys = Object.keys(groupedRecords).sort((a, b) => parseInt(a) - parseInt(b));
            function tryFirstOne(err2) {
              if (!sortedKeys.length) {
                return reject(err2);
              }
              const key = sortedKeys[0], group = groupedRecords[key], record = (0, util_1.weightSrvRecords)(group);
              if (!group.records.length) {
                sortedKeys.shift();
              }
              self.dnsLookup(record.name).then((host) => resolve4({
                host,
                port: record.port
              }), tryFirstOne);
            }
            tryFirstOne();
          });
        });
      }
      dnsLookup(hostname) {
        return new Promise((resolve4, reject) => {
          this.options.dnsLookup(hostname, (err, address) => {
            if (err) {
              debug("failed to resolve hostname %s to IP: %s", hostname, err.message);
              reject(err);
            } else {
              debug("resolved hostname %s to IP %s", hostname, address);
              resolve4(address);
            }
          });
        });
      }
      /**
       * Normalize startup nodes, and resolving hostnames to IPs.
       *
       * This process happens every time when #connect() is called since
       * #startupNodes and DNS records may chanage.
       */
      async resolveStartupNodeHostnames() {
        if (!Array.isArray(this.startupNodes) || this.startupNodes.length === 0) {
          throw new Error("`startupNodes` should contain at least one node.");
        }
        const startupNodes = (0, util_1.normalizeNodeOptions)(this.startupNodes);
        const hostnames = (0, util_1.getUniqueHostnamesFromOptions)(startupNodes);
        if (hostnames.length === 0) {
          return startupNodes;
        }
        const configs = await Promise.all(hostnames.map((this.options.useSRVRecords ? this.resolveSrv : this.dnsLookup).bind(this)));
        const hostnameToConfig = (0, utils_1.zipMap)(hostnames, configs);
        return startupNodes.map((node) => {
          const config = hostnameToConfig.get(node.host);
          if (!config) {
            return node;
          }
          if (this.options.useSRVRecords) {
            return Object.assign({}, node, config);
          }
          return Object.assign({}, node, { host: config });
        });
      }
      createScanStream(command, { key, options = {} }) {
        return new ScanStream_1.default({
          objectMode: true,
          key,
          redis: this,
          command,
          ...options
        });
      }
      createShardedSubscriberGroup() {
        this.subscriberGroupEmitter = new events_1.EventEmitter();
        this.shardedSubscribers = new ClusterSubscriberGroup_1.default(this.subscriberGroupEmitter, this.options);
        this.addSubscriberGroupListeners();
      }
      addSubscriberGroupListeners() {
        const refreshSlotsCacheCallback = (err) => {
          if (err instanceof ClusterAllFailedError_1.default) {
            this.disconnect(true);
          }
        };
        this.subscriberGroupEmitter.on("-node", (redis, nodeKey) => {
          this.emit("-node", redis, nodeKey);
        });
        this.subscriberGroupEmitter.on("subscriberLost", () => {
          this.refreshSlotsCache(refreshSlotsCacheCallback);
        });
        let connectFailedRetry = null;
        this.subscriberGroupEmitter.on("subscriberConnectFailed", ({ delay, error }) => {
          Redis_1.default.prototype.silentEmit.call(this, "error", error);
          if (connectFailedRetry) {
            return;
          }
          connectFailedRetry = setTimeout(() => {
            connectFailedRetry = null;
            this.refreshSlotsCache(refreshSlotsCacheCallback);
          }, delay);
        });
        this.subscriberGroupEmitter.on("resubscribeRetry", () => {
          this.refreshSlotsCache(refreshSlotsCacheCallback);
        });
        this.subscriberGroupEmitter.on("resubscribeError", (error) => {
          Redis_1.default.prototype.silentEmit.call(this, "error", error);
        });
        this.subscriberGroupEmitter.on("moved", () => {
          this.refreshSlotsCache(refreshSlotsCacheCallback);
        });
        this.subscriberGroupEmitter.on("-subscriber", () => {
          this.emit("-subscriber");
        });
        this.subscriberGroupEmitter.on("+subscriber", () => {
          this.emit("+subscriber");
        });
        this.subscriberGroupEmitter.on("nodeError", (error, nodeKey) => {
          this.emit("nodeError", error, nodeKey);
        });
        this.subscriberGroupEmitter.on("subscribersReady", () => {
          this.emit("subscribersReady");
        });
        for (const event of ["smessage", "smessageBuffer"]) {
          this.subscriberGroupEmitter.on(event, (arg1, arg2, arg3) => {
            this.emit(event, arg1, arg2, arg3);
          });
        }
      }
    };
    (0, applyMixin_1.default)(Cluster, events_1.EventEmitter);
    (0, transaction_1.addTransactionSupport)(Cluster.prototype);
    exports.default = Cluster;
  }
});

// node_modules/ioredis/built/SubscriptionSet.js
var require_SubscriptionSet = __commonJS({
  "node_modules/ioredis/built/SubscriptionSet.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    function channelKey(channel) {
      return (Buffer.isBuffer(channel) ? channel : Buffer.from(String(channel))).toString("latin1");
    }
    function channelName(channel) {
      return Buffer.isBuffer(channel) ? channel.toString() : String(channel);
    }
    var SubscriptionSet = class {
      constructor() {
        this.set = {
          subscribe: /* @__PURE__ */ new Map(),
          psubscribe: /* @__PURE__ */ new Map(),
          ssubscribe: /* @__PURE__ */ new Map()
        };
      }
      add(set, channel) {
        this.set[mapSet(set)].set(channelKey(channel), channelName(channel));
      }
      del(set, channel) {
        this.set[mapSet(set)].delete(channelKey(channel));
      }
      channels(set) {
        return Array.from(this.set[mapSet(set)].values());
      }
      size(set) {
        return this.set[mapSet(set)].size;
      }
      // Called once per unsubscribe acknowledgement, and the server sends one per
      // channel, so this stays O(1): counting the keys instead would make
      // unsubscribing N channels Θ(N²) work and stall the event loop.
      isEmpty() {
        return this.set.subscribe.size === 0 && this.set.psubscribe.size === 0 && this.set.ssubscribe.size === 0;
      }
    };
    exports.default = SubscriptionSet;
    function mapSet(set) {
      if (set === "unsubscribe") {
        return "subscribe";
      }
      if (set === "punsubscribe") {
        return "psubscribe";
      }
      if (set === "sunsubscribe") {
        return "ssubscribe";
      }
      return set;
    }
  }
});

// node_modules/ioredis/built/resp/verbatim-string.js
var require_verbatim_string = __commonJS({
  "node_modules/ioredis/built/resp/verbatim-string.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.VerbatimString = void 0;
    var VerbatimString = class extends String {
      constructor(format, value) {
        super(value);
        this.format = format;
      }
    };
    exports.VerbatimString = VerbatimString;
    Object.create(String.prototype).ioredisVerbatimString = true;
  }
});

// node_modules/ioredis/built/resp/errors.js
var require_errors = __commonJS({
  "node_modules/ioredis/built/resp/errors.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.BlobError = exports.SimpleError = void 0;
    var redis_errors_1 = require_redis_errors();
    var SimpleError = class extends redis_errors_1.ReplyError {
      get name() {
        return "ReplyError";
      }
    };
    exports.SimpleError = SimpleError;
    var BlobError = class extends redis_errors_1.ReplyError {
      get name() {
        return "ReplyError";
      }
    };
    exports.BlobError = BlobError;
  }
});

// node_modules/ioredis/built/resp/decoder.js
var require_decoder = __commonJS({
  "node_modules/ioredis/built/resp/decoder.js"(exports) {
    "use strict";
    var _a;
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Decoder = exports.PUSH_TYPE_MAPPING = exports.RESP_TYPES = void 0;
    var verbatim_string_1 = require_verbatim_string();
    var errors_1 = require_errors();
    exports.RESP_TYPES = {
      NULL: 95,
      // _
      BOOLEAN: 35,
      // #
      NUMBER: 58,
      // :
      BIG_NUMBER: 40,
      // (
      DOUBLE: 44,
      // ,
      SIMPLE_STRING: 43,
      // +
      BLOB_STRING: 36,
      // $
      VERBATIM_STRING: 61,
      // =
      SIMPLE_ERROR: 45,
      // -
      BLOB_ERROR: 33,
      // !
      ARRAY: 42,
      // *
      SET: 126,
      // ~
      MAP: 37,
      // %
      ATTRIBUTE: 124,
      // |
      PUSH: 62
      // >
    };
    var ASCII = {
      "\r": 13,
      "\n": 10,
      t: 116,
      "+": 43,
      "-": 45,
      "0": 48
    };
    exports.PUSH_TYPE_MAPPING = {
      [exports.RESP_TYPES.BLOB_STRING]: Buffer
    };
    function discardAttribute() {
    }
    var Decoder = class {
      #cursor = 0;
      #next;
      #pushTypeMapping;
      constructor(config) {
        this.onReply = config.onReply;
        this.onErrorReply = config.onErrorReply;
        this.onPush = config.onPush;
        this.getTypeMapping = config.getTypeMapping;
        this.#pushTypeMapping = {
          ...config.getTypeMapping(),
          ...exports.PUSH_TYPE_MAPPING
        };
      }
      reset() {
        this.#cursor = 0;
        this.#next = void 0;
      }
      write(chunk) {
        if (this.#cursor >= chunk.length) {
          this.#cursor -= chunk.length;
          return;
        }
        if (this.#next) {
          if (this.#next(chunk) || this.#cursor >= chunk.length) {
            this.#cursor -= chunk.length;
            return;
          }
        }
        do {
          const type = chunk[this.#cursor];
          if (++this.#cursor === chunk.length) {
            this.#next = this.#continueDecodeTypeValue.bind(this, type);
            break;
          }
          if (this.#decodeTypeValue(type, chunk)) {
            break;
          }
        } while (this.#cursor < chunk.length);
        this.#cursor -= chunk.length;
      }
      #continueDecodeTypeValue(type, chunk) {
        this.#next = void 0;
        return this.#decodeTypeValue(type, chunk);
      }
      #decodeTypeValue(type, chunk) {
        switch (type) {
          case exports.RESP_TYPES.NULL:
            this.onReply(this.#decodeNull());
            return false;
          case exports.RESP_TYPES.BOOLEAN:
            return this.#handleDecodedValue(this.onReply, this.#decodeBoolean(this.getTypeMapping()[exports.RESP_TYPES.BOOLEAN], chunk));
          case exports.RESP_TYPES.NUMBER:
            return this.#handleDecodedValue(this.onReply, this.#decodeNumber(this.getTypeMapping()[exports.RESP_TYPES.NUMBER], chunk));
          case exports.RESP_TYPES.BIG_NUMBER:
            return this.#handleDecodedValue(this.onReply, this.#decodeBigNumber(this.getTypeMapping()[exports.RESP_TYPES.BIG_NUMBER], chunk));
          case exports.RESP_TYPES.DOUBLE:
            return this.#handleDecodedValue(this.onReply, this.#decodeDouble(this.getTypeMapping()[exports.RESP_TYPES.DOUBLE], chunk));
          case exports.RESP_TYPES.SIMPLE_STRING:
            return this.#handleDecodedValue(this.onReply, this.#decodeSimpleString(this.getTypeMapping()[exports.RESP_TYPES.SIMPLE_STRING], chunk));
          case exports.RESP_TYPES.BLOB_STRING:
            return this.#handleDecodedValue(this.onReply, this.#decodeBlobString(this.getTypeMapping()[exports.RESP_TYPES.BLOB_STRING], chunk));
          case exports.RESP_TYPES.VERBATIM_STRING:
            return this.#handleDecodedValue(this.onReply, this.#decodeVerbatimString(this.getTypeMapping()[exports.RESP_TYPES.VERBATIM_STRING], chunk));
          case exports.RESP_TYPES.SIMPLE_ERROR:
            return this.#handleDecodedValue(this.onErrorReply, this.#decodeSimpleError(chunk));
          case exports.RESP_TYPES.BLOB_ERROR:
            return this.#handleDecodedValue(this.onErrorReply, this.#decodeBlobError(chunk));
          case exports.RESP_TYPES.ARRAY:
            return this.#handleDecodedValue(this.onReply, this.#decodeArray(this.getTypeMapping(), chunk));
          case exports.RESP_TYPES.SET:
            return this.#handleDecodedValue(this.onReply, this.#decodeSet(this.getTypeMapping(), chunk));
          case exports.RESP_TYPES.MAP:
            return this.#handleDecodedValue(this.onReply, this.#decodeMap(this.getTypeMapping(), chunk));
          // RESP3 attribute: consume and discard, then decode the reply it decorates
          case exports.RESP_TYPES.ATTRIBUTE:
            return this.#handleDecodedValue(discardAttribute, this.#decodeMap(this.getTypeMapping(), chunk));
          case exports.RESP_TYPES.PUSH:
            return this.#handleDecodedValue(this.onPush, this.#decodeArray(this.#pushTypeMapping, chunk));
          default:
            throw new Error(`Unknown RESP type ${type} "${String.fromCharCode(type)}"`);
        }
      }
      #handleDecodedValue(cb, value) {
        if (typeof value === "function") {
          this.#next = this.#continueDecodeValue.bind(this, cb, value);
          return true;
        }
        cb(value);
        return false;
      }
      #continueDecodeValue(cb, next, chunk) {
        this.#next = void 0;
        return this.#handleDecodedValue(cb, next(chunk));
      }
      #decodeNull() {
        this.#cursor += 2;
        return null;
      }
      #decodeBoolean(type, chunk) {
        const boolean = chunk[this.#cursor] === ASCII.t;
        this.#cursor += 3;
        return type === Number ? boolean ? 1 : 0 : boolean;
      }
      #decodeNumber(type, chunk) {
        if (type === String) {
          return this.#decodeSimpleString(String, chunk);
        }
        switch (chunk[this.#cursor]) {
          case ASCII["+"]:
            return this.#maybeDecodeNumberValue(false, chunk);
          case ASCII["-"]:
            return this.#maybeDecodeNumberValue(true, chunk);
          default:
            return this.#decodeNumberValue(false, this.#decodeUnsingedNumber.bind(this, 0), chunk);
        }
      }
      #maybeDecodeNumberValue(isNegative, chunk) {
        const cb = this.#decodeUnsingedNumber.bind(this, 0);
        return ++this.#cursor === chunk.length ? this.#decodeNumberValue.bind(this, isNegative, cb) : this.#decodeNumberValue(isNegative, cb, chunk);
      }
      #decodeNumberValue(isNegative, numberCb, chunk) {
        const number = numberCb(chunk);
        return typeof number === "function" ? this.#decodeNumberValue.bind(this, isNegative, number) : isNegative ? -number : number;
      }
      #decodeUnsingedNumber(number, chunk) {
        let cursor = this.#cursor;
        do {
          const byte = chunk[cursor];
          if (byte === ASCII["\r"]) {
            this.#cursor = cursor + 2;
            return number;
          }
          number = number * 10 + (byte - ASCII["0"]);
        } while (++cursor < chunk.length);
        this.#cursor = cursor;
        return this.#decodeUnsingedNumber.bind(this, number);
      }
      #decodeBigNumber(type, chunk) {
        if (type === String) {
          return this.#decodeSimpleString(String, chunk);
        }
        switch (chunk[this.#cursor]) {
          case ASCII["+"]:
            return this.#maybeDecodeBigNumberValue(false, chunk);
          case ASCII["-"]:
            return this.#maybeDecodeBigNumberValue(true, chunk);
          default:
            return this.#decodeBigNumberValue(false, this.#decodeUnsingedBigNumber.bind(this, 0n), chunk);
        }
      }
      #maybeDecodeBigNumberValue(isNegative, chunk) {
        const cb = this.#decodeUnsingedBigNumber.bind(this, 0n);
        return ++this.#cursor === chunk.length ? this.#decodeBigNumberValue.bind(this, isNegative, cb) : this.#decodeBigNumberValue(isNegative, cb, chunk);
      }
      #decodeBigNumberValue(isNegative, bigNumberCb, chunk) {
        const bigNumber = bigNumberCb(chunk);
        return typeof bigNumber === "function" ? this.#decodeBigNumberValue.bind(this, isNegative, bigNumber) : isNegative ? -bigNumber : bigNumber;
      }
      #decodeUnsingedBigNumber(bigNumber, chunk) {
        let cursor = this.#cursor;
        do {
          const byte = chunk[cursor];
          if (byte === ASCII["\r"]) {
            this.#cursor = cursor + 2;
            return bigNumber;
          }
          bigNumber = bigNumber * 10n + BigInt(byte - ASCII["0"]);
        } while (++cursor < chunk.length);
        this.#cursor = cursor;
        return this.#decodeUnsingedBigNumber.bind(this, bigNumber);
      }
      #decodeDouble(type, chunk) {
        if (type === String || type === Buffer) {
          return this.#decodeSimpleString(type, chunk);
        }
        const value = this.#decodeSimpleString(String, chunk);
        return typeof value === "function" ? this.#continueDecodeDouble.bind(this, value) : _a.#parseDouble(value);
      }
      #continueDecodeDouble(cb, chunk) {
        const value = cb(chunk);
        return typeof value === "function" ? this.#continueDecodeDouble.bind(this, value) : _a.#parseDouble(value);
      }
      static #parseDouble(value) {
        switch (value) {
          case "inf":
          case "+inf":
            return Infinity;
          case "-inf":
            return -Infinity;
          case "nan":
            return NaN;
          default:
            return Number(value);
        }
      }
      #findCRLF(chunk, cursor) {
        while (chunk[cursor] !== ASCII["\r"]) {
          if (++cursor === chunk.length) {
            this.#cursor = chunk.length;
            return -1;
          }
        }
        this.#cursor = cursor + 2;
        return cursor;
      }
      #decodeSimpleString(type, chunk) {
        const start = this.#cursor, crlfIndex = this.#findCRLF(chunk, start);
        if (crlfIndex === -1) {
          return this.#continueDecodeSimpleString.bind(this, [chunk.subarray(start)], type);
        }
        const slice = chunk.subarray(start, crlfIndex);
        return type === Buffer ? slice : slice.toString();
      }
      #continueDecodeSimpleString(chunks, type, chunk) {
        const start = this.#cursor, crlfIndex = this.#findCRLF(chunk, start);
        if (crlfIndex === -1) {
          chunks.push(chunk.subarray(start));
          return this.#continueDecodeSimpleString.bind(this, chunks, type);
        }
        chunks.push(chunk.subarray(start, crlfIndex));
        const buffer = Buffer.concat(chunks);
        return type === Buffer ? buffer : buffer.toString();
      }
      #decodeBlobString(type, chunk) {
        if (chunk[this.#cursor] === ASCII["-"]) {
          this.#cursor += 4;
          return null;
        }
        const length = this.#decodeUnsingedNumber(0, chunk);
        if (typeof length === "function") {
          return this.#continueDecodeBlobStringLength.bind(this, length, type);
        } else if (this.#cursor >= chunk.length) {
          return this.#decodeBlobStringWithLength.bind(this, length, type);
        }
        return this.#decodeBlobStringWithLength(length, type, chunk);
      }
      #continueDecodeBlobStringLength(lengthCb, type, chunk) {
        const length = lengthCb(chunk);
        if (typeof length === "function") {
          return this.#continueDecodeBlobStringLength.bind(this, length, type);
        } else if (this.#cursor >= chunk.length) {
          return this.#decodeBlobStringWithLength.bind(this, length, type);
        }
        return this.#decodeBlobStringWithLength(length, type, chunk);
      }
      #decodeStringWithLength(length, skip, type, chunk) {
        const end = this.#cursor + length;
        if (end >= chunk.length) {
          const slice2 = chunk.subarray(this.#cursor);
          this.#cursor = chunk.length;
          return this.#continueDecodeStringWithLength.bind(this, length - slice2.length, [slice2], skip, type);
        }
        const slice = chunk.subarray(this.#cursor, end);
        const value = type === Buffer ? slice : slice.toString();
        if (skip === 2 && end + 1 < chunk.length && chunk[end] === ASCII["\r"] && chunk[end + 1] === ASCII["\n"]) {
          this.#cursor = end + 2;
          return value;
        }
        return this.#decodeStringEnd(value, end, skip, chunk);
      }
      #continueDecodeStringWithLength(length, chunks, skip, type, chunk) {
        const end = this.#cursor + length;
        if (end >= chunk.length) {
          const slice = chunk.subarray(this.#cursor);
          chunks.push(slice);
          this.#cursor = chunk.length;
          return this.#continueDecodeStringWithLength.bind(this, length - slice.length, chunks, skip, type);
        }
        chunks.push(chunk.subarray(this.#cursor, end));
        const buffer = Buffer.concat(chunks);
        return this.#decodeStringEnd(type === Buffer ? buffer : buffer.toString(), end, skip, chunk);
      }
      // A length-prefixed string must be followed by \r\n. Skipping those bytes
      // blindly would hand junk to the next pending command when the server sends
      // a malformed or truncated reply, so check them (across chunks if needed).
      #decodeStringEnd(value, end, skip, chunk) {
        if (skip !== 2) {
          this.#cursor = end + skip;
          return value;
        }
        if (end + 1 < chunk.length && chunk[end] === ASCII["\r"] && chunk[end + 1] === ASCII["\n"]) {
          this.#cursor = end + 2;
          return value;
        }
        this.#cursor = end;
        return this.#decodeCRLF(value, 0, chunk);
      }
      #decodeCRLF(value, matched, chunk) {
        for (; matched < 2; matched++) {
          if (this.#cursor >= chunk.length) {
            return this.#decodeCRLF.bind(this, value, matched);
          }
          const byte = chunk[this.#cursor];
          if (byte !== (matched === 0 ? ASCII["\r"] : ASCII["\n"])) {
            throw new Error(`Expected CRLF after length-prefixed string, got byte ${byte} "${String.fromCharCode(byte)}"`);
          }
          this.#cursor++;
        }
        return value;
      }
      #decodeBlobStringWithLength(length, type, chunk) {
        return this.#decodeStringWithLength(length, 2, type, chunk);
      }
      #decodeVerbatimString(type, chunk) {
        return this.#continueDecodeVerbatimStringLength(this.#decodeUnsingedNumber.bind(this, 0), type, chunk);
      }
      #continueDecodeVerbatimStringLength(lengthCb, type, chunk) {
        const length = lengthCb(chunk);
        return typeof length === "function" ? this.#continueDecodeVerbatimStringLength.bind(this, length, type) : this.#decodeVerbatimStringWithLength(length, type, chunk);
      }
      #decodeVerbatimStringWithLength(length, type, chunk) {
        const stringLength = length - 4;
        if (type === verbatim_string_1.VerbatimString) {
          return this.#decodeVerbatimStringFormat(stringLength, chunk);
        }
        this.#cursor += 4;
        return this.#cursor >= chunk.length ? this.#decodeBlobStringWithLength.bind(this, stringLength, type) : this.#decodeBlobStringWithLength(stringLength, type, chunk);
      }
      #decodeVerbatimStringFormat(stringLength, chunk) {
        const formatCb = this.#decodeStringWithLength.bind(this, 3, 1, String);
        return this.#cursor >= chunk.length ? this.#continueDecodeVerbatimStringFormat.bind(this, stringLength, formatCb) : this.#continueDecodeVerbatimStringFormat(stringLength, formatCb, chunk);
      }
      #continueDecodeVerbatimStringFormat(stringLength, formatCb, chunk) {
        const format = formatCb(chunk);
        return typeof format === "function" ? this.#continueDecodeVerbatimStringFormat.bind(this, stringLength, format) : this.#decodeVerbatimStringWithFormat(stringLength, format, chunk);
      }
      #decodeVerbatimStringWithFormat(stringLength, format, chunk) {
        return this.#continueDecodeVerbatimStringWithFormat(format, this.#decodeBlobStringWithLength.bind(this, stringLength, String), chunk);
      }
      #continueDecodeVerbatimStringWithFormat(format, stringCb, chunk) {
        const string = stringCb(chunk);
        return typeof string === "function" ? this.#continueDecodeVerbatimStringWithFormat.bind(this, format, string) : new verbatim_string_1.VerbatimString(format, string);
      }
      #decodeSimpleError(chunk) {
        const string = this.#decodeSimpleString(String, chunk);
        return typeof string === "function" ? this.#continueDecodeSimpleError.bind(this, string) : new errors_1.SimpleError(string);
      }
      #continueDecodeSimpleError(stringCb, chunk) {
        const string = stringCb(chunk);
        return typeof string === "function" ? this.#continueDecodeSimpleError.bind(this, string) : new errors_1.SimpleError(string);
      }
      #decodeBlobError(chunk) {
        const string = this.#decodeBlobString(String, chunk);
        return typeof string === "function" ? this.#continueDecodeBlobError.bind(this, string) : new errors_1.BlobError(string);
      }
      #continueDecodeBlobError(stringCb, chunk) {
        const string = stringCb(chunk);
        return typeof string === "function" ? this.#continueDecodeBlobError.bind(this, string) : new errors_1.BlobError(string);
      }
      #decodeNestedType(typeMapping, chunk) {
        const type = chunk[this.#cursor];
        return ++this.#cursor === chunk.length ? this.#decodeNestedTypeValue.bind(this, type, typeMapping) : this.#decodeNestedTypeValue(type, typeMapping, chunk);
      }
      #decodeNestedTypeValue(type, typeMapping, chunk) {
        switch (type) {
          case exports.RESP_TYPES.NULL:
            return this.#decodeNull();
          case exports.RESP_TYPES.BOOLEAN:
            return this.#decodeBoolean(typeMapping[exports.RESP_TYPES.BOOLEAN], chunk);
          case exports.RESP_TYPES.NUMBER:
            return this.#decodeNumber(typeMapping[exports.RESP_TYPES.NUMBER], chunk);
          case exports.RESP_TYPES.BIG_NUMBER:
            return this.#decodeBigNumber(typeMapping[exports.RESP_TYPES.BIG_NUMBER], chunk);
          case exports.RESP_TYPES.DOUBLE:
            return this.#decodeDouble(typeMapping[exports.RESP_TYPES.DOUBLE], chunk);
          case exports.RESP_TYPES.SIMPLE_STRING:
            return this.#decodeSimpleString(typeMapping[exports.RESP_TYPES.SIMPLE_STRING], chunk);
          case exports.RESP_TYPES.BLOB_STRING:
            return this.#decodeBlobString(typeMapping[exports.RESP_TYPES.BLOB_STRING], chunk);
          case exports.RESP_TYPES.VERBATIM_STRING:
            return this.#decodeVerbatimString(typeMapping[exports.RESP_TYPES.VERBATIM_STRING], chunk);
          case exports.RESP_TYPES.SIMPLE_ERROR:
            return this.#decodeSimpleError(chunk);
          case exports.RESP_TYPES.BLOB_ERROR:
            return this.#decodeBlobError(chunk);
          case exports.RESP_TYPES.ARRAY:
            return this.#decodeArray(typeMapping, chunk);
          case exports.RESP_TYPES.SET:
            return this.#decodeSet(typeMapping, chunk);
          case exports.RESP_TYPES.MAP:
            return this.#decodeMap(typeMapping, chunk);
          // RESP3 attribute: the element it decorates takes its place
          case exports.RESP_TYPES.ATTRIBUTE:
            return this.#decodeAttribute(this.#decodeMap(typeMapping, chunk), this.#decodeNestedType.bind(this, typeMapping), chunk);
          default:
            throw new Error(`Unknown RESP type ${type} "${String.fromCharCode(type)}"`);
        }
      }
      // `decodeNext` has to be the decoder for the position the attribute was found in.
      #decodeAttribute(attribute, decodeNext, chunk) {
        if (typeof attribute === "function") {
          return this.#continueDecodeAttribute.bind(this, attribute, decodeNext);
        }
        return this.#cursor >= chunk.length ? decodeNext : decodeNext(chunk);
      }
      #continueDecodeAttribute(attributeCb, decodeNext, chunk) {
        return this.#decodeAttribute(attributeCb(chunk), decodeNext, chunk);
      }
      #decodeArray(typeMapping, chunk) {
        if (chunk[this.#cursor] === ASCII["-"]) {
          this.#cursor += 4;
          return null;
        }
        return this.#decodeArrayWithLength(this.#decodeUnsingedNumber(0, chunk), typeMapping, chunk);
      }
      #decodeArrayWithLength(length, typeMapping, chunk) {
        return typeof length === "function" ? this.#continueDecodeArrayLength.bind(this, length, typeMapping) : this.#decodeArrayItems(new Array(length), 0, typeMapping, chunk);
      }
      #continueDecodeArrayLength(lengthCb, typeMapping, chunk) {
        return this.#decodeArrayWithLength(lengthCb(chunk), typeMapping, chunk);
      }
      #decodeArrayItems(array, filled, typeMapping, chunk) {
        for (let i = filled; i < array.length; i++) {
          if (this.#cursor >= chunk.length) {
            return this.#decodeArrayItems.bind(this, array, i, typeMapping);
          }
          const item = this.#decodeNestedType(typeMapping, chunk);
          if (typeof item === "function") {
            return this.#continueDecodeArrayItems.bind(this, array, i, item, typeMapping);
          }
          array[i] = item;
        }
        return array;
      }
      #continueDecodeArrayItems(array, filled, itemCb, typeMapping, chunk) {
        const item = itemCb(chunk);
        if (typeof item === "function") {
          return this.#continueDecodeArrayItems.bind(this, array, filled, item, typeMapping);
        }
        array[filled++] = item;
        return this.#decodeArrayItems(array, filled, typeMapping, chunk);
      }
      #decodeSet(typeMapping, chunk) {
        const length = this.#decodeUnsingedNumber(0, chunk);
        if (typeof length === "function") {
          return this.#continueDecodeSetLength.bind(this, length, typeMapping);
        }
        return this.#decodeSetItems(length, typeMapping, chunk);
      }
      #continueDecodeSetLength(lengthCb, typeMapping, chunk) {
        const length = lengthCb(chunk);
        return typeof length === "function" ? this.#continueDecodeSetLength.bind(this, length, typeMapping) : this.#decodeSetItems(length, typeMapping, chunk);
      }
      #decodeSetItems(length, typeMapping, chunk) {
        return typeMapping[exports.RESP_TYPES.SET] === Set ? this.#decodeSetAsSet(/* @__PURE__ */ new Set(), length, typeMapping, chunk) : this.#decodeArrayItems(new Array(length), 0, typeMapping, chunk);
      }
      #decodeSetAsSet(set, remaining, typeMapping, chunk) {
        while (remaining > 0) {
          if (this.#cursor >= chunk.length) {
            return this.#decodeSetAsSet.bind(this, set, remaining, typeMapping);
          }
          const item = this.#decodeNestedType(typeMapping, chunk);
          if (typeof item === "function") {
            return this.#continueDecodeSetAsSet.bind(this, set, remaining, item, typeMapping);
          }
          set.add(item);
          --remaining;
        }
        return set;
      }
      #continueDecodeSetAsSet(set, remaining, itemCb, typeMapping, chunk) {
        const item = itemCb(chunk);
        if (typeof item === "function") {
          return this.#continueDecodeSetAsSet.bind(this, set, remaining, item, typeMapping);
        }
        set.add(item);
        return this.#decodeSetAsSet(set, remaining - 1, typeMapping, chunk);
      }
      #decodeMap(typeMapping, chunk) {
        const length = this.#decodeUnsingedNumber(0, chunk);
        if (typeof length === "function") {
          return this.#continueDecodeMapLength.bind(this, length, typeMapping);
        }
        return this.#decodeMapItems(length, typeMapping, chunk);
      }
      #continueDecodeMapLength(lengthCb, typeMapping, chunk) {
        const length = lengthCb(chunk);
        return typeof length === "function" ? this.#continueDecodeMapLength.bind(this, length, typeMapping) : this.#decodeMapItems(length, typeMapping, chunk);
      }
      #decodeMapItems(length, typeMapping, chunk) {
        switch (typeMapping[exports.RESP_TYPES.MAP]) {
          case Map:
            return this.#decodeMapAsMap(/* @__PURE__ */ new Map(), length, typeMapping, chunk);
          case Array:
            return this.#decodeArrayItems(new Array(length * 2), 0, typeMapping, chunk);
          default:
            return this.#decodeMapAsObject({}, length, typeMapping, chunk);
        }
      }
      #decodeMapAsMap(map, remaining, typeMapping, chunk) {
        while (remaining > 0) {
          if (this.#cursor >= chunk.length) {
            return this.#decodeMapAsMap.bind(this, map, remaining, typeMapping);
          }
          const key = this.#decodeMapKey(typeMapping, chunk);
          if (typeof key === "function") {
            return this.#continueDecodeMapKey.bind(this, map, remaining, key, typeMapping);
          }
          if (this.#cursor >= chunk.length) {
            return this.#continueDecodeMapValue.bind(this, map, remaining, key, this.#decodeNestedType.bind(this, typeMapping), typeMapping);
          }
          const value = this.#decodeNestedType(typeMapping, chunk);
          if (typeof value === "function") {
            return this.#continueDecodeMapValue.bind(this, map, remaining, key, value, typeMapping);
          }
          map.set(key, value);
          --remaining;
        }
        return map;
      }
      #decodeMapKey(typeMapping, chunk) {
        const type = chunk[this.#cursor];
        return ++this.#cursor === chunk.length ? this.#decodeMapKeyValue.bind(this, type, typeMapping) : this.#decodeMapKeyValue(type, typeMapping, chunk);
      }
      #decodeMapKeyValue(type, typeMapping, chunk) {
        switch (type) {
          // decode simple string map key as string (and not as buffer)
          case exports.RESP_TYPES.SIMPLE_STRING:
            return this.#decodeSimpleString(String, chunk);
          // decode blob string map key as string (and not as buffer)
          case exports.RESP_TYPES.BLOB_STRING:
            return this.#decodeBlobString(String, chunk);
          // RESP3 attribute: resume on the key path so the key is still forced to a string
          case exports.RESP_TYPES.ATTRIBUTE:
            return this.#decodeAttribute(this.#decodeMap(typeMapping, chunk), this.#decodeMapKey.bind(this, typeMapping), chunk);
          default:
            return this.#decodeNestedTypeValue(type, typeMapping, chunk);
        }
      }
      #continueDecodeMapKey(map, remaining, keyCb, typeMapping, chunk) {
        const key = keyCb(chunk);
        if (typeof key === "function") {
          return this.#continueDecodeMapKey.bind(this, map, remaining, key, typeMapping);
        }
        if (this.#cursor >= chunk.length) {
          return this.#continueDecodeMapValue.bind(this, map, remaining, key, this.#decodeNestedType.bind(this, typeMapping), typeMapping);
        }
        const value = this.#decodeNestedType(typeMapping, chunk);
        if (typeof value === "function") {
          return this.#continueDecodeMapValue.bind(this, map, remaining, key, value, typeMapping);
        }
        map.set(key, value);
        return this.#decodeMapAsMap(map, remaining - 1, typeMapping, chunk);
      }
      #continueDecodeMapValue(map, remaining, key, valueCb, typeMapping, chunk) {
        const value = valueCb(chunk);
        if (typeof value === "function") {
          return this.#continueDecodeMapValue.bind(this, map, remaining, key, value, typeMapping);
        }
        map.set(key, value);
        return this.#decodeMapAsMap(map, remaining - 1, typeMapping, chunk);
      }
      #decodeMapAsObject(object, remaining, typeMapping, chunk) {
        while (remaining > 0) {
          if (this.#cursor >= chunk.length) {
            return this.#decodeMapAsObject.bind(this, object, remaining, typeMapping);
          }
          const key = this.#decodeMapKey(typeMapping, chunk);
          if (typeof key === "function") {
            return this.#continueDecodeMapAsObjectKey.bind(this, object, remaining, key, typeMapping);
          }
          if (this.#cursor >= chunk.length) {
            return this.#continueDecodeMapAsObjectValue.bind(this, object, remaining, key, this.#decodeNestedType.bind(this, typeMapping), typeMapping);
          }
          const value = this.#decodeNestedType(typeMapping, chunk);
          if (typeof value === "function") {
            return this.#continueDecodeMapAsObjectValue.bind(this, object, remaining, key, value, typeMapping);
          }
          if (key === "__proto__" || key === "constructor") {
            Object.defineProperty(object, key, {
              value,
              configurable: true,
              enumerable: true,
              writable: true
            });
          } else {
            object[key] = value;
          }
          --remaining;
        }
        return object;
      }
      #continueDecodeMapAsObjectKey(object, remaining, keyCb, typeMapping, chunk) {
        const key = keyCb(chunk);
        if (typeof key === "function") {
          return this.#continueDecodeMapAsObjectKey.bind(this, object, remaining, key, typeMapping);
        }
        if (this.#cursor >= chunk.length) {
          return this.#continueDecodeMapAsObjectValue.bind(this, object, remaining, key, this.#decodeNestedType.bind(this, typeMapping), typeMapping);
        }
        const value = this.#decodeNestedType(typeMapping, chunk);
        if (typeof value === "function") {
          return this.#continueDecodeMapAsObjectValue.bind(this, object, remaining, key, value, typeMapping);
        }
        if (key === "__proto__" || key === "constructor") {
          Object.defineProperty(object, key, {
            value,
            configurable: true,
            enumerable: true,
            writable: true
          });
        } else {
          object[key] = value;
        }
        return this.#decodeMapAsObject(object, remaining - 1, typeMapping, chunk);
      }
      #continueDecodeMapAsObjectValue(object, remaining, key, valueCb, typeMapping, chunk) {
        const value = valueCb(chunk);
        if (typeof value === "function") {
          return this.#continueDecodeMapAsObjectValue.bind(this, object, remaining, key, value, typeMapping);
        }
        if (key === "__proto__" || key === "constructor") {
          Object.defineProperty(object, key, {
            value,
            configurable: true,
            enumerable: true,
            writable: true
          });
        } else {
          object[key] = value;
        }
        return this.#decodeMapAsObject(object, remaining - 1, typeMapping, chunk);
      }
    };
    exports.Decoder = Decoder;
    _a = Decoder;
  }
});

// node_modules/ioredis/built/maintNotifications/types.js
var require_types = __commonJS({
  "node_modules/ioredis/built/maintNotifications/types.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.MaintenanceNotificationType = void 0;
    exports.MaintenanceNotificationType = {
      MOVING: "MOVING",
      MIGRATING: "MIGRATING",
      MIGRATED: "MIGRATED",
      FAILING_OVER: "FAILING_OVER",
      FAILED_OVER: "FAILED_OVER"
    };
  }
});

// node_modules/ioredis/built/maintNotifications/parser.js
var require_parser = __commonJS({
  "node_modules/ioredis/built/maintNotifications/parser.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.parseMaintenanceNotification = void 0;
    var net_1 = __require("net");
    var utils_1 = require_utils2();
    var types_1 = require_types();
    var debug = (0, utils_1.Debug)("maintenance");
    var maintenanceNotificationTypes = new Set(Object.values(types_1.MaintenanceNotificationType));
    function parseMaintenanceNotification(push, parsedType) {
      if (!Array.isArray(push) || push.length === 0) {
        return null;
      }
      const type = parsedType ?? parseString(push[0]);
      if (!type || !isMaintenanceNotificationType(type)) {
        return null;
      }
      const notification = parseKnownNotification(type, push);
      if (!notification) {
        debug('ignore malformed maintenance push "%s"', type);
      }
      return notification;
    }
    exports.parseMaintenanceNotification = parseMaintenanceNotification;
    function parseKnownNotification(type, push) {
      const sequenceNumber = parseInteger(push[1]);
      if (sequenceNumber === null) {
        return null;
      }
      switch (type) {
        case types_1.MaintenanceNotificationType.MOVING: {
          if (push.length !== 3 && push.length !== 4) {
            return null;
          }
          const timeSeconds = parseInteger(push[2]);
          const endpoint = push.length === 3 ? null : parseMaintenanceEndpoint(push[3]);
          if (timeSeconds === null || endpoint === void 0) {
            return null;
          }
          return { type, sequenceNumber, timeSeconds, endpoint };
        }
        case types_1.MaintenanceNotificationType.MIGRATING:
        case types_1.MaintenanceNotificationType.FAILING_OVER: {
          if (push.length !== 3 && push.length !== 4) {
            return null;
          }
          const timeSeconds = parseInteger(push[2]);
          if (timeSeconds === null) {
            return null;
          }
          const shardIds = push.length === 4 ? parseShardIds(push[3]) : void 0;
          return shardIds ? { type, sequenceNumber, timeSeconds, shardIds } : { type, sequenceNumber, timeSeconds };
        }
        case types_1.MaintenanceNotificationType.MIGRATED:
        case types_1.MaintenanceNotificationType.FAILED_OVER: {
          if (push.length !== 2 && push.length !== 3) {
            return null;
          }
          const shardIds = push.length === 3 ? parseShardIds(push[2]) : void 0;
          return shardIds ? { type, sequenceNumber, shardIds } : { type, sequenceNumber };
        }
      }
    }
    function parseShardIds(value) {
      const raw = parseString(value);
      if (!raw) {
        return void 0;
      }
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.every((id) => typeof id === "string" || typeof id === "number")) {
          return parsed.map(String);
        }
      } catch {
      }
      return void 0;
    }
    function isMaintenanceNotificationType(value) {
      return maintenanceNotificationTypes.has(value);
    }
    function parseString(value) {
      if (typeof value === "string") {
        return value;
      }
      if (Buffer.isBuffer(value)) {
        return value.toString();
      }
      return null;
    }
    function parseInteger(value) {
      let parsed;
      if (typeof value === "number") {
        parsed = value;
      } else {
        const stringValue = parseString(value);
        if (!stringValue || !/^-?\d+$/.test(stringValue)) {
          return null;
        }
        parsed = Number(stringValue);
      }
      if (!Number.isSafeInteger(parsed) || parsed < 0) {
        return null;
      }
      return parsed;
    }
    function parseMaintenanceEndpoint(value) {
      if (value === null) {
        return null;
      }
      const endpoint = parseString(value);
      if (!endpoint) {
        return void 0;
      }
      if (endpoint.startsWith("[")) {
        const match = /^\[([^\]]+)\]:(\d+)$/.exec(endpoint);
        if (!match || (0, net_1.isIP)(match[1]) !== 6) {
          return void 0;
        }
        const port2 = parsePort(match[2]);
        return port2 === null ? void 0 : { host: match[1], port: port2 };
      }
      const separator = endpoint.lastIndexOf(":");
      if (separator <= 0 || separator === endpoint.length - 1) {
        return void 0;
      }
      const host = endpoint.slice(0, separator);
      const port = parsePort(endpoint.slice(separator + 1));
      if (port === null || !isValidHost(host)) {
        return void 0;
      }
      return { host, port };
    }
    function parsePort(value) {
      if (!/^\d+$/.test(value)) {
        return null;
      }
      const port = Number(value);
      return Number.isInteger(port) && port >= 1 && port <= 65535 ? port : null;
    }
    function isValidHost(host) {
      if ((0, net_1.isIP)(host) !== 0) {
        return true;
      }
      if (/^[\d.]+$/.test(host)) {
        return false;
      }
      if (host.length > 253 || host.endsWith(".")) {
        return false;
      }
      return host.split(".").every((label) => label.length > 0 && label.length <= 63 && /^[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?$/.test(label));
    }
  }
});

// node_modules/ioredis/built/maintNotifications/index.js
var require_maintNotifications = __commonJS({
  "node_modules/ioredis/built/maintNotifications/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getMaintNotificationsHandshakeCommand = exports.resolveMaintEndpointType = exports.isPrivateAddress = exports.MaintenanceNotificationType = exports.parseMaintenanceNotification = void 0;
    var net_1 = __require("net");
    var utils_1 = require_utils2();
    var parser_1 = require_parser();
    Object.defineProperty(exports, "parseMaintenanceNotification", { enumerable: true, get: function() {
      return parser_1.parseMaintenanceNotification;
    } });
    var types_1 = require_types();
    Object.defineProperty(exports, "MaintenanceNotificationType", { enumerable: true, get: function() {
      return types_1.MaintenanceNotificationType;
    } });
    function isPrivateIPv4(address) {
      const octets = address.split(".").map(Number);
      return octets[0] === 10 || octets[0] === 127 || octets[0] === 169 && octets[1] === 254 || octets[0] === 172 && octets[1] >= 16 && octets[1] <= 31 || octets[0] === 192 && octets[1] === 168 || octets[0] === 100 && octets[1] >= 64 && octets[1] <= 127;
    }
    function isPrivateAddress(address) {
      const normalized = address.toLowerCase();
      const mappedIPv4Prefix = "::ffff:";
      if (normalized.startsWith(mappedIPv4Prefix)) {
        const mappedAddress = normalized.slice(mappedIPv4Prefix.length);
        if ((0, net_1.isIP)(mappedAddress) === 4) {
          return isPrivateIPv4(mappedAddress);
        }
      }
      const version = (0, net_1.isIP)(normalized);
      if (version === 4) {
        return isPrivateIPv4(normalized);
      }
      if (version === 6) {
        return normalized === "::1" || normalized.startsWith("fc") || normalized.startsWith("fd") || normalized.startsWith("fe80:");
      }
      return false;
    }
    exports.isPrivateAddress = isPrivateAddress;
    function resolveMaintEndpointType(endpointType, address, tlsEnabled) {
      if (endpointType !== "auto") {
        return endpointType;
      }
      const internal = address ? isPrivateAddress(address) : false;
      if (tlsEnabled) {
        return internal ? "internal-fqdn" : "external-fqdn";
      }
      return internal ? "internal-ip" : "external-ip";
    }
    exports.resolveMaintEndpointType = resolveMaintEndpointType;
    function getMaintNotificationsHandshakeCommand(redis) {
      if (redis.options.maintNotifications === "disabled") {
        return null;
      }
      if (redis.condition.protocol !== 3) {
        return null;
      }
      let address = redis.stream?.remoteAddress;
      if (!address && (0, net_1.isIP)(redis.options.host)) {
        address = redis.options.host;
      }
      const endpointType = resolveMaintEndpointType(redis.options.maintEndpointType, address, Boolean(redis.options.tls));
      return {
        kind: "maint_notifications",
        send: () => redis.client("MAINT_NOTIFICATIONS", "ON", "moving-endpoint-type", endpointType),
        errorHandler: redis.options.maintNotifications === "auto" ? utils_1.noop : void 0
      };
    }
    exports.getMaintNotificationsHandshakeCommand = getMaintNotificationsHandshakeCommand;
  }
});

// node_modules/ioredis/built/utils/diagnostics.js
var require_diagnostics = __commonJS({
  "node_modules/ioredis/built/utils/diagnostics.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.createDiagnosticChannel = void 0;
    var diagnosticsChannel = (() => {
      try {
        return "getBuiltinModule" in process ? process.getBuiltinModule("node:diagnostics_channel") : __require("node:diagnostics_channel");
      } catch {
        return void 0;
      }
    })();
    var noopChannel = {
      hasSubscribers: false,
      publish() {
      }
    };
    function createDiagnosticChannel(name) {
      return diagnosticsChannel?.channel(name) ?? noopChannel;
    }
    exports.createDiagnosticChannel = createDiagnosticChannel;
  }
});

// node_modules/ioredis/built/DataHandler.js
var require_DataHandler = __commonJS({
  "node_modules/ioredis/built/DataHandler.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.COMMAND_QUEUE_DRAINED = void 0;
    var Command_1 = require_Command();
    var utils_1 = require_utils2();
    var SubscriptionSet_1 = require_SubscriptionSet();
    var decoder_1 = require_decoder();
    var maintNotifications_1 = require_maintNotifications();
    var diagnostics_1 = require_diagnostics();
    var debug = (0, utils_1.Debug)("dataHandler");
    exports.COMMAND_QUEUE_DRAINED = /* @__PURE__ */ Symbol("ioredis:commandQueueDrained");
    var maintenanceChannel = (0, diagnostics_1.createDiagnosticChannel)("ioredis:maintenance");
    var DataHandler = class {
      constructor(redis, parserOptions) {
        this.redis = redis;
        const typeMapping = getParserTypeMapping(parserOptions);
        const decoder = new decoder_1.Decoder({
          getTypeMapping: () => typeMapping,
          onReply: (reply2) => {
            this.dispatch(() => this.returnReply(reply2));
          },
          onErrorReply: (err) => {
            this.dispatch(() => this.returnError(err));
          },
          onPush: (reply2) => {
            this.dispatch(() => this.returnPush(reply2));
          }
        });
        this.onData = (data) => {
          try {
            decoder.write(data);
          } catch (err) {
            this.returnFatalError(err);
          }
        };
        this.rebind(redis, parserOptions.onMaintenanceNotification);
      }
      /**
       * Attaches to a new owner after the previous stream listeners were removed.
       * Keep the decoder and its callbacks intact: an unfinished frame may have
       * captured a callback that must dispatch through this handler's new owner.
       */
      rebind(redis, onMaintenanceNotification) {
        this.redis = redis;
        this.onMaintenanceNotification = onMaintenanceNotification;
        redis.stream.prependListener("data", this.onData);
        redis.stream.resume();
      }
      // Rethrows user listener/transformer exceptions asynchronously so they
      // surface as uncaught exceptions (as with redis-parser in v5) instead of
      // unwinding the decoder mid-parse and tearing down the connection as a
      // fatal protocol error.
      dispatch(fn) {
        try {
          fn();
        } catch (err) {
          process.nextTick(() => {
            throw err;
          });
        }
      }
      returnFatalError(err) {
        err.message += ". Please report this.";
        this.redis.recoverFromFatalError(err, err, { offlineQueue: false });
      }
      returnError(err) {
        const item = this.shiftCommand(err);
        if (!item) {
          return;
        }
        err.command = {
          name: item.command.name,
          args: Command_1.default.redactSensitiveArgs(item.command.name, item.command.args)
        };
        const isMovedSsubscribe = item.command.name === "ssubscribe" && err.message.startsWith("MOVED ");
        if (isMovedSsubscribe) {
          this.redis.emit("moved");
        }
        this.redis.handleReconnection(err, item);
      }
      returnReply(reply2) {
        if (this.handleMonitorReply(reply2)) {
          return;
        }
        if (this.redis.condition.protocol !== 3 && this.handleSubscriberReply(reply2)) {
          return;
        }
        const item = this.shiftCommand(reply2);
        if (!item) {
          return;
        }
        if (Command_1.default.checkFlag("ENTER_SUBSCRIBER_MODE", item.command.name)) {
          this.redis.condition.subscriber = new SubscriptionSet_1.default();
          this.redis.condition.subscriber.add(item.command.name, reply2[1]);
          if (!fillSubCommand(item.command, reply2[2])) {
            this.redis.commandQueue.unshift(item);
          }
        } else if (Command_1.default.checkFlag("EXIT_SUBSCRIBER_MODE", item.command.name)) {
          if (!fillUnsubCommand(item.command, reply2[2])) {
            this.redis.commandQueue.unshift(item);
          }
        } else {
          if (item.command.name === "monitor" && this.redis.mode === "monitor") {
            this.redis.status = "monitoring";
          }
          item.command.resolve(reply2);
        }
      }
      returnPush(reply2) {
        if (!Array.isArray(reply2) || reply2.length === 0) {
          return;
        }
        const replyTypeValue = reply2[0];
        const replyType = typeof replyTypeValue === "string" || Buffer.isBuffer(replyTypeValue) ? replyTypeValue.toString() : null;
        if (!replyType) {
          return;
        }
        const maintenanceNotification = (0, maintNotifications_1.parseMaintenanceNotification)(reply2, replyType);
        if (maintenanceNotification) {
          this.handleMaintenanceNotification(maintenanceNotification);
          return;
        }
        debug('receive push "%s"', replyType);
        switch (replyType) {
          case "message":
          case "pmessage":
          case "smessage":
            this.handleSubscriberReply(reply2);
            break;
          case "ssubscribe":
          case "subscribe":
          case "psubscribe": {
            if (!this.redis.condition.subscriber) {
              this.redis.condition.subscriber = new SubscriptionSet_1.default();
            }
            const channel = reply2[1];
            this.redis.condition.subscriber.add(replyType, channel);
            const item = this.shiftCommand(reply2);
            if (!item) {
              return;
            }
            if (!fillSubCommand(item.command, reply2[2])) {
              this.redis.commandQueue.unshift(item);
            }
            break;
          }
          case "sunsubscribe":
          case "unsubscribe":
          case "punsubscribe": {
            const count = reply2[2];
            if (this.redis.condition.subscriber) {
              const channel = reply2[1] == null ? null : reply2[1];
              if (channel !== null) {
                this.redis.condition.subscriber.del(replyType, channel);
              }
              leaveSubscriberModeIfDone(this.redis.condition, count);
            }
            if (this.handleUnsolicitedUnsubscribe(replyType)) {
              return;
            }
            const item = this.shiftCommand(reply2);
            if (!item) {
              return;
            }
            if (!fillUnsubCommand(item.command, count, this.redis.condition)) {
              this.redis.commandQueue.unshift(item);
            }
            break;
          }
        }
      }
      handleMaintenanceNotification(notification) {
        maintenanceChannel.publish(notification);
        const handler = this.onMaintenanceNotification;
        if (!handler) {
          return;
        }
        try {
          void Promise.resolve(handler(notification)).catch((err) => {
            this.reportMaintenanceError(err);
          });
        } catch (err) {
          this.reportMaintenanceError(err);
        }
      }
      reportMaintenanceError(err) {
        this.dispatch(() => this.redis.silentEmit("error", (0, utils_1.toError)(err)));
      }
      // Cluster sends unsolicited `sunsubscribe` pushes on slot migration; those
      // answer no queued command, so shifting the queue head would resolve an
      // unrelated in-flight command. Detected via a non-matching queue head, and
      // `sunsubscribe` reuses the ssubscribe-MOVED recovery path.
      handleUnsolicitedUnsubscribe(replyType) {
        const head = this.redis.commandQueue.peekFront();
        if (head && head.command.name.toLowerCase() === replyType) {
          return false;
        }
        if (replyType === "sunsubscribe") {
          this.redis.emit("moved");
        }
        return true;
      }
      handleSubscriberReply(reply2) {
        if (!this.redis.condition.subscriber) {
          return false;
        }
        const replyType = Array.isArray(reply2) ? reply2[0].toString() : null;
        debug('receive reply "%s" in subscriber mode', replyType);
        switch (replyType) {
          case "message":
            if (this.redis.listeners("message").length > 0) {
              this.redis.emit("message", reply2[1].toString(), reply2[2] ? reply2[2].toString() : "");
            }
            this.redis.emit("messageBuffer", reply2[1], reply2[2]);
            break;
          case "pmessage": {
            const pattern = reply2[1].toString();
            if (this.redis.listeners("pmessage").length > 0) {
              this.redis.emit("pmessage", pattern, reply2[2].toString(), reply2[3].toString());
            }
            this.redis.emit("pmessageBuffer", pattern, reply2[2], reply2[3]);
            break;
          }
          case "smessage": {
            if (this.redis.listeners("smessage").length > 0) {
              this.redis.emit("smessage", reply2[1].toString(), reply2[2] ? reply2[2].toString() : "");
            }
            this.redis.emit("smessageBuffer", reply2[1], reply2[2]);
            break;
          }
          case "ssubscribe":
          case "subscribe":
          case "psubscribe": {
            const channel = reply2[1];
            this.redis.condition.subscriber.add(replyType, channel);
            const item = this.shiftCommand(reply2);
            if (!item) {
              return;
            }
            if (!fillSubCommand(item.command, reply2[2])) {
              this.redis.commandQueue.unshift(item);
            }
            break;
          }
          case "sunsubscribe":
          case "unsubscribe":
          case "punsubscribe": {
            const channel = reply2[1] == null ? null : reply2[1];
            if (channel !== null) {
              this.redis.condition.subscriber.del(replyType, channel);
            }
            const count = reply2[2];
            leaveSubscriberModeIfDone(this.redis.condition, count);
            if (this.handleUnsolicitedUnsubscribe(replyType)) {
              break;
            }
            const item = this.shiftCommand(reply2);
            if (!item) {
              return;
            }
            if (!fillUnsubCommand(item.command, count, this.redis.condition)) {
              this.redis.commandQueue.unshift(item);
            }
            break;
          }
          default: {
            const item = this.shiftCommand(reply2);
            if (!item) {
              return;
            }
            item.command.resolve(reply2);
          }
        }
        return true;
      }
      handleMonitorReply(reply2) {
        if (this.redis.status !== "monitoring") {
          return false;
        }
        const replyStr = reply2.toString();
        if (replyStr === "OK") {
          return false;
        }
        const len = replyStr.indexOf(" ");
        const timestamp = replyStr.slice(0, len);
        const argIndex = replyStr.indexOf('"');
        const args = replyStr.slice(argIndex + 1, -1).split('" "').map((elem) => elem.replace(/\\"/g, '"'));
        const dbAndSource = replyStr.slice(len + 2, argIndex - 2).split(" ");
        this.redis.emit("monitor", timestamp, args, dbAndSource[1], dbAndSource[0]);
        return true;
      }
      shiftCommand(reply2) {
        const item = this.redis.commandQueue.shift();
        if (!item) {
          const message = "Command queue state error. If you can reproduce this, please report it.";
          const error = new Error(message + (reply2 instanceof Error ? ` Last error: ${reply2.message}` : ` Last reply: ${reply2.toString()}`));
          this.redis.emit("error", error);
          return null;
        }
        if (this.redis.commandQueue.length === 0 && this.redis.listenerCount(exports.COMMAND_QUEUE_DRAINED) > 0) {
          process.nextTick(() => {
            if (this.redis.commandQueue.length === 0) {
              this.redis.emit(exports.COMMAND_QUEUE_DRAINED);
            }
          });
        }
        return item;
      }
    };
    exports.default = DataHandler;
    function leaveSubscriberModeIfDone(condition, count) {
      const remaining = Number(count);
      const subscriber = condition.subscriber;
      if (subscriber.isEmpty() && !(remaining > 0)) {
        condition.subscriber = false;
      }
    }
    var legacyTypeMapping = {
      [decoder_1.RESP_TYPES.SIMPLE_STRING]: Buffer,
      [decoder_1.RESP_TYPES.BLOB_STRING]: Buffer,
      [decoder_1.RESP_TYPES.VERBATIM_STRING]: Buffer,
      [decoder_1.RESP_TYPES.BIG_NUMBER]: String,
      // RESP2 represented doubles as bulk strings and booleans as `1`/`0`
      // integers. Decode doubles to Buffer (like blob strings, so `replyEncoding`
      // still chooses string-vs-buffer per command) and booleans to numbers, so
      // RESP3 replies match the classic RESP2 shape.
      [decoder_1.RESP_TYPES.DOUBLE]: Buffer,
      [decoder_1.RESP_TYPES.BOOLEAN]: Number,
      [decoder_1.RESP_TYPES.MAP]: Array,
      [decoder_1.RESP_TYPES.SET]: Array
    };
    var resp3TypeMapping = {
      [decoder_1.RESP_TYPES.SIMPLE_STRING]: Buffer,
      [decoder_1.RESP_TYPES.BLOB_STRING]: Buffer,
      [decoder_1.RESP_TYPES.VERBATIM_STRING]: Buffer,
      [decoder_1.RESP_TYPES.BIG_NUMBER]: String,
      [decoder_1.RESP_TYPES.SET]: Array
    };
    function getParserTypeMapping(parserOptions) {
      const base = parserOptions.replyMapping === "resp3" ? resp3TypeMapping : legacyTypeMapping;
      return parserOptions.stringNumbers ? { ...base, [decoder_1.RESP_TYPES.NUMBER]: String, [decoder_1.RESP_TYPES.DOUBLE]: String } : base;
    }
    var remainingRepliesMap = /* @__PURE__ */ new WeakMap();
    function fillSubCommand(command, count) {
      let remainingReplies = remainingRepliesMap.has(command) ? remainingRepliesMap.get(command) : command.args.length;
      remainingReplies -= 1;
      if (remainingReplies <= 0) {
        command.resolve(count);
        remainingRepliesMap.delete(command);
        return true;
      }
      remainingRepliesMap.set(command, remainingReplies);
      return false;
    }
    function fillUnsubCommand(command, count, condition) {
      let remainingReplies = remainingRepliesMap.has(command) ? remainingRepliesMap.get(command) : command.args.length;
      if (remainingReplies === 0) {
        const subscriber = condition?.subscriber;
        if (Number(count) === 0 || subscriber && subscriber.size(command.name.toLowerCase()) === 0) {
          remainingRepliesMap.delete(command);
          command.resolve(count);
          return true;
        }
        return false;
      }
      remainingReplies -= 1;
      if (remainingReplies <= 0) {
        command.resolve(count);
        return true;
      }
      remainingRepliesMap.set(command, remainingReplies);
      return false;
    }
  }
});

// node_modules/ioredis/built/connectors/AbstractConnector.js
var require_AbstractConnector = __commonJS({
  "node_modules/ioredis/built/connectors/AbstractConnector.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var utils_1 = require_utils2();
    var debug = (0, utils_1.Debug)("AbstractConnector");
    var AbstractConnector = class {
      constructor(disconnectTimeout) {
        this.connecting = false;
        this.disconnectTimeout = disconnectTimeout;
      }
      check(info) {
        return true;
      }
      disconnect() {
        this.connecting = false;
        if (this.stream) {
          const stream = this.stream;
          const timeout = setTimeout(() => {
            debug("stream %s:%s still open, destroying it", stream.remoteAddress, stream.remotePort);
            stream.destroy();
          }, this.disconnectTimeout);
          stream.on("close", () => clearTimeout(timeout));
          stream.end();
        }
      }
    };
    exports.default = AbstractConnector;
  }
});

// node_modules/ioredis/built/connectors/StandaloneConnector.js
var require_StandaloneConnector = __commonJS({
  "node_modules/ioredis/built/connectors/StandaloneConnector.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var net_1 = __require("net");
    var tls_1 = __require("tls");
    var utils_1 = require_utils2();
    var AbstractConnector_1 = require_AbstractConnector();
    var StandaloneConnector = class extends AbstractConnector_1.default {
      constructor(options) {
        super(options.disconnectTimeout);
        this.options = options;
      }
      connect(_) {
        const { options } = this;
        this.connecting = true;
        let connectionOptions;
        if ("path" in options && options.path) {
          connectionOptions = {
            path: options.path
          };
        } else {
          connectionOptions = {};
          if ("port" in options && options.port != null) {
            connectionOptions.port = options.port;
          }
          if ("host" in options && options.host != null) {
            connectionOptions.host = options.host;
          }
          if ("family" in options && options.family != null) {
            connectionOptions.family = options.family;
          }
        }
        if (options.tls) {
          Object.assign(connectionOptions, options.tls);
        }
        return new Promise((resolve4, reject) => {
          process.nextTick(() => {
            if (!this.connecting) {
              reject(new Error(utils_1.CONNECTION_CLOSED_ERROR_MSG));
              return;
            }
            try {
              if (options.tls) {
                this.stream = (0, tls_1.connect)(connectionOptions);
              } else {
                this.stream = (0, net_1.createConnection)(connectionOptions);
              }
            } catch (err) {
              reject(err);
              return;
            }
            this.stream.once("error", (err) => {
              this.firstError = err;
            });
            resolve4(this.stream);
          });
        });
      }
    };
    exports.default = StandaloneConnector;
  }
});

// node_modules/ioredis/built/connectors/SentinelConnector/SentinelIterator.js
var require_SentinelIterator = __commonJS({
  "node_modules/ioredis/built/connectors/SentinelConnector/SentinelIterator.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    function isSentinelEql(a, b) {
      return (a.host || "127.0.0.1") === (b.host || "127.0.0.1") && (a.port || 26379) === (b.port || 26379);
    }
    var SentinelIterator = class _SentinelIterator {
      constructor(sentinels) {
        this.cursor = 0;
        this.sentinels = sentinels.slice(0);
      }
      next() {
        const done = this.cursor >= this.sentinels.length;
        return { done, value: done ? void 0 : this.sentinels[this.cursor++] };
      }
      clone() {
        const iterator = new _SentinelIterator(this.sentinels);
        iterator.cursor = this.cursor;
        return iterator;
      }
      rotateToCursor() {
        if (this.cursor > 0 && this.cursor < this.sentinels.length) {
          this.sentinels.unshift(...this.sentinels.splice(this.cursor));
        }
        this.cursor = 0;
      }
      reset(moveCurrentEndpointToFirst) {
        if (moveCurrentEndpointToFirst && this.sentinels.length > 1 && this.cursor !== 1) {
          this.sentinels.unshift(...this.sentinels.splice(this.cursor - 1));
        }
        this.cursor = 0;
      }
      add(sentinel) {
        for (let i = 0; i < this.sentinels.length; i++) {
          if (isSentinelEql(sentinel, this.sentinels[i])) {
            return false;
          }
        }
        this.sentinels.push(sentinel);
        return true;
      }
      toString() {
        return `${JSON.stringify(this.sentinels)} @${this.cursor}`;
      }
    };
    exports.default = SentinelIterator;
  }
});

// node_modules/ioredis/built/connectors/SentinelConnector/FailoverDetector.js
var require_FailoverDetector = __commonJS({
  "node_modules/ioredis/built/connectors/SentinelConnector/FailoverDetector.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.FailoverDetector = void 0;
    var utils_1 = require_utils2();
    var debug = (0, utils_1.Debug)("FailoverDetector");
    var CHANNEL_NAME = "+switch-master";
    var FailoverDetector = class {
      // sentinels can't be used for regular commands after this
      constructor(connector, sentinels, masterName) {
        this.isDisconnected = false;
        this.isCleanedUp = false;
        this.connector = connector;
        this.sentinels = sentinels;
        this.masterName = masterName;
      }
      cleanup() {
        if (this.isCleanedUp) {
          return;
        }
        this.isCleanedUp = true;
        this.isDisconnected = true;
        for (const sentinel of this.sentinels) {
          sentinel.client.disconnect();
        }
      }
      async subscribe() {
        debug("Starting FailoverDetector");
        const promises = [];
        for (const sentinel of this.sentinels) {
          const promise = sentinel.client.subscribe(CHANNEL_NAME).catch((err) => {
            debug("Failed to subscribe to failover messages on sentinel %s:%s (%s)", sentinel.address.host || "127.0.0.1", sentinel.address.port || 26739, err.message);
          });
          promises.push(promise);
          sentinel.client.on("message", (channel, message) => {
            if (!this.isDisconnected && channel === CHANNEL_NAME && // "<master-name> <old-ip> <old-port> <new-ip> <new-port>", and a
            // master name may contain spaces
            message.split(" ").slice(0, -4).join(" ") === this.masterName) {
              this.disconnect();
            }
          });
        }
        await Promise.all(promises);
      }
      disconnect() {
        this.isDisconnected = true;
        debug("Failover detected, disconnecting");
        this.connector.disconnect();
      }
    };
    exports.FailoverDetector = FailoverDetector;
  }
});

// node_modules/ioredis/built/connectors/SentinelConnector/index.js
var require_SentinelConnector = __commonJS({
  "node_modules/ioredis/built/connectors/SentinelConnector/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SentinelIterator = void 0;
    var net_1 = __require("net");
    var utils_1 = require_utils2();
    var tls_1 = __require("tls");
    var SentinelIterator_1 = require_SentinelIterator();
    exports.SentinelIterator = SentinelIterator_1.default;
    var AbstractConnector_1 = require_AbstractConnector();
    var Redis_1 = require_Redis();
    var FailoverDetector_1 = require_FailoverDetector();
    var debug = (0, utils_1.Debug)("SentinelConnector");
    var SentinelConnector = class extends AbstractConnector_1.default {
      constructor(options) {
        super(options.disconnectTimeout);
        this.options = options;
        this.emitter = null;
        this.failoverDetector = null;
        if (!this.options.sentinels.length) {
          throw new Error("Requires at least one sentinel to connect to.");
        }
        if (!this.options.name) {
          throw new Error("Requires the name of master.");
        }
        this.sentinelIterator = new SentinelIterator_1.default(this.options.sentinels);
      }
      check(info) {
        const expectedRole = this.options.role === "slave-master" ? this.resolvedRole : this.options.role;
        const roleMatches = !info.role || expectedRole === info.role;
        if (!roleMatches) {
          debug("role invalid, expected %s, but got %s", expectedRole, info.role);
        }
        return roleMatches;
      }
      disconnect() {
        super.disconnect();
        if (this.failoverDetector) {
          this.failoverDetector.cleanup();
        }
      }
      connect(eventEmitter) {
        this.connecting = true;
        this.retryAttempts = 0;
        this.sentinelIterator.rotateToCursor();
        let lastError;
        let masterFallback = false;
        const noEligibleSlaveSentinels = /* @__PURE__ */ new Set();
        const connectToNext = async () => {
          const endpoint = this.sentinelIterator.next();
          if (endpoint.done) {
            this.sentinelIterator.reset(false);
            if (this.options.role === "slave-master" && !masterFallback && noEligibleSlaveSentinels.size > 0) {
              masterFallback = true;
              return null;
            }
            masterFallback = false;
            noEligibleSlaveSentinels.clear();
            const retryDelay = typeof this.options.sentinelRetryStrategy === "function" ? this.options.sentinelRetryStrategy(++this.retryAttempts) : null;
            let errorMsg = typeof retryDelay !== "number" ? "All sentinels are unreachable and retry is disabled." : `All sentinels are unreachable. Retrying from scratch after ${retryDelay}ms.`;
            if (lastError) {
              errorMsg += ` Last error: ${lastError.message}`;
            }
            debug(errorMsg);
            const error = new Error(errorMsg);
            if (typeof retryDelay === "number") {
              eventEmitter("error", error);
              await new Promise((resolve4) => setTimeout(resolve4, retryDelay));
              return null;
            } else {
              throw error;
            }
          }
          if (masterFallback && !noEligibleSlaveSentinels.has(endpoint.value)) {
            return null;
          }
          let resolved = null;
          let err = null;
          try {
            resolved = await this.resolve(endpoint.value, masterFallback);
          } catch (error) {
            err = error;
          }
          if (!this.connecting) {
            throw new Error(utils_1.CONNECTION_CLOSED_ERROR_MSG);
          }
          if (!resolved && !err && this.options.role === "slave-master" && !masterFallback) {
            noEligibleSlaveSentinels.add(endpoint.value);
            return null;
          }
          const endpointAddress = endpoint.value.host + ":" + endpoint.value.port;
          if (resolved) {
            const { address, role } = resolved;
            debug("resolved: %s:%s from sentinel %s (role: %s)", address.host, address.port, endpointAddress, role);
            if (this.options.enableTLSForSentinelMode && this.options.tls) {
              Object.assign(address, this.options.tls);
              this.stream = (0, tls_1.connect)(address);
              this.stream.once("secureConnect", this.initFailoverDetector.bind(this));
            } else {
              this.stream = (0, net_1.createConnection)(address);
              this.stream.once("connect", this.initFailoverDetector.bind(this));
            }
            this.resolvedRole = role;
            this.stream.once("error", (err2) => {
              this.firstError = err2;
            });
            return this.stream;
          } else {
            const errorMsg = err ? "failed to connect to sentinel " + endpointAddress + " because " + err.message : "connected to sentinel " + endpointAddress + " successfully, but got an invalid reply: " + resolved;
            debug(errorMsg);
            eventEmitter("sentinelError", new Error(errorMsg));
            if (err) {
              lastError = err;
            }
            return null;
          }
        };
        return (async () => {
          for (; ; ) {
            const stream = await connectToNext();
            if (stream) {
              return stream;
            }
          }
        })();
      }
      async updateSentinels(client) {
        if (!this.options.updateSentinels) {
          return;
        }
        const result = await client.sentinel("sentinels", this.options.name);
        if (!Array.isArray(result)) {
          return;
        }
        result.map(utils_1.packObject).forEach((sentinel) => {
          const flags = sentinel.flags ? sentinel.flags.split(",") : [];
          if (flags.indexOf("disconnected") === -1 && sentinel.ip && sentinel.port) {
            const endpoint = this.sentinelNatResolve(addressResponseToAddress(sentinel));
            if (this.sentinelIterator.add(endpoint)) {
              debug("adding sentinel %s:%s", endpoint.host, endpoint.port);
            }
          }
        });
        debug("Updated internal sentinels: %s", this.sentinelIterator);
      }
      async resolveMaster(client) {
        const result = await client.sentinel("get-master-addr-by-name", this.options.name);
        await this.updateSentinels(client);
        return this.sentinelNatResolve(Array.isArray(result) ? { host: result[0], port: Number(result[1]) } : null);
      }
      async resolveSlave(client) {
        const result = await client.sentinel("slaves", this.options.name);
        if (!Array.isArray(result)) {
          if (this.options.role === "slave-master") {
            throw new Error("Invalid Sentinel reply when resolving slaves");
          }
          return null;
        }
        const availableSlaves = result.map(utils_1.packObject).filter((slave) => slave.flags && !slave.flags.match(/(disconnected|s_down|o_down)/));
        return this.sentinelNatResolve(selectPreferredSentinel(availableSlaves, this.options.preferredSlaves));
      }
      sentinelNatResolve(item) {
        if (!item || !this.options.natMap)
          return item;
        const key = `${item.host}:${item.port}`;
        let result = item;
        if (typeof this.options.natMap === "function") {
          result = this.options.natMap(key) || item;
        } else if (typeof this.options.natMap === "object") {
          result = this.options.natMap[key] || item;
        }
        return result;
      }
      connectToSentinel(endpoint, options) {
        const redis = new Redis_1.default({
          port: endpoint.port || 26379,
          host: endpoint.host,
          username: this.options.sentinelUsername || null,
          password: this.options.sentinelPassword || null,
          family: endpoint.family || ("path" in this.options && this.options.path ? void 0 : this.options.family),
          tls: this.options.sentinelTLS,
          retryStrategy: null,
          enableReadyCheck: false,
          protocol: this.options.protocol,
          replyMapping: "legacy",
          connectTimeout: this.options.connectTimeout,
          commandTimeout: this.options.sentinelCommandTimeout,
          ...options
        });
        return redis;
      }
      async resolve(endpoint, masterFallback) {
        const client = this.connectToSentinel(endpoint);
        client.on("error", noop);
        try {
          if (this.options.role === "slave" || this.options.role === "slave-master" && !masterFallback) {
            const address2 = await this.resolveSlave(client);
            return address2 ? { address: address2, role: "slave" } : null;
          }
          const address = await this.resolveMaster(client);
          return address ? { address, role: "master" } : null;
        } finally {
          client.disconnect();
        }
      }
      async initFailoverDetector() {
        if (!this.options.failoverDetector) {
          return;
        }
        const sentinelIterator = this.sentinelIterator.clone();
        sentinelIterator.reset(true);
        const sentinels = [];
        while (sentinels.length < this.options.sentinelMaxConnections) {
          const { done, value } = sentinelIterator.next();
          if (done) {
            break;
          }
          const client = this.connectToSentinel(value, {
            lazyConnect: true,
            retryStrategy: this.options.sentinelReconnectStrategy,
            protocol: this.options.protocol,
            replyMapping: "legacy"
          });
          client.on("error", (err) => {
            debug("Error from failover sentinel %s:%s (%s)", value.host || "127.0.0.1", value.port || 26379, err.message);
          });
          client.on("reconnecting", () => {
            this.emitter?.emit("sentinelReconnecting");
          });
          sentinels.push({ address: value, client });
        }
        if (this.failoverDetector) {
          this.failoverDetector.cleanup();
        }
        const failoverDetector = new FailoverDetector_1.FailoverDetector(this, sentinels, this.options.name);
        this.failoverDetector = failoverDetector;
        const stream = this.stream;
        const emitter = this.emitter;
        const onReady = () => {
          if (this.stream === stream) {
            this.sentinelIterator.reset(true);
          }
        };
        emitter?.once("ready", onReady);
        stream.once("close", () => {
          emitter?.removeListener("ready", onReady);
          failoverDetector.cleanup();
        });
        await failoverDetector.subscribe();
        this.emitter?.emit("failoverSubscribed");
      }
    };
    exports.default = SentinelConnector;
    function selectPreferredSentinel(availableSlaves, preferredSlaves) {
      if (availableSlaves.length === 0) {
        return null;
      }
      let selectedSlave;
      if (typeof preferredSlaves === "function") {
        selectedSlave = preferredSlaves(availableSlaves);
      } else if (preferredSlaves !== null && typeof preferredSlaves === "object") {
        const preferredSlavesArray = Array.isArray(preferredSlaves) ? [...preferredSlaves] : [preferredSlaves];
        preferredSlavesArray.sort((a, b) => {
          const aPrio = a.prio ?? 1;
          const bPrio = b.prio ?? 1;
          if (aPrio < bPrio) {
            return -1;
          }
          if (aPrio > bPrio) {
            return 1;
          }
          return 0;
        });
        for (let p = 0; p < preferredSlavesArray.length; p++) {
          for (let a = 0; a < availableSlaves.length; a++) {
            const slave = availableSlaves[a];
            if (slave.ip === preferredSlavesArray[p].ip) {
              if (slave.port === preferredSlavesArray[p].port) {
                selectedSlave = slave;
                break;
              }
            }
          }
          if (selectedSlave) {
            break;
          }
        }
      }
      if (!selectedSlave) {
        selectedSlave = (0, utils_1.sample)(availableSlaves);
      }
      return addressResponseToAddress(selectedSlave);
    }
    function addressResponseToAddress(input) {
      return { host: input.ip, port: Number(input.port) };
    }
    function noop() {
    }
  }
});

// node_modules/ioredis/built/connectors/index.js
var require_connectors = __commonJS({
  "node_modules/ioredis/built/connectors/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SentinelConnector = exports.StandaloneConnector = void 0;
    var StandaloneConnector_1 = require_StandaloneConnector();
    exports.StandaloneConnector = StandaloneConnector_1.default;
    var SentinelConnector_1 = require_SentinelConnector();
    exports.SentinelConnector = SentinelConnector_1.default;
  }
});

// node_modules/ioredis/built/errors/AbortError.js
var require_AbortError = __commonJS({
  "node_modules/ioredis/built/errors/AbortError.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.AbortError = void 0;
    var redis_errors_1 = require_redis_errors();
    exports.AbortError = redis_errors_1.AbortError;
  }
});

// node_modules/ioredis/built/errors/MaxRetriesPerRequestError.js
var require_MaxRetriesPerRequestError = __commonJS({
  "node_modules/ioredis/built/errors/MaxRetriesPerRequestError.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var AbortError_1 = require_AbortError();
    var MaxRetriesPerRequestError = class extends AbortError_1.AbortError {
      constructor(maxRetriesPerRequest) {
        const message = `Reached the max retries per request limit (which is ${maxRetriesPerRequest}). Refer to "maxRetriesPerRequest" option for details.`;
        super(message);
        Error.captureStackTrace(this, this.constructor);
      }
      get name() {
        return this.constructor.name;
      }
    };
    exports.default = MaxRetriesPerRequestError;
  }
});

// node_modules/ioredis/built/errors/CommandTimeoutDuringMaintenanceError.js
var require_CommandTimeoutDuringMaintenanceError = __commonJS({
  "node_modules/ioredis/built/errors/CommandTimeoutDuringMaintenanceError.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var CommandTimeoutDuringMaintenanceError = class extends Error {
      constructor(timeoutMs) {
        super(`Command timed out during server maintenance (relaxed timeout: ${timeoutMs}ms)`);
        Error.captureStackTrace(this, this.constructor);
      }
      get name() {
        return this.constructor.name;
      }
    };
    exports.default = CommandTimeoutDuringMaintenanceError;
  }
});

// node_modules/ioredis/built/errors/SocketTimeoutDuringMaintenanceError.js
var require_SocketTimeoutDuringMaintenanceError = __commonJS({
  "node_modules/ioredis/built/errors/SocketTimeoutDuringMaintenanceError.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var SocketTimeoutDuringMaintenanceError = class extends Error {
      constructor(timeoutMs) {
        super(`Socket timeout during server maintenance. Expecting data, but didn't receive any in ${timeoutMs}ms.`);
        Error.captureStackTrace(this, this.constructor);
      }
      get name() {
        return this.constructor.name;
      }
    };
    exports.default = SocketTimeoutDuringMaintenanceError;
  }
});

// node_modules/ioredis/built/errors/WatchError.js
var require_WatchError = __commonJS({
  "node_modules/ioredis/built/errors/WatchError.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var AbortError_1 = require_AbortError();
    var WatchError = class extends AbortError_1.AbortError {
      constructor() {
        super("WATCH was invalidated by a connection handoff; the transaction was aborted before execution. Retry it with a fresh WATCH.");
        Error.captureStackTrace(this, this.constructor);
      }
      get name() {
        return this.constructor.name;
      }
    };
    exports.default = WatchError;
  }
});

// node_modules/ioredis/built/errors/index.js
var require_errors2 = __commonJS({
  "node_modules/ioredis/built/errors/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.WatchError = exports.SocketTimeoutDuringMaintenanceError = exports.CommandTimeoutDuringMaintenanceError = exports.MaxRetriesPerRequestError = void 0;
    var MaxRetriesPerRequestError_1 = require_MaxRetriesPerRequestError();
    exports.MaxRetriesPerRequestError = MaxRetriesPerRequestError_1.default;
    var CommandTimeoutDuringMaintenanceError_1 = require_CommandTimeoutDuringMaintenanceError();
    exports.CommandTimeoutDuringMaintenanceError = CommandTimeoutDuringMaintenanceError_1.default;
    var SocketTimeoutDuringMaintenanceError_1 = require_SocketTimeoutDuringMaintenanceError();
    exports.SocketTimeoutDuringMaintenanceError = SocketTimeoutDuringMaintenanceError_1.default;
    var WatchError_1 = require_WatchError();
    exports.WatchError = WatchError_1.default;
  }
});

// node_modules/ioredis/built/utils/version.js
var require_version = __commonJS({
  "node_modules/ioredis/built/utils/version.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.PACKAGE_VERSION = void 0;
    exports.PACKAGE_VERSION = "6.2.0";
  }
});

// node_modules/ioredis/built/redis/event_handler.js
var require_event_handler = __commonJS({
  "node_modules/ioredis/built/redis/event_handler.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.readyHandler = exports.errorHandler = exports.closeHandler = exports.connectHandler = void 0;
    var redis_errors_1 = require_redis_errors();
    var Command_1 = require_Command();
    var errors_1 = require_errors2();
    var utils_1 = require_utils2();
    var version_1 = require_version();
    var DataHandler_1 = require_DataHandler();
    var HimportCoordinator_1 = require_HimportCoordinator();
    var maintNotifications_1 = require_maintNotifications();
    var debug = (0, utils_1.Debug)("connection");
    function getHandshakeCommands(self) {
      const commands = [];
      if (self.condition.protocol === 3) {
        const helloCommandArgs = [self.condition.protocol];
        if (self.condition.auth) {
          helloCommandArgs.push("AUTH");
          if (Array.isArray(self.condition.auth)) {
            helloCommandArgs.push(self.condition.auth[0], self.condition.auth[1]);
          } else {
            helloCommandArgs.push("default", self.condition.auth);
          }
        }
        commands.push({
          kind: "hello",
          send: () => self.hello(helloCommandArgs),
          errorHandler: handleAuthError
        });
      } else if (self.condition.auth) {
        commands.push({
          kind: "auth",
          send: () => self.auth(self.condition.auth),
          errorHandler: handleAuthError
        });
      }
      if (self.condition.select) {
        commands.push({
          kind: "select",
          send: () => self.select(self.condition.select),
          errorHandler: (err) => self.silentEmit("error", err)
        });
      }
      if (self.options.connectionName) {
        debug("set the connection name [%s]", self.options.connectionName);
        commands.push({
          kind: "client",
          send: () => self.client("setname", self.options.connectionName),
          errorHandler: utils_1.noop
        });
      }
      if (self.options.readOnly) {
        debug("set the connection to readonly mode");
        commands.push({
          kind: "readonly",
          send: () => self.readonly(),
          errorHandler: utils_1.noop
        });
      }
      if (!self.options.disableClientInfo) {
        debug("set the client info");
        commands.push({
          kind: "client",
          send: () => self.client("SETINFO", "LIB-VER", version_1.PACKAGE_VERSION),
          errorHandler: utils_1.noop
        });
        commands.push({
          kind: "client",
          send: () => self.client("SETINFO", "LIB-NAME", self.options?.clientInfoTag ? `ioredis(${self.options.clientInfoTag})` : "ioredis"),
          errorHandler: utils_1.noop
        });
      }
      const himportBinding = (0, HimportCoordinator_1.getHimportBinding)(self);
      if (himportBinding && himportBinding.role !== "replica") {
        for (const definition of himportBinding.coordinator.getDefinitions()) {
          commands.push({
            kind: "himport",
            send: () => himportBinding.coordinator.ensurePrepared(self, definition) ?? Promise.resolve(),
            errorHandler: (err) => self.silentEmit("error", err)
          });
        }
      }
      const maintCommand = (0, maintNotifications_1.getMaintNotificationsHandshakeCommand)(self);
      if (maintCommand) {
        commands.push(maintCommand);
      }
      return commands;
    }
    async function sendHandshake(commands, protocol) {
      if (protocol !== 3) {
        await Promise.all(commands.map(({ send, errorHandler: errorHandler2 }) => errorHandler2 ? send().catch(errorHandler2) : send()));
        return;
      }
      const results = await Promise.allSettled(commands.map(({ send }) => send()));
      const helloIndex = commands.findIndex(({ kind }) => kind === "hello");
      const helloResult = helloIndex === -1 ? void 0 : results[helloIndex];
      if (helloResult?.status === "rejected" && isProtocolNegotiationError(helloResult.reason)) {
        throw helloResult.reason;
      }
      for (let i = 0; i < results.length; i++) {
        const result = results[i];
        if (result.status === "rejected") {
          const { errorHandler: errorHandler2 } = commands[i];
          if (errorHandler2) {
            errorHandler2(result.reason);
            continue;
          }
          throw result.reason;
        }
      }
    }
    function connectHandler(self, flushOfflineQueue) {
      return async function() {
        try {
          self.resetCommandQueue();
          self.condition.handshake = true;
          self.setStatus("connect");
          self.dataHandler = new DataHandler_1.default(self, {
            stringNumbers: self.options.stringNumbers,
            replyMapping: self.condition.replyMapping,
            onMaintenanceNotification: self.maintenanceManager?.handle
          });
          const { connectionEpoch } = self;
          const himportBinding = (0, HimportCoordinator_1.getHimportBinding)(self);
          himportBinding?.coordinator.beginSession(self);
          const isActiveConnect = () => connectionEpoch === self.connectionEpoch && self.status === "connect";
          const finishHandshake = () => {
            if (!isActiveConnect()) {
              return false;
            }
            self.condition.handshake = false;
            return true;
          };
          try {
            await sendHandshake(getHandshakeCommands(self), self.condition.protocol);
          } catch (err) {
            if (!isActiveConnect()) {
              return;
            }
            if (!isProtocolNegotiationError(err)) {
              return self.recoverFromFatalError(err, err);
            }
            if (self.options.replyMapping === "resp3") {
              console.warn('[WARN] replyMapping "resp3" was requested, but the server does not support RESP3. Replies will use RESP2-compatible shapes until connected to a server that supports RESP3.');
            }
            debug("server rejected RESP3, downgrading connection to RESP2");
            self.condition.protocol = 2;
            self.condition.replyMapping = "legacy";
            try {
              await sendHandshake(getHandshakeCommands(self), self.condition.protocol);
            } catch (downgradeErr) {
              if (!isActiveConnect()) {
                return;
              }
              return self.recoverFromFatalError(downgradeErr, downgradeErr);
            }
          }
          if (!isActiveConnect()) {
            return;
          }
          if (!self.options.enableReadyCheck) {
            if (!finishHandshake()) {
              return;
            }
            return exports.readyHandler(self, flushOfflineQueue)();
          }
          self._readyCheck(function(err, info) {
            if (!isActiveConnect()) {
              return;
            }
            if (err) {
              self.recoverFromFatalError(err, err);
            } else if (self.connector.check(info)) {
              if (!finishHandshake()) {
                return;
              }
              exports.readyHandler(self, flushOfflineQueue)();
            } else {
              self.disconnect(true);
            }
          });
        } catch (err) {
          self.recoverFromFatalError(err, err);
        }
      };
    }
    exports.connectHandler = connectHandler;
    function handleAuthError(err) {
      const msg = err.message || "";
      if (msg.indexOf("no password is set") !== -1) {
        console.warn("[WARN] Redis server does not require a password, but a password was supplied.");
        return;
      }
      if (msg.indexOf("without any password configured for the default user") !== -1) {
        console.warn("[WARN] This Redis server's `default` user does not require a password, but a password was supplied");
        return;
      }
      if (msg.indexOf("wrong number of arguments for 'auth' command") !== -1) {
        console.warn(`[ERROR] The server returned "wrong number of arguments for 'auth' command". You are probably passing both username and password to Redis version 5 or below. You should only pass the 'password' option for Redis version 5 and under.`);
        return;
      }
      throw err;
    }
    function isProtocolNegotiationError(err) {
      const msg = (err.message || "").toUpperCase();
      return msg.includes("NOPROTO") || msg.includes("UNKNOWN COMMAND") && msg.includes("HELLO");
    }
    function abortError(command) {
      const err = new redis_errors_1.AbortError("Command aborted due to connection close");
      err.command = {
        name: command.name,
        args: Command_1.default.redactSensitiveArgs(command.name, command.args)
      };
      return err;
    }
    function abortIncompletePipelines(commandQueue) {
      let expectedIndex = 0;
      for (let i = 0; i < commandQueue.length; ) {
        const command = commandQueue.peekAt(i)?.command;
        const pipelineIndex = command.pipelineIndex;
        if (pipelineIndex === void 0 || pipelineIndex === 0) {
          expectedIndex = 0;
        }
        if (pipelineIndex !== void 0 && pipelineIndex !== expectedIndex++) {
          commandQueue.remove(i, 1);
          command.reject(abortError(command));
          continue;
        }
        i++;
      }
    }
    function abortTransactionFragments(commandQueue) {
      for (let i = 0; i < commandQueue.length; ) {
        const command = commandQueue.peekAt(i)?.command;
        if (command.name === "multi") {
          break;
        }
        if (command.name === "exec") {
          commandQueue.remove(i, 1);
          command.reject(abortError(command));
          break;
        }
        if (command.inTransaction) {
          commandQueue.remove(i, 1);
          command.reject(abortError(command));
        } else {
          i++;
        }
      }
    }
    function closeHandler(self) {
      return function() {
        const prevStatus = self.status;
        self.setStatus("close");
        if (self.socketTimeoutTimer !== void 0) {
          clearTimeout(self.socketTimeoutTimer);
          self.socketTimeoutTimer = void 0;
        }
        if (self.commandQueue.length) {
          abortIncompletePipelines(self.commandQueue);
        }
        if (self.offlineQueue.length) {
          abortTransactionFragments(self.offlineQueue);
        }
        if (prevStatus === "ready") {
          if (!self.prevCondition) {
            self.prevCondition = self.condition;
          }
          if (self.commandQueue.length) {
            self.prevCommandQueue = self.commandQueue;
          }
        }
        if (self.manuallyClosing) {
          self.manuallyClosing = false;
          debug("skip reconnecting since the connection is manually closed.");
          return close();
        }
        if (typeof self.options.retryStrategy !== "function") {
          debug("skip reconnecting because `retryStrategy` is not a function");
          return close();
        }
        const retryDelay = self.options.retryStrategy(++self.retryAttempts);
        if (typeof retryDelay !== "number") {
          debug("skip reconnecting because `retryStrategy` doesn't return a number");
          return close();
        }
        debug("reconnect in %sms", retryDelay);
        self.setStatus("reconnecting", retryDelay);
        self.reconnectTimeout = setTimeout(function() {
          self.reconnectTimeout = null;
          self.connect().catch(utils_1.noop);
        }, retryDelay);
        const { maxRetriesPerRequest } = self.options;
        if (typeof maxRetriesPerRequest === "number") {
          if (maxRetriesPerRequest < 0) {
            debug("maxRetriesPerRequest is negative, ignoring...");
          } else {
            const remainder = self.retryAttempts % (maxRetriesPerRequest + 1);
            if (remainder === 0) {
              debug("reach maxRetriesPerRequest limitation, flushing command queue...");
              self.flushQueue(new errors_1.MaxRetriesPerRequestError(maxRetriesPerRequest));
            }
          }
        }
      };
      function close() {
        self.setStatus("end");
        self.flushQueue(new Error(utils_1.CONNECTION_CLOSED_ERROR_MSG));
      }
    }
    exports.closeHandler = closeHandler;
    function errorHandler(self) {
      return function(error) {
        debug("error: %s", error);
        self.silentEmit("error", error);
      };
    }
    exports.errorHandler = errorHandler;
    function readyHandler(self, flushOfflineQueue) {
      return function() {
        self.setStatus("ready");
        self.retryAttempts = 0;
        if (self.options.monitor) {
          self.call("monitor").then(() => self.setStatus("monitoring"), (error) => self.silentEmit("error", error));
          const { sendCommand } = self;
          self.sendCommand = function(command) {
            if (Command_1.default.checkFlag("VALID_IN_MONITOR_MODE", command.name)) {
              return sendCommand.call(self, command);
            }
            command.reject(new Error("Connection is in monitoring mode, can't process commands."));
            return command.promise;
          };
          self.once("close", function() {
            delete self.sendCommand;
          });
          return;
        }
        const finalSelect = self.condition.select;
        if (self.prevCondition) {
          const condition = self.prevCondition;
          self.prevCondition = null;
          if (condition.subscriber && self.options.autoResubscribe) {
            if (self.condition.select !== finalSelect) {
              debug("connect to db [%d]", finalSelect);
              self.select(finalSelect).catch((err) => self.silentEmit("error", err));
            }
            const subscribeChannels = condition.subscriber.channels("subscribe");
            if (subscribeChannels.length) {
              debug("subscribe %d channels", subscribeChannels.length);
              self.subscribe(subscribeChannels).catch((err) => self.silentEmit("error", err));
            }
            const psubscribeChannels = condition.subscriber.channels("psubscribe");
            if (psubscribeChannels.length) {
              debug("psubscribe %d channels", psubscribeChannels.length);
              self.psubscribe(psubscribeChannels).catch((err) => self.silentEmit("error", err));
            }
            const ssubscribeChannels = condition.subscriber.channels("ssubscribe");
            if (ssubscribeChannels.length) {
              debug("ssubscribe %s", ssubscribeChannels.length);
              for (const channel of ssubscribeChannels) {
                self.sendCommand(new Command_1.default("ssubscribe", [channel], { replyEncoding: "utf8" })).catch((err) => self.silentEmit("error", err));
              }
            }
          }
        }
        if (self.prevCommandQueue) {
          if (self.options.autoResendUnfulfilledCommands) {
            debug("resend %d unfulfilled commands", self.prevCommandQueue.length);
            while (self.prevCommandQueue.length > 0) {
              const item = self.prevCommandQueue.shift();
              if (item.select !== self.condition.select && item.command.name !== "select") {
                self.select(item.select).catch((err) => self.silentEmit("error", err));
              }
              self.sendCommand(item.command, item.stream);
            }
          } else {
            debug("abort %d unfulfilled commands", self.prevCommandQueue.length);
            while (self.prevCommandQueue.length > 0) {
              const item = self.prevCommandQueue.shift();
              item.command.reject(abortError(item.command));
            }
            self.prevCommandQueue = null;
          }
        }
        flushOfflineQueue();
        if (self.condition.select !== finalSelect) {
          debug("connect to db [%d]", finalSelect);
          self.select(finalSelect).catch((err) => self.silentEmit("error", err));
        }
      };
    }
    exports.readyHandler = readyHandler;
  }
});

// node_modules/ioredis/built/redis/RedisOptions.js
var require_RedisOptions = __commonJS({
  "node_modules/ioredis/built/redis/RedisOptions.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.DEFAULT_REDIS_OPTIONS = void 0;
    exports.DEFAULT_REDIS_OPTIONS = {
      // Connection
      port: 6379,
      host: "localhost",
      family: 0,
      connectTimeout: 1e4,
      disconnectTimeout: 2e3,
      retryStrategy: function(times) {
        const jitter = Math.floor(Math.random() * 200);
        const delay = Math.min(Math.pow(2, times - 1) * 50, 5e3);
        return delay + jitter;
      },
      keepAlive: 3e4,
      noDelay: true,
      connectionName: null,
      disableClientInfo: false,
      clientInfoTag: void 0,
      // Sentinel
      sentinels: null,
      name: null,
      role: "master",
      sentinelRetryStrategy: function(times) {
        return Math.min(times * 10, 1e3);
      },
      sentinelReconnectStrategy: function() {
        return 6e4;
      },
      natMap: null,
      enableTLSForSentinelMode: false,
      updateSentinels: true,
      failoverDetector: false,
      // Status
      username: null,
      password: null,
      db: 0,
      // Others
      enableOfflineQueue: true,
      enableReadyCheck: true,
      autoResubscribe: true,
      autoResendUnfulfilledCommands: true,
      lazyConnect: false,
      keyPrefix: "",
      reconnectOnError: null,
      readOnly: false,
      stringNumbers: false,
      protocol: 3,
      replyMapping: "legacy",
      maintNotifications: "auto",
      maintEndpointType: "auto",
      maintRelaxedCommandTimeout: 1e4,
      maintRelaxedSocketTimeout: 1e4,
      maxRetriesPerRequest: 20,
      maxLoadingRetryTime: 1e4,
      enableAutoPipelining: false,
      autoPipeliningIgnoredCommands: [],
      sentinelMaxConnections: 10,
      blockingTimeoutGrace: 100
    };
  }
});

// node_modules/ioredis/built/maintNotifications/MaintenanceManager.js
var require_MaintenanceManager = __commonJS({
  "node_modules/ioredis/built/maintNotifications/MaintenanceManager.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.MOVING_WINDOW_MARGIN_MS = exports.FAILING_OVER_WINDOW_CAP_MS = exports.MIGRATING_WINDOW_CAP_MS = void 0;
    var utils_1 = require_utils2();
    var types_1 = require_types();
    var errors_1 = require_errors2();
    var debug = (0, utils_1.Debug)("maintenance");
    exports.MIGRATING_WINDOW_CAP_MS = 10 * 60 * 1e3;
    exports.FAILING_OVER_WINDOW_CAP_MS = 60 * 1e3;
    exports.MOVING_WINDOW_MARGIN_MS = 2e3;
    var MaintenanceManager = class {
      constructor(connection) {
        this.connection = connection;
        this.windows = /* @__PURE__ */ new Map();
        this.writePause = null;
        this.movingReconnectTimer = null;
        this.handle = (notification) => {
          debug("received notification %o", notification);
          switch (notification.type) {
            case types_1.MaintenanceNotificationType.MIGRATING:
              this.openWindow(notification.type, exports.MIGRATING_WINDOW_CAP_MS);
              break;
            case types_1.MaintenanceNotificationType.MIGRATED:
              this.closeWindow(types_1.MaintenanceNotificationType.MIGRATING);
              break;
            case types_1.MaintenanceNotificationType.FAILING_OVER:
              this.openWindow(notification.type, exports.FAILING_OVER_WINDOW_CAP_MS);
              break;
            case types_1.MaintenanceNotificationType.FAILED_OVER:
              this.closeWindow(types_1.MaintenanceNotificationType.FAILING_OVER);
              break;
            case types_1.MaintenanceNotificationType.MOVING:
              this.handleMoving(notification);
              break;
          }
        };
      }
      isMaintenanceActive() {
        return this.windows.size > 0;
      }
      /**
       * The relaxed command timeout that applies while maintenance is active, or
       * null when the normal timeout applies.
       */
      commandTimeoutPolicy() {
        if (!this.isMaintenanceActive()) {
          return null;
        }
        const timeout = Math.max(this.connection.options.commandTimeout ?? 0, this.connection.options.maintRelaxedCommandTimeout ?? 0);
        if (timeout <= 0) {
          return null;
        }
        return {
          timeout,
          createTimeoutError: () => new errors_1.CommandTimeoutDuringMaintenanceError(timeout)
        };
      }
      /**
       * The relaxed socket timeout that applies while maintenance is active, or
       * null when the normal timeout applies.
       */
      socketTimeoutPolicy() {
        if (!this.isMaintenanceActive()) {
          return null;
        }
        const timeout = Math.max(this.connection.options.socketTimeout ?? 0, this.connection.options.maintRelaxedSocketTimeout ?? 0);
        if (timeout <= 0) {
          return null;
        }
        return {
          timeout,
          createTimeoutError: () => new errors_1.SocketTimeoutDuringMaintenanceError(timeout)
        };
      }
      /**
       * Pauses writes for a Smart Client Handoff. While paused, submitted
       * commands are retained in the offline queue instead of being written to
       * the connection. Returns a token that must be presented to resume writes;
       * only one handoff may be active at a time.
       */
      pauseWrites() {
        if (this.writePause) {
          throw new Error("A connection handoff is already in progress");
        }
        debug("pause writes for connection handoff");
        return this.writePause = /* @__PURE__ */ Symbol("sch-handoff");
      }
      /**
       * Resumes writes after a handoff settles and replays the offline queue.
       * A stale token (from a handoff that was already superseded or cleaned up
       * by a disconnect) is ignored, so late asynchronous cleanup cannot unpause
       * a newer handoff.
       */
      resumeWrites(token) {
        if (this.writePause !== token) {
          debug("ignore resume with a stale handoff token");
          return;
        }
        debug("resume writes after connection handoff");
        this.writePause = null;
        this.connection.flushOfflineQueue();
      }
      isWritePaused() {
        return this.writePause !== null;
      }
      /**
       * Clears every window and any write pause. Invoked when the connection
       * closes: if maintenance is still ongoing, the server re-sends the pending
       * notification on the next connection, and the ordinary reconnect path
       * replays the offline queue.
       */
      reset() {
        this.windows.forEach((timer) => clearTimeout(timer));
        this.windows.clear();
        this.clearMovingReconnectTimer();
        this.writePause = null;
      }
      /**
       * Ends maintenance after a connection loss and reports whether its WATCH
       * was lost during maintenance. Redis records that result on the client so
       * a later transaction cannot silently proceed without its optimistic lock.
       */
      handleConnectionClose(watching) {
        const watchInvalidated = watching && this.isMaintenanceActive();
        this.reset();
        return watchInvalidated;
      }
      /**
       * A repeated start notification refreshes the window instead of stacking:
       * the server replaces its pending notification, so the latest deadline wins.
       */
      openWindow(type, maxDurationMs) {
        debug("open %s window for up to %dms", type, maxDurationMs);
        const wasActive = this.isMaintenanceActive();
        this.clearTimer(type);
        const timer = setTimeout(() => {
          debug("%s window expired", type);
          this.windows.delete(type);
          if (!this.isMaintenanceActive()) {
            this.restoreSocketTimeout();
          }
        }, maxDurationMs);
        timer.unref?.();
        this.windows.set(type, timer);
        if (!wasActive) {
          this.relaxTimeouts();
        }
      }
      closeWindow(type) {
        if (!this.windows.has(type)) {
          return;
        }
        debug("close %s window", type);
        this.clearTimer(type);
        this.windows.delete(type);
        if (!this.isMaintenanceActive()) {
          this.restoreSocketTimeout();
        }
      }
      clearTimer(type) {
        const timer = this.windows.get(type);
        if (timer) {
          clearTimeout(timer);
        }
      }
      /**
       * MOVING opens a relaxation window like the other notifications and, when
       * the connection shape allows it, starts a Smart Client Handoff to the
       * announced endpoint.
       */
      handleMoving(notification) {
        this.openWindow(types_1.MaintenanceNotificationType.MOVING, notification.timeSeconds * 1e3 + exports.MOVING_WINDOW_MARGIN_MS);
        this.clearMovingReconnectTimer();
        const graceMs = notification.timeSeconds * 1e3;
        if (!notification.endpoint) {
          this.scheduleEndpointlessHandoff(graceMs);
          return;
        }
        if (this.isWritePaused()) {
          debug("a handoff is already in progress; ignoring MOVING");
          return;
        }
        if (!this.connection.canHandoff()) {
          debug("connection does not support a handoff; relying on ordinary reconnect");
          return;
        }
        void this.performHandoff(notification.endpoint, graceMs);
      }
      /**
       * An endpointless MOVING asks the client to move back to its configured
       * endpoint, whose DNS record is being repointed. Wait half the grace
       * period (giving DNS time to flip) and then hand off proactively while
       * the old endpoint is still serving, rather than waiting for the abrupt
       * server-side close at the deadline. If the handoff cannot run or fails,
       * that hard-close remains the backstop through the ordinary reconnect
       * path.
       */
      scheduleEndpointlessHandoff(graceMs) {
        const delayMs = Math.floor(graceMs / 2);
        debug("MOVING carries no endpoint; scheduling a handoff to the configured endpoint in %dms", delayMs);
        const timer = setTimeout(() => {
          this.movingReconnectTimer = null;
          if (this.isWritePaused()) {
            debug("a handoff is already in progress; skipping the scheduled one");
            return;
          }
          if (!this.connection.canHandoff()) {
            debug("connection does not support a handoff; relying on the server-side disconnect");
            return;
          }
          const endpoint = this.connection.getConfiguredEndpoint();
          if (!endpoint) {
            debug("no configured endpoint to hand off to; relying on the server-side disconnect");
            return;
          }
          void this.performHandoff(endpoint, graceMs - delayMs);
        }, delayMs);
        timer.unref?.();
        this.movingReconnectTimer = timer;
      }
      clearMovingReconnectTimer() {
        if (this.movingReconnectTimer) {
          clearTimeout(this.movingReconnectTimer);
          this.movingReconnectTimer = null;
        }
      }
      /**
       * The sequential handoff: pause writes, connect the replacement and drain
       * the old connection in parallel, then atomically adopt the replacement
       * and replay the paused commands. On any failure the old connection keeps
       * (or regains) ownership: writes resume if it is still healthy, and if it
       * is gone, the close path has already cleared the pause so the ordinary
       * reconnect replays the offline queue.
       */
      async performHandoff(endpoint, graceMs) {
        let token;
        try {
          token = this.pauseWrites();
        } catch {
          return;
        }
        debug("start connection handoff to %s:%d (grace %dms)", endpoint.host, endpoint.port, graceMs);
        const candidatePromise = this.connection.createCandidate(endpoint);
        try {
          const [candidate] = await this.withGraceDeadline(Promise.all([candidatePromise, this.connection.waitForDrain()]), graceMs);
          if (this.writePause !== token) {
            throw new Error("Connection handoff was superseded by a reconnect");
          }
          this.connection.commitHandoff(candidate, endpoint);
          this.closeWindow(types_1.MaintenanceNotificationType.MOVING);
          this.resumeWrites(token);
          debug("connection handoff to %s:%d complete", endpoint.host, endpoint.port);
        } catch (err) {
          debug("connection handoff failed: %s", err);
          candidatePromise.then((candidate) => candidate.dispose(), () => {
          });
          this.resumeWrites(token);
        }
      }
      withGraceDeadline(promise, graceMs) {
        return new Promise((resolve4, reject) => {
          const timer = setTimeout(() => {
            reject(new Error(`Connection handoff was not completed within ${graceMs}ms`));
          }, graceMs);
          timer.unref?.();
          promise.then((value) => {
            clearTimeout(timer);
            resolve4(value);
          }, (err) => {
            clearTimeout(timer);
            reject(err);
          });
        });
      }
      /**
       * Invoked when the first window opens. In-flight commands get their
       * deadlines extended to the relaxed timeout (never shortened) and a
       * pending socket timeout is re-armed with the relaxed value. New commands
       * and future socket arms consult the timeout policies themselves.
       */
      relaxTimeouts() {
        try {
          const policy = this.commandTimeoutPolicy();
          if (policy && typeof this.connection.options.commandTimeout === "number") {
            this.connection.extendPendingCommandTimeouts(policy);
          }
          this.connection.rearmSocketTimeout();
        } catch (err) {
          debug("failed to relax timeouts: %s", err);
        }
      }
      /**
       * Invoked when the last window closes. Existing commands keep the timeout
       * assigned to them during maintenance, while a pending socket timeout is
       * re-armed with the normal value.
       */
      restoreSocketTimeout() {
        debug("all windows closed; restoring normal socket timeout");
        try {
          this.connection.rearmSocketTimeout();
        } catch (err) {
          debug("failed to restore socket timeout: %s", err);
        }
      }
    };
    exports.default = MaintenanceManager;
  }
});

// node_modules/ioredis/built/Redis.js
var require_Redis = __commonJS({
  "node_modules/ioredis/built/Redis.js"(exports) {
    "use strict";
    var _a;
    Object.defineProperty(exports, "__esModule", { value: true });
    var commands_1 = require_built();
    var events_1 = __require("events");
    var redis_errors_1 = require_redis_errors();
    var standard_as_callback_1 = require_built2();
    var cluster_1 = require_cluster();
    var Command_1 = require_Command();
    var DataHandler_1 = require_DataHandler();
    var connectors_1 = require_connectors();
    var SentinelConnector_1 = require_SentinelConnector();
    var eventHandler = require_event_handler();
    var RedisOptions_1 = require_RedisOptions();
    var ScanStream_1 = require_ScanStream();
    var transaction_1 = require_transaction();
    var utils_1 = require_utils2();
    var errors_1 = require_errors2();
    var tracing_1 = require_tracing();
    var applyMixin_1 = require_applyMixin();
    var Commander_1 = require_Commander();
    var lodash_1 = require_lodash();
    var HimportCoordinator_1 = require_HimportCoordinator();
    var MaintenanceManager_1 = require_MaintenanceManager();
    var HimportCoordinator_2 = require_HimportCoordinator();
    var Deque = require_denque();
    var debug = (0, utils_1.Debug)("redis");
    var Redis = class _Redis extends Commander_1.default {
      static {
        _a = HimportCoordinator_1.hasHimportCoordinator;
      }
      static {
        this.Cluster = cluster_1.default;
      }
      static {
        this.Command = Command_1.default;
      }
      static {
        this.defaultOptions = RedisOptions_1.DEFAULT_REDIS_OPTIONS;
      }
      /**
       * Create a Redis instance.
       * This is the same as `new Redis()` but is included for compatibility with node-redis.
       */
      static createClient(...args) {
        return new _Redis(...args);
      }
      constructor(arg1, arg2, arg3) {
        super();
        this.status = "wait";
        this.isCluster = false;
        this.maintenanceManager = null;
        this.isMaintHandoffCandidate = false;
        this.staleWatch = false;
        this.reconnectTimeout = null;
        this.connectionEpoch = 0;
        this.retryAttempts = 0;
        this.manuallyClosing = false;
        this[_a] = false;
        this._autoPipelines = /* @__PURE__ */ new Map();
        this._runningAutoPipelines = /* @__PURE__ */ new Set();
        this.parseOptions(arg1, arg2, arg3);
        this.maintConfiguredEndpoint = this.resolveMaintConfiguredEndpoint();
        events_1.EventEmitter.call(this);
        this.options.himportFieldsets = (0, HimportCoordinator_2.cloneHimportFieldsets)(this.options.himportFieldsets);
        if (this.options.himportFieldsets?.length) {
          (0, HimportCoordinator_1.bindHimportCoordinator)(this, new HimportCoordinator_1.default(this.options.himportFieldsets), "standalone");
        }
        if (this.options.maintNotifications !== "disabled") {
          const redis = this;
          this.maintenanceManager = new MaintenanceManager_1.default({
            get options() {
              return redis.options;
            },
            extendPendingCommandTimeouts: (policy) => this.extendPendingCommandTimeouts(policy),
            rearmSocketTimeout: () => this.rearmSocketTimeout(),
            flushOfflineQueue: () => this.flushOfflineQueue(),
            canHandoff: () => this.canHandoffConnection(),
            getConfiguredEndpoint: () => this.getConfiguredEndpoint(),
            createCandidate: (endpoint) => this.createCandidateConnection(endpoint),
            waitForDrain: () => this.waitForCommandQueueToDrain(),
            commitHandoff: (candidate, endpoint) => this.commitHandoff(candidate, endpoint)
          });
          this.on("close", () => {
            if (this.maintenanceManager.handleConnectionClose(Boolean(this.condition?.watching))) {
              this.staleWatch = true;
            }
          });
        }
        this.resetCommandQueue();
        this.resetOfflineQueue();
        if (this.options.Connector) {
          this.connector = new this.options.Connector(this.options);
        } else if (this.options.sentinels) {
          this.connector = new SentinelConnector_1.default(this.options);
        } else {
          this.connector = new connectors_1.StandaloneConnector(this.options);
        }
        if (this.connector instanceof SentinelConnector_1.default) {
          this.connector.emitter = this;
        }
        if (this.options.scripts) {
          Object.entries(this.options.scripts).forEach(([name, definition]) => {
            this.defineCommand(name, definition);
          });
        }
        if (this.options.lazyConnect) {
          this.setStatus("wait");
        } else {
          this.connect().catch(lodash_1.noop);
        }
      }
      get autoPipelineQueueSize() {
        let queued = 0;
        for (const pipeline of this._autoPipelines.values()) {
          queued += pipeline.length;
        }
        return queued;
      }
      /**
       * Create a connection to Redis.
       * This method will be invoked automatically when creating a new Redis instance
       * unless `lazyConnect: true` is passed.
       *
       * When calling this method manually, a Promise is returned, which will
       * be resolved when the connection status is ready. The promise can reject
       * if the connection fails, times out, or if Redis is already connecting/connected.
       */
      connect(callback) {
        const promise = (0, tracing_1.traceConnect)(() => this._connect(), () => {
          const { address, port } = this._getServerAddress();
          return {
            serverAddress: address,
            serverPort: port,
            connectionEpoch: this.connectionEpoch
          };
        });
        return (0, standard_as_callback_1.default)(promise, callback);
      }
      _connect() {
        return new Promise((resolve4, reject) => {
          if (this.status === "connecting" || this.status === "connect" || this.status === "ready") {
            reject(new Error("Redis is already connecting/connected"));
            return;
          }
          if (this.status === "end") {
            this.retryAttempts = 0;
            this.manuallyClosing = false;
          }
          this.connectionEpoch += 1;
          this.setStatus("connecting");
          const { options } = this;
          this.condition = {
            select: this.condition?.select ?? options.db,
            auth: options.username ? [options.username, options.password] : options.password,
            subscriber: false,
            protocol: options.protocol,
            replyMapping: options.protocol === 3 && options.replyMapping === "resp3" ? "resp3" : "legacy",
            handshake: false,
            watching: false
          };
          const _this = this;
          (0, standard_as_callback_1.default)(this.connector.connect(function(type, err) {
            _this.silentEmit(type, err);
          }), function(err, stream) {
            if (err) {
              _this.flushQueue(err);
              _this.silentEmit("error", err);
              reject(err);
              _this.setStatus("end");
              return;
            }
            let CONNECT_EVENT = options.tls ? "secureConnect" : "connect";
            if ("sentinels" in options && options.sentinels && !options.enableTLSForSentinelMode) {
              CONNECT_EVENT = "connect";
            }
            _this.stream = stream;
            if (options.noDelay) {
              stream.setNoDelay(true);
            }
            if (typeof options.keepAlive === "number") {
              if (stream.connecting) {
                stream.once(CONNECT_EVENT, () => {
                  stream.setKeepAlive(true, options.keepAlive);
                });
              } else {
                stream.setKeepAlive(true, options.keepAlive);
              }
            }
            if (stream.connecting) {
              stream.once(CONNECT_EVENT, eventHandler.connectHandler(_this, () => _this.flushOfflineQueue()));
              if (options.connectTimeout) {
                let connectTimeoutCleared = false;
                stream.setTimeout(options.connectTimeout, function() {
                  if (connectTimeoutCleared) {
                    return;
                  }
                  stream.setTimeout(0);
                  stream.destroy();
                  const err2 = new Error("connect ETIMEDOUT");
                  err2.errorno = "ETIMEDOUT";
                  err2.code = "ETIMEDOUT";
                  err2.syscall = "connect";
                  eventHandler.errorHandler(_this)(err2);
                });
                stream.once(CONNECT_EVENT, function() {
                  connectTimeoutCleared = true;
                  stream.setTimeout(0);
                });
              }
            } else if (stream.destroyed) {
              const firstError = _this.connector.firstError;
              if (firstError) {
                process.nextTick(() => {
                  eventHandler.errorHandler(_this)(firstError);
                });
              }
              process.nextTick(eventHandler.closeHandler(_this));
            } else {
              process.nextTick(eventHandler.connectHandler(_this, () => _this.flushOfflineQueue()));
            }
            if (!stream.destroyed) {
              stream.once("error", eventHandler.errorHandler(_this));
              stream.once("close", eventHandler.closeHandler(_this));
            }
            const connectionReadyHandler = function() {
              _this.removeListener("close", connectionCloseHandler);
              resolve4();
            };
            var connectionCloseHandler = function() {
              _this.removeListener("ready", connectionReadyHandler);
              reject(new Error(utils_1.CONNECTION_CLOSED_ERROR_MSG));
            };
            _this.once("ready", connectionReadyHandler);
            _this.once("close", connectionCloseHandler);
          });
        });
      }
      /**
       * Disconnect from Redis.
       *
       * This method closes the connection immediately,
       * and may lose some pending replies that haven't written to client.
       * If you want to wait for the pending replies, use Redis#quit instead.
       */
      disconnect(reconnect = false) {
        if (!reconnect) {
          this.manuallyClosing = true;
        }
        if (this.reconnectTimeout && !reconnect) {
          clearTimeout(this.reconnectTimeout);
          this.reconnectTimeout = null;
        }
        if (this.status === "reconnecting" && !reconnect) {
          this.manuallyClosing = false;
          this.setStatus("end");
          this.flushQueue(new Error(utils_1.CONNECTION_CLOSED_ERROR_MSG));
        } else if (this.status === "wait") {
          eventHandler.closeHandler(this)();
        } else {
          this.connector.disconnect();
        }
      }
      /**
       * Disconnect from Redis.
       *
       * @deprecated
       */
      end() {
        this.disconnect();
      }
      /**
       * Create a new instance with the same options as the current one.
       *
       * @example
       * ```js
       * var redis = new Redis(6380);
       * var anotherRedis = redis.duplicate();
       * ```
       */
      duplicate(override) {
        return new _Redis({
          ...this.options,
          ...override ?? {}
        });
      }
      /**
       * Mode of the connection.
       *
       * One of `"normal"`, `"subscriber"`, or `"monitor"`. When the connection is
       * not in `"normal"` mode, certain commands are not allowed.
       */
      get mode() {
        return this.options.monitor ? "monitor" : (0, utils_1.isResp2SubscriberMode)(this.condition) ? "subscriber" : "normal";
      }
      /**
       * Listen for all requests received by the server in real time.
       *
       * This command will create a new connection to Redis and send a
       * MONITOR command via the new connection in order to avoid disturbing
       * the current connection.
       *
       * @param callback The callback function. If omit, a promise will be returned.
       * @example
       * ```js
       * var redis = new Redis();
       * redis.monitor(function (err, monitor) {
       *   // Entering monitoring mode.
       *   monitor.on('monitor', function (time, args, source, database) {
       *     console.log(time + ": " + util.inspect(args));
       *   });
       * });
       *
       * // supports promise as well as other commands
       * redis.monitor().then(function (monitor) {
       *   monitor.on('monitor', function (time, args, source, database) {
       *     console.log(time + ": " + util.inspect(args));
       *   });
       * });
       * ```
       */
      monitor(callback) {
        const monitorInstance = this.duplicate({
          monitor: true,
          lazyConnect: false,
          himportFieldsets: void 0
        });
        return (0, standard_as_callback_1.default)(new Promise(function(resolve4, reject) {
          let monitoring = false;
          monitorInstance.once("error", (err) => {
            if (!monitoring) {
              monitorInstance.disconnect();
            }
            reject(err);
          });
          monitorInstance.once("monitoring", function() {
            monitoring = true;
            resolve4(monitorInstance);
          });
        }), callback);
      }
      /**
       * Send a command to Redis
       *
       * This method is used internally and in most cases you should not
       * use it directly. If you need to send a command that is not supported
       * by the library, you can use the `call` method:
       *
       * ```js
       * const redis = new Redis();
       *
       * redis.call('set', 'foo', 'bar');
       * // or
       * redis.call(['set', 'foo', 'bar']);
       * ```
       *
       * @ignore
       */
      sendCommand(command, stream) {
        command.setReplyContext(this.condition ?? this.options);
        if (this.status === "wait") {
          this.connect().catch(lodash_1.noop);
        }
        if (this.status === "end") {
          command.reject(new Error(utils_1.CONNECTION_CLOSED_ERROR_MSG));
          return command.promise;
        }
        if ((0, utils_1.isResp2SubscriberMode)(this.condition) && !Command_1.default.checkFlag("VALID_IN_SUBSCRIBER_MODE", command.name)) {
          command.reject(new Error("Connection in subscriber mode, only subscriber commands may be used"));
          return command.promise;
        }
        if (this.staleWatch && this.isStaleWatchTransaction(command, stream)) {
          if (!stream || command.name.toLowerCase() === "exec") {
            this.scrubStaleWatch();
          }
          command.reject(new errors_1.WatchError());
          return command.promise;
        }
        if (typeof this.options.commandTimeout === "number") {
          const policy = this.maintenanceManager?.commandTimeoutPolicy();
          if (policy) {
            command.setTimeout(policy.timeout, policy.createTimeoutError);
            command.extendTimeout(policy.timeout, policy.createTimeoutError);
          } else {
            command.setTimeout(this.options.commandTimeout);
          }
        }
        if (!stream && this[HimportCoordinator_1.hasHimportCoordinator] && (0, HimportCoordinator_1.interceptHimportCommand)(this, command, this.status === "ready", () => {
          this.sendCommand(command);
        })) {
          return command.promise;
        }
        const blockingTimeout = this.getBlockingTimeoutInMs(command);
        let writable = (
          // While writes are paused for a connection handoff, every command is
          // retained in the offline queue and replayed after the handoff settles.
          !this.maintenanceManager?.isWritePaused() && (this.status === "ready" || // During handshake, only internal handshake commands may bypass the queue.
          !stream && this.status === "connect" && this.condition?.handshake && (Command_1.default.checkFlag("HANDSHAKE_COMMANDS", command.name) || (0, HimportCoordinator_1.isInternalHimportCommand)(command)) || // Before ready, loading-safe commands remain writable after handshake.
          !stream && this.status === "connect" && !this.condition?.handshake && (0, commands_1.exists)(command.name, { caseInsensitive: true }) && (0, commands_1.hasFlag)(command.name, "loading", { nameCaseInsensitive: true }))
        );
        if (!this.stream) {
          writable = false;
        } else if (!this.stream.writable) {
          writable = false;
        } else if (this.stream._writableState && this.stream._writableState.ended) {
          writable = false;
        }
        if (!writable) {
          if (!this.options.enableOfflineQueue) {
            command.reject(new Error(this.maintenanceManager?.isWritePaused() ? "Command cannot be queued during a connection handoff because enableOfflineQueue is false" : "Stream isn't writeable and enableOfflineQueue options is false"));
            return command.promise;
          }
          if (command.name === "quit" && this.offlineQueue.length === 0) {
            this.disconnect();
            command.resolve(Buffer.from("OK"));
            return command.promise;
          }
          if (debug.enabled) {
            debug("queue command[%s]: %d -> %s(%o)", this._getDescription(), this.condition.select, command.name, command.args);
          }
          this.offlineQueue.push({
            command,
            stream,
            select: this.condition.select
          });
          if (Command_1.default.checkFlag("BLOCKING_COMMANDS", command.name)) {
            const offlineTimeout = this.getConfiguredBlockingTimeout();
            if (offlineTimeout !== void 0) {
              command.setBlockingTimeout(offlineTimeout);
            }
          }
        } else {
          if (debug.enabled) {
            debug("write command[%s]: %d -> %s(%o)", this._getDescription(), this.condition?.select, command.name, command.args);
          }
          if (stream) {
            if ("isPipeline" in stream && stream.isPipeline) {
              stream.write(command.toWritable(stream.destination.redis.stream));
            } else {
              stream.write(command.toWritable(stream));
            }
          } else {
            this.stream.write(command.toWritable(this.stream));
          }
          this.commandQueue.push({
            command,
            stream,
            select: this.condition.select
          });
          this.trackWatchState(command);
          if (blockingTimeout !== void 0) {
            command.setBlockingTimeout(blockingTimeout);
          }
          if (Command_1.default.checkFlag("WILL_DISCONNECT", command.name)) {
            this.manuallyClosing = true;
          }
          if (this.options.socketTimeout !== void 0 && this.socketTimeoutTimer === void 0) {
            this.setSocketTimeout();
          }
        }
        if (command.name.toLowerCase() === "select" && (0, utils_1.isInt)(command.args[0])) {
          const db = parseInt(command.args[0], 10);
          if (this.condition.select !== db) {
            const previousDb = this.condition.select;
            this.condition.select = db;
            this.emit("select", db);
            debug("switch to db [%d]", this.condition.select);
            const reject = command.reject;
            command.reject = (err) => {
              if (err instanceof redis_errors_1.ReplyError && this.condition.select === db) {
                this.condition.select = previousDb;
                debug("select %d rejected, back to db [%d]", db, previousDb);
              }
              reject(err);
            };
          }
        }
        if (!writable || command.isTraced) {
          return command.promise;
        }
        command.isTraced = true;
        return (0, tracing_1.traceCommand)(() => command.promise, () => this._buildCommandContext(command));
      }
      /**
       * Whether this command belongs to a MULTI/EXEC transaction that must abort
       * because its WATCH was invalidated by a connection handoff. A pipelined
       * batch that wraps MULTI is matched command-by-command so the whole batch
       * is rejected uniformly and nothing reaches the wire; standalone MULTI and
       * EXEC cover the `multi({ pipeline: false })` flow.
       */
      isStaleWatchTransaction(command, stream) {
        if (stream) {
          return "isPipeline" in stream && Boolean(stream.containsMulti);
        }
        const name = command.name.toLowerCase();
        return name === "multi" || name === "exec";
      }
      /**
       * Clears an invalidated watch and sends UNWATCH so any watches established
       * after the handoff are dropped too — a retried transaction starts from a
       * pristine watch state.
       */
      scrubStaleWatch() {
        this.staleWatch = false;
        this.unwatch().catch(lodash_1.noop);
      }
      /**
       * Mirrors the server-side watch state of the connection a written command
       * leaves behind, so a handoff can tell whether it invalidates a WATCH.
       */
      trackWatchState(command) {
        if (!this.condition) {
          return;
        }
        switch (command.name.toLowerCase()) {
          case "watch":
            if (!command.inTransaction) {
              this.condition.watching = true;
            }
            break;
          case "unwatch":
          case "exec":
          case "discard":
          case "reset":
            this.condition.watching = false;
            this.staleWatch = false;
            break;
        }
      }
      getBlockingTimeoutInMs(command) {
        if (!Command_1.default.checkFlag("BLOCKING_COMMANDS", command.name)) {
          return void 0;
        }
        const configuredTimeout = this.getConfiguredBlockingTimeout();
        if (configuredTimeout === void 0) {
          return void 0;
        }
        const timeout = command.extractBlockingTimeout();
        if (typeof timeout === "number") {
          if (timeout > 0) {
            return timeout + (this.options.blockingTimeoutGrace ?? RedisOptions_1.DEFAULT_REDIS_OPTIONS.blockingTimeoutGrace);
          }
          return configuredTimeout;
        }
        if (timeout === null) {
          return configuredTimeout;
        }
        return void 0;
      }
      getConfiguredBlockingTimeout() {
        if (typeof this.options.blockingTimeout === "number" && this.options.blockingTimeout > 0) {
          return this.options.blockingTimeout;
        }
        return void 0;
      }
      setSocketTimeout() {
        const stream = this.stream;
        this.armSocketTimeout();
        stream.once("data", () => {
          clearTimeout(this.socketTimeoutTimer);
          this.socketTimeoutTimer = void 0;
          if (this.commandQueue.length === 0)
            return;
          this.setSocketTimeout();
        });
      }
      /**
       * Arms only the timer, deliberately without registering another "data"
       * listener, so a pending timeout can be rescheduled (e.g. relaxed for
       * maintenance) without stacking listeners in setSocketTimeout().
       */
      armSocketTimeout() {
        const stream = this.stream;
        const policy = this.maintenanceManager?.socketTimeoutPolicy() ?? null;
        const timeout = policy ? policy.timeout : this.options.socketTimeout;
        this.socketTimeoutTimer = setTimeout(() => {
          stream.destroy(policy ? policy.createTimeoutError() : new Error(`Socket timeout. Expecting data, but didn't receive any in ${timeout}ms.`));
          this.socketTimeoutTimer = void 0;
        }, timeout);
      }
      /**
       * Extends the deadline of every pending command (written or still queued)
       * so none expires earlier than `timeout` from now. Driven by the
       * maintenance manager when a maintenance window opens.
       */
      extendPendingCommandTimeouts({ timeout, createTimeoutError }) {
        for (const item of this.commandQueue.toArray()) {
          item.command.extendTimeout?.(timeout, createTimeoutError);
        }
        for (const item of this.offlineQueue.toArray()) {
          item.command.extendTimeout?.(timeout, createTimeoutError);
        }
      }
      /**
       * Reschedules a pending socket timeout so the next arm picks up the
       * current timeout policy. Driven by the maintenance manager when a
       * maintenance window opens or the last one closes.
       */
      rearmSocketTimeout() {
        if (this.socketTimeoutTimer === void 0) {
          return;
        }
        clearTimeout(this.socketTimeoutTimer);
        this.socketTimeoutTimer = void 0;
        this.armSocketTimeout();
      }
      /**
       * Replays the offline queue through sendCommand. Shared by the ready
       * handler after a (re)connect and by the maintenance manager after a
       * handoff write pause is resumed.
       */
      flushOfflineQueue() {
        if (this.maintenanceManager?.isWritePaused() || this.offlineQueue.length === 0) {
          return;
        }
        debug("send %d commands in offline queue", this.offlineQueue.length);
        const offlineQueue = this.offlineQueue;
        this.resetOfflineQueue();
        while (offlineQueue.length > 0) {
          const item = offlineQueue.shift();
          if (item.select !== this.condition.select && item.command.name !== "select") {
            this.select(item.select).catch((err) => this.silentEmit("error", err));
          }
          this.sendCommand(item.command, item.stream);
        }
      }
      /**
       * Whether this connection's shape supports a Smart Client Handoff.
       * Subscriber and monitor connections carry state a fresh candidate would
       * lose, so they fall back to the ordinary reconnect path.
       */
      canHandoffConnection() {
        return !this.isMaintHandoffCandidate && this.mode === "normal" && !this.condition?.subscriber;
      }
      /**
       * The endpoint this client is configured against, used as the handoff
       * target when an endpointless MOVING asks for a reconnect against the
       * (re-resolved) configured address. Null for connections a handoff cannot
       * be established for: socket paths, Sentinel, and custom connectors.
       */
      getConfiguredEndpoint() {
        return this.maintConfiguredEndpoint;
      }
      /**
       * Captures the standalone TCP endpoint supplied at construction time before
       * a handoff can replace options.host and options.port with its destination.
       */
      resolveMaintConfiguredEndpoint() {
        if (this.options.sentinels || this.options.Connector || "path" in this.options && this.options.path) {
          return null;
        }
        const { host, port } = this.options;
        if (typeof host !== "string" || typeof port !== "number") {
          return null;
        }
        return { host, port };
      }
      /**
       * Establishes a fully handshaken connection to the given endpoint through
       * a temporary duplicate client. The temporary client keeps owning (and
       * monitoring) the socket until `detachTransport()` is called at the
       * adoption moment, so a failing candidate can never raise an unhandled
       * error event. The temporary client never reconnects on its own.
       */
      async createCandidateConnection(endpoint) {
        if (this.options.sentinels || this.options.Connector || "path" in this.options && this.options.path) {
          throw new Error("Connection handoff is only supported for standalone TCP connections");
        }
        const candidate = this.duplicate({
          host: endpoint.host,
          port: endpoint.port,
          // The candidate must land on the database the connection actually
          // uses, which a runtime SELECT may have changed from options.db.
          db: this.condition?.select ?? this.options.db,
          lazyConnect: true,
          retryStrategy: null,
          reconnectOnError: null,
          himportFieldsets: void 0
        });
        candidate.isMaintHandoffCandidate = true;
        candidate.on("error", lodash_1.noop);
        try {
          await candidate.connect();
        } catch (err) {
          candidate.disconnect();
          throw err;
        }
        return {
          detachTransport: () => candidate.detachReadyTransport(),
          dispose: () => {
            if (candidate.status !== "end") {
              candidate.disconnect();
            }
          }
        };
      }
      /**
       * Detaches this client's transport so another client can adopt it. Only a
       * ready, idle connection in normal mode can be detached; afterwards this
       * client is permanently ended and every listener it registered on the
       * stream is removed.
       */
      detachReadyTransport() {
        if (this.status !== "ready" || this.mode !== "normal" || this.commandQueue.length > 0 || this.offlineQueue.length > 0 || !this.condition || !this.dataHandler) {
          throw new Error("Only a ready and idle candidate connection can be detached");
        }
        const transport = {
          stream: this.stream,
          connector: this.connector,
          condition: this.condition,
          dataHandler: this.dataHandler
        };
        this.maintenanceManager?.reset();
        transport.stream.removeAllListeners("data");
        transport.stream.removeAllListeners("error");
        transport.stream.removeAllListeners("close");
        if (this.socketTimeoutTimer !== void 0) {
          clearTimeout(this.socketTimeoutTimer);
          this.socketTimeoutTimer = void 0;
        }
        this.stream = void 0;
        this.connector = void 0;
        this.dataHandler = void 0;
        this.manuallyClosing = true;
        this.setStatus("end");
        return transport;
      }
      /**
       * Commits a handoff after validating the owner and the ready candidate.
       * Validation precedes detachment so a rejected handoff leaves the candidate
       * owned and disposable. Disposal and installation are synchronous; the
       * offline queue is retained for replay once the caller resumes writes.
       */
      commitHandoff(candidate, endpoint) {
        if (this.status !== "ready") {
          throw new Error(`Cannot adopt a transport while the connection is "${this.status}"`);
        }
        if (this.commandQueue.length > 0) {
          throw new Error("Cannot adopt a transport while commands are awaiting replies");
        }
        if (!this.canHandoffConnection()) {
          throw new Error("Connection no longer supports a handoff");
        }
        const transport = candidate.detachTransport();
        if (this.socketTimeoutTimer !== void 0) {
          clearTimeout(this.socketTimeoutTimer);
          this.socketTimeoutTimer = void 0;
        }
        this.stream.removeAllListeners("data");
        this.stream.removeAllListeners("error");
        this.stream.removeAllListeners("close");
        this.stream.destroy();
        debug("adopt transport %s:%s (epoch %d)", endpoint.host, endpoint.port, this.connectionEpoch + 1);
        if (this.condition?.watching) {
          debug("adopting a transport invalidates an active WATCH");
          this.staleWatch = true;
        }
        this.stream = transport.stream;
        this.connector = transport.connector;
        this.condition = transport.condition;
        if ("host" in this.options) {
          this.options.host = endpoint.host;
          this.options.port = endpoint.port;
        }
        this.connectionEpoch += 1;
        (0, HimportCoordinator_1.getHimportBinding)(this)?.coordinator.beginSession(this);
        this.dataHandler = transport.dataHandler;
        transport.stream.once("error", eventHandler.errorHandler(this));
        transport.stream.once("close", eventHandler.closeHandler(this));
        this.dataHandler.rebind(this, this.maintenanceManager?.handle);
      }
      /**
       * Resolves when every command written to the current connection has
       * received its reply, or rejects when the connection closes first.
       */
      waitForCommandQueueToDrain() {
        if (this.commandQueue.length === 0) {
          return Promise.resolve();
        }
        return new Promise((resolve4, reject) => {
          const onDrained = () => {
            cleanup();
            resolve4();
          };
          const onClose = () => {
            cleanup();
            reject(new Error("Connection closed while waiting for the command queue"));
          };
          const cleanup = () => {
            this.removeListener(DataHandler_1.COMMAND_QUEUE_DRAINED, onDrained);
            this.removeListener("close", onClose);
          };
          this.once(DataHandler_1.COMMAND_QUEUE_DRAINED, onDrained);
          this.once("close", onClose);
        });
      }
      scanStream(options) {
        return this.createScanStream("scan", { options });
      }
      scanBufferStream(options) {
        return this.createScanStream("scanBuffer", { options });
      }
      sscanStream(key, options) {
        return this.createScanStream("sscan", { key, options });
      }
      sscanBufferStream(key, options) {
        return this.createScanStream("sscanBuffer", { key, options });
      }
      hscanStream(key, options) {
        return this.createScanStream("hscan", { key, options });
      }
      hscanBufferStream(key, options) {
        return this.createScanStream("hscanBuffer", { key, options });
      }
      zscanStream(key, options) {
        return this.createScanStream("zscan", { key, options });
      }
      zscanBufferStream(key, options) {
        return this.createScanStream("zscanBuffer", { key, options });
      }
      /**
       * Emit only when there's at least one listener.
       *
       * @ignore
       */
      silentEmit(eventName, arg) {
        let error;
        if (eventName === "error") {
          error = arg;
          if (this.status === "end") {
            return;
          }
          if (this.manuallyClosing) {
            if (error instanceof Error && (error.message === utils_1.CONNECTION_CLOSED_ERROR_MSG || // @ts-expect-error
            error.syscall === "connect" || // @ts-expect-error
            error.syscall === "read")) {
              return;
            }
          }
        }
        if (this.listeners(eventName).length > 0) {
          return this.emit.apply(this, arguments);
        }
        if (error && error instanceof Error) {
          console.error("[ioredis] Unhandled error event:", error.stack);
        }
        return false;
      }
      /**
       * @ignore
       */
      recoverFromFatalError(_commandError, err, options) {
        this.flushQueue(err, options);
        this.silentEmit("error", err);
        this.disconnect(true);
      }
      /**
       * @ignore
       */
      handleReconnection(err, item) {
        let needReconnect = false;
        const ignoreReconnectOnError = Command_1.default.checkFlag("IGNORE_RECONNECT_ON_ERROR", item.command.name) || this.condition?.handshake && Command_1.default.checkFlag("HANDSHAKE_COMMANDS", item.command.name);
        if (this.options.reconnectOnError && !ignoreReconnectOnError) {
          needReconnect = this.options.reconnectOnError(err);
        }
        switch (needReconnect) {
          case 1:
          case true:
            if (this.status !== "reconnecting") {
              this.disconnect(true);
            }
            item.command.reject(err);
            break;
          case 2:
            if (this.status !== "reconnecting") {
              this.disconnect(true);
            }
            if (this.condition?.select !== item.select && item.command.name !== "select") {
              this.select(item.select).catch((err2) => this.silentEmit("error", err2));
            }
            this.sendCommand(item.command);
            break;
          default:
            item.command.reject(err);
        }
      }
      /**
       * @ignore
       */
      _getServerAddress() {
        if ("path" in this.options && this.options.path) {
          return { address: this.options.path, port: void 0 };
        }
        return {
          address: "host" in this.options && this.options.host || "localhost",
          port: "port" in this.options && this.options.port || 6379
        };
      }
      _buildCommandContext(command) {
        const { address, port } = this._getServerAddress();
        return {
          command: command.name,
          args: (0, tracing_1.sanitizeArgs)(command.name, command.args),
          database: this.condition?.select ?? this.options.db ?? 0,
          serverAddress: address,
          serverPort: port
        };
      }
      _buildBatchContext(batchSize) {
        const { address, port } = this._getServerAddress();
        return {
          batchMode: "MULTI",
          batchSize,
          database: this.condition?.select ?? this.options.db ?? 0,
          serverAddress: address,
          serverPort: port
        };
      }
      /**
       * Get description of the connection. Used for debugging.
       */
      _getDescription() {
        let description;
        if ("path" in this.options && this.options.path) {
          description = this.options.path;
        } else if (this.stream && this.stream.remoteAddress && this.stream.remotePort) {
          description = this.stream.remoteAddress + ":" + this.stream.remotePort;
        } else if ("host" in this.options && this.options.host) {
          description = this.options.host + ":" + this.options.port;
        } else {
          description = "";
        }
        if (this.options.connectionName) {
          description += ` (${this.options.connectionName})`;
        }
        return description;
      }
      resetCommandQueue() {
        this.commandQueue = new Deque();
      }
      resetOfflineQueue() {
        this.offlineQueue = new Deque();
      }
      parseOptions(...args) {
        const options = {};
        let isTls = false;
        for (let i = 0; i < args.length; ++i) {
          const arg = args[i];
          if (arg === null || typeof arg === "undefined") {
            continue;
          }
          if (typeof arg === "object") {
            (0, lodash_1.defaults)(options, arg);
          } else if (typeof arg === "string") {
            (0, lodash_1.defaults)(options, (0, utils_1.parseURL)(arg));
            if (arg.startsWith("rediss://")) {
              isTls = true;
            }
          } else if (typeof arg === "number") {
            options.port = arg;
          } else {
            throw new Error("Invalid argument " + arg);
          }
        }
        if (isTls) {
          (0, lodash_1.defaults)(options, { tls: true });
        }
        (0, lodash_1.defaults)(options, _Redis.defaultOptions);
        if (typeof options.port === "string") {
          options.port = parseInt(options.port, 10);
        }
        if (typeof options.db === "string") {
          options.db = parseInt(options.db, 10);
        }
        if (options.replyMapping === "resp3" && options.protocol !== 3) {
          throw new Error('The "resp3" replyMapping is only supported with protocol 3');
        }
        this.options = (0, utils_1.resolveTLSProfile)(options);
      }
      /**
       * Change instance's status
       */
      setStatus(status, arg) {
        if (debug.enabled) {
          debug("status[%s]: %s -> %s", this._getDescription(), this.status || "[empty]", status);
        }
        this.status = status;
        process.nextTick(this.emit.bind(this, status, arg));
      }
      createScanStream(command, { key, options = {} }) {
        return new ScanStream_1.default({
          objectMode: true,
          key,
          redis: this,
          command,
          ...options
        });
      }
      /**
       * Flush offline queue and command queue with error.
       *
       * @param error The error object to send to the commands
       * @param options options
       */
      flushQueue(error, options) {
        options = (0, lodash_1.defaults)({}, options, {
          offlineQueue: true,
          commandQueue: true
        });
        let item;
        if (options.offlineQueue) {
          while (item = this.offlineQueue.shift()) {
            item.command.reject(error);
          }
        }
        if (options.commandQueue) {
          if (this.commandQueue.length > 0) {
            if (this.stream) {
              this.stream.removeAllListeners("data");
            }
            while (item = this.commandQueue.shift()) {
              item.command.reject(error);
            }
          }
        }
      }
      /**
       * Check whether Redis has finished loading the persistent data and is able to
       * process commands.
       */
      _readyCheck(callback) {
        const _this = this;
        this.info(function(err, res) {
          if (err) {
            if (err.message && err.message.includes("NOPERM")) {
              console.warn(`Skipping the ready check because INFO command fails: "${err.message}". You can disable ready check with "enableReadyCheck". More: https://github.com/luin/ioredis/wiki/Disable-ready-check.`);
              return callback(null, {});
            }
            return callback(err);
          }
          if (typeof res !== "string") {
            return callback(null, res);
          }
          const info = {};
          const lines = res.split("\r\n");
          for (let i = 0; i < lines.length; ++i) {
            const [fieldName, ...fieldValueParts] = lines[i].split(":");
            const fieldValue = fieldValueParts.join(":");
            if (fieldValue) {
              info[fieldName] = fieldValue;
            }
          }
          if (!info.loading || info.loading === "0") {
            callback(null, info);
          } else {
            const loadingEtaMs = (info.loading_eta_seconds || 1) * 1e3;
            const retryTime = _this.options.maxLoadingRetryTime && _this.options.maxLoadingRetryTime < loadingEtaMs ? _this.options.maxLoadingRetryTime : loadingEtaMs;
            debug("Redis server still loading, trying again in " + retryTime + "ms");
            setTimeout(function() {
              _this._readyCheck(callback);
            }, retryTime);
          }
        }).catch(lodash_1.noop);
      }
    };
    (0, applyMixin_1.default)(Redis, events_1.EventEmitter);
    (0, transaction_1.addTransactionSupport)(Redis.prototype);
    exports.default = Redis;
  }
});

// node_modules/ioredis/built/index.js
var require_built3 = __commonJS({
  "node_modules/ioredis/built/index.js"(exports, module) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.print = exports.ReplyError = exports.SocketTimeoutDuringMaintenanceError = exports.MaxRetriesPerRequestError = exports.CommandTimeoutDuringMaintenanceError = exports.WatchError = exports.SentinelIterator = exports.SentinelConnector = exports.AbstractConnector = exports.Pipeline = exports.ScanStream = exports.Command = exports.Cluster = exports.Redis = exports.default = void 0;
    exports = module.exports = require_Redis().default;
    var Redis_1 = require_Redis();
    Object.defineProperty(exports, "default", { enumerable: true, get: function() {
      return Redis_1.default;
    } });
    var Redis_2 = require_Redis();
    Object.defineProperty(exports, "Redis", { enumerable: true, get: function() {
      return Redis_2.default;
    } });
    var cluster_1 = require_cluster();
    Object.defineProperty(exports, "Cluster", { enumerable: true, get: function() {
      return cluster_1.default;
    } });
    var Command_1 = require_Command();
    Object.defineProperty(exports, "Command", { enumerable: true, get: function() {
      return Command_1.default;
    } });
    var ScanStream_1 = require_ScanStream();
    Object.defineProperty(exports, "ScanStream", { enumerable: true, get: function() {
      return ScanStream_1.default;
    } });
    var Pipeline_1 = require_Pipeline();
    Object.defineProperty(exports, "Pipeline", { enumerable: true, get: function() {
      return Pipeline_1.default;
    } });
    var AbstractConnector_1 = require_AbstractConnector();
    Object.defineProperty(exports, "AbstractConnector", { enumerable: true, get: function() {
      return AbstractConnector_1.default;
    } });
    var SentinelConnector_1 = require_SentinelConnector();
    Object.defineProperty(exports, "SentinelConnector", { enumerable: true, get: function() {
      return SentinelConnector_1.default;
    } });
    Object.defineProperty(exports, "SentinelIterator", { enumerable: true, get: function() {
      return SentinelConnector_1.SentinelIterator;
    } });
    var errors_1 = require_errors2();
    Object.defineProperty(exports, "WatchError", { enumerable: true, get: function() {
      return errors_1.WatchError;
    } });
    Object.defineProperty(exports, "CommandTimeoutDuringMaintenanceError", { enumerable: true, get: function() {
      return errors_1.CommandTimeoutDuringMaintenanceError;
    } });
    Object.defineProperty(exports, "MaxRetriesPerRequestError", { enumerable: true, get: function() {
      return errors_1.MaxRetriesPerRequestError;
    } });
    Object.defineProperty(exports, "SocketTimeoutDuringMaintenanceError", { enumerable: true, get: function() {
      return errors_1.SocketTimeoutDuringMaintenanceError;
    } });
    exports.ReplyError = require_redis_errors().ReplyError;
    Object.defineProperty(exports, "Promise", {
      get() {
        console.warn("ioredis v5 does not support plugging third-party Promise library anymore. Native Promise will be used.");
        return Promise;
      },
      set(_lib) {
        console.warn("ioredis v5 does not support plugging third-party Promise library anymore. Native Promise will be used.");
      }
    });
    function print(err, reply2) {
      if (err) {
        console.log("Error: " + err);
      } else {
        console.log("Reply: " + reply2);
      }
    }
    exports.print = print;
  }
});

// src/mcp/main.ts
import { readFileSync as readFileSync7 } from "node:fs";
import { join as join9 } from "node:path";

// src/host/paths.ts
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// src/shared/locales/en-backend.ts
var enBackend = {
  "SQL 编辑器": "SQL Editor",
  "控制台结果区": "Console Results",
  "数据表标签页": "Data Table Tabs",
  "数据源树": "Data Source Tree",
  "Redis 命令框": "Redis Command Box",
  "执行（有选中内容时只执行选中部分）": "Run (runs only the selection when there is one)",
  "只执行光标所在的那条语句": "Run only the statement at the cursor",
  "补全表名、库名、列名与关键字": "Complete table, database, and column names and keywords",
  "把编辑器里的 SQL 存成 .sql 文件": "Save the SQL in the editor as a .sql file",
  "查看执行计划（不执行语句）": "View execution plan (without running the statement)",
  "注释或取消注释选中的行": "Comment or uncomment selected lines",
  "清空编辑器（不影响已拿到的结果）": "Clear the editor (does not affect results already retrieved)",
  "格式化 SQL": "Format SQL",
  "回看上一条执行过的语句": "Recall the previous executed statement",
  "回看下一条执行过的语句": "Recall the next executed statement",
  "跳到结果筛选框": "Jump to the result filter box",
  "重新执行当前语句（不刷新页面）": "Rerun the current statement (without refreshing the page)",
  "跳到 WHERE 输入框": "Jump to the WHERE input",
  "只刷新当前页（重算总数）": "Refresh only the current page (recalculate the total)",
  "跳到筛选框": "Jump to the filter box",
  "重读当前数据源的结构": "Reload the structure of the current data source",
  "清空命令框": "Clear the command box",
  "keybindings 必须是对象": "keybindings must be an object",
  "数据库名（可留空）": "Database name (optional)",
  "OceanBase MySQL 模式的租户库名（可留空）": "Tenant database name in OceanBase MySQL mode (optional)",
  "OceanBase Oracle 模式的 Schema/Service（可留空）": "Schema/Service in OceanBase Oracle mode (optional)",
  "服务名（Service Name），例如 ORCLPDB1": "Service name, e.g. ORCLPDB1",
  "模式名（Schema，可留空）": "Schema name (optional)",
  "数据库名（留空时连当前用户的默认库）": "Database name (leave empty to connect to the current user's default database)",
  "数据库文件路径，例如 D:/data/app.db 或 :memory:": "Database file path, e.g. D:/data/app.db or :memory:",
  "数据库名，例如 master": "Database name, e.g. master",
  "Redis 逻辑库序号（0-15）": "Redis logical database index (0-15)",
  "OceanBase（MySQL 模式）": "OceanBase (MySQL Mode)",
  "OceanBase（Oracle 模式）": "OceanBase (Oracle Mode)",
  "达梦 DM": "Dameng DM",
  "自定义 JDBC": "Custom JDBC",
  "数据源树现在会显示表注释": "The data source tree now shows table comments",
  "表名后面带着表注释，达梦、Oracle 与 MySQL 都能读到；行宽不够时注释随表名一起截断。": "Table comments appear after table names in Dameng, Oracle, and MySQL; when the column is too narrow, the comment is truncated together with the name.",
  "不想看注释的话，可以在「设置 → 数据源」里关掉。": "If you don't want to see comments, turn them off in Settings → Data Sources.",
  "归档条目过多": "Too many archive entries",
  "解压后的归档超过大小限制": "Extracted archive exceeds the size limit",
  "zip 文件缺少中央目录": "zip file is missing the central directory",
  "zip 中央目录损坏": "zip central directory is corrupt",
  "不支持 zip64 压缩包": "zip64 archives are not supported",
  "tar 条目大小非法": "Invalid tar entry size",
  "tar 头校验和非法": "Invalid tar header checksum",
  "tar 解压后过大": "Extracted tar content is too large",
  "无法识别的压缩包格式，只支持 zip 与 tar.gz": "Unrecognized archive format; only zip and tar.gz are supported",
  "插件已卸载，无法启动数据库桥": "Plugin has been unloaded; cannot start the database bridge",
  "数据库桥返回未知错误": "The database bridge returned an unknown error",
  "插件已卸载": "Plugin has been unloaded",
  "Java 数据库桥未启动": "Java database bridge has not started",
  "连接参数必须是对象": "Connection parameters must be an object",
  "jar 必须是对象": "jar must be an object",
  "连接标识无效": "Invalid connection ID",
  "schema 选择必须是字符串数组或 null": "Schema selection must be a string array or null",
  "Redis 库选择必须是数字数组": "Redis database selection must be a number array",
  "连接内容无效": "Invalid connection data",
  "名称": "Name",
  "驱动": "Driver",
  "自定义驱动": "Custom driver",
  "主机": "Host",
  "端口": "Port",
  "用户名": "User",
  "数据库": "Database",
  "SQLite 连接需要数据库文件路径（database），例如 D:/data/app.db 或 :memory:": "SQLite connections require a database file path (database), e.g. D:/data/app.db or :memory:",
  "Redis 库序号": "Redis database index",
  "提示标识无效": "Invalid notice ID",
  "设置内容无效": "Invalid settings data",
  "最大返回行数": "Maximum rows returned",
  "查询超时（秒）": "Query timeout (seconds)",
  "连接超时（秒）": "Connection timeout (seconds)",
  "Redis SCAN 数量": "Redis SCAN count",
  "Java 路径": "Java path",
  "Maven 镜像只能是 central 或 aliyun": "Maven mirror must be central or aliyun",
  "allowAgentWrites 必须是布尔值": "allowAgentWrites must be a boolean",
  "confirmDestructive 必须是布尔值": "confirmDestructive must be a boolean",
  "consoleActions 必须是数组": "consoleActions must be an array",
  "consoleAutoComplete 必须是布尔值": "consoleAutoComplete must be a boolean",
  "toolbarActions 必须是数组": "toolbarActions must be an array",
  "showTableComments 必须是布尔值": "showTableComments must be a boolean",
  "驱动内容无效": "Invalid driver data",
  "内置驱动的 ID 不可修改": "Built-in driver IDs cannot be modified",
  "驱动名称": "Driver name",
  "数据库类型": "Database type",
  "自定义驱动只支持 SQL 数据库": "Custom drivers only support SQL databases",
  "驱动类": "Driver class",
  "JDBC URL 模板": "JDBC URL template",
  "URL 模板必须包含 {{host}} 与 {{port}} 占位符": "The URL template must contain {{host}} and {{port}} placeholders",
  "Redis 连接不使用 JDBC 驱动": "Redis connections do not use a JDBC driver",
  "未指定自定义驱动": "No custom driver specified",
  "请检查网络，或在设置中切换 Maven 镜像。": "Check your network, or switch the Maven mirror in Settings.",
  "下载的驱动文件过大": "Downloaded driver file is too large",
  "驱动校验文件过大": "Driver checksum file is too large",
  "解压 Java 运行环境失败": "Failed to extract the Java runtime",
  "下载的 Java 运行环境不完整": "Downloaded Java runtime is incomplete",
  "解压后没有找到 bin/java": "bin/java was not found after extraction",
  "下载 Java 运行环境失败": "Failed to download the Java runtime",
  "Java 镜像列表重定向到外部地址": "Java mirror listing redirected to an external address",
  "Java 镜像列表过大": "Java mirror listing is too large",
  "Java 镜像里没有找到可下载的运行环境": "No downloadable runtime found in the Java mirror",
  "Java 镜像返回了外部下载地址": "Java mirror returned an external download address",
  "Java 镜像重定向到外部地址": "Java mirror redirected to an external address",
  "Java 镜像重定向次数过多": "Too many redirects from the Java mirror",
  "下载的 Java 运行环境过大": "Downloaded Java runtime is too large",
  "读取 Java 运行环境安装包失败": "Failed to read the Java runtime package",
  "请安装 JDK 或在“设置”中填写 java 路径。": "Please install a JDK or enter the Java path in Settings.",
  "ioredis 未导出 Redis 构造器": "ioredis does not export a Redis constructor",
  "该连接不是 Redis 连接": "This connection is not a Redis connection",
  "连接尚未打开": "Connection is not open",
  "SCAN 返回了意外的结果": "SCAN returned an unexpected result",
  "命令不能为空": "Command cannot be empty",
  "当前操作不允许写命令": "Write commands are not allowed for this operation",
  "该连接已标记为只读，拒绝写命令": "This connection is marked read-only; write commands are rejected",
  "请求体过大": "Request body is too large",
  "请求体必须是 JSON 对象": "Request body must be a JSON object",
  "ids 必须是数组": "ids must be an array",
  "缺少连接草稿": "Missing connection draft",
  "Redis 连接没有补全元数据": "Redis connections have no completion metadata",
  "必须选择 Schema": "A schema must be selected",
  "必须提供 schema 与表名": "Schema and table name are required",
  "Redis 连接没有 DDL": "Redis connections have no DDL",
  "显示的是上次读取的缓存定义": "Showing the cached definition from the last read",
  "SQL 不能为空": "SQL cannot be empty",
  "action 必须是 start、commit 或 rollback": "action must be start, commit, or rollback",
  "必须提供 key": "A key is required",
  "缺少 driverId": "Missing driverId",
  "请求被拒绝": "Request denied",
  "只接受 POST 请求": "Only POST requests are accepted",
  "未知接口": "Unknown endpoint",
  "文件不存在，连接时会新建一个空数据库": "The file does not exist; an empty database will be created on connection",
  "表": "Table",
  "视图": "View",
  "存储过程": "Stored procedure",
  "函数": "Function",
  "序列": "Sequence",
  "触发器": "Trigger",
  "数据库对象": "Database object",
  "该连接不是 JDBC 连接": "This connection is not a JDBC connection",
  "未找到 Java 运行时（需要 8 及以上）": "Java runtime not found (Java 8 or later required)",
  "Java 数据库桥未构建": "Java database bridge has not been built",
  "数据库/服务名不能包含空白或 ? # 字符": "Database/service name cannot contain whitespace or ? # characters",
  "Oracle 连接必须填写服务名（Service Name）": "Oracle connections require a service name",
  "未找到 Java": "Java not found",
  "连接已断开": "Connection closed",
  "请先连接数据库。": "Please connect to the database first.",
  "服务器没有返回 DDL 文本": "The server returned no DDL text",
  "sqlite_master 没有返回定义": "sqlite_master returned no definition",
  "OBJECT_DEFINITION 没有返回内容（可能没有查看定义的权限）": "OBJECT_DEFINITION returned no content (you may lack permission to view the definition)",
  "pg_sequences 没有返回内容": "pg_sequences returned no content",
  "sys.sequences 没有返回内容": "sys.sequences returned no content",
  "pg_get_triggerdef 没有返回内容": "pg_get_triggerdef returned no content",
  "pg_get_viewdef 没有返回内容": "pg_get_viewdef returned no content",
  "参数 db 必须是数字": "Parameter db must be a number",
  "请先在右侧 Database 面板新建连接": "Create a connection in the Database panel on the right first",
  "Display name, for example 演示 MySQL.": "Display name, for example Demo MySQL.",
  "自定义驱动没有预设端口，必须显式指定 port（1-65535）": "Custom drivers have no preset port; specify port explicitly (1-65535)",
  "已保存；可用 db_test_connection 验证，或 db_refresh_connection 拉取结构缓存。": "Saved; use db_test_connection to verify, or db_refresh_connection to fetch the structure cache.",
  "只读属性只在新增连接时设置，创建后不能修改；如需变更请新建一个连接": "Read-only can only be set when creating a connection and cannot be changed afterwards; create a new connection to change it",
  "已保存；下一次调用时会用新参数重新连接。": "Saved; the next call will reconnect with the new parameters.",
  "删除数据源需要确认": "Deleting a data source requires confirmation",
  "必须提供 connection 或 draft": "Either connection or draft is required",
  "Redis 连接已建立": "Redis connection established",
  "Redis 连接没有 schema，请使用 db_redis_scan": "Redis connections have no schema; use db_redis_scan",
  "Redis 连接不支持对象浏览": "Redis connections do not support object browsing",
  "Redis 连接不支持表结构": "Redis connections do not support table descriptions",
  "Redis 连接请使用 db_redis_command": "Use db_redis_command for Redis connections",
  "当前配置不允许代理执行写语句": "Current settings do not allow the agent to run write statements",
  "可在右侧 Database 设置中开启 allowAgentWrites，或使用只读语句；只读连接永远拒绝写操作": "Enable allowAgentWrites in the Database settings on the right, or use read-only statements; read-only connections always reject writes",
  "当前配置不允许代理执行会真实运行的写语句": "Current settings do not allow the agent to run write statements that actually execute",
  "EXPLAIN ANALYZE 会执行语句；可改用不带 ANALYZE 的 EXPLAIN，或在设置中开启 allowAgentWrites": "EXPLAIN ANALYZE executes the statement; use EXPLAIN without ANALYZE instead, or enable allowAgentWrites in Settings"
};

// src/shared/locales/en-dynamic.ts
var enDynamic = {
  "\n离线可用 · 结构更新于 {p1}": "\nAvailable offline · structure updated {p1}",
  "-- {p1} 只有二进制或生成列，未导出 INSERT": "-- {p1} has only binary or generated columns; INSERT not exported",
  "-- {p1} 的建表语句": "-- Create table statement for {p1}",
  "Java {p1} · {p2}{p3}{p4}": "Java {p1} · {p2}{p3}{p4}",
  "Redis 逻辑库 db{p1}{p2}": "Redis logical database db{p1}{p2}",
  "SQL 已导出 {p1} 行": "SQL exported {p1} rows",
  '[completion] {p1} ms · {p2} 个候选 · 前缀 "{p3}"': '[completion] {p1} ms · {p2} candidates · prefix "{p3}"',
  "db{p1}（默认）": "db{p1} (default)",
  "{p1} / {p2} 个键": "{p1} / {p2} keys",
  "{p1} · {p2}:{p3}{p4}{p5}": "{p1} · {p2}:{p3}{p4}{p5}",
  "{p1} · {p2}{p3}": "{p1} · {p2}{p3}",
  "{p1} · 完整值": "{p1} · full value",
  "{p1} · 类型 {p2}": "{p1} · type {p2}",
  "{p1} 个键": "{p1} keys",
  "{p1} 导出已取消": "{p1} export cancelled",
  "{p1} 已复制": "{p1} copied",
  "{p1} 已导出 {p2} 行": "{p1} exported {p2} rows",
  "{p1} 正在取 {p2} 行…": "{p1} fetching {p2} rows…",
  "{p1} 秒": "{p1} seconds",
  "{p1} 聚焦这里": "{p1} focuses here",
  "{p1} 行 · {p2}": "{p1} rows · {p2}",
  "{p1} 条": "{p1} keys",
  "{p1} 个对象匹配": "{p1} matching objects",
  "第 {p1} 条 · {p2} 行 · {p3}": "Script {p1} · {p2} rows · {p3}",
  "结果已截断，仅取回 {p1} 行": "Result truncated; only {p1} rows returned",
  "已选 {p1} 行": "Selected {p1} rows",
  "上限 {p1} 行": "Limit {p1} rows",
  "收藏 · {p1}": "Pinned · {p1}",
  "最近执行 · {p1}": "Recent · {p1}",
  "{p1} 行受影响": "{p1} row(s) affected",
  "{p1}.{p2} 的{p3}": "{p3} of {p1}.{p2}",
  "{p1}（{p2}）": "{p1} ({p2})",
  "{p1}（自定义）": "{p1} (custom)",
  "{p1}：{p2} 同时绑给了{p3}": "{p1}: {p2} is also bound to {p3}",
  "一次取回全部结果（最多 {p1} 行）": "Fetch all rows at once (up to {p1} rows)",
  "全部 CSV（最多 {p1} 行）": "All CSV (up to {p1} rows)",
  "全部 JSON（最多 {p1} 行）": "All JSON (up to {p1} rows)",
  "全部 Markdown（最多 {p1} 行）": "All Markdown (up to {p1} rows)",
  "全部 SQL（最多 {p1} 行）": "All SQL (up to {p1} rows)",
  "再显示 {p1} 个（还有 {p2} 个）": "Show {p1} more ({p2} remaining)",
  "即将顺序执行 {p1} 条语句（含写语句），可能修改或删除数据。": "About to run {p1} statements sequentially (including writes); data may be modified or deleted.",
  "取消「{p1}」列的筛选": 'Clear filter for column "{p1}"',
  "复制列名「{p1}」": 'Copy column name "{p1}"',
  "复制整行（{p1} 列，制表符分隔）": "Copy entire row ({p1} columns, tab-separated)",
  "复制本列值（{p1} 行）": "Copy this column's values ({p1} rows)",
  "复制查询语句（{p1} 列）": "Copy query ({p1} columns)",
  "展开{p1}": "Expand {p1}",
  "已选 CSV（{p1} 行）": "Selected CSV ({p1} rows)",
  "已选 JSON（{p1} 行）": "Selected JSON ({p1} rows)",
  "已选 Markdown（{p1} 行）": "Selected Markdown ({p1} rows)",
  "已选 SQL（{p1} 行）": "Selected SQL ({p1} rows)",
  "已顺序执行 {p1} 条语句": "Ran {p1} statements sequentially",
  "当前页 CSV（{p1} 行）": "Current page CSV ({p1} rows)",
  "当前页 JSON（{p1} 行）": "Current page JSON ({p1} rows)",
  "当前页 Markdown（{p1} 行）": "Current page Markdown ({p1} rows)",
  "当前页 SQL（{p1} 行）": "Current page SQL ({p1} rows)",
  "快捷键 {p1} 的值必须是字符串": "The value of shortcut {p1} must be a string",
  "按 {p1} 排序": "Sort by {p1}",
  "按 {p1} 筛选（包含匹配）": "Filter by {p1} (contains)",
  "按任意列在网格里显示的文字过滤当前页（{p1} 聚焦，Esc 清空）": "Filter the current page by displayed text in any column ({p1} to focus, Esc to clear)",
  "收起{p1}": "Collapse {p1}",
  "文件过大：{p1}（上限 {p2} MB）": "File too large: {p1} (limit {p2} MB)",
  "方言：{p1}": "Dialect: {p1}",
  "无法识别的组合键：{p1}（需要 Ctrl/⌘、Alt 或功能键）": "Unrecognized key combination: {p1} (requires Ctrl/⌘, Alt, or a function key)",
  "显示全部列（已隐藏 {p1} 列）": "Show all columns ({p1} hidden)",
  "显示剩余 {p1} 个": "Show remaining {p1}",
  "未知的快捷键：{p1}": "Unknown shortcut: {p1}",
  "未读取到{p1}定义，请在 SQL 控制台查看。": "Could not read the {p1} definition; view it in the SQL console.",
  "清除 {p1} 的筛选": "Clear filter for {p1}",
  "离线缓存 · {p1}，连接后自动更新": "Offline cache · {p1}, refreshed automatically after connecting",
  "第 {p1}/{p2} 条语句执行失败：{p3}": "Statement {p1}/{p2} failed: {p3}",
  "筛选 {p1}": "Filter {p1}",
  "筛选{p1}": "Filter {p1}",
  "筛选{p1}…": "Filter {p1}…",
  "结果只取回了前 {p1} KB，正在读取完整值…": "Only the first {p1} KB was retrieved; loading the full value…",
  "缓存 {p1}": "Cached {p1}",
  "编辑连接 · {p1}": "Edit connection · {p1}",
  "编辑驱动 · {p1}": "Edit driver · {p1}",
  "调整 {p1} 列宽": "Adjust width of column {p1}",
  "输入 SQL，{p1} 执行（有选中内容时只执行选中部分），{p2} 补全表名和列名（`表.` 后补全列名），{p3} 存成 .sql，{p4} 查看执行计划，{p5} 清空编辑器，{p6} 注释，{p7} 执行光标所在的语句，{p8} 格式化，{p9} / {p10} 切换历史（可在设置里改）": "Enter SQL; {p1} to run (runs only the selection when text is selected), {p2} to complete table and column names (complete columns after `table.`), {p3} to save as .sql, {p4} to explain, {p5} to clear the editor, {p6} to comment, {p7} to run the statement at the caret, {p8} to format, {p9} / {p10} to switch history (configurable in Settings)",
  "连接 {p1}": "Connect {p1}",
  "连接到 {p1}:{p2}": "Connect to {p1}:{p2}",
  "连接成功 · {p1} {p2} · {p3}{p4}": "Connected · {p1} {p2} · {p3}{p4}",
  "选择第 {p1} 行": "Select row {p1}",
  "键名（{p1} 个）": "Key names ({p1})",
  "默认{p1}": "Default{p1}",
  "；": "; ",
  "默认（{p1}）": "Default ({p1})",
  "第": "Script",
  "行": "rows",
  "· 删除于": "· deleted at",
  "值太大，只显示了前": "Value too large; only the first",
  "KB；复制按钮拿到的是完整值。": "KB is shown; the copy button returns the full value.",
  "个键": "keys",
  "zip 条目解压后过大：{p1}": "zip entry too large when extracted: {p1}",
  "zip 条目过大：{p1}": "zip entry too large: {p1}",
  "zip 条目损坏：{p1}": "zip entry corrupt: {p1}",
  "zip 条目数据不完整：{p1}": "zip entry data incomplete: {p1}",
  "不支持 zip 压缩方式 {p1}": "Unsupported zip compression method {p1}",
  "zip 解压后过大：{p1}": "zip entry exceeds size limit after extraction: {p1}",
  "tar 条目过大：{p1}": "tar entry too large: {p1}",
  "tar 条目数据不完整：{p1}": "tar entry data incomplete: {p1}",
  "无法启动 Java 进程：{p1}": "Failed to start Java process: {p1}",
  "Java 数据库桥已退出（code={p1}, signal={p2}）": "Java database bridge exited (code={p1}, signal={p2})",
  "数据库操作超时（{p1} 秒）": "Database operation timed out ({p1} seconds)",
  "写入 Java 桥失败：{p1}": "Failed to write to Java bridge: {p1}",
  "{p1} 必须是字符串": "{p1} must be a string",
  "{p1} 不能超过 {p2} 个字符": "{p1} cannot exceed {p2} characters",
  "{p1} 不能为空": "{p1} cannot be empty",
  "{p1} 必须是 1-65535 的整数": "{p1} must be an integer between 1 and 65535",
  "{p1} 必须是 {p2}-{p3} 的整数": "{p1} must be an integer between {p2} and {p3}",
  "连接参数不能超过 {p1} 项": "Connection parameters cannot exceed {p1} entries",
  "非法的参数名：{p1}": "Invalid parameter name: {p1}",
  "参数 {p1} 的值必须是字符串": "Value of parameter {p1} must be a string",
  "参数 {p1} 的值过长": "Value of parameter {p1} is too long",
  "非法的 Maven 坐标：{p1}:{p2}:{p3}": "Invalid Maven coordinates: {p1}:{p2}:{p3}",
  "连接不存在：{p1}": "Connection not found: {p1}",
  "未知的驱动：{p1}": "Unknown driver: {p1}",
  "自定义驱动不存在：{p1}": "Custom driver not found: {p1}",
  "回收站中没有该连接：{p1}": "Connection not found in Trash: {p1}",
  "非法的驱动类：{p1}": "Invalid driver class: {p1}",
  "请提供 1-{p1} 个 jar 坐标": "Provide 1–{p1} jar coordinates",
  "该驱动仍被 {p1} 个连接使用：{p2}": "Driver is still used by {p1} connections: {p2}",
  "驱动 jar 尚未下载：{p1}": "Driver jars not downloaded: {p1}",
  '请先调用工具 db_download_driver（driver: "{p1}"）下载。': 'Call db_download_driver (driver: "{p1}") first.',
  "下载驱动失败（HTTP {p1}）：{p2}": "Failed to download driver (HTTP {p1}): {p2}",
  "安装包超过 {p1} 字节（收到 {p2} 字节）": "Package exceeds {p1} bytes (received {p2} bytes)",
  "无法连接 Maven 仓库：{p1}": "Cannot connect to Maven repository: {p1}",
  "下载内容不是有效的 jar：{p1}": "Downloaded content is not a valid jar: {p1}",
  "前几个字节：{p1}": "First bytes: {p1}",
  "校验文件超过 {p1} 字节（收到 {p2} 字节）": "Checksum file exceeds {p1} bytes (received {p2} bytes)",
  "驱动校验失败：{p1}": "Driver checksum verification failed: {p1}",
  "期望 SHA-1 {p1}，实际 {p2}": "Expected SHA-1 {p1}, got {p2}",
  "写入驱动文件失败：{p1}": "Failed to write driver file: {p1}",
  "{p1} 不可用": "{p1} is unavailable",
  "未找到 Java（需要 8 及以上）。{p1}也可以在“设置 → 运行环境”里下载 Java 运行环境。": "Java not found (8 or later required). {p1}You can also download a Java runtime in Settings → Runtime.",
  "暂不支持为 {p1} 自动下载 Java，请手动安装 JDK 8+": "Automatic Java download is not supported for {p1}; install JDK 8+ manually",
  "{p1}。如果网络访问不了 GitHub，请手动安装 JDK 8+ 或在设置里填写 java 路径。": "{p1}. If GitHub is unreachable, install JDK 8+ manually or set the Java path in Settings.",
  "无法访问 Java 镜像 {p1}": "Cannot access Java mirror {p1}",
  "访问 Java 镜像失败（HTTP {p1}）": "Failed to access Java mirror (HTTP {p1})",
  "列表超过 {p1} 字节（收到 {p2} 字节）": "Listing exceeds {p1} bytes (received {p2} bytes)",
  "无法访问 {p1}": "Cannot access {p1}",
  "下载 Java 运行环境失败（HTTP {p1}）": "Failed to download Java runtime (HTTP {p1})",
  "只收到 {p1} 字节": "Only {p1} bytes received",
  "Redis 驱动不可用：{p1}": "Redis driver unavailable: {p1}",
  "读取键 {p1} 的类型失败：{p2}": "Failed to read the type of key {p1}: {p2}",
  "无法连接 Redis {p1}:{p2}：{p3}": "Cannot connect to Redis {p1}:{p2}: {p3}",
  "无法打开 Redis db{p1}：{p2}": "Cannot open Redis db{p1}: {p2}",
  "SCAN 失败：{p1}": "SCAN failed: {p1}",
  "键不存在：{p1}": "Key not found: {p1}",
  "读取键 {p1} 失败：{p2}": "Failed to read key {p1}: {p2}",
  "该命令被插件禁止执行：{p1}": "This command is blocked by the plugin: {p1}",
  "Redis 命令执行失败：{p1}": "Redis command failed: {p1}",
  "未知的接口：{p1}": "Unknown API endpoint: {p1}",
  "驱动不存在：{p1}": "Driver not found: {p1}",
  "非法密码变量名：{p1}": "Invalid secret name: {p1}",
  "缺少 {p1}，请在插件目录运行 npm run build:bridge。": "Missing {p1}; run npm run build:bridge in the plugin directory.",
  "无法启动 Java 数据库桥：{p1}": "Failed to start the Java database bridge: {p1}",
  "连接失败：{p1}": "Connection failed: {p1}",
  "不支持查看{p1}的 DDL": "Viewing DDL for {p1} is not supported",
  "服务器取不到 DDL：{p1}": "Could not retrieve DDL from the server: {p1}",
  "服务器没有返回{p1}的定义": "Server did not return a definition for {p1}",
  "恢复执行计划开关失败：{p1}": "Failed to restore the execution-plan setting: {p1}",
  "DBMS_XPLAN 不可用：{p1}": "DBMS_XPLAN unavailable: {p1}",
  "缺少参数 {p1}": "Missing parameter {p1}",
  "参数 {p1} 必须是字符串": "Parameter {p1} must be a string",
  "参数 {p1} 必须是数字": "Parameter {p1} must be a number",
  "参数 {p1} 必须是对象": "Parameter {p1} must be an object",
  "可用连接：{p1}": "Available connections: {p1}",
  "请再次调用并传入 confirm: true 以删除「{p1}」。": 'Call again with confirm: true to delete "{p1}".',
  "编辑 {name}": "Edit {name}",
  "删除 {name}": "Delete {name}",
  "例如 C:\\\\\\\\Program Files\\\\\\\\Java\\\\\\\\jdk-21\\\\\\\\bin\\\\\\\\java.exe": "For example C:\\Program Files\\Java\\jdk-21\\bin\\java.exe"
};

// src/shared/locales/en-shell.ts
var enShell = {
  // Tab titles and guide (index.tsx)
  "数据库": "Database",
  "数据表": "Data Table",
  "查询控制台": "SQL Console",
  "浏览和查询 MySQL、Oracle、达梦、OceanBase 与 Redis 数据源": "Browse and query MySQL, Oracle, Dameng, OceanBase and Redis data sources",
  // Data-source toolbar (toolbaractions.tsx, App.tsx)
  "新增": "Add",
  "编辑": "Edit",
  "刷新": "Refresh",
  "删除": "Delete",
  "筛选": "Filter",
  "控制台": "Console",
  "回收站": "Trash",
  "设置": "Settings",
  "新增数据源": "Add data source",
  "编辑选中的数据源": "Edit the selected data source",
  "刷新选中的数据源": "Refresh the selected data source",
  "删除选中的数据源": "Delete the selected data source",
  "筛选库表": "Filter databases and tables",
  "筛选键": "Filter keys",
  "关闭筛选框": "Close filter",
  "更多操作": "More Actions",
  "数据库工具栏": "Database Toolbar",
  // Shared UI controls (ui.tsx)
  "查找{label}…": "Find {label}…",
  "查找{label}": "Find {label}",
  "没有匹配项": "No matches",
  "关闭": "Close",
  "取消": "Cancel",
  "确定": "OK",
  // API errors (api.ts)
  "接口返回了无法解析的响应（HTTP {n}）": "Unparseable response from the API (HTTP {n})",
  "请求失败": "Request failed",
  // Formatting helpers (format.ts, relativetime.ts)
  "未选择": "Not selected",
  "永久": "Never",
  "已过期": "Expired",
  "表": "Table",
  "视图": "View",
  "存储过程": "Stored Procedure",
  "函数": "Function",
  "序列": "Sequence",
  "触发器": "Trigger",
  "对象": "Object",
  "刚刚": "Just now",
  " 条": " items",
  "{n} 分钟前": "{n} minute ago",
  "{minutes} 分钟前": "{minutes} minutes ago",
  "{n} 小时前": "{n} hour ago",
  "{hours} 小时前": "{hours} hours ago",
  "{n} 天前": "{n} day ago",
  "{days} 天前": "{days} days ago",
  // Common buttons and confirmations (App.tsx, ui.tsx)
  "确认操作": "Confirm Action",
  "继续": "Continue",
  "复制": "Copy",
  "复制错误信息": "Copy error details",
  "去设置": "Go to Settings",
  "连接": "Connect",
  "断开": "Disconnect",
  "可用": "Available",
  "未找到": "Not Found",
  // Startup / setup banners (App.tsx)
  "正在加载数据源…": "Loading data sources…",
  "未检测到 Java，关系型数据库暂时无法连接。可在「运行环境」里下载 Java 或填写已有的 java 路径。": "Java was not detected, so relational database connections are unavailable for now. Download Java in Runtime or enter an existing Java path.",
  "JDBC 桥接器缺失，SQL 连接将不可用。可在插件目录运行 npm run build:bridge。": "The JDBC bridge is missing, so SQL connections will not work. Run npm run build:bridge in the plugin directory.",
  // Status bar (App.tsx)
  "尚未选择数据源": "No data source selected",
  "该数据源": "this data source",
  "正在缓存结构…": "Caching structure…",
  "缓存结构 {n}/{n}": "Caching structure {n}/{n}",
  "缓存结构 {done}/{total}": "Caching structure {done}/{total}",
  "打开设置 → 运行环境": "Open Settings → Runtime",
  "未找到 · 去设置": "Not Found · Go to Settings",
  "连接 ID：{id}": "Connection ID: {id}",
  "后台正在缓存 {name} 的表结构描述": "Caching table structure descriptions for {name} in the background",
  // Toolbar / modal titles with dynamic parts (App.tsx)
  "查询控制台（{selectedSchema}）": "SQL Console ({selectedSchema})",
  "回收站（{n}）": "Trash ({n})",
  "筛选库表（{shortcut}）": "Filter databases and tables ({shortcut})",
  // DDL modal (App.tsx)
  "按结构重建的 DDL": "DDL reconstructed from the structure",
  "服务器返回的 DDL": "DDL returned by the server",
  "正在读取 DDL…": "Loading DDL…",
  // Toast notifications (App.tsx)
  "DDL 已复制": "DDL copied",
  "设置已保存": "Settings saved",
  "驱动依赖已就绪": "Driver dependencies are ready",
  "Java 运行环境已就绪": "Java runtime is ready",
  "Java 已下载，但没有检测到可执行文件": "Java was downloaded, but no executable was detected",
  "自定义驱动已删除": "Custom driver deleted",
  "连接已移入回收站": "Connection moved to Trash",
  "连接已彻底删除": "Connection permanently deleted",
  "读取 DDL 失败：{error}": "Failed to read DDL: {error}",
  "保存设置失败：{error}": "Failed to save settings: {error}",
  "下载失败：{error}": "Download failed: {error}",
  "下载 Java 失败：{error}": "Failed to download Java: {error}",
  "删除失败：{error}": "Delete failed: {error}",
  "恢复失败：{error}": "Restore failed: {error}",
  "清空回收站失败：{error}": "Failed to empty Trash: {error}",
  "已导出 {filename}": "Exported {filename}",
  // Destructive-action confirmations and results (App.tsx)
  "删除自定义驱动「{name}」？使用它的连接将无法连接。": 'Delete custom driver "{name}"? Connections using it will no longer be able to connect.',
  "删除连接「{name}」？它会先移到回收站，可随时恢复。": 'Delete connection "{name}"? It will be moved to Trash first and can be restored at any time.',
  "彻底删除连接「{name}」？保存的密码与结构缓存也会删除，且无法恢复。": 'Permanently delete connection "{name}"? The saved password and structure cache will also be deleted and cannot be recovered.',
  "清空回收站中的 {n} 个连接？保存的密码与结构缓存也会删除，且无法恢复。": "Empty {n} connections from Trash? The saved passwords and structure caches will also be deleted and cannot be recovered.",
  "连接「{name}」已恢复": 'Connection "{name}" restored',
  "已清空回收站（{n} 个连接）": "Trash emptied ({n} connections)",
  // Data-source hook notifications (hooks/useDataSources.ts)
  "加载 schema 失败：{error}": "Failed to load schema: {error}",
  "扫描 Redis 键失败：{error}": "Failed to scan Redis keys: {error}",
  "连接成功": "Connected successfully",
  "连接失败：{error}": "Connection failed: {error}",
  "已断开": "Disconnected",
  "断开失败：{error}": "Failed to disconnect: {error}",
  "排序失败：{error}": "Failed to sort: {error}",
  "加载对象失败：{error}": "Failed to load objects: {error}",
  "数据源未连接，连接后可查看{kind}定义": "Data source not connected; connect to view the {kind} definition",
  "数据源未连接，连接后可查看{label}定义": "Data source not connected; connect to view the {label} definition",
  "读取{kind}定义失败：{error}": "Failed to read the {kind} definition: {error}",
  "读取{label}定义失败：{error}": "Failed to read the {label} definition: {error}",
  "数据源未连接，连接后可查看表结构": "Data source not connected; connect to view the table structure",
  "读取表结构失败：{error}": "Failed to read the table structure: {error}",
  "数据源未连接，连接后可查看键值": "Data source not connected; connect to view key-value pairs",
  "读取键值失败：{error}": "Failed to read key-value pairs: {error}",
  "已刷新数据源": "Data source refreshed",
  "关闭提示失败：{error}": "Failed to dismiss the notice: {error}",
  // SQL completion hints (completion/engine.ts, completion/providers.ts)
  "关联 {table}.{column}": "Related to {table}.{column}",
  "所有列": "All columns",
  "展开 {count} 列": "Expand {count} columns",
  "查询模板": "Query template",
  "计数模板": "Count template",
  "插入模板": "Insert template",
  "更新模板": "Update template",
  "删除模板": "Delete template",
  "CTE 模板": "CTE template",
  "子查询": "Subquery",
  // Runtime-interpolated messages and JSX text fragments.
  "文件里没有可导入的 SQL：{filename}": "No importable SQL in file: {filename}",
  "隐藏列「{name}」": 'Hide column "{name}"',
  "整理关键字大小写与换行（{shortcut}）": "Format keywords, casing and line breaks ({shortcut})",
  "从 .sql 文件读取脚本并插入到光标处（上限 {n} MB）": "Read SQL script from .sql file and insert at caret (limit {n} MB)",
  "默认（{schema}）": "Default ({schema})",
  "清空命令框（{shortcut}）": "Clear command box ({shortcut})",
  "正在执行 {current}/{total}…": "Executing {current}/{total}…",
  "完整值读取失败：{error}": "Failed to read full value: {error}",
  " 个对象匹配": " objects matched",
  "结果已截断，仅取回": "Result truncated; only ",
  " 行": " rows",
  "第 ": "Statement ",
  " 条 · ": " · ",
  " 行 · ": " rows · "
};

// src/shared/locales/en-tabs.ts
var enTabs = {
  // Fragments that React renders as separate text nodes next to a runtime value.
  "收藏 · ": "Pinned · ",
  "最近执行 · ": "Recent · ",
  "已选 ": "Selected ",
  "上限 ": "Limit ",
  "没有匹配的": "No matching ",
  "复制失败：这个环境不允许访问剪贴板": "Copy failed: clipboard access is not allowed in this environment",
  "确认执行": "Confirm execution",
  "执行": "Run",
  "即将执行写语句，可能修改或删除数据。": "About to run a write statement, which may modify or delete data.",
  "事务已开始，提交前可回滚": "Transaction started; you can roll back before committing",
  "连接已断开，事务可能已丢失": "Connection lost; the transaction may be gone",
  "未提交更改可能已丢失，请检查数据后重试。": "Uncommitted changes may have been lost; check your data and try again.",
  "事务已提交": "Transaction committed",
  "事务已回滚": "Transaction rolled back",
  "没有返回执行计划": "No execution plan was returned",
  "这是一条只读连接，不能执行写命令": "This is a read-only connection; write commands cannot be run",
  "把连接设置里的「只读」关掉，再执行要修改 Redis 数据的命令": 'Turn off "Read-only" in the connection settings before running commands that modify Redis data',
  "即将执行会修改 Redis 数据的命令。": "About to run a command that modifies Redis data.",
  "按此列升序": "Sort this column ascending",
  "按此列降序": "Sort this column descending",
  "清除排序": "Clear sort",
  "列名": "column name",
  "本列值": "column values",
  "复制为 IN 列表（二进制列无法匹配）": "Copy as IN list (binary columns cannot be matched)",
  "复制为 IN 列表": "Copy as IN list",
  "IN 列表": "IN list",
  "复制本列（逗号分隔）": "Copy this column (comma-separated)",
  "逗号分隔": "comma-separated",
  "复制全部列名": "Copy all column names",
  "全部列名": "all column names",
  "查询语句": "SELECT statement",
  "按此列分组计数": "Group and count by this column",
  "只看这一列": "Show only this column",
  "显示全部列": "Show all columns",
  "查看完整值": "View full value",
  "用该值筛选当前页": "Filter this page by this value",
  "复制单元格值": "Copy cell value",
  "单元格值": "cell value",
  "复制 INSERT 语句": "Copy INSERT statement",
  "复制 WHERE 条件（二进制值无法匹配）": "Copy WHERE clause (binary values cannot be matched)",
  "复制 WHERE 条件": "Copy WHERE clause",
  "WHERE 条件": "WHERE clause",
  "整行": "row",
  "还没有数据源": "No data sources yet",
  "先在「数据库」标签页中新增数据源，再回来执行查询。": 'Add a data source in the "Database" tab, then come back to run queries.',
  "当前语句没有目标表，无法导出 SQL": "The current statement has no target table; SQL cannot be exported",
  "有选中内容时只执行选中部分": "When text is selected, run only the selection",
  "取消": "Cancel",
  "历史": "History",
  "格式化": "Format",
  "导入": "Import",
  "保存": "Save",
  "把编辑器里的 SQL 保存为 .sql 文件": "Save the SQL in the editor as a .sql file",
  "清空": "Clear",
  "清空编辑器里的 SQL（不影响已经拿到的结果）": "Clear the SQL in the editor (does not affect fetched results)",
  "复制 SQL": "Copy SQL",
  "已复制": "Copied",
  "复制选中的 SQL；没有选中时复制光标所在的那条": "Copy the selected SQL, or the statement at the cursor if nothing is selected",
  "执行计划": "Execution plan",
  "查看当前语句的执行计划（不会真正执行语句）": "View the execution plan for the current statement without running it",
  "打开数据表": "Open table",
  "在新标签页打开编辑器里这条语句查询的表": "Open the table queried by this statement in a new tab",
  "事务": "Transaction",
  "发送 BEGIN，开启手动事务": "Send BEGIN to start a manual transaction",
  "提交": "Commit",
  "提交当前事务": "Commit the current transaction",
  "回滚": "Rollback",
  "回滚当前事务": "Roll back the current transaction",
  "导出": "Export",
  "导出结果": "Export results",
  "正在导出…": "Exporting…",
  "导出当前页": "Export current page",
  "导出已选": "Export selection",
  "复制当前页": "Copy current page",
  "复制当前页 Markdown": "Copy current page Markdown",
  "复制当前页 CSV": "Copy current page CSV",
  "复制当前页 TSV": "Copy current page TSV",
  "复制当前页 JSON": "Copy current page JSON",
  "复制当前页 SQL": "Copy current page SQL",
  "复制已选": "Copy selection",
  "复制已选 Markdown": "Copy selection Markdown",
  "复制已选 CSV": "Copy selection CSV",
  "复制已选 TSV": "Copy selection TSV",
  "复制已选 JSON": "Copy selection JSON",
  "复制已选 SQL": "Copy selection SQL",
  "导出全部": "Export all",
  "数据源": "Data source",
  "控制台执行 SQL 的连接": "Connection used by the console to run SQL",
  " · 只读": " · read-only",
  "Redis 逻辑库": "Redis logical database",
  "控制台扫描键和执行命令所用的逻辑库": "Logical database used for key scanning and commands in the console",
  "（默认）": " (default)",
  "数据库": "Database",
  "控制台执行的默认数据库/Schema；选了它就不用给表名加库名前缀": "Default database/schema for console queries; selecting it removes the need to prefix table names",
  "（系统）": " (system)",
  "键模式": "Key pattern",
  "服务器端 glob 匹配（* ? []），按 Enter 重新扫描": "Server-side glob matching (* ? []); press Enter to rescan",
  "键模式，例如 shop:*": "Key pattern, e.g. shop:*",
  "清空键模式": "Clear key pattern",
  "只列出设置了过期时间的键": "Only list keys with an expiry set",
  "只看有 TTL": "Only keys with TTL",
  "筛选键名": "Filter key names",
  "在当前已加载的键里按子串筛选，不会重新扫描": "Filter loaded keys by substring without rescanning",
  "清空键名筛选": "Clear key name filter",
  "键类型": "Key type",
  "全部类型": "All types",
  "扫描": "Scan",
  "先扫描一次": "Scan first",
  "延续上一次扫描": "Continue the last scan",
  "继续": "Continue",
  "把当前列表里的键名按换行复制出来": "Copy the key names in the current list, one per line",
  "复制键名": "Copy key names",
  "重试": "Retry",
  "复制错误信息": "Copy error details",
  "复制": "Copy",
  "正在扫描键…": "Scanning keys…",
  "没有匹配的键": "No matching keys",
  "没有包含这个关键字的键": "No keys containing this text",
  "没有带过期时间的键": "No keys with an expiry",
  "这个库还没有键": "This database has no keys yet",
  "命令": "Command",
  "例如 GET shop:customer:42": "e.g. GET shop:customer:42",
  "Redis 命令": "Redis command",
  " · 写命令": " · write command",
  "已复制这条命令的结果": "Result copied",
  "复制这条命令的结果": "Copy this command's result",
  "复制结果": "Copy result",
  "SQL 编辑器": "SQL editor",
  "补全候选": "Completion suggestions",
  "没有匹配的候选": "No matching suggestions",
  "列": "Column",
  "表": "Table",
  "库": "Database",
  "函数": "Function",
  "别名": "Alias",
  "片段": "Snippet",
  "关键字": "Keyword",
  "更多操作": "More actions",
  "导入 SQL 文件": "Import SQL file",
  "语句结果": "Statement results",
  "停止导出，已取到的行不会写入文件": "Stop exporting; rows already fetched will not be written",
  "已执行选中内容": "Selection executed",
  "事务进行中": "Transaction in progress",
  "可分页查询": "Paging available",
  "这一页已经超出结果范围（可能有人删了数据或条件刚变过）": "This page is past the end of the results (data may have been deleted or conditions changed)",
  "这一页没有数据，已回到第一页": "This page has no data; returned to the first page",
  "还有更多行没有取回：调大行数上限，或用导出的「全部」": 'More rows are available: raise the row limit or use "All" when exporting',
  "执行计划文本": "Execution plan text",
  "查询结果": "Query results",
  "当前页没有匹配筛选条件的行": "No rows on this page match the filter",
  "这条语句没有返回任何行": "This statement returned no rows",
  "等待执行": "Waiting to run",
  "上面的语句会在当前数据源上运行，结果按页展示。": "The statement above will run on the current data source, with results shown page by page.",
  "影响行数": "Rows affected",
  "没有返回行": "No rows returned",
  "查询中": "Running",
  "复制实际执行的 SQL": "Copy the SQL actually executed",
  "筛选结果": "Filter results",
  "清空筛选": "Clear filter",
  "第一页": "First page",
  "上一页": "Previous page",
  "页码": "Page number",
  "输入页码后回车跳到该页": "Enter a page number and press Enter to jump to it",
  "每页行数": "Rows per page",
  "全部": "All",
  "下一页": "Next page",
  "把表格形式的计划复制成制表符分隔的文本": "Copy the tabular plan as tab-separated text",
  "复制计划文本": "Copy plan text",
  "复制计划": "Copy plan",
  "关闭计划": "Close plan",
  "查询控制台": "Query console",
  "控制台": "Console",
  "复制语句": "Copy statement",
  "取消收藏": "Unpin",
  "收藏该语句": "Pin this statement",
  "搜索历史语句": "Search statement history",
  "再点一次就清空最近执行": "Click again to clear recent statements",
  "清空最近执行": "Clear recent statements",
  "确认清空": "Confirm clear",
  "还没有执行过语句": "No statements run yet",
  "没有匹配的语句": "No matching statements",
  "不过期": "Never expires",
  "已过期": "Expired",
  "复制可见键名（每行一个）": "Copy visible key names (one per line)",
  "Redis 键列表": "Redis key list",
  "按名称排序": "Sort by name",
  "按名称倒序": "Sort by name descending",
  "恢复扫描顺序": "Restore scan order",
  "键": "Key",
  "类型": "Type",
  "按剩余时间升序": "Sort by time remaining (ascending)",
  "按剩余时间降序": "Sort by time remaining (descending)",
  "按长度升序": "Sort by length (ascending)",
  "按长度降序": "Sort by length (descending)",
  "长度": "Length",
  "该数据源已不存在，请重新连接后再打开数据表": "This data source no longer exists; reconnect before opening a table",
  "数据表只能在关系型数据源中打开": "Tables can only be opened on relational data sources",
  "视图定义": "view definition",
  "建表语句": "CREATE TABLE statement",
  "在控制台按该值查询（二进制值无法匹配）": "Query this value in the console (binary values cannot be matched)",
  "在控制台按该值查询": "Query this value in the console",
  "按此值筛选（二进制值无法匹配）": "Filter by this value (binary values cannot be matched)",
  "按此值筛选": "Filter by this value",
  "脚本": "script",
  "脚本导出已取消": "Script export canceled",
  "全部 CSV": "All CSV",
  "全部 JSON": "All JSON",
  "全部 SQL": "All SQL",
  "全部 Markdown": "All Markdown",
  "这条连接是只读的，写语句会被拒绝": "This connection is read-only; write statements will be rejected",
  "只读": "Read-only",
  "整表脚本": "Whole-table script",
  "关闭列筛选": "Close column filters",
  "按列筛选（也可点击单元格按值筛选）": "Filter by column (or click a cell to filter by value)",
  "列筛选": "Column filters",
  "在查询控制台打开这个表": "Open this table in the query console",
  "在查询控制台打开": "Open in query console",
  "自动刷新": "Auto refresh",
  "定时重新查询当前页": "Re-query the current page periodically",
  "不自动刷新": "Off",
  "每 5 秒刷新": "Every 5 seconds",
  "每 10 秒刷新": "Every 10 seconds",
  "每 30 秒刷新": "Every 30 seconds",
  "查看建表语句": "View CREATE TABLE statement",
  "刷新": "Refresh",
  "过滤条件，例如 ID > 10 AND BCH = '6084'": "Filter, e.g. ID > 10 AND BCH = '6084'",
  "过滤条件": "Filter",
  "清空过滤条件": "Clear filter",
  "排序列，例如 ID DESC": "Sort column, e.g. ID DESC",
  "排序列": "Sort column",
  "应用查询条件": "Apply query conditions",
  "没有匹配的行": "No matching rows",
  "这张表还没有数据": "This table has no data yet",
  "表里一行数据都没有": "The table contains no rows",
  "清掉过滤条件、列筛选与排序再查一次": "Clear the filter, column filters, and sort, then try again",
  "清空条件": "Clear conditions",
  "表数据": "Table data",
  "清除所有列筛选": "Clear all column filters",
  "清除列筛选": "Clear column filters",
  "二进制列": "Binary column",
  "包含…": "Contains…",
  "二进制列不能按文本筛选": "Binary columns cannot be filtered by text",
  "等于 NULL": "Is NULL",
  "行数统计失败（可能是权限或超时），页码只能按已取到的行数往后翻": "Row count unavailable (permissions or timeout); paging can only advance by fetched rows",
  "行数未知": "Row count unknown",
  "最后一页": "Last page",
  "数据表已关闭": "Table closed",
  "这个标签页没有记录数据表位置，请在数据树中双击数据表重新打开。": "This tab has no table location recorded; double-click the table in the data tree to reopen it.",
  "数据表": "Table",
  "取消全选行": "Deselect all rows",
  "全选行": "Select all rows",
  "选中 / 取消选中当前页所有行": "Select / deselect all rows on this page",
  "行号": "Row number",
  "拖动调整列宽，双击恢复自动列宽": "Drag to resize; double-click to restore auto width",
  "完整值已失效（数据库桥重启或缓存淘汰），重新执行查询后可以再次打开。": "The full value has expired (bridge restart or cache eviction); rerun the query to open it again.",
  "关闭": "Close",
  "单元格完整值": "Full cell value",
  "-- 由 zcode-ide-database 导出": "-- exported by zcode-ide-database",
  "-- 未能取到建表语句，只导出数据": "-- could not retrieve the CREATE TABLE statement; data only",
  "值太大，只显示了前 ": "Value too large; showing only the first ",
  " KB；复制按钮拿到的是完整值。": " KB. The copy button returns the full value."
};

// src/shared/locales/en-views.ts
var enViews = {
  "表": "Tables",
  "视图": "Views",
  "例程": "Routines",
  "序列": "Sequences",
  "触发器": "Triggers",
  "其他": "Other",
  "选择要展示的数据库": "Select databases to show",
  "所有数据库": "All Databases",
  "选择要展示的架构": "Select schemas to show",
  "所有架构": "All Schemas",
  "架构": "Schemas",
  "正在连接…": "Connecting…",
  "正在加载 schema…": "Loading schema…",
  "全部 Schema 已隐藏，使用行尾按钮选择显示的架构": "All schemas are hidden; use the button at the end of the row to choose which to show",
  "没有匹配的 schema": "No matching schema",
  "没有 schema": "No schema",
  "正在加载对象…": "Loading objects…",
  "没有匹配的对象": "No matching objects",
  "没有表或视图": "No tables or views",
  "正在读取结构…": "Loading structure…",
  "未连接数据源，连接后可查看结构": "Not connected to a data source; connect to view the structure",
  "列": "Columns",
  "键": "Keys",
  "主键": "Primary Key",
  "索引": "Indexes",
  "唯一索引": "Unique Index",
  "未选择数据库，使用行尾的数据库按钮选择": "No database selected; use the database button at the end of the row to select one",
  "正在扫描键…": "Scanning keys…",
  "扫描键": "Scan Keys",
  "没有匹配的键": "No matching keys",
  "没有键": "No keys",
  "正在加载…": "Loading…",
  "加载更多键": "Load More Keys",
  "收起结构": "Collapse Structure",
  "展开结构": "Expand Structure",
  "收起数据源": "Collapse Data Source",
  "展开数据源": "Expand Data Source",
  "收起 Schema": "Collapse Schema",
  "展开 Schema": "Expand Schema",
  "收起数据库": "Collapse Database",
  "展开数据库": "Expand Database",
  "只读": "Read Only",
  "连接": "Connect",
  "系统": "System",
  "收起对象": "Collapse Object",
  "展开对象": "Expand Object",
  "默认": "Default",
  "对象操作": "Object Actions",
  "添加模式": "Add Mode",
  "勾选即生效，点击空白处关闭": "Changes apply as soon as you check an item; click outside to close",
  "库表": "Databases & Tables",
  "打开数据": "Open Data",
  "在控制台查询": "Query in Console",
  "复制查询语句": "Copy Query SQL",
  "查看 DDL": "View DDL",
  "复制名称": "Copy Name",
  "复制限定名": "Copy Qualified Name",
  "只看这个表": "Only This Table",
  "复制库名": "Copy Database Name",
  "导出这个库的建表语句": "Export This Database's DDL",
  "只看这个库": "Only This Database",
  "复制连接名": "Copy Connection Name",
  "复制连接ID": "Copy Connection ID",
  "复制地址": "Copy Address",
  "打开控制台": "Open Console",
  "重新连接": "Reconnect",
  "输入键名片段筛选": "Enter part of a key name to filter",
  "输入名称或注释片段筛选；也可以写 库.表": "Enter part of a name or comment to filter; you can also use db.table",
  "清空筛选": "Clear Filter",
  "读取键值": "Loading Key Value",
  "读取结构": "Loading Structure",
  "还没有数据源": "No Data Sources Yet",
  "用工具栏的「新增」按钮添加 MySQL、Oracle、达梦、OceanBase 或 Redis 连接。连接一次之后，即使离线也能浏览缓存的库表结构。": 'Use the "Add" button in the toolbar to add a MySQL, Oracle, Dameng, OceanBase or Redis connection. Once connected, you can browse cached database and table structures even offline.',
  "新建连接": "New Connection",
  "数据源": "Data Sources",
  "按逗号复制这张表的所有列名": "Copy all column names of this table, comma-separated",
  "复制列名": "Copy Column Names",
  "复制查询": "Copy Query",
  "没有读取到列结构。": "No column structure was loaded.",
  "类型": "Type",
  "可空": "Nullable",
  "默认值": "Default Value",
  "注释": "Comment",
  "否": "No",
  "是": "Yes",
  "根据列结构生成的 DDL": "DDL generated from the column structure",
  "来自服务器的定义": "Definition from the server",
  "展开 Redis 数据源和逻辑库，选择键可查看值、TTL 与长度；行尾按钮可选择显示的数据库。": "Expand a Redis data source and its logical databases; select a key to view its value, TTL and length. Use the button at the end of a row to choose which databases to show.",
  "展开数据源，选择表或视图可查看列、索引等结构信息；选择函数、存储过程、触发器可查看定义；行尾按钮可选择显示的架构。": "Expand a data source and select a table or view to see columns, indexes and other structure; select a function, stored procedure or trigger to see its definition. Use the button at the end of a row to choose which schemas to show.",
  "要带 Ctrl/⌘ 或 Alt，功能键（F1–F12）可以单独用": "Include Ctrl/⌘ or Alt; function keys (F1–F12) may be used alone",
  "点一下再按新的组合键（Esc 取消，Delete 恢复默认）": "Click, then press a new combination (Esc cancels, Delete resets)",
  "按下组合键…": "Press keys…",
  "恢复默认": "Reset to Default",
  "设置指定": "Configured",
  "随包内置": "Bundled",
  "已下载": "Downloaded",
  "JDK 目录": "JDK Directories",
  "未找到": "Not Found",
  "可用": "Available",
  "未检测到 Java": "No Java detected",
  "来源": "Source",
  "路径": "Path",
  "数据目录": "Data Directory",
  "JDBC 桥": "JDBC Bridge",
  "已构建": "Built",
  "缺失": "Missing",
  "版本": "Version",
  "自动（按 JAVA_HOME、PATH、JDK 目录查找）": "Automatic (search JAVA_HOME, PATH and JDK directories)",
  " · 最新": " · Latest",
  "运行环境": "Runtime",
  "保存": "Save",
  "重新下载 Java": "Re-download Java",
  "下载 Java": "Download Java",
  "Java 可执行文件": "Java Executable",
  "留空时优先使用随包内置或已下载的 Java，再按 JAVA_HOME、PATH、常见 JDK 目录查找": "Leave empty to prefer bundled or downloaded Java, then search JAVA_HOME, PATH and common JDK directories",
  "例如 C:\\Program Files\\Java\\jdk-21\\bin\\java.exe": "e.g. C:\\Program Files\\Java\\jdk-21\\bin\\java.exe",
  "下载的 Java 运行环境保存在数据目录的 jre 文件夹，随面板一起升级，不会影响系统已有的 JDK。": "Downloaded Java is kept in the jre folder of the data directory and upgrades with the panel; existing JDKs are untouched.",
  "JDBC 桥接器缺失，SQL 连接将不可用。运行 `npm run build:bridge` 后重试。": "JDBC bridge is missing and SQL connections will not work. Run `npm run build:bridge` and try again.",
  "未检测到 Java，关系型数据库驱动需要 Java 8 及以上运行环境。可点击右上角「下载 Java」自动安装。": 'No Java found. Relational database drivers need Java 8 or newer. Use "Download Java" above to install it.',
  "查询与安全": "Queries & Security",
  "返回行数上限": "Row Limit",
  "面板与工具共用的硬上限": "Hard limit shared by the panel and agent tools",
  "查询超时（秒）": "Query Timeout (s)",
  "连接超时（秒）": "Connection Timeout (s)",
  "Redis 单次扫描数量": "Redis Scan Count",
  "Maven 镜像": "Maven Mirror",
  "驱动 jar 下载源": "Source for downloading driver jars",
  "阿里云镜像": "Aliyun Mirror",
  "本地 Maven 仓库": "Local Maven Repository",
  "留空时自动检测 ~/.m2/settings.xml 或 ~/.m2/repository；同时会查找 ~/.gradle 缓存": "Leave empty to auto-detect ~/.m2/settings.xml or ~/.m2/repository; the ~/.gradle cache is also searched",
  "已检测到：{path}（来源：{source}）": "Detected: {path} (source: {source})",
  "未找到本地 Maven 仓库：{path}": "Local Maven repository not found: {path}",
  "；Gradle 缓存：{path}": "; Gradle cache: {path}",
  "自动从本地 Maven / Gradle 仓库检索驱动（优先于在线下载）": "Search local Maven / Gradle repositories for drivers automatically (preferred over online download)",
  "允许 Agent 工具执行写语句（仅非只读连接）": "Allow agent tools to run write statements (non-read-only connections only)",
  "执行破坏性操作前需要二次确认": "Require confirmation before destructive operations",
  "快捷键": "Keyboard Shortcuts",
  "点一下组合键框，再按下新的组合键即可（Esc 取消，Delete 恢复这一项的默认）。组合键要带 Ctrl/⌘ 或 Alt，功能键可以单独用；同一区域里不能重复，改完点「保存」。": "Click a shortcut field and press a new combination (Esc cancels, Delete resets this one). Include Ctrl/⌘ or Alt; function keys may be used alone. Combinations must be unique within a scope. Click Save when done.",
  "在数据源树的表名后显示表注释": "Show table comments after table names in the data source tree",
  "默认开启。注释以更淡的颜色跟在表名后面，行宽不够时随表名一起截断。": "On by default. Comments follow the table name in a lighter colour and are truncated with it when space is tight.",
  "数据源工具栏": "Data Source Toolbar",
  "数据源工具栏按钮的左右顺序；窗口太窄放不下时，末尾的按钮会收进「⋯」菜单。": 'Left-to-right order of the data source toolbar buttons; buttons that do not fit move into the "⋯" menu.',
  "上移": "Move Up",
  "下移": "Move Down",
  "控制台": "Console",
  "输入字符后自动展开补全列表": "Auto-show completions while typing",
  "默认开启。关闭后仍可按补全快捷键手动展开表名、列名建议。": "On by default. When disabled, press the completion shortcut to show table and column suggestions.",
  "控制台工具栏": "Console Toolbar",
  "控制台工具栏按钮的左右顺序；窗口太窄放不下时，末尾的按钮会收进「⋯」菜单。": 'Left-to-right order of the console toolbar buttons; buttons that do not fit move into the "⋯" menu.',
  "预置驱动": "Preset Drivers",
  "重新检测": "Re-detect",
  "检索本地仓库": "Search Local Repository",
  "本地仓库：{path}": "Local repository: {path}",
  "未检测到本地仓库：{path}": "No local repository detected: {path}",
  "Gradle 缓存就绪": "Gradle cache ready",
  "本地仓库可用": "Available Locally",
  "从本地导入": "Import from Local",
  "本地 Gradle 缓存": "Local Gradle Cache",
  "本地仓库中已找到 {n} 个驱动依赖": "Found {n} driver dependencies in the local repository",
  "本地仓库中没有找到匹配的驱动": "No matching drivers found in the local repository",
  "检索本地仓库失败：{error}": "Failed to search local repository: {error}",
  "已在本地仓库找到": "Found in local repository",
  "本地仓库未找到": "Not found in local repository",
  "已就绪": "Ready",
  "缺少驱动": "Driver Missing",
  "未下载": "Not Downloaded",
  "已安装": "Installed",
  "下载": "Download",
  "自定义驱动": "Custom Drivers",
  "新增": "Add",
  "没有自定义驱动。若数据库不在预置列表中，可填写 Maven 坐标、驱动类与 JDBC URL 模板自行扩展。": "No custom drivers. If your database is not preset, add it with Maven coordinates, a driver class and a JDBC URL template.",
  "未配置 jar": "No jar configured",
  "正在下载驱动依赖…": "Downloading driver dependencies…",
  "数据库设置": "Database Settings",
  "回收站": "Trash",
  "清空回收站": "Empty Trash",
  "关闭": "Close",
  "回收站是空的": "Trash is empty",
  "删除的数据源会先放到这里，可随时恢复。": "Deleted data sources are moved here first and can be restored at any time.",
  "彻底删除会同时移除保存的密码与结构缓存，且无法撤销。": "A permanent delete also removes the saved password and structure cache, and cannot be undone.",
  "删除于": "Deleted at",
  "恢复": "Restore",
  "彻底删除": "Delete Permanently",
  "请填写驱动名称": "Enter a driver name",
  "请填写 JDBC 驱动类名": "Enter a JDBC driver class name",
  "JDBC URL 模板需以 jdbc: 开头": "JDBC URL template must start with jdbc:",
  "JDBC URL 模板需包含 {{host}} 占位符": "JDBC URL template must contain the {{host}} placeholder",
  "请至少填写一行 Maven 坐标：group:artifact:version": "Enter at least one Maven coordinate: group:artifact:version",
  "自定义驱动已更新": "Custom driver updated",
  "自定义驱动已创建": "Custom driver created",
  "新增自定义驱动": "Add Custom Driver",
  "取消": "Cancel",
  "名称": "Name",
  "例如 ClickHouse": "e.g. ClickHouse",
  "方言": "Dialect",
  "驱动类": "Driver Class",
  "JDBC URL 模板": "JDBC URL Template",
  "占位符：{{host}} {{port}} {{database}}，例如 jdbc:mysql://{{host}}:{{port}}/{{database}}": "Placeholders: {{host}} {{port}} {{database}}, e.g. jdbc:mysql://{{host}}:{{port}}/{{database}}",
  "Maven 依赖": "Maven Dependencies",
  "每行一个 group:artifact:version；加载顺序即书写顺序": "One group:artifact:version per line; load order follows the written order",
  "复制错误信息": "Copy Error Message",
  "复制": "Copy",
  "请填写连接名称": "Enter a connection name",
  "请填写主机地址": "Enter a host address",
  "端口需在 1-65535 之间": "Port must be between 1 and 65535",
  "请填写数据库文件路径": "Enter a database file path",
  "请选择或先新增一个自定义驱动": "Select a custom driver or add one first",
  "Redis 连接请在保存后通过面板连接验证": "Redis connections are verified by connecting from the panel after saving",
  "连接已更新": "Connection updated",
  "连接已创建": "Connection created",
  "新建数据源连接": "New Data Source Connection",
  "删除": "Delete",
  "测试连接": "Test Connection",
  "例如 本地 MySQL": "e.g. Local MySQL",
  "驱动": "Driver",
  "还没有自定义驱动，请先在「设置」标签页新增。": 'No custom drivers yet. Add one in the "Settings" tab first.',
  "主机": "Host",
  "端口": "Port",
  "用户名": "Username",
  "密码": "Password",
  "已保存密码，留空则保持不变": "A password is saved; leave empty to keep it unchanged",
  "留空则保持不变": "Leave empty to keep it unchanged",
  "清除已保存的密码": "Clear the saved password",
  "逻辑库序号": "Logical Database Index",
  "Redis 数据库编号，默认 0": "Redis database number; defaults to 0",
  "数据库 / 服务名": "Database / Service Name",
  "可留空，连接后再选择 schema": "May be left empty; select a schema after connecting",
  "可留空": "Optional",
  "额外 JDBC 参数": "Additional JDBC Parameters",
  "每行一个 key=value，例如 useSSL=false": "One key=value per line, e.g. useSSL=false",
  "只读连接（面板与 Agent 均拒绝写操作）": "Read-only connection (both the panel and agent tools reject writes)",
  "只读连接（仅新建时设置，创建后不能修改；需变更请新建连接）": "Read-only connection (set at creation only and cannot be changed afterwards; create a new connection to change it)",
  "未知错误": "Unknown error",
  "正在测试连接…": "Testing connection…",
  "驱动类：": "Driver class:",
  "连接 ID：": "Connection ID:",
  "已截断": "Truncated",
  "正在重新读取": "Reading again",
  "重新读取这个键": "Reload this key",
  "正在刷新键值": "Refreshing key value",
  "刷新键值": "Refresh Key Value",
  "已复制取回的部分（列表已截断）": "Copied the retrieved portion (list truncated)",
  "复制取回的部分（列表已截断）": "Copy retrieved portion (list truncated)",
  "已复制值": "Value copied",
  "复制值": "Copy Value",
  "值已复制": "Value Copied",
  "已复制键名": "Key name copied",
  "复制键名": "Copy Key Name",
  "键名已复制": "Key Name Copied",
  "值": "Value",
  "字段": "Field",
  "成员": "Member",
  "分数": "Score"
};

// src/shared/locales/en.ts
var core = {
  // Shell / tab titles
  "数据库": "Database",
  "数据表": "Data Table",
  "查询控制台": "SQL Console",
  "新建 SQL 控制台": "New SQL console",
  "关闭标签页": "Close tab",
  "当前环境不支持数据库面板调用": "The database panel is not available in this environment",
  "浏览和查询 MySQL、Oracle、达梦、OceanBase 与 Redis 数据源": "Browse and query MySQL, Oracle, Dameng, OceanBase and Redis data sources",
  // Shortcut scopes
  "SQL 编辑器": "SQL Editor",
  "控制台结果区": "Console Results",
  "数据表标签页": "Data Table Tab",
  "数据源树": "Data Source Tree",
  "Redis 命令框": "Redis Command Box",
  // Shortcut descriptions
  "执行（有选中内容时只执行选中部分）": "Run (selected text only when there is a selection)",
  "只执行光标所在的那条语句": "Run only the statement at the caret",
  "补全表名、库名、列名与关键字": "Complete tables, databases, columns and keywords",
  "把编辑器里的 SQL 存成 .sql 文件": "Save editor SQL to a .sql file",
  "查看执行计划（不执行语句）": "Show execution plan (without running the statement)",
  "注释或取消注释选中的行": "Comment or uncomment the selected lines",
  "清空编辑器（不影响已拿到的结果）": "Clear the editor (keeps the current result)",
  "格式化 SQL": "Format SQL",
  "回看上一条执行过的语句": "Recall the previously executed statement",
  "回看下一条执行过的语句": "Recall the next executed statement",
  "跳到结果筛选框": "Focus the result filter",
  "重新执行当前语句（不刷新页面）": "Rerun the current statement (without reloading)",
  "跳到 WHERE 输入框": "Focus the WHERE input",
  "只刷新当前页（重算总数）": "Refresh only the current page (recount rows)",
  "跳到筛选框": "Focus the filter input",
  "重读当前数据源的结构": "Reload the current data source structure",
  "清空命令框": "Clear the command box",
  // Update notice
  "数据源树现在会显示表注释": "Table comments are now shown in the data source tree",
  "表名后面带着表注释，达梦、Oracle 与 MySQL 都能读到；行宽不够时注释随表名一起截断。不想看注释的话，可以在「设置 → 数据源」里关掉。": "Comments now follow table names and work with Dameng, Oracle and MySQL; they are truncated with the name when the row is narrow. Turn them off in Settings → Data Sources.",
  // Toolbar labels
  "新增": "Add",
  "编辑": "Edit",
  "刷新": "Refresh",
  "删除": "Delete",
  "筛选": "Filter",
  "控制台": "Console",
  "回收站": "Trash",
  "设置": "Settings",
  "更多操作": "More Actions",
  "新增数据源": "Add data source",
  "编辑选中的数据源": "Edit the selected data source",
  "刷新选中的数据源": "Refresh the selected data source",
  "删除选中的数据源": "Delete the selected data source",
  "筛选库表": "Filter databases and tables",
  // Console toolbar labels
  "取消": "Cancel",
  "历史": "History",
  "格式化": "Format",
  "导入": "Import",
  "保存": "Save",
  "清空": "Clear",
  "复制 SQL": "Copy SQL",
  "执行计划": "Explain Plan",
  "打开数据表": "Open Data Table",
  "事务": "Transaction",
  "提交": "Commit",
  "回滚": "Rollback",
  "导出": "Export",
  // Shared UI chrome
  "查找{label}…": "Find {label}…",
  "查找{label}": "Find {label}",
  // Settings
  "界面语言": "Interface Language",
  "语言": "Language",
  "中文": "Chinese",
  "English": "English",
  "重启面板后完全生效": "Fully effective after restarting the panel",
  "运行环境": "Runtime",
  "重新下载 Java": "Re-download Java",
  "下载 Java": "Download Java",
  "Java 可执行文件": "Java Executable",
  "留空时优先使用随包内置或已下载的 Java，再按 JAVA_HOME、PATH、常见 JDK 目录查找": "Leave empty to prefer bundled or downloaded Java, then search JAVA_HOME, PATH and common JDK directories",
  "下载的 Java 运行环境保存在数据目录的 jre 文件夹，随面板一起升级，不会影响系统已有的 JDK。": "Downloaded Java is kept in the jre folder of the data directory and upgrades with the panel; existing JDKs are untouched.",
  "JDBC 桥接器缺失，SQL 连接将不可用。运行 `npm run build:bridge` 后重试。": "JDBC bridge is missing and SQL connections will not work. Run `npm run build:bridge` and try again.",
  "未检测到 Java，关系型数据库驱动需要 Java 8 及以上运行环境。可点击右上角「下载 Java」自动安装。": 'No Java found. Relational database drivers need Java 8 or newer. Use "Download Java" above to install it.',
  "查询与安全": "Queries & Security",
  "返回行数上限": "Row Limit",
  "面板与工具共用的硬上限": "Hard limit shared by the panel and agent tools",
  "查询超时（秒）": "Query Timeout (s)",
  "连接超时（秒）": "Connection Timeout (s)",
  "Redis 单次扫描数量": "Redis Scan Count",
  "Maven 镜像": "Maven Mirror",
  "驱动 jar 下载源": "Source for downloading driver jars",
  "阿里云镜像": "Aliyun Mirror",
  "允许 Agent 工具执行写语句（仅非只读连接）": "Allow agent tools to run write statements (non-read-only connections only)",
  "执行破坏性操作前需要二次确认": "Require confirmation before destructive operations",
  "快捷键": "Keyboard Shortcuts",
  "恢复默认": "Reset to Default",
  "要带 Ctrl/⌘ 或 Alt，功能键（F1–F12）可以单独用": "Include Ctrl/⌘ or Alt; function keys (F1–F12) may be used alone",
  "与「{name}」冲突": 'Conflicts with "{name}"',
  "{label} 的快捷键": "Shortcut for {label}",
  "点一下再按新的组合键（Esc 取消，Delete 恢复默认）": "Click, then press a new combination (Esc cancels, Delete resets)",
  "按下组合键…": "Press keys…",
  "点一下组合键框，再按下新的组合键即可（Esc 取消，Delete 恢复这一项的默认）。组合键要带 Ctrl/⌘ 或 Alt，功能键可以单独用；同一区域里不能重复，改完点「保存」。": "Click a shortcut field and press a new combination (Esc cancels, Delete resets this one). Include Ctrl/⌘ or Alt; function keys may be used alone. Combinations must be unique within a scope. Click Save when done.",
  "数据源": "Data Sources",
  "在数据源树的表名后显示表注释": "Show table comments after table names in the data source tree",
  "默认开启。注释以更淡的颜色跟在表名后面，行宽不够时随表名一起截断。": "On by default. Comments follow the table name in a lighter colour and are truncated with it when space is tight.",
  "数据源工具栏": "Data Source Toolbar",
  "数据源工具栏按钮的左右顺序；窗口太窄放不下时，末尾的按钮会收进「⋯」菜单。": 'Left-to-right order of the data source toolbar buttons; buttons that do not fit move into the "⋯" menu.',
  "上移": "Move Up",
  "下移": "Move Down",
  "上移 {label}": "Move {label} up",
  "下移 {label}": "Move {label} down",
  "控制台工具栏": "Console Toolbar",
  "控制台工具栏按钮的左右顺序；窗口太窄放不下时，末尾的按钮会收进「⋯」菜单。": 'Left-to-right order of the console toolbar buttons; buttons that do not fit move into the "⋯" menu.',
  "输入字符后自动展开补全列表": "Auto-show completions while typing",
  "默认开启。关闭后仍可按补全快捷键手动展开表名、列名建议。": "On by default. When disabled, press the completion shortcut to show table and column suggestions.",
  "预置驱动": "Preset Drivers",
  "重新检测": "Re-detect",
  "已就绪": "Ready",
  "缺少驱动": "Driver Missing",
  "未下载": "Not Downloaded",
  "已安装": "Installed",
  "下载": "Download",
  "自定义驱动": "Custom Drivers",
  "没有自定义驱动。若数据库不在预置列表中，可填写 Maven 坐标、驱动类与 JDBC URL 模板自行扩展。": "No custom drivers. If your database is not preset, add it with Maven coordinates, a driver class and a JDBC URL template.",
  "未配置 jar": "No jar configured",
  "编辑 {label}": "Edit {label}",
  "删除 {label}": "Delete {label}",
  "正在下载驱动依赖…": "Downloading driver dependencies…",
  "可用": "Available",
  "未找到": "Not Found",
  "未检测到 Java": "No Java detected",
  "来源": "Source",
  "路径": "Path",
  "数据目录": "Data Directory",
  "JDBC 桥": "JDBC Bridge",
  "已构建": "Built",
  "缺失": "Missing",
  "版本": "Version",
  "设置指定": "Configured",
  "随包内置": "Bundled",
  "已下载": "Downloaded",
  "共 {n} 条": "Total {n} rows",
  "清空排序": "Clear sort",
  "加载插件状态失败：": "Failed to load plugin status: ",
  " · 已全部加载": " · all loaded",
  " · 条件已改，点「扫描」重新开始": ' · conditions changed; click "Scan" to restart',
  "例如 ./data/app.db": "e.g. ./data/app.db",
  "复制一条把列名写全的 SELECT": "Copy a SELECT with fully qualified column names",
  "（内置）": " (built-in)",
  "（已下载）": " (downloaded)",
  "切换后立即生效，并记住选择": "Takes effect immediately; your choice is remembered",
  "DBMS_METADATA.GET_DDL 没有返回内容": "DBMS_METADATA.GET_DDL returned no content",
  "可在 SQL 控制台查看定义。": "You can view the definition in the SQL console.",
  "PostgreSQL 没有内置的建表语句查询，这张表是按结构重建的": "PostgreSQL has no built-in CREATE TABLE lookup; this table was rebuilt from its structure",
  "SQL Server 没有内置的取建表语句的方法，这张表是按结构重建的": "SQL Server has no built-in CREATE TABLE lookup; this table was rebuilt from its structure",
  "Redis 连接没有执行计划": "Redis connections have no execution plan",
  "该操作只允许只读语句（SELECT/SHOW/DESCRIBE/EXPLAIN 等）": "This operation allows read-only statements only (SELECT/SHOW/DESCRIBE/EXPLAIN, etc.)",
  "请打开连接或先在面板中确认执行。": "Open a connection or confirm execution in the panel first."
};
var en = {
  ...core,
  ...enBackend,
  ...enDynamic,
  ...enShell,
  ...enTabs,
  ...enViews
};

// src/shared/locales/index.ts
var builtinLocales = {
  en: { label: "English", dictionary: en }
};

// src/shared/i18n.ts
var DEFAULT_LOCALE = "zh";
var FALLBACK_LOCALE = "en";
var definitions = /* @__PURE__ */ new Map([
  [DEFAULT_LOCALE, { label: "中文", dictionary: {} }]
]);
var messagePatternCache = /* @__PURE__ */ new Map();
function registerLocale(locale, definition) {
  if (locale.trim() === "") return;
  definitions.set(locale, definition);
  messagePatternCache.clear();
}
var currentLocale = DEFAULT_LOCALE;
function interpolate(text2, params) {
  if (params === void 0) return text2;
  let result = text2;
  for (const [name, value] of Object.entries(params)) {
    result = result.split("{" + name + "}").join(String(value));
  }
  return result;
}
function translate(key, params, locale = currentLocale) {
  if (locale === DEFAULT_LOCALE) return interpolate(key, params);
  const own = definitions.get(locale)?.dictionary;
  const fallback = definitions.get(FALLBACK_LOCALE)?.dictionary;
  const found = own?.[key] ?? fallback?.[key];
  return interpolate(found ?? key, params);
}
function t(key, params) {
  return translate(key, params);
}
function localizedRecord(source) {
  const result = {};
  for (const key of Object.keys(source)) {
    Object.defineProperty(result, key, {
      enumerable: true,
      configurable: true,
      get: () => t(source[key])
    });
  }
  return result;
}
for (const [locale, definition] of Object.entries(builtinLocales)) {
  registerLocale(locale, definition);
}

// src/shared/presets.ts
var PLUGIN_NAME = "zcode-ide-database";
var ROUTE_PREFIX = "/zcode-ide-database/api";
var DATA_DIR_NAME = "zcode-ide-database";
var PRESETS = {
  mysql: {
    id: "mysql",
    dialect: "mysql",
    defaultPort: 3306,
    driverClass: "com.mysql.cj.jdbc.Driver",
    urlTemplate: "jdbc:mysql://{{host}}:{{port}}/{{database}}",
    jar: { group: "com.mysql", artifact: "mysql-connector-j", version: "8.4.0" },
    get databaseHint() {
      return t("数据库名（可留空）");
    },
    needsJava: true
  },
  mariadb: {
    id: "mariadb",
    dialect: "mysql",
    defaultPort: 3306,
    driverClass: "org.mariadb.jdbc.Driver",
    urlTemplate: "jdbc:mariadb://{{host}}:{{port}}/{{database}}",
    jar: { group: "org.mariadb.jdbc", artifact: "mariadb-java-client", version: "3.4.1" },
    get databaseHint() {
      return t("数据库名（可留空）");
    },
    needsJava: true
  },
  "oceanbase-mysql": {
    id: "oceanbase-mysql",
    dialect: "mysql",
    defaultPort: 2881,
    driverClass: "com.mysql.cj.jdbc.Driver",
    urlTemplate: "jdbc:mysql://{{host}}:{{port}}/{{database}}",
    jar: { group: "com.mysql", artifact: "mysql-connector-j", version: "8.4.0" },
    get databaseHint() {
      return t("OceanBase MySQL 模式的租户库名（可留空）");
    },
    needsJava: true
  },
  "oceanbase-oracle": {
    id: "oceanbase-oracle",
    dialect: "oceanbase-oracle",
    defaultPort: 2881,
    driverClass: "com.oceanbase.jdbc.Driver",
    urlTemplate: "jdbc:oceanbase://{{host}}:{{port}}/{{database}}",
    jar: { group: "com.oceanbase", artifact: "oceanbase-client", version: "2.4.19" },
    get databaseHint() {
      return t("OceanBase Oracle 模式的 Schema/Service（可留空）");
    },
    needsJava: true
  },
  oracle: {
    id: "oracle",
    dialect: "oracle",
    defaultPort: 1521,
    driverClass: "oracle.jdbc.OracleDriver",
    urlTemplate: "jdbc:oracle:thin:@//{{host}}:{{port}}/{{database}}",
    jar: { group: "com.oracle.database.jdbc", artifact: "ojdbc8", version: "23.26.3.0.0" },
    get databaseHint() {
      return t("服务名（Service Name），例如 ORCLPDB1");
    },
    needsJava: true
  },
  dameng: {
    id: "dameng",
    dialect: "dameng",
    defaultPort: 5236,
    driverClass: "dm.jdbc.driver.DmDriver",
    urlTemplate: "jdbc:dm://{{host}}:{{port}}/{{database}}",
    jar: { group: "com.dameng", artifact: "DmJdbcDriver18", version: "8.1.3.140" },
    get databaseHint() {
      return t("模式名（Schema，可留空）");
    },
    needsJava: true
  },
  postgres: {
    id: "postgres",
    dialect: "postgres",
    defaultPort: 5432,
    driverClass: "org.postgresql.Driver",
    urlTemplate: "jdbc:postgresql://{{host}}:{{port}}/{{database}}",
    jar: { group: "org.postgresql", artifact: "postgresql", version: "42.7.4" },
    get databaseHint() {
      return t("数据库名（留空时连当前用户的默认库）");
    },
    needsJava: true
  },
  sqlite: {
    id: "sqlite",
    dialect: "sqlite",
    defaultPort: 0,
    driverClass: "org.sqlite.JDBC",
    urlTemplate: "jdbc:sqlite:{{database}}",
    jar: { group: "org.xerial", artifact: "sqlite-jdbc", version: "3.46.1.3" },
    get databaseHint() {
      return t("数据库文件路径，例如 D:/data/app.db 或 :memory:");
    },
    hostOptional: true,
    needsJava: true
  },
  mssql: {
    id: "mssql",
    dialect: "mssql",
    defaultPort: 1433,
    driverClass: "com.microsoft.sqlserver.jdbc.SQLServerDriver",
    urlTemplate: "jdbc:sqlserver://{{host}}:{{port}};databaseName={{database}};encrypt=true;trustServerCertificate=true",
    // mssql-jdbc 把 JRE 版本写进 artifact 版本号，仓库里不存在 9.4.1 这个目录。
    jar: { group: "com.microsoft.sqlserver", artifact: "mssql-jdbc", version: "9.4.1.jre8" },
    get databaseHint() {
      return t("数据库名，例如 master");
    },
    needsJava: true
  },
  redis: {
    id: "redis",
    dialect: "redis",
    defaultPort: 6379,
    get databaseHint() {
      return t("Redis 逻辑库序号（0-15）");
    },
    needsJava: false
  }
};
var PRESET_ORDER = [
  "mysql",
  "mariadb",
  "oceanbase-mysql",
  "oceanbase-oracle",
  "oracle",
  "dameng",
  "postgres",
  "sqlite",
  "mssql",
  "redis"
];
var PRESET_LABEL_SOURCE = {
  mysql: "MySQL",
  mariadb: "MariaDB",
  "oceanbase-mysql": "OceanBase（MySQL 模式）",
  "oceanbase-oracle": "OceanBase（Oracle 模式）",
  oracle: "Oracle",
  dameng: "达梦 DM",
  postgres: "PostgreSQL",
  sqlite: "SQLite",
  mssql: "SQL Server",
  redis: "Redis"
};
var PRESET_LABEL = localizedRecord(PRESET_LABEL_SOURCE);
var SQL_DIALECT_LABEL_SOURCE = {
  mysql: "MySQL",
  oracle: "Oracle",
  dameng: "达梦 DM",
  postgres: "PostgreSQL",
  sqlite: "SQLite",
  mssql: "SQL Server",
  "oceanbase-oracle": "OceanBase (Oracle)",
  generic: "自定义 JDBC"
};
var SQL_DIALECT_LABEL = localizedRecord(SQL_DIALECT_LABEL_SOURCE);
var DIALECT_LABEL_SOURCE = {
  ...SQL_DIALECT_LABEL_SOURCE,
  redis: "Redis"
};
var DIALECT_LABEL = localizedRecord(DIALECT_LABEL_SOURCE);
function jarFileName(jar) {
  const classifier = jar.classifier === void 0 ? "" : `-${jar.classifier}`;
  return `${jar.artifact}-${jar.version}${classifier}.jar`;
}
function jarCoordinates(jar) {
  const classifier = jar.classifier === void 0 ? "" : `:${jar.classifier}`;
  return `${jar.group}:${jar.artifact}:${jar.version}${classifier}`;
}
function jarRelativePath(jar) {
  return `${jar.group.replaceAll(".", "/")}/${jar.artifact}/${jar.version}/${jarFileName(jar)}`;
}
function jarCacheName(jar) {
  const classifier = jar.classifier === void 0 ? "" : `-${jar.classifier}`;
  const group = jar.group.includes("_") ? jar.group.replaceAll("_", "%5F").replaceAll(".", "%2E") : jar.group.replaceAll(".", "_");
  const artifact = jar.artifact.replaceAll("_", "%5F");
  const version = jar.version.replaceAll("_", "%5F");
  return `${group}__${artifact}__${version}${classifier}.jar`;
}
function mavenBase(mirror) {
  return mirror === "aliyun" ? "https://maven.aliyun.com/repository/central" : "https://repo1.maven.org/maven2";
}
function presetOf(id) {
  return Object.hasOwn(PRESETS, id) ? PRESETS[id] : void 0;
}
function isPresetId(value) {
  return Object.hasOwn(PRESETS, value);
}
function isSqlDialect(value) {
  return Object.hasOwn(SQL_DIALECT_LABEL, value);
}

// src/host/paths.ts
function resolvePluginRoot() {
  const envRoot = process.env.ZCODE_PLUGIN_ROOT?.trim();
  if (envRoot !== void 0 && envRoot !== "") return resolve(envRoot);
  const here = dirname(fileURLToPath(import.meta.url));
  for (const candidate of [here, resolve(here, ".."), resolve(here, "..", "..")]) {
    if (existsSync(join(candidate, "bridge", "dsh-db-bridge.jar"))) return candidate;
  }
  return here;
}
function resolveDataDir() {
  for (const name of ["ZCODE_IDE_DATABASE_DATA", "ZCODE_PLUGIN_DATA"]) {
    const override = process.env[name]?.trim();
    if (override !== void 0 && override !== "") return resolve(override);
  }
  return join(homedir(), ".zcode", "data", DATA_DIR_NAME);
}
function readVersion(root, explicit) {
  if (explicit !== void 0 && explicit.trim() !== "") return explicit.trim();
  for (const relative3 of [".zcode-plugin/plugin.json", "package.json"]) {
    try {
      const parsed = JSON.parse(readFileSync(join(root, relative3), "utf8"));
      if (typeof parsed.version === "string" && parsed.version !== "") return parsed.version;
    } catch {
    }
  }
  return "0.0.0";
}
var cache = /* @__PURE__ */ new Map();
function createPluginPaths(options) {
  const root = resolve(options.root);
  const dataDir = resolve(options.dataDir);
  const key = `${root}\0${dataDir}`;
  const hit = cache.get(key);
  if (hit !== void 0) return hit;
  for (const dir of [dataDir, join(dataDir, "drivers"), join(dataDir, "logs")]) {
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true, mode: 448 });
  }
  const paths = {
    root,
    dataDir,
    configFile: join(dataDir, "connections.json"),
    secretsFile: join(dataDir, "secrets.json"),
    structureFile: join(dataDir, "structure.json"),
    driversDir: join(dataDir, "drivers"),
    jreDir: join(dataDir, "jre"),
    bridgeJar: join(root, "bridge", "dsh-db-bridge.jar"),
    version: readVersion(root, options.version)
  };
  cache.set(key, paths);
  return paths;
}
function pluginPaths(overrides = {}) {
  return createPluginPaths({
    root: overrides.root ?? resolvePluginRoot(),
    dataDir: overrides.dataDir ?? resolveDataDir(),
    ...overrides.version === void 0 ? {} : { version: overrides.version }
  });
}

// src/host/runtime.ts
import { Readable } from "node:stream";

// src/host/config.ts
import { existsSync as existsSync3, mkdirSync as mkdirSync3, readFileSync as readFileSync3, renameSync as renameSync2, statSync as statSync2, writeFileSync as writeFileSync2 } from "node:fs";
import { dirname as dirname3 } from "node:path";
import { randomBytes } from "node:crypto";

// src/shared/keymap.ts
var SHORTCUT_SCOPE_LABEL = localizedRecord({
  console: "SQL 编辑器",
  result: "控制台结果区",
  table: "数据表标签页",
  tree: "数据源树",
  redis: "Redis 命令框"
});
var SHORTCUTS = [
  { id: "console.run", scope: "console", get label() {
    return t("执行（有选中内容时只执行选中部分）");
  }, defaultBinding: "mod+enter" },
  { id: "console.runCaret", scope: "console", get label() {
    return t("只执行光标所在的那条语句");
  }, defaultBinding: "mod+shift+enter" },
  { id: "console.complete", scope: "console", get label() {
    return t("补全表名、库名、列名与关键字");
  }, defaultBinding: "alt+/" },
  { id: "console.save", scope: "console", get label() {
    return t("把编辑器里的 SQL 存成 .sql 文件");
  }, defaultBinding: "mod+s" },
  { id: "console.explain", scope: "console", get label() {
    return t("查看执行计划（不执行语句）");
  }, defaultBinding: "mod+e" },
  { id: "console.comment", scope: "console", get label() {
    return t("注释或取消注释选中的行");
  }, defaultBinding: "mod+shift+/" },
  { id: "console.clear", scope: "console", get label() {
    return t("清空编辑器（不影响已拿到的结果）");
  }, defaultBinding: "mod+l" },
  { id: "console.format", scope: "console", get label() {
    return t("格式化 SQL");
  }, defaultBinding: "mod+shift+f" },
  { id: "console.historyOlder", scope: "console", get label() {
    return t("回看上一条执行过的语句");
  }, defaultBinding: "mod+arrowup" },
  { id: "console.historyNewer", scope: "console", get label() {
    return t("回看下一条执行过的语句");
  }, defaultBinding: "mod+arrowdown" },
  { id: "result.filter", scope: "result", get label() {
    return t("跳到结果筛选框");
  }, defaultBinding: "mod+f" },
  { id: "result.rerun", scope: "result", get label() {
    return t("重新执行当前语句（不刷新页面）");
  }, defaultBinding: "alt+r" },
  { id: "table.where", scope: "table", get label() {
    return t("跳到 WHERE 输入框");
  }, defaultBinding: "mod+f" },
  { id: "table.refresh", scope: "table", get label() {
    return t("只刷新当前页（重算总数）");
  }, defaultBinding: "alt+r" },
  { id: "tree.filter", scope: "tree", get label() {
    return t("跳到筛选框");
  }, defaultBinding: "mod+f" },
  { id: "tree.refresh", scope: "tree", get label() {
    return t("重读当前数据源的结构");
  }, defaultBinding: "alt+r" },
  { id: "redis.clear", scope: "redis", get label() {
    return t("清空命令框");
  }, defaultBinding: "mod+l" }
];
var NAMED_KEYS = /* @__PURE__ */ new Set([
  "enter",
  "escape",
  "tab",
  "space",
  "backspace",
  "delete",
  "insert",
  "arrowup",
  "arrowdown",
  "arrowleft",
  "arrowright",
  "home",
  "end",
  "pageup",
  "pagedown"
]);
var KEY_LABEL = {
  enter: "Enter",
  escape: "Esc",
  tab: "Tab",
  space: "Space",
  backspace: "Backspace",
  delete: "Delete",
  insert: "Insert",
  arrowup: "↑",
  arrowdown: "↓",
  arrowleft: "←",
  arrowright: "→",
  home: "Home",
  end: "End",
  pageup: "Page Up",
  pagedown: "Page Down"
};
function isShortcutId(value) {
  return SHORTCUTS.some((def) => def.id === value);
}
function shortcutDef(id) {
  const def = SHORTCUTS.find((entry) => entry.id === id);
  if (def === void 0) throw new Error(t("未知的快捷键：{p1}", { p1: id }));
  return def;
}
var SHIFTED_SYMBOLS = {
  "!": "1",
  "@": "2",
  "#": "3",
  "$": "4",
  "%": "5",
  "^": "6",
  "&": "7",
  "*": "8",
  "(": "9",
  ")": "0",
  "_": "-",
  "+": "=",
  "{": "[",
  "}": "]",
  "|": "\\",
  ":": ";",
  '"': "'",
  "<": ",",
  ">": ".",
  "?": "/"
};
function baseKeyOf(key) {
  return SHIFTED_SYMBOLS[key] ?? key;
}
function isTypableKey(key) {
  return /^(?:[a-z0-9]|[^\w\s])$/.test(key) || NAMED_KEYS.has(key) || /^f(?:[1-9]|1[0-2])$/.test(key);
}
function isSafeStroke(stroke) {
  return stroke.mod || stroke.alt || /^f(?:[1-9]|1[0-2])$/.test(stroke.key);
}
function parseBinding(text2) {
  const parts = text2.trim().toLowerCase().split("+");
  if (parts.some((part) => part === "")) return null;
  const key = baseKeyOf(parts[parts.length - 1]);
  const modifiers = parts.slice(0, -1);
  if (new Set(modifiers).size !== modifiers.length) return null;
  if (modifiers.some((part) => part !== "mod" && part !== "alt" && part !== "shift")) return null;
  const stroke = {
    mod: modifiers.includes("mod"),
    alt: modifiers.includes("alt"),
    shift: modifiers.includes("shift"),
    key
  };
  if (!isTypableKey(key) || !isSafeStroke(stroke)) return null;
  return stroke;
}
function strokeText(stroke) {
  const parts = [];
  if (stroke.mod) parts.push("mod");
  if (stroke.alt) parts.push("alt");
  if (stroke.shift) parts.push("shift");
  parts.push(stroke.key);
  return parts.join("+");
}
function formatBinding(binding, mac = false) {
  const stroke = parseBinding(binding);
  if (stroke === null) return binding;
  const parts = [];
  if (stroke.mod) parts.push(mac ? "⌘" : "Ctrl");
  if (stroke.alt) parts.push(mac ? "⌥" : "Alt");
  if (stroke.shift) parts.push(mac ? "⇧" : "Shift");
  const label = KEY_LABEL[stroke.key];
  const key = /^f(?:[1-9]|1[0-2])$/.test(stroke.key) ? stroke.key.toUpperCase() : stroke.key;
  parts.push(label ?? (key.length === 1 ? key.toUpperCase() : key));
  return parts.join(" + ");
}
function defaultBindingOf(id) {
  return shortcutDef(id).defaultBinding;
}
function bindingOf(id, overrides) {
  const custom = overrides?.[id];
  if (custom !== void 0 && parseBinding(custom) !== null) return custom;
  return defaultBindingOf(id);
}
function lenientKeybindings(raw) {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) return {};
  const result = {};
  for (const [id, value] of Object.entries(raw)) {
    if (typeof value !== "string" || !isShortcutId(id)) continue;
    const stroke = parseBinding(value);
    if (stroke === null) continue;
    result[id] = strokeText(stroke);
  }
  return result;
}
function parseKeybindings(raw) {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) throw new Error(t("keybindings 必须是对象"));
  const result = {};
  for (const [id, value] of Object.entries(raw)) {
    if (!isShortcutId(id)) throw new Error(t("未知的快捷键：{p1}", { p1: id }));
    if (typeof value !== "string") throw new Error(t("快捷键 {p1} 的值必须是字符串", { p1: id }));
    const stroke = parseBinding(value);
    if (stroke === null) throw new Error(t("无法识别的组合键：{p1}（需要 Ctrl/⌘、Alt 或功能键）", { p1: value }));
    result[id] = strokeText(stroke);
  }
  const conflicts = keybindingConflicts(result);
  if (conflicts.length > 0) throw new Error(conflicts[0]);
  return result;
}
function keybindingConflicts(overrides) {
  const seen = /* @__PURE__ */ new Map();
  for (const def of SHORTCUTS) {
    const key = `${def.scope}\0${strokeText(parseBinding(bindingOf(def.id, overrides)))}`;
    const ids = seen.get(key);
    if (ids === void 0) seen.set(key, [def.id]);
    else ids.push(def.id);
  }
  const conflicts = [];
  for (const [key, ids] of seen) {
    if (ids.length < 2) continue;
    const [scope, binding] = key.split("\0");
    const labels = ids.map((id) => `「${shortcutDef(id).label}」`).join("、");
    conflicts.push(t("{p1}：{p2} 同时绑给了{p3}", { p1: SHORTCUT_SCOPE_LABEL[scope], p2: formatBinding(binding), p3: labels }));
  }
  return conflicts;
}

// src/shared/consoleactions.ts
var CONSOLE_ACTION_IDS = [
  "run",
  "cancel",
  "history",
  "format",
  "import",
  "save",
  "clear",
  "copy",
  "explain",
  "openTable",
  "txStart",
  "txCommit",
  "txRollback",
  "export"
];
var CONSOLE_ACTION_SET = new Set(CONSOLE_ACTION_IDS);
function isConsoleActionId(value) {
  return typeof value === "string" && CONSOLE_ACTION_SET.has(value);
}
function readConsoleActionOrder(value) {
  if (!Array.isArray(value)) return [];
  const seen = /* @__PURE__ */ new Set();
  const order = [];
  for (const entry of value) {
    if (!isConsoleActionId(entry) || seen.has(entry)) continue;
    seen.add(entry);
    order.push(entry);
  }
  return order;
}

// src/shared/toolbaractions.ts
var TOOLBAR_ACTION_IDS = ["add", "edit", "refresh", "filter", "console", "delete", "trash", "settings"];
var TOOLBAR_ACTION_SET = new Set(TOOLBAR_ACTION_IDS);
function isToolbarActionId(value) {
  return typeof value === "string" && TOOLBAR_ACTION_SET.has(value);
}
function readToolbarActionOrder(value) {
  if (!Array.isArray(value)) return [];
  const seen = /* @__PURE__ */ new Set();
  const order = [];
  for (const entry of value) {
    if (!isToolbarActionId(entry) || seen.has(entry)) continue;
    seen.add(entry);
    order.push(entry);
  }
  return order;
}

// src/host/atomicfile.ts
import { renameSync, unlinkSync } from "node:fs";
function renameWithRetry(temp, target, attempts = 5) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      renameSync(temp, target);
      return;
    } catch (error) {
      lastError = error;
      const code = error.code;
      if (code !== "EPERM" && code !== "EBUSY" && code !== "EACCES") break;
      try {
        Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 10 * attempt);
      } catch {
      }
    }
  }
  try {
    unlinkSync(temp);
  } catch {
  }
  throw lastError;
}

// src/host/errors.ts
var STATUS = {
  invalid: 400,
  "not-found": 404,
  conflict: 409,
  "not-connected": 409,
  unsupported: 400,
  "read-only": 403,
  timeout: 408,
  cancelled: 408,
  "java-missing": 503,
  "driver-missing": 422,
  "jar-missing": 409,
  "download-failed": 502,
  "connect-failed": 422,
  "query-failed": 422,
  bridge: 502,
  redis: 422,
  busy: 409
};
var DbError = class extends Error {
  code;
  status;
  detail;
  constructor(code, message, detail) {
    super(message);
    this.name = "DbError";
    this.code = code;
    this.status = STATUS[code] ?? 400;
    this.detail = detail;
  }
};
function toWireError(error) {
  if (error instanceof DbError) {
    return { status: error.status, body: { code: error.code, message: error.message, ...error.detail === void 0 ? {} : { detail: error.detail } } };
  }
  const message = error instanceof Error ? error.message : String(error);
  return { status: 500, body: { code: "internal", message } };
}
function errorMessage(error) {
  return error instanceof Error ? error.message : String(error);
}

// src/host/secrets.ts
import { chmodSync, existsSync as existsSync2, mkdirSync as mkdirSync2, readFileSync as readFileSync2, statSync, writeFileSync } from "node:fs";
import { dirname as dirname2 } from "node:path";
var NAME_PATTERN = /^[A-Za-z_][A-Za-z0-9_]*$/;
function isValidSecretName(name) {
  return NAME_PATTERN.test(name);
}
var SecretStore = class {
  constructor(file, log2 = () => {
  }) {
    this.file = file;
    this.log = log2;
  }
  file;
  log;
  entries = /* @__PURE__ */ Object.create(null);
  loaded = false;
  fileRevision;
  /** File identity used by another process (extension vs MCP server) to notice external edits. */
  revision() {
    try {
      const stat = statSync(this.file);
      return `${stat.mtimeMs}:${stat.size}`;
    } catch {
      return void 0;
    }
  }
  /**
   * Reload when another process rewrote the secret store. A single process
   * keeps the old in-memory entries on a missing or unreadable file.
   */
  refresh() {
    const revision = this.revision();
    if (revision === this.fileRevision && this.loaded) return;
    this.loaded = false;
    this.entries = /* @__PURE__ */ Object.create(null);
    this.fileRevision = revision;
  }
  load() {
    if (this.loaded) return;
    this.loaded = true;
    this.fileRevision = this.revision();
    if (!existsSync2(this.file)) return;
    try {
      const parsed = JSON.parse(readFileSync2(this.file, "utf8"));
      if (parsed.entries !== void 0 && typeof parsed.entries === "object") {
        for (const [name, entry] of Object.entries(parsed.entries)) {
          if (isValidSecretName(name) && entry !== null && typeof entry.value === "string") {
            this.entries[name] = { value: entry.value, updatedAt: typeof entry.updatedAt === "string" ? entry.updatedAt : (/* @__PURE__ */ new Date()).toISOString() };
          }
        }
      }
    } catch (error) {
      this.log(`secrets file is unreadable (${error instanceof Error ? error.message : String(error)}); starting empty`);
    }
  }
  persist() {
    mkdirSync2(dirname2(this.file), { recursive: true, mode: 448 });
    const body = { version: 1, entries: this.entries };
    const temp = `${this.file}.tmp-${process.pid}`;
    writeFileSync(temp, `${JSON.stringify(body, null, 2)}
`, { encoding: "utf8", mode: 384 });
    renameWithRetry(temp, this.file);
    this.fileRevision = this.revision();
    try {
      chmodSync(this.file, 384);
    } catch {
    }
  }
  resolve(name) {
    if (name === void 0 || name === "" || !isValidSecretName(name)) return void 0;
    const fromEnv = Object.hasOwn(process.env, name) ? process.env[name] : void 0;
    if (typeof fromEnv === "string" && fromEnv !== "") return { value: fromEnv, source: "env" };
    this.refresh();
    this.load();
    const stored = Object.hasOwn(this.entries, name) ? this.entries[name] : void 0;
    if (stored === void 0 || stored.value === "") return void 0;
    return { value: Buffer.from(stored.value, "base64").toString("utf8"), source: "store" };
  }
  has(name) {
    return this.resolve(name) !== void 0;
  }
  set(name, value) {
    if (!isValidSecretName(name)) throw new DbError("invalid", `非法密码变量名：${name}`);
    this.refresh();
    this.load();
    this.entries[name] = { value: Buffer.from(value, "utf8").toString("base64"), updatedAt: (/* @__PURE__ */ new Date()).toISOString() };
    this.persist();
  }
  delete(name) {
    this.refresh();
    this.load();
    if (!Object.hasOwn(this.entries, name)) return;
    delete this.entries[name];
    this.persist();
  }
  /** New connections get a stable, env-safe variable name derived from their id. */
  static nameForConnection(connectionId) {
    return `ZCODE_IDE_DB_${connectionId.replace(/[^A-Za-z0-9]/g, "_").toUpperCase()}`;
  }
  describe() {
    this.refresh();
    this.load();
    let mode = "missing";
    try {
      mode = `0o${(statSync(this.file).mode & 511).toString(8)}`;
    } catch {
    }
    return { dataDirFile: this.file, mode, entries: Object.keys(this.entries).length };
  }
};

// src/host/config.ts
var DEFAULT_SETTINGS = {
  maxRows: 200,
  queryTimeoutSec: 30,
  connectTimeoutSec: 10,
  javaPath: "",
  mavenMirror: "central",
  mavenLocalRepo: "",
  mavenLocalSearch: true,
  allowAgentWrites: false,
  redisScanCount: 200,
  confirmDestructive: true,
  keybindings: {},
  consoleActions: [],
  consoleAutoComplete: true,
  toolbarActions: [],
  showTableComments: true
};
var NAME_MAX = 80;
var TEXT_MAX = 255;
var DATABASE_MAX = 256;
var PARAM_KEYS_MAX = 32;
var JARS_MAX = 8;
var ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
var DRIVER_CLASS_PATTERN = /^[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+$/;
var JAR_PART_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;
var PARAM_KEY_PATTERN = /^[A-Za-z0-9._-]{1,64}$/;
var SETTING_KEYS = [
  "maxRows",
  "queryTimeoutSec",
  "connectTimeoutSec",
  "javaPath",
  "mavenMirror",
  "mavenLocalRepo",
  "mavenLocalSearch",
  "allowAgentWrites",
  "redisScanCount",
  "confirmDestructive",
  "keybindings",
  "consoleActions",
  "consoleAutoComplete",
  "toolbarActions",
  "showTableComments"
];
function nowIso() {
  return (/* @__PURE__ */ new Date()).toISOString();
}
function randId(prefix) {
  return `${prefix}-${randomBytes(5).toString("hex")}`;
}
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function sanitizeSchemaSelection(value) {
  if (value === null) return null;
  if (!Array.isArray(value)) return void 0;
  const names = [];
  for (const item of value) {
    if (typeof item !== "string") continue;
    const name = item.trim();
    if (name === "" || name.length > 256 || names.includes(name)) continue;
    names.push(name);
    if (names.length >= 512) break;
  }
  return names;
}
function sanitizeVisibleSchemas(raw) {
  const result = {};
  if (!isRecord(raw)) return result;
  for (const [id, value] of Object.entries(raw)) {
    if (!ID_PATTERN.test(id)) continue;
    const selection = sanitizeSchemaSelection(value);
    if (selection !== void 0) result[id] = selection;
  }
  return result;
}
function sanitizeDbList(value) {
  if (!Array.isArray(value)) return void 0;
  const dbs = [];
  for (const item of value) {
    const db = typeof item === "number" ? item : Number(item);
    if (!Number.isInteger(db) || db < 0 || db > 65535 || dbs.includes(db)) continue;
    dbs.push(db);
    if (dbs.length >= 1024) break;
  }
  return dbs.sort((left, right) => left - right);
}
function sanitizeVisibleRedisDbs(raw) {
  const result = {};
  if (!isRecord(raw)) return result;
  for (const [id, value] of Object.entries(raw)) {
    if (!ID_PATTERN.test(id)) continue;
    const dbs = sanitizeDbList(value);
    if (dbs !== void 0) result[id] = dbs;
  }
  return result;
}
function asString(value, field, max = TEXT_MAX, required = false) {
  if (typeof value !== "string") {
    if (required) throw new DbError("invalid", `${field} 必须是字符串`);
    return "";
  }
  const trimmed = value.trim();
  if (trimmed.length > max) throw new DbError("invalid", `${field} 不能超过 ${max} 个字符`);
  if (required && trimmed === "") throw new DbError("invalid", `${field} 不能为空`);
  return trimmed;
}
function asPortOptional(value, field, fallback) {
  if (value === void 0 || value === null || value === "" || value === 0) return fallback;
  return asPort(value, field);
}
function asPort(value, field, fallback) {
  if (value === void 0 || value === null || value === "") {
    if (fallback !== void 0) return fallback;
    throw new DbError("invalid", `${field} 不能为空`);
  }
  const port = typeof value === "number" ? value : Number(value);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new DbError("invalid", `${field} 必须是 1-65535 的整数`);
  return port;
}
function asInt(value, field, min, max, fallback) {
  if (value === void 0 || value === null || value === "") return fallback;
  const parsed = typeof value === "number" ? value : Number(value);
  if (!Number.isInteger(parsed) || parsed < min || parsed > max) throw new DbError("invalid", `${field} 必须是 ${min}-${max} 的整数`);
  return parsed;
}
function sanitizeParams(value) {
  if (value === void 0 || value === null) return {};
  if (!isRecord(value)) throw new DbError("invalid", "连接参数必须是对象");
  const entries = Object.entries(value);
  if (entries.length > PARAM_KEYS_MAX) throw new DbError("invalid", `连接参数不能超过 ${PARAM_KEYS_MAX} 项`);
  const out = /* @__PURE__ */ Object.create(null);
  for (const [key, raw] of entries) {
    if (!PARAM_KEY_PATTERN.test(key)) throw new DbError("invalid", `非法的参数名：${key}`);
    if (typeof raw !== "string") throw new DbError("invalid", `参数 ${key} 的值必须是字符串`);
    if (raw.length > 2048) throw new DbError("invalid", `参数 ${key} 的值过长`);
    out[key] = raw;
  }
  return out;
}
function sanitizeJar(raw) {
  if (!isRecord(raw)) throw new DbError("invalid", "jar 必须是对象");
  const group = asString(raw.group, "jar.group", 200, true);
  const artifact = asString(raw.artifact, "jar.artifact", 200, true);
  const version = asString(raw.version, "jar.version", 100, true);
  if (!JAR_PART_PATTERN.test(group) || !JAR_PART_PATTERN.test(artifact) || !JAR_PART_PATTERN.test(version)) {
    throw new DbError("invalid", `非法的 Maven 坐标：${group}:${artifact}:${version}`);
  }
  return { group, artifact, version };
}
var NOTICE_ID_PATTERN = /^[a-z0-9][a-z0-9-]{0,63}$/;
var DISMISSED_MAX = 100;
function readDismissedNotices(value) {
  if (!Array.isArray(value)) return [];
  const out = [];
  for (const entry of value) {
    if (typeof entry !== "string" || !NOTICE_ID_PATTERN.test(entry) || out.includes(entry)) continue;
    out.push(entry);
    if (out.length >= DISMISSED_MAX) break;
  }
  return out;
}
var ConfigStore = class {
  constructor(file, secrets, log2 = () => {
  }) {
    this.file = file;
    this.secrets = secrets;
    this.log = log2;
  }
  file;
  secrets;
  log;
  data = {
    version: 1,
    connections: [],
    trash: [],
    drivers: [],
    settings: { ...DEFAULT_SETTINGS },
    dismissedNotices: [],
    visibleSchemas: {},
    visibleRedisDbs: {}
  };
  fileRevision;
  revision() {
    try {
      const stat = statSync2(this.file);
      return `${stat.mtimeMs}:${stat.size}`;
    } catch {
      return void 0;
    }
  }
  /**
   * The extension process (database panel) and every MCP server subprocess
   * share connections.json. Reload when the other process rewrote it so a
   * connection saved in the panel is visible to agent tools and vice versa.
   */
  refreshIfChanged() {
    this.secrets.refresh();
    const revision = this.revision();
    if (revision === this.fileRevision) return;
    this.load();
  }
  load() {
    this.fileRevision = this.revision();
    if (!existsSync3(this.file)) {
      this.data = {
        version: 1,
        connections: [],
        trash: [],
        drivers: [],
        settings: { ...DEFAULT_SETTINGS },
        dismissedNotices: [],
        visibleSchemas: {},
        visibleRedisDbs: {}
      };
      return;
    }
    try {
      const parsed = JSON.parse(readFileSync3(this.file, "utf8"));
      if (!isRecord(parsed)) throw new Error("config root is not an object");
      const connections = Array.isArray(parsed.connections) ? parsed.connections : [];
      const trash = Array.isArray(parsed.trash) ? parsed.trash : [];
      const drivers = Array.isArray(parsed.drivers) ? parsed.drivers : [];
      const settings = isRecord(parsed.settings) ? parsed.settings : {};
      const hydratedDrivers = drivers.flatMap((entry) => this.hydrateDriver(entry));
      this.data = {
        version: 1,
        connections: [],
        trash: [],
        drivers: hydratedDrivers,
        settings: this.hydrateSettings(settings),
        dismissedNotices: readDismissedNotices(parsed.dismissedNotices),
        visibleSchemas: sanitizeVisibleSchemas(parsed.visibleSchemas),
        visibleRedisDbs: sanitizeVisibleRedisDbs(parsed.visibleRedisDbs)
      };
      this.data.connections = connections.flatMap((entry) => this.hydrateConnection(entry));
      const active = new Set(this.data.connections.map((entry) => entry.id));
      this.data.trash = trash.flatMap((entry) => this.hydrateTrash(entry)).filter((entry) => !active.has(entry.id));
    } catch (error) {
      const backup = `${this.file}.corrupt-${Date.now()}`;
      try {
        renameSync2(this.file, backup);
      } catch {
      }
      this.log(`connections.json is corrupt (${errorMessage(error)}); moved to ${backup}`);
      this.fileRevision = this.revision();
      this.data = {
        version: 1,
        connections: [],
        trash: [],
        drivers: [],
        settings: { ...DEFAULT_SETTINGS },
        dismissedNotices: [],
        visibleSchemas: {},
        visibleRedisDbs: {}
      };
    }
  }
  hydrateSettings(raw) {
    const settings = { ...DEFAULT_SETTINGS };
    for (const key of SETTING_KEYS) {
      const value = raw[key];
      try {
        switch (key) {
          case "maxRows":
            settings.maxRows = asInt(value, "maxRows", 1, 5e3, settings.maxRows);
            break;
          case "queryTimeoutSec":
            settings.queryTimeoutSec = asInt(value, "queryTimeoutSec", 1, 600, settings.queryTimeoutSec);
            break;
          case "connectTimeoutSec":
            settings.connectTimeoutSec = asInt(value, "connectTimeoutSec", 1, 120, settings.connectTimeoutSec);
            break;
          case "redisScanCount":
            settings.redisScanCount = asInt(value, "redisScanCount", 10, 1e4, settings.redisScanCount);
            break;
          case "javaPath":
            settings.javaPath = typeof value === "string" ? value.trim().slice(0, 1024) : settings.javaPath;
            break;
          case "mavenMirror":
            settings.mavenMirror = value === "aliyun" ? "aliyun" : settings.mavenMirror;
            break;
          case "mavenLocalRepo":
            settings.mavenLocalRepo = typeof value === "string" ? value.trim().slice(0, 1024) : settings.mavenLocalRepo;
            break;
          case "mavenLocalSearch":
            settings.mavenLocalSearch = value !== false;
            break;
          case "allowAgentWrites":
            settings.allowAgentWrites = value === true;
            break;
          case "confirmDestructive":
            settings.confirmDestructive = value !== false;
            break;
          case "keybindings":
            settings.keybindings = lenientKeybindings(value);
            break;
          case "consoleActions":
            settings.consoleActions = readConsoleActionOrder(value);
            break;
          case "consoleAutoComplete":
            settings.consoleAutoComplete = value !== false;
            break;
          case "toolbarActions":
            settings.toolbarActions = readToolbarActionOrder(value);
            break;
          case "showTableComments":
            settings.showTableComments = value !== false;
            break;
        }
      } catch {
      }
    }
    return settings;
  }
  hydrateDriver(raw) {
    if (!isRecord(raw)) return [];
    try {
      const id = asString(raw.id, "driver.id", 64, true);
      if (!ID_PATTERN.test(id) || isPresetId(id)) return [];
      const dialect = asString(raw.dialect, "driver.dialect", 32, true);
      if (!isSqlDialect(dialect)) return [];
      const jarsRaw = Array.isArray(raw.jars) ? raw.jars.slice(0, JARS_MAX) : [];
      const jars = jarsRaw.flatMap((jar) => {
        try {
          return [sanitizeJar(jar)];
        } catch {
          return [];
        }
      });
      if (jars.length === 0) return [];
      const driverClass = asString(raw.driverClass, "driver.driverClass", 255, true);
      const urlTemplate = asString(raw.urlTemplate, "driver.urlTemplate", 1024, true);
      if (!DRIVER_CLASS_PATTERN.test(driverClass) || !urlTemplate.includes("{{host}}") || !urlTemplate.includes("{{port}}")) return [];
      return [{
        id,
        name: asString(raw.name, "driver.name", NAME_MAX, true),
        dialect,
        driverClass,
        urlTemplate,
        jars,
        createdAt: typeof raw.createdAt === "string" ? raw.createdAt : nowIso()
      }];
    } catch {
      return [];
    }
  }
  hydrateConnection(raw) {
    if (!isRecord(raw)) return [];
    try {
      const id = asString(raw.id, "connection.id", 64, true);
      if (!ID_PATTERN.test(id)) return [];
      const driverRaw = asString(raw.driver, "connection.driver", 64, true);
      const driver = driverRaw === "custom" ? "custom" : isPresetId(driverRaw) ? driverRaw : "mysql";
      const preset = driver === "custom" ? void 0 : presetOf(driver);
      const hostOptional = preset?.hostOptional === true;
      const customDriverId = driver === "custom" ? asString(raw.customDriverId, "connection.customDriverId", 64, true) : void 0;
      const dialect = preset !== void 0 ? preset.dialect : this.data.drivers.find((d) => d.id === customDriverId)?.dialect;
      if (dialect === void 0) return [];
      const secretName = typeof raw.secretName === "string" && raw.secretName !== "" ? raw.secretName : void 0;
      return [{
        id,
        name: asString(raw.name, "connection.name", NAME_MAX, true),
        driver,
        ...customDriverId === void 0 ? {} : { customDriverId },
        dialect,
        host: asString(raw.host, "connection.host", TEXT_MAX, !hostOptional),
        port: hostOptional ? asPortOptional(raw.port, "connection.port", preset?.defaultPort ?? 0) : asPort(raw.port, "connection.port", 0),
        user: asString(raw.user, "connection.user", 128),
        ...secretName === void 0 ? {} : { secretName },
        hasPassword: typeof secretName === "string" && this.secrets.has(secretName),
        database: asString(raw.database, "connection.database", DATABASE_MAX),
        redisDb: asInt(raw.redisDb, "connection.redisDb", 0, 255, 0),
        params: sanitizeParams(raw.params),
        readOnly: raw.readOnly === true,
        createdAt: typeof raw.createdAt === "string" ? raw.createdAt : nowIso(),
        ...typeof raw.lastUsedAt === "string" ? { lastUsedAt: raw.lastUsedAt } : {}
      }];
    } catch {
      return [];
    }
  }
  hydrateTrash(raw) {
    const [connection] = this.hydrateConnection(raw);
    if (connection === void 0 || !isRecord(raw)) return [];
    return [{ ...connection, deletedAt: typeof raw.deletedAt === "string" ? raw.deletedAt : nowIso() }];
  }
  get() {
    return this.data;
  }
  settings() {
    return this.data.settings;
  }
  toClient(conn) {
    return {
      id: conn.id,
      name: conn.name,
      driver: conn.driver,
      ...conn.customDriverId === void 0 ? {} : { customDriverId: conn.customDriverId },
      dialect: conn.dialect,
      host: conn.host,
      port: conn.port,
      user: conn.user,
      hasPassword: conn.secretName !== void 0 && this.secrets.has(conn.secretName),
      database: conn.database,
      redisDb: conn.redisDb,
      params: { ...conn.params },
      readOnly: conn.readOnly,
      createdAt: conn.createdAt,
      ...conn.lastUsedAt === void 0 ? {} : { lastUsedAt: conn.lastUsedAt }
    };
  }
  snapshot() {
    const connections = this.data.connections.map((conn) => this.toClient(conn));
    const trash = this.data.trash.map((conn) => ({
      ...this.toClient(conn),
      deletedAt: conn.deletedAt
    }));
    return {
      connections,
      trash,
      drivers: this.data.drivers.map((driver) => ({ ...driver, jars: driver.jars.map((jar) => ({ ...jar })) })),
      settings: { ...this.data.settings },
      visibleSchemas: { ...this.data.visibleSchemas },
      visibleRedisDbs: { ...this.data.visibleRedisDbs }
    };
  }
  /** Persisted tree picker selections, read on every client status refresh. */
  visibleSchemas() {
    return { ...this.data.visibleSchemas };
  }
  visibleRedisDbs() {
    return { ...this.data.visibleRedisDbs };
  }
  /** Save one connection's schema picker choice (`null` = show every schema). */
  setVisibleSchema(id, value) {
    if (!ID_PATTERN.test(id)) throw new DbError("invalid", "连接标识无效");
    const selection = value === null ? null : sanitizeSchemaSelection(value);
    if (selection === void 0) throw new DbError("invalid", "schema 选择必须是字符串数组或 null");
    this.data.visibleSchemas = { ...this.data.visibleSchemas, [id]: selection };
    this.persist();
    return this.visibleSchemas();
  }
  /** Save one connection's visible Redis logical databases. */
  setVisibleRedisDbs(id, value) {
    if (!ID_PATTERN.test(id)) throw new DbError("invalid", "连接标识无效");
    const dbs = sanitizeDbList(value);
    if (dbs === void 0) throw new DbError("invalid", "Redis 库选择必须是数字数组");
    this.data.visibleRedisDbs = { ...this.data.visibleRedisDbs, [id]: dbs };
    this.persist();
    return this.visibleRedisDbs();
  }
  driver(id) {
    return this.data.drivers.find((driver) => driver.id === id);
  }
  connection(id) {
    return this.data.connections.find((connection) => connection.id === id);
  }
  saveConnection(raw) {
    if (!isRecord(raw)) throw new DbError("invalid", "连接内容无效");
    const existingId = typeof raw.id === "string" && raw.id !== "" ? raw.id : void 0;
    const existing = existingId === void 0 ? void 0 : this.connection(existingId);
    if (existingId !== void 0 && existing === void 0) throw new DbError("not-found", `连接不存在：${existingId}`);
    const draft = raw;
    const name = asString(draft.name, "名称", NAME_MAX, true);
    const driverRaw = asString(draft.driver, "驱动", 64, true);
    if (driverRaw !== "custom" && !isPresetId(driverRaw)) throw new DbError("invalid", `未知的驱动：${driverRaw}`);
    const driver = driverRaw;
    let dialect;
    let customDriverId;
    if (driver === "custom") {
      const id2 = asString(draft.customDriverId, "自定义驱动", 64, true);
      const custom = this.driver(id2);
      if (custom === void 0) throw new DbError("not-found", `自定义驱动不存在：${id2}`);
      dialect = custom.dialect;
      customDriverId = id2;
    } else {
      dialect = PRESETS[driver].dialect;
    }
    const preset = driver === "custom" ? void 0 : PRESETS[driver];
    const hostOptional = preset?.hostOptional === true;
    const host = asString(draft.host, "主机", TEXT_MAX, !hostOptional);
    const port = hostOptional ? asPortOptional(draft.port, "端口", preset?.defaultPort ?? 0) : asPort(draft.port, "端口", preset?.defaultPort);
    const user = asString(draft.user, "用户名", 128);
    const database = dialect === "redis" ? "" : asString(draft.database, "数据库", DATABASE_MAX);
    if (dialect === "sqlite" && database.trim() === "") {
      throw new DbError("invalid", "SQLite 连接需要数据库文件路径（database），例如 D:/data/app.db 或 :memory:");
    }
    const redisDb = dialect === "redis" ? asInt(draft.redisDb, "Redis 库序号", 0, 255, 0) : 0;
    const params = sanitizeParams(draft.params);
    const readOnly = existing === void 0 ? draft.readOnly === true : existing.readOnly;
    const id = existing?.id ?? randId("conn");
    const secretName = existing?.secretName ?? SecretStore.nameForConnection(id);
    if (typeof draft.password === "string" && draft.password !== "") this.secrets.set(secretName, draft.password);
    else if (draft.clearPassword === true) this.secrets.delete(secretName);
    const connection = {
      id,
      name,
      driver,
      ...customDriverId === void 0 ? {} : { customDriverId },
      dialect,
      host,
      port,
      user,
      secretName,
      hasPassword: this.secrets.has(secretName),
      database,
      redisDb,
      params,
      readOnly,
      createdAt: existing?.createdAt ?? nowIso(),
      ...existing?.lastUsedAt === void 0 ? {} : { lastUsedAt: existing.lastUsedAt }
    };
    if (existing === void 0) this.data.connections.push(connection);
    else this.data.connections = this.data.connections.map((entry) => entry.id === id ? connection : entry);
    this.persist();
    return connection;
  }
  /** Connections currently in the recycle bin, newest first. */
  trashed(id) {
    return this.data.trash.find((connection) => connection.id === id);
  }
  /** Soft delete: move the connection out of the list, keeping password and cache. */
  trashConnection(id) {
    const connection = this.connection(id);
    if (connection === void 0) throw new DbError("not-found", `连接不存在：${id}`);
    this.data.connections = this.data.connections.filter((entry) => entry.id !== id);
    const trashed = { ...connection, deletedAt: nowIso() };
    this.data.trash = [trashed, ...this.data.trash];
    this.persist();
    return trashed;
  }
  /** Bring a trashed connection back into the list, unchanged. */
  restoreConnection(id) {
    const trashed = this.trashed(id);
    if (trashed === void 0) throw new DbError("not-found", `回收站中没有该连接：${id}`);
    this.data.trash = this.data.trash.filter((entry) => entry.id !== id);
    const { deletedAt: _deletedAt, ...connection } = trashed;
    this.data.connections.push(connection);
    this.persist();
    return connection;
  }
  /** Delete for good: works on active or trashed connections, drops the password. */
  purgeConnection(id) {
    const connection = this.connection(id) ?? this.trashed(id);
    if (connection === void 0) throw new DbError("not-found", `连接不存在：${id}`);
    this.data.connections = this.data.connections.filter((entry) => entry.id !== id);
    this.data.trash = this.data.trash.filter((entry) => entry.id !== id);
    delete this.data.visibleSchemas[id];
    delete this.data.visibleRedisDbs[id];
    if (connection.secretName !== void 0) this.secrets.delete(connection.secretName);
    this.persist();
    return connection;
  }
  /** Purge every trashed connection; returns how many were removed. */
  emptyTrash() {
    const count = this.data.trash.length;
    for (const connection of this.data.trash) {
      if (connection.secretName !== void 0) this.secrets.delete(connection.secretName);
      delete this.data.visibleSchemas[connection.id];
      delete this.data.visibleRedisDbs[connection.id];
    }
    this.data.trash = [];
    this.persist();
    return count;
  }
  /** Apply a new display order. Unknown ids are ignored and unmentioned connections keep their order at the end. */
  reorderConnections(ids) {
    const byId = new Map(this.data.connections.map((connection) => [connection.id, connection]));
    const ordered = [];
    const seen = /* @__PURE__ */ new Set();
    for (const id of ids) {
      const connection = byId.get(id);
      if (connection === void 0 || seen.has(id)) continue;
      seen.add(id);
      ordered.push(connection);
    }
    for (const connection of this.data.connections) if (!seen.has(connection.id)) ordered.push(connection);
    const changed = ordered.some((connection, index) => connection.id !== this.data.connections[index]?.id);
    if (changed) {
      this.data.connections = ordered;
      this.persist();
    }
    return this.snapshot();
  }
  /** Update notices the user closed; their ids stay out of the feed from now on. */
  dismissedNotices() {
    return [...this.data.dismissedNotices ?? []];
  }
  /** Closing a notice is permanent, so the same one never reappears. */
  dismissNotice(id) {
    if (!NOTICE_ID_PATTERN.test(id)) throw new DbError("invalid", "提示标识无效");
    const dismissed = this.data.dismissedNotices ?? [];
    if (!dismissed.includes(id)) {
      this.data.dismissedNotices = [...dismissed, id];
      this.persist();
    }
    return this.dismissedNotices();
  }
  touchConnection(id) {
    const connection = this.connection(id);
    if (connection === void 0) return;
    connection.lastUsedAt = nowIso();
    this.persist();
  }
  updateSettings(raw) {
    if (!isRecord(raw)) throw new DbError("invalid", "设置内容无效");
    const next = { ...this.data.settings };
    for (const key of SETTING_KEYS) {
      if (!(key in raw)) continue;
      const value = raw[key];
      switch (key) {
        case "maxRows":
          next.maxRows = asInt(value, "最大返回行数", 1, 5e3, next.maxRows);
          break;
        case "queryTimeoutSec":
          next.queryTimeoutSec = asInt(value, "查询超时（秒）", 1, 600, next.queryTimeoutSec);
          break;
        case "connectTimeoutSec":
          next.connectTimeoutSec = asInt(value, "连接超时（秒）", 1, 120, next.connectTimeoutSec);
          break;
        case "redisScanCount":
          next.redisScanCount = asInt(value, "Redis SCAN 数量", 10, 1e4, next.redisScanCount);
          break;
        case "javaPath":
          next.javaPath = asString(value, "Java 路径", 1024);
          break;
        case "mavenMirror":
          if (value !== "central" && value !== "aliyun") throw new DbError("invalid", "Maven 镜像只能是 central 或 aliyun");
          next.mavenMirror = value;
          break;
        case "mavenLocalRepo":
          next.mavenLocalRepo = asString(value, "本地 Maven 仓库", 1024);
          break;
        case "mavenLocalSearch":
          if (typeof value !== "boolean") throw new DbError("invalid", "mavenLocalSearch 必须是布尔值");
          next.mavenLocalSearch = value;
          break;
        case "allowAgentWrites":
          if (typeof value !== "boolean") throw new DbError("invalid", "allowAgentWrites 必须是布尔值");
          next.allowAgentWrites = value;
          break;
        case "confirmDestructive":
          if (typeof value !== "boolean") throw new DbError("invalid", "confirmDestructive 必须是布尔值");
          next.confirmDestructive = value;
          break;
        case "keybindings":
          try {
            next.keybindings = parseKeybindings(value);
          } catch (error) {
            throw new DbError("invalid", errorMessage(error));
          }
          break;
        case "consoleActions":
          if (!Array.isArray(value)) throw new DbError("invalid", "consoleActions 必须是数组");
          next.consoleActions = readConsoleActionOrder(value);
          break;
        case "consoleAutoComplete":
          if (typeof value !== "boolean") throw new DbError("invalid", "consoleAutoComplete 必须是布尔值");
          next.consoleAutoComplete = value;
          break;
        case "toolbarActions":
          if (!Array.isArray(value)) throw new DbError("invalid", "toolbarActions 必须是数组");
          next.toolbarActions = readToolbarActionOrder(value);
          break;
        case "showTableComments":
          if (typeof value !== "boolean") throw new DbError("invalid", "showTableComments 必须是布尔值");
          next.showTableComments = value;
          break;
      }
    }
    this.data.settings = next;
    this.persist();
    return next;
  }
  upsertDriver(raw) {
    if (!isRecord(raw)) throw new DbError("invalid", "驱动内容无效");
    const existingId = typeof raw.id === "string" && raw.id !== "" ? raw.id : void 0;
    const existing = existingId === void 0 ? void 0 : this.driver(existingId);
    if (existingId !== void 0) {
      if (isPresetId(existingId)) throw new DbError("conflict", "内置驱动的 ID 不可修改");
      if (existing === void 0) throw new DbError("not-found", `自定义驱动不存在：${existingId}`);
    }
    const name = asString(raw.name, "驱动名称", NAME_MAX, true);
    const dialectRaw = asString(raw.dialect, "数据库类型", 32, true);
    if (!isSqlDialect(dialectRaw)) throw new DbError("invalid", "自定义驱动只支持 SQL 数据库");
    const driverClass = asString(raw.driverClass, "驱动类", 255, true);
    if (!DRIVER_CLASS_PATTERN.test(driverClass)) throw new DbError("invalid", `非法的驱动类：${driverClass}`);
    const urlTemplate = asString(raw.urlTemplate, "JDBC URL 模板", 1024, true);
    if (!urlTemplate.includes("{{host}}") || !urlTemplate.includes("{{port}}")) {
      throw new DbError("invalid", "URL 模板必须包含 {{host}} 与 {{port}} 占位符");
    }
    const jarsRaw = Array.isArray(raw.jars) ? raw.jars : [];
    if (jarsRaw.length === 0 || jarsRaw.length > JARS_MAX) throw new DbError("invalid", `请提供 1-${JARS_MAX} 个 jar 坐标`);
    const jars = jarsRaw.map(sanitizeJar);
    const id = existing?.id ?? randId("custom");
    const driver = {
      id,
      name,
      dialect: dialectRaw,
      driverClass,
      urlTemplate,
      jars,
      createdAt: existing?.createdAt ?? nowIso()
    };
    if (existing === void 0) this.data.drivers.push(driver);
    else this.data.drivers = this.data.drivers.map((entry) => entry.id === id ? driver : entry);
    this.persist();
    return driver;
  }
  deleteDriver(id) {
    if (this.driver(id) === void 0) throw new DbError("not-found", `自定义驱动不存在：${id}`);
    const used = [...this.data.connections, ...this.data.trash].filter((connection) => connection.customDriverId === id);
    if (used.length > 0) throw new DbError("conflict", `该驱动仍被 ${used.length} 个连接使用：${used.map((c) => c.name).join("、")}`);
    this.data.drivers = this.data.drivers.filter((entry) => entry.id !== id);
    this.persist();
  }
  persist() {
    mkdirSync3(dirname3(this.file), { recursive: true, mode: 448 });
    const temp = `${this.file}.tmp-${process.pid}`;
    writeFileSync2(temp, `${JSON.stringify(this.data, null, 2)}
`, { encoding: "utf8", mode: 384 });
    renameWithRetry(temp, this.file);
    this.fileRevision = this.revision();
  }
};

// src/host/drivers.ts
import { createHash as createHash2 } from "node:crypto";
import { existsSync as existsSync5, mkdirSync as mkdirSync4, statSync as statSync4 } from "node:fs";
import { readFile, rename, writeFile, unlink } from "node:fs/promises";
import { homedir as homedir3 } from "node:os";
import { join as join3 } from "node:path";

// src/host/httpbody.ts
async function readResponseLimited(response, maxBytes, tooLarge) {
  const declared = response.headers.get("content-length");
  if (declared !== null) {
    const expected = Number(declared);
    if (Number.isFinite(expected) && expected > maxBytes) throw tooLarge(expected);
  }
  if (response.body === null) {
    const buffer = Buffer.from(await response.arrayBuffer());
    if (buffer.length > maxBytes) throw tooLarge(buffer.length);
    return buffer;
  }
  const reader = response.body.getReader();
  const chunks = [];
  let total = 0;
  try {
    for (; ; ) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        void reader.cancel().catch(() => {
        });
        throw tooLarge(total);
      }
      chunks.push(Buffer.from(value));
    }
  } finally {
    reader.releaseLock();
  }
  return Buffer.concat(chunks, total);
}
async function readResponseTextLimited(response, maxBytes, tooLarge) {
  return (await readResponseLimited(response, maxBytes, tooLarge)).toString("utf8");
}

// src/host/mavenlocal.ts
import { createHash } from "node:crypto";
import { closeSync, existsSync as existsSync4, openSync, readFileSync as readFileSync4, readSync, readdirSync, statSync as statSync3 } from "node:fs";
import { homedir as homedir2 } from "node:os";
import { isAbsolute, join as join2, relative, resolve as resolve2, sep } from "node:path";
var MIN_JAR_BYTES = 1024;
var MAX_JAR_BYTES = 256 * 1024 * 1024;
var MAX_SHA_BYTES = 1024 * 1024;
var JAR_PART_PATTERN2 = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;
var PART_MAX = { group: 200, artifact: 200, version: 100, classifier: 100 };
function isDirectory(path) {
  try {
    return statSync3(path).isDirectory();
  } catch {
    return false;
  }
}
function validPart(value, max) {
  return typeof value === "string" && value.length <= max && JAR_PART_PATTERN2.test(value);
}
function expandHome(raw, home) {
  if (raw === "~") return home;
  if (raw.startsWith("~/") || raw.startsWith("~\\")) return join2(home, raw.slice(2));
  return raw;
}
function resolveHomePath(raw, home) {
  const expanded = expandHome(raw, home);
  return isAbsolute(expanded) ? resolve2(expanded) : resolve2(home, expanded);
}
function readSettingsXmlRepo(home) {
  let xml;
  try {
    xml = readFileSync4(join2(home, ".m2", "settings.xml"), "utf8");
  } catch {
    return void 0;
  }
  const withoutComments = xml.replace(/<!--[\s\S]*?-->/g, "");
  const match = /<localRepository>\s*([\s\S]*?)\s*<\/localRepository>/.exec(withoutComments);
  const raw = (match?.[1] ?? "").trim();
  if (raw === "") return void 0;
  const expanded = raw.replace(/\$\{user\.home\}/g, home).replace(/\$\{env\.([^}]+)\}/g, (_whole, name) => process.env[name] ?? "").trim();
  if (expanded === "") return void 0;
  return resolveHomePath(expanded, home);
}
function resolveMavenLocalRepo(settings, home = homedir2()) {
  const custom = settings.mavenLocalRepo?.trim() ?? "";
  let path;
  let source;
  if (custom !== "") {
    path = resolveHomePath(custom, home);
    source = "setting";
  } else {
    const fromXml = readSettingsXmlRepo(home);
    if (fromXml !== void 0) {
      path = fromXml;
      source = "settings-xml";
    } else {
      path = resolve2(home, ".m2", "repository");
      source = "default";
    }
  }
  const gradleCache = resolve2(home, ".gradle", "caches", "modules-2", "files-2.1");
  return {
    path,
    source,
    exists: isDirectory(path),
    ...isDirectory(gradleCache) ? { gradleCache } : {}
  };
}
function parseJarCoordinates(text2) {
  const parts = text2.trim().split(":");
  if (parts.length !== 3 && parts.length !== 4) return void 0;
  const [group, artifact, version, classifier] = parts;
  if (!validPart(group, PART_MAX.group) || !validPart(artifact, PART_MAX.artifact) || !validPart(version, PART_MAX.version)) {
    return void 0;
  }
  if (classifier !== void 0 && !validPart(classifier, PART_MAX.classifier)) return void 0;
  return {
    group,
    artifact,
    version,
    ...classifier === void 0 ? {} : { classifier }
  };
}
function readPrefix(file, maxBytes) {
  let fd;
  try {
    fd = openSync(file, "r");
    const buffer = Buffer.alloc(maxBytes);
    const read = readSync(fd, buffer, 0, maxBytes, 0);
    return buffer.subarray(0, Math.max(0, read));
  } catch {
    return void 0;
  } finally {
    if (fd !== void 0) closeSync(fd);
  }
}
function sha1OfFile(file) {
  let fd;
  try {
    fd = openSync(file, "r");
    const hash = createHash("sha1");
    const buffer = Buffer.allocUnsafe(64 * 1024);
    for (; ; ) {
      const read = readSync(fd, buffer, 0, buffer.length, null);
      if (read <= 0) break;
      hash.update(buffer.subarray(0, read));
    }
    return hash.digest("hex");
  } catch {
    return void 0;
  } finally {
    if (fd !== void 0) closeSync(fd);
  }
}
function validateLocalJar(file) {
  let stat;
  try {
    stat = statSync3(file);
  } catch {
    return void 0;
  }
  if (!stat.isFile() || stat.size < MIN_JAR_BYTES || stat.size > MAX_JAR_BYTES) return void 0;
  const head = readPrefix(file, 2);
  if (head === void 0 || head.length < 2 || head[0] !== 80 || head[1] !== 75) return void 0;
  const shaFile = `${file}.sha1`;
  if (existsSync4(shaFile)) {
    const text2 = readPrefix(shaFile, MAX_SHA_BYTES)?.toString("utf8");
    if (text2 === void 0) return void 0;
    const match = /[a-fA-F0-9]{40}/.exec(text2);
    if (match !== null) {
      const actual = sha1OfFile(file);
      if (actual === void 0 || actual !== match[0].toLowerCase()) return void 0;
    }
  }
  return stat.size;
}
function isInside(root, target) {
  const rel = relative(resolve2(root), resolve2(target));
  return rel !== "" && rel !== ".." && !rel.startsWith(`..${sep}`) && !isAbsolute(rel);
}
function findLocalJar(jar, repo) {
  if (!validPart(jar.group, PART_MAX.group) || !validPart(jar.artifact, PART_MAX.artifact) || !validPart(jar.version, PART_MAX.version)) {
    return void 0;
  }
  if (jar.classifier !== void 0 && !validPart(jar.classifier, PART_MAX.classifier)) return void 0;
  const mavenPath = join2(repo.path, ...jarRelativePath(jar).split("/"));
  if (isInside(repo.path, mavenPath)) {
    const sizeBytes = validateLocalJar(mavenPath);
    if (sizeBytes !== void 0) return { path: mavenPath, source: "local-maven", sizeBytes };
  }
  if (repo.gradleCache !== void 0 && repo.gradleCache !== "") {
    const base = join2(repo.gradleCache, jar.group, jar.artifact, jar.version);
    if (isInside(repo.gradleCache, base)) {
      let hashes = [];
      try {
        hashes = readdirSync(base, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort();
      } catch {
        hashes = [];
      }
      const classifier = jar.classifier === void 0 ? "" : `-${jar.classifier}`;
      const fileName = `${jar.artifact}-${jar.version}${classifier}.jar`;
      for (const hash of hashes) {
        const candidate = join2(base, hash, fileName);
        if (!isInside(repo.gradleCache, candidate)) continue;
        const sizeBytes = validateLocalJar(candidate);
        if (sizeBytes !== void 0) return { path: candidate, source: "local-gradle", sizeBytes };
      }
    }
  }
  return void 0;
}

// src/host/drivers.ts
var MAX_DRIVER_BYTES = 256 * 1024 * 1024;
var MAX_SHA_BYTES2 = 1024 * 1024;
function messageOf(error) {
  return error instanceof Error ? error.message : String(error);
}
var DriverManager = class {
  constructor(paths, config, log2 = () => {
  }, homeDir = homedir3()) {
    this.paths = paths;
    this.config = config;
    this.log = log2;
    this.homeDir = homeDir;
  }
  paths;
  config;
  log;
  homeDir;
  inFlight = /* @__PURE__ */ new Map();
  jarPath(jar) {
    return join3(this.paths.driversDir, jarCacheName(jar));
  }
  localRepoStatus() {
    return resolveMavenLocalRepo(this.config.settings(), this.homeDir);
  }
  localSearchEnabled() {
    return this.config.settings().mavenLocalSearch !== false;
  }
  jarStatus(jar) {
    const file = this.jarPath(jar);
    let sizeBytes;
    let downloaded = false;
    try {
      const stat = statSync4(file);
      downloaded = stat.isFile() && stat.size > 0;
      if (downloaded) sizeBytes = stat.size;
    } catch {
    }
    const base = {
      ...jar,
      coordinates: jarCoordinates(jar),
      downloaded,
      file,
      ...sizeBytes === void 0 ? {} : { sizeBytes }
    };
    if (downloaded) return { ...base, source: "cache" };
    if (this.localSearchEnabled()) {
      const match = findLocalJar(jar, this.localRepoStatus());
      if (match !== void 0) {
        return {
          ...base,
          source: match.source,
          localPath: match.path,
          localSizeBytes: match.sizeBytes
        };
      }
    }
    return { ...base, source: "missing" };
  }
  statusOfPreset(id) {
    const preset = PRESETS[id];
    const jars = preset.jar === void 0 ? [] : [this.jarStatus(preset.jar)];
    return {
      id,
      name: PRESET_LABEL[id],
      preset: id,
      dialect: preset.dialect,
      ...preset.driverClass === void 0 ? {} : { driverClass: preset.driverClass },
      ...preset.urlTemplate === void 0 ? {} : { urlTemplate: preset.urlTemplate },
      jars,
      needsJava: preset.needsJava,
      allJarsPresent: jars.every((jar) => jar.downloaded)
    };
  }
  statusOfCustom(driver) {
    const jars = driver.jars.map((jar) => this.jarStatus(jar));
    return {
      id: driver.id,
      name: driver.name,
      preset: null,
      dialect: driver.dialect,
      driverClass: driver.driverClass,
      urlTemplate: driver.urlTemplate,
      jars,
      needsJava: true,
      allJarsPresent: jars.every((jar) => jar.downloaded)
    };
  }
  statuses() {
    return [...PRESET_ORDER.map((id) => this.statusOfPreset(id)), ...this.config.get().drivers.map((driver) => this.statusOfCustom(driver))];
  }
  resolvePreset(id) {
    const preset = PRESETS[id];
    if (preset.dialect === "redis") throw new DbError("unsupported", "Redis 连接不使用 JDBC 驱动");
    const status = this.statusOfPreset(id);
    return {
      id,
      name: status.name,
      preset: id,
      dialect: preset.dialect,
      driverClass: preset.driverClass ?? "",
      urlTemplate: preset.urlTemplate ?? "",
      jars: status.jars,
      needsJava: true
    };
  }
  resolveCustom(id) {
    const driver = this.config.driver(id);
    if (driver === void 0) throw new DbError("not-found", `自定义驱动不存在：${id}`);
    return {
      id: driver.id,
      name: driver.name,
      preset: null,
      dialect: driver.dialect,
      driverClass: driver.driverClass,
      urlTemplate: driver.urlTemplate,
      jars: driver.jars.map((jar) => this.jarStatus(jar)),
      needsJava: true
    };
  }
  resolveDriver(choice, customDriverId) {
    if (choice === "custom") {
      if (customDriverId === void 0 || customDriverId === "") throw new DbError("invalid", "未指定自定义驱动");
      return this.resolveCustom(customDriverId);
    }
    const preset = presetOf(choice);
    if (preset === void 0) throw new DbError("invalid", `未知的驱动：${choice}`);
    return this.resolvePreset(preset.id);
  }
  assertJarsPresent(driver) {
    const missing = driver.jars.filter((jar) => !jar.downloaded);
    if (missing.length === 0) return;
    throw new DbError(
      "jar-missing",
      `驱动 jar 尚未下载：${missing.map((jar) => jar.coordinates).join("、")}`,
      `请先调用工具 db_download_driver（driver: "${driver.id}"）下载，或使用 db_search_local_drivers / 设置中的“检索本地仓库”导入。`
    );
  }
  /** Explicitly search the local caches; `force` ignores the mavenLocalSearch setting. */
  searchLocalJars(jars, force = true) {
    const repo = this.localRepoStatus();
    const allowed = force || this.localSearchEnabled();
    const matches = jars.map((jar) => {
      const coordinates = jarCoordinates(jar);
      if (!allowed) return { coordinates, found: false };
      const match = findLocalJar(jar, repo);
      if (match === void 0) return { coordinates, found: false };
      return {
        coordinates,
        found: true,
        path: match.path,
        source: match.source,
        sizeBytes: match.sizeBytes
      };
    });
    return { repo, matches };
  }
  async copyLocalJar(jar, force) {
    if (!force && !this.localSearchEnabled()) return void 0;
    const match = findLocalJar(jar, this.localRepoStatus());
    if (match === void 0) return void 0;
    const file = this.jarPath(jar);
    try {
      const stat = statSync4(file);
      if (stat.isFile() && stat.size > 0) {
        return { jar: this.jarStatus(jar), path: match.path, source: match.source };
      }
    } catch {
    }
    let payload;
    try {
      payload = await readFile(match.path);
    } catch (error) {
      this.log(`failed to read local jar ${match.path}: ${messageOf(error)}`);
      return void 0;
    }
    if (payload.length < 1024 || payload[0] !== 80 || payload[1] !== 75) {
      this.log(`local jar is no longer valid: ${match.path}`);
      return void 0;
    }
    const temp = `${file}.tmp-${process.pid}-${Date.now()}`;
    try {
      mkdirSync4(this.paths.driversDir, { recursive: true, mode: 448 });
      await writeFile(temp, payload, { mode: 384 });
      await rename(temp, file);
    } catch (error) {
      await unlink(temp).catch(() => {
      });
      this.log(`failed to import local jar ${jarCoordinates(jar)} from ${match.path}: ${messageOf(error)}`);
      return void 0;
    }
    this.log(`imported ${jarCoordinates(jar)} from ${match.path}`);
    return { jar: this.jarStatus(jar), path: match.path, source: match.source };
  }
  async importLocalJar(jar, force = false) {
    const current = this.jarStatus(jar);
    if (current.downloaded) return current;
    const imported = await this.copyLocalJar(jar, force);
    return imported?.jar;
  }
  async importLocalJars(jars, force = true) {
    const results = [];
    const seen = /* @__PURE__ */ new Set();
    for (const jar of jars) {
      const coordinates = jarCoordinates(jar);
      if (seen.has(coordinates)) continue;
      seen.add(coordinates);
      const current = this.jarStatus(jar);
      if (current.downloaded) {
        if (force || this.localSearchEnabled()) {
          const match = findLocalJar(jar, this.localRepoStatus());
          if (match !== void 0) results.push({ jar: current, path: match.path, source: match.source });
        }
        continue;
      }
      const imported = await this.copyLocalJar(jar, force);
      if (imported !== void 0) results.push(imported);
    }
    return results;
  }
  async importLocalDrivers(list) {
    const imported = [];
    for (const entry of list) {
      const results = await this.importLocalJars(entry.driver.jars, true);
      for (const result of results) {
        imported.push({
          driverId: entry.driverId,
          coordinates: result.jar.coordinates,
          path: result.path,
          source: result.source
        });
      }
    }
    return imported;
  }
  /** Import locally available jars before connecting; never downloads from the network. */
  async ensureLocalJars(driver) {
    for (let index = 0; index < driver.jars.length; index += 1) {
      const jar = driver.jars[index];
      if (jar === void 0 || jar.downloaded) continue;
      const imported = await this.importLocalJar(jar, false);
      if (imported !== void 0) driver.jars[index] = imported;
    }
  }
  async ensureJars(driver) {
    const result = [];
    for (const jar of driver.jars) {
      if (jar.downloaded) {
        result.push(jar);
        continue;
      }
      result.push(await this.download(jar));
    }
    return result;
  }
  async download(jar) {
    const coordinates = jarCoordinates(jar);
    const current = this.jarStatus(jar);
    if (current.downloaded) return current;
    const running = this.inFlight.get(coordinates);
    if (running !== void 0) return running;
    const task = this.fetchOrImport(jar).finally(() => this.inFlight.delete(coordinates));
    this.inFlight.set(coordinates, task);
    return task;
  }
  async fetchOrImport(jar) {
    const imported = await this.importLocalJar(jar, false);
    if (imported !== void 0 && imported.downloaded) return imported;
    return this.performDownload(jar);
  }
  async performDownload(jar) {
    const settings = this.config.settings();
    const base = mavenBase(settings.mavenMirror);
    const relative3 = jarRelativePath(jar);
    const url = `${base}/${relative3}`;
    this.log(`downloading ${url}`);
    let payload;
    let sha1Expected;
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(12e4), redirect: "follow" });
      if (!response.ok) {
        throw new DbError("download-failed", `下载驱动失败（HTTP ${response.status}）：${url}`, `请检查网络，或在设置中切换 Maven 镜像。`);
      }
      payload = await readResponseLimited(
        response,
        MAX_DRIVER_BYTES,
        (size) => new DbError(
          "download-failed",
          "下载的驱动文件过大",
          `安装包超过 ${String(MAX_DRIVER_BYTES)} 字节（收到 ${String(size)} 字节）`
        )
      );
    } catch (error) {
      if (error instanceof DbError) throw error;
      throw new DbError("download-failed", `无法连接 Maven 仓库：${messageOf(error)}`, url);
    }
    if (payload.length < 1024 || payload[0] !== 80 || payload[1] !== 75) {
      throw new DbError("download-failed", `下载内容不是有效的 jar：${jarCoordinates(jar)}`, `前几个字节：${payload.subarray(0, 8).toString("hex")}`);
    }
    try {
      const shaResponse = await fetch(`${url}.sha1`, { signal: AbortSignal.timeout(2e4), redirect: "follow" });
      if (shaResponse.ok) {
        const text2 = (await readResponseTextLimited(
          shaResponse,
          MAX_SHA_BYTES2,
          (size) => new DbError(
            "download-failed",
            "驱动校验文件过大",
            `校验文件超过 ${String(MAX_SHA_BYTES2)} 字节（收到 ${String(size)} 字节）`
          )
        )).trim();
        const match = /[a-fA-F0-9]{40}/.exec(text2);
        if (match !== null) sha1Expected = match[0].toLowerCase();
      }
    } catch {
    }
    if (sha1Expected !== void 0) {
      const actual = createHash2("sha1").update(payload).digest("hex");
      if (actual !== sha1Expected) {
        throw new DbError("download-failed", `驱动校验失败：${jarCoordinates(jar)}`, `期望 SHA-1 ${sha1Expected}，实际 ${actual}`);
      }
    } else {
      this.log(`no published sha1 for ${jarCoordinates(jar)}; trusting pinned Maven coordinates`);
    }
    const file = this.jarPath(jar);
    const temp = `${file}.tmp-${process.pid}-${Date.now()}`;
    mkdirSync4(this.paths.driversDir, { recursive: true, mode: 448 });
    try {
      await writeFile(temp, payload, { mode: 384 });
      await rename(temp, file);
    } catch (error) {
      await unlink(temp).catch(() => {
      });
      throw new DbError("download-failed", `写入驱动文件失败：${messageOf(error)}`, file);
    }
    return this.jarStatus(jar);
  }
  exists(file) {
    return existsSync5(file);
  }
  /** Reads a jar only to prove it is accessible; used by the health endpoint. */
  async verifyReadable(file) {
    try {
      const data = await readFile(file);
      return data.length > 1024;
    } catch {
      return false;
    }
  }
};

// src/host/java.ts
import { spawnSync } from "node:child_process";
import { existsSync as existsSync6, readdirSync as readdirSync2, statSync as statSync5 } from "node:fs";
import { homedir as homedir4 } from "node:os";
import { join as join4 } from "node:path";
function isFile(path) {
  try {
    return statSync5(path).isFile();
  } catch {
    return false;
  }
}
function isDirectory2(path) {
  try {
    return statSync5(path).isDirectory();
  } catch {
    return false;
  }
}
function javaExecutable(candidate) {
  if (candidate === "") return void 0;
  if (isFile(candidate)) return candidate;
  if (isDirectory2(candidate)) {
    for (const name of ["java.exe", "java"]) {
      const bin = join4(candidate, "bin", name);
      if (isFile(bin)) return bin;
    }
  }
  return void 0;
}
function probe(candidate, source) {
  const executable = candidate === "java" ? "java" : javaExecutable(candidate);
  if (executable === void 0) return void 0;
  try {
    const result = spawnSync(executable, ["-version"], { encoding: "utf8", timeout: 15e3, windowsHide: true });
    if (result.error !== void 0 || result.status !== 0) return void 0;
    const output = `${result.stdout ?? ""}
${result.stderr ?? ""}`;
    const match = /version\s+"([^"]+)"/.exec(output);
    if (match === null) return void 0;
    const version = match[1];
    const major = version.startsWith("1.") ? Number(version.split(".")[1]) : Number(version.split(".")[0]);
    if (!Number.isInteger(major) || major < 8) return void 0;
    return { path: executable, version, major, source };
  } catch {
    return void 0;
  }
}
function jdkCandidates() {
  const roots = [join4(homedir4(), ".jdks")];
  if (process.platform === "win32") {
    roots.push("C:\\Program Files\\Java", "C:\\Program Files\\Eclipse Adoptium");
  } else {
    roots.push("/usr/lib/jvm", "/Library/Java/JavaVirtualMachines");
  }
  const found = [];
  for (const root of roots) {
    if (!isDirectory2(root)) continue;
    let entries = [];
    try {
      entries = readdirSync2(root);
    } catch {
      continue;
    }
    for (const entry of entries) found.push(join4(root, entry));
  }
  return found;
}
function bundledJavaPath(pluginRoot) {
  if (pluginRoot === void 0 || pluginRoot === "") return void 0;
  const executable = process.platform === "win32" ? "java.exe" : "java";
  const candidate = join4(pluginRoot, "jre", "bin", executable);
  return isFile(candidate) ? candidate : void 0;
}
var JavaLocator = class {
  constructor(downloadedDir, pluginRoot) {
    this.downloadedDir = downloadedDir;
    this.pluginRoot = pluginRoot;
  }
  downloadedDir;
  pluginRoot;
  lastKey;
  lastStatus;
  locate(settingsPath) {
    const key = settingsPath;
    if (this.lastKey === key && this.lastStatus !== void 0) return this.lastStatus;
    const failures = [];
    const attempted = [];
    const addCandidate = (candidate, source) => {
      const trimmed = candidate.trim();
      if (trimmed === "") return;
      attempted.push({ candidate: trimmed, source });
    };
    addCandidate(settingsPath, "setting");
    addCandidate(bundledJavaPath(this.pluginRoot) ?? "", "bundled");
    addCandidate(this.downloadedDir ?? "", "downloaded");
    addCandidate(process.env.JAVA_HOME ?? "", "JAVA_HOME");
    attempted.push({ candidate: "java", source: "PATH" });
    for (const candidate of jdkCandidates()) attempted.push({ candidate, source: "jdks" });
    const probes = [];
    for (const entry of attempted) {
      const result = probe(entry.candidate, entry.source);
      if (result === void 0) {
        if (entry.candidate !== "java") failures.push(`${entry.candidate} 不可用`);
        continue;
      }
      probes.push(result);
    }
    const seen = /* @__PURE__ */ new Set();
    const unique = [];
    for (const entry of probes) {
      const dedupeKey = process.platform === "win32" ? entry.path.toLowerCase() : entry.path;
      if (seen.has(dedupeKey)) continue;
      seen.add(dedupeKey);
      unique.push(entry);
    }
    const preferred = unique[0];
    const candidates = [...unique].sort((a, b) => b.major - a.major || a.path.localeCompare(b.path)).map((entry) => ({ path: entry.path, version: entry.version, major: entry.major, source: entry.source }));
    const status = preferred !== void 0 ? {
      available: true,
      path: preferred.path,
      version: preferred.version,
      major: preferred.major,
      source: preferred.source,
      candidates
    } : {
      available: false,
      source: "missing",
      candidates,
      message: `未找到 Java（需要 8 及以上）。${failures.length > 0 ? failures.join("；") : "请安装 JDK 或在“设置”中填写 java 路径。"}也可以在“设置 → 运行环境”里下载 Java 运行环境。`
    };
    this.lastKey = key;
    this.lastStatus = status;
    return status;
  }
  invalidate() {
    this.lastKey = void 0;
    this.lastStatus = void 0;
  }
  /** True when the jar path exists and looks like a compiled jar. */
  bridgeReady(bridgeJar) {
    if (!existsSync6(bridgeJar)) return false;
    try {
      return statSync5(bridgeJar).size > 256;
    } catch {
      return false;
    }
  }
};

// src/host/jre.ts
import { existsSync as existsSync7, mkdirSync as mkdirSync6, mkdtempSync, readdirSync as readdirSync3, renameSync as renameSync3, rmSync, statSync as statSync6 } from "node:fs";
import { join as join6 } from "node:path";

// src/host/archive.ts
import { chmodSync as chmodSync2, mkdirSync as mkdirSync5, symlinkSync, writeFileSync as writeFileSync3 } from "node:fs";
import { dirname as dirname5, isAbsolute as isAbsolute2, join as join5, relative as relative2, resolve as resolve3, sep as sep2 } from "node:path";
import { gunzipSync, inflateRawSync } from "node:zlib";
var BLOCK = 512;
var ZIP_LOCAL = 67324752;
var ZIP_CENTRAL = 33639248;
var ZIP_EOCD = 101010256;
var ZIP_EOCD_SEARCH = 65557;
var MAX_ARCHIVE_ENTRY_BYTES = 512 * 1024 * 1024;
var MAX_ARCHIVE_TOTAL_BYTES = 1024 * 1024 * 1024;
var MAX_ARCHIVE_ENTRIES = 2e4;
function assertArchiveEntries(count) {
  if (count > MAX_ARCHIVE_ENTRIES) throw new Error("归档条目过多");
}
function isBufferTooLarge(error) {
  return typeof error === "object" && error !== null && error.code === "ERR_BUFFER_TOO_LARGE";
}
function inflateEntry(raw, name) {
  try {
    return inflateRawSync(raw, { maxOutputLength: MAX_ARCHIVE_ENTRY_BYTES });
  } catch (error) {
    if (isBufferTooLarge(error)) throw new Error(`zip 条目解压后过大：${name}`);
    throw error;
  }
}
function gunzipArchive(archive) {
  try {
    return gunzipSync(archive, { maxOutputLength: MAX_ARCHIVE_TOTAL_BYTES });
  } catch (error) {
    if (isBufferTooLarge(error)) throw new Error("解压后的归档超过大小限制");
    throw error;
  }
}
var WINDOWS_BAD_CHARS = /[<>:"|?*\u0000-\u001f]/;
var WINDOWS_RESERVED_NAME = /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\..*)?$/i;
function isUnsafeWindowsPart(part) {
  if (process.platform !== "win32") return false;
  return part.endsWith(".") || part.endsWith(" ") || WINDOWS_BAD_CHARS.test(part) || WINDOWS_RESERVED_NAME.test(part);
}
function archivePath(raw) {
  const normalized = raw.replace(/\\/g, "/").replace(/^\.\/+/, "");
  if (normalized.startsWith("/") || /^[A-Za-z]:/.test(normalized)) return void 0;
  const parts = normalized.split("/").filter((part) => part !== "" && part !== ".");
  if (parts.length === 0 || parts.includes("..") || parts.some(isUnsafeWindowsPart)) return void 0;
  return parts.join("/");
}
function writeEntry(destination, name, data, mode) {
  const target = join5(destination, name);
  mkdirSync5(dirname5(target), { recursive: true });
  writeFileSync3(target, data);
  if (mode !== void 0 && mode !== 0 && process.platform !== "win32") chmodSync2(target, mode & 511);
}
function safeArchiveLink(destination, name, link) {
  if (link === "" || isAbsolute2(link) || /^[A-Za-z]:/.test(link)) return void 0;
  const linkParts = link.replace(/\\/g, "/").split("/");
  if (linkParts.filter((part) => part !== "" && part !== "." && part !== "..").some(isUnsafeWindowsPart)) return void 0;
  const resolved = resolve3(dirname5(join5(destination, name)), link);
  const inside = relative2(destination, resolved);
  if (isAbsolute2(inside) || inside === ".." || inside.startsWith(`..${sep2}`)) return void 0;
  return resolved;
}
function createLink(destination, name, link) {
  const target = join5(destination, name);
  if (safeArchiveLink(destination, name, link) === void 0) return;
  mkdirSync5(dirname5(target), { recursive: true });
  try {
    symlinkSync(link, target);
  } catch {
  }
}
function endOfCentralDirectory(zip) {
  if (zip.length < 22) throw new Error("zip 文件缺少中央目录");
  const start = Math.max(0, zip.length - ZIP_EOCD_SEARCH);
  for (let offset = zip.length - 22; offset >= start; offset -= 1) {
    if (zip.readUInt32LE(offset) !== ZIP_EOCD) continue;
    if (offset + 22 + zip.readUInt16LE(offset + 20) === zip.length) return offset;
  }
  throw new Error("zip 文件缺少中央目录");
}
function extractZip(zip, destination) {
  const eocd = endOfCentralDirectory(zip);
  const count = zip.readUInt16LE(eocd + 10);
  assertArchiveEntries(count);
  let offset = zip.readUInt32LE(eocd + 16);
  let total = 0;
  for (let index = 0; index < count; index += 1) {
    if (offset + 46 > zip.length || zip.readUInt32LE(offset) !== ZIP_CENTRAL) {
      throw new Error("zip 中央目录损坏");
    }
    const method = zip.readUInt16LE(offset + 10);
    const compressedSize = zip.readUInt32LE(offset + 20);
    const uncompressedSize = zip.readUInt32LE(offset + 24);
    const nameLength = zip.readUInt16LE(offset + 28);
    const extraLength = zip.readUInt16LE(offset + 30);
    const commentLength = zip.readUInt16LE(offset + 32);
    const localOffset = zip.readUInt32LE(offset + 42);
    const unixMode = zip.readUInt32LE(offset + 38) >>> 16 & 511;
    const rawName = zip.subarray(offset + 46, offset + 46 + nameLength).toString("utf8");
    offset += 46 + nameLength + extraLength + commentLength;
    if (compressedSize === 4294967295 || uncompressedSize === 4294967295 || localOffset === 4294967295) {
      throw new Error("不支持 zip64 压缩包");
    }
    if (uncompressedSize > MAX_ARCHIVE_ENTRY_BYTES) throw new Error(`zip 条目过大：${rawName}`);
    const name = archivePath(rawName);
    if (name === void 0) continue;
    if (rawName.endsWith("/")) {
      mkdirSync5(join5(destination, name), { recursive: true });
      continue;
    }
    if (localOffset + 30 > zip.length || zip.readUInt32LE(localOffset) !== ZIP_LOCAL) {
      throw new Error(`zip 条目损坏：${rawName}`);
    }
    const dataStart = localOffset + 30 + zip.readUInt16LE(localOffset + 26) + zip.readUInt16LE(localOffset + 28);
    const raw = zip.subarray(dataStart, dataStart + compressedSize);
    if (raw.length !== compressedSize) throw new Error(`zip 条目数据不完整：${rawName}`);
    let data;
    if (method === 0) data = Buffer.from(raw);
    else if (method === 8) data = inflateEntry(raw, rawName);
    else throw new Error(`不支持 zip 压缩方式 ${String(method)}`);
    if (data.length > MAX_ARCHIVE_ENTRY_BYTES || total + data.length > MAX_ARCHIVE_TOTAL_BYTES) {
      throw new Error(`zip 解压后过大：${rawName}`);
    }
    total += data.length;
    writeEntry(destination, name, data, unixMode);
  }
}
function cString(block, start, length) {
  const slice = block.subarray(start, start + length);
  const end = slice.indexOf(0);
  return (end === -1 ? slice : slice.subarray(0, end)).toString("utf8");
}
function octal(block) {
  const text2 = cString(block, 0, block.length).trim();
  if (text2 === "" || !/^[0-7]+$/.test(text2)) return 0;
  const value = Number.parseInt(text2, 8);
  return Number.isFinite(value) ? value : 0;
}
function headerSize(header) {
  const text2 = cString(header, 124, 12).trim();
  if (text2 === "") return 0;
  if (!/^[0-7]+$/.test(text2)) throw new Error("tar 条目大小非法");
  const value = Number.parseInt(text2, 8);
  if (!Number.isFinite(value) || value < 0) throw new Error("tar 条目大小非法");
  return value;
}
function verifyTarChecksum(header) {
  const text2 = cString(header, 148, 8).trim();
  if (text2 === "" || !/^[0-7]+$/.test(text2)) throw new Error("tar 头校验和非法");
  const expected = Number.parseInt(text2, 8);
  let unsigned = 0;
  let signed = 0;
  for (let index = 0; index < BLOCK; index += 1) {
    const byte = index >= 148 && index < 156 ? 32 : header[index] ?? 0;
    unsigned += byte;
    signed += byte > 127 ? byte - 256 : byte;
  }
  if (expected !== unsigned && expected !== signed) throw new Error("tar 头校验和非法");
}
function parsePax(body) {
  const records = {};
  let offset = 0;
  while (offset < body.length) {
    const space = body.indexOf(32, offset);
    if (space === -1) break;
    const length = Number.parseInt(body.subarray(offset, space).toString("utf8"), 10);
    if (!Number.isFinite(length) || length <= 0 || offset + length > body.length) break;
    const record = body.subarray(space + 1, offset + length - 1).toString("utf8");
    const equals = record.indexOf("=");
    if (equals !== -1) records[record.slice(0, equals)] = record.slice(equals + 1);
    offset += length;
  }
  return records;
}
function extractTarGz(archive, destination) {
  const tar = gunzipArchive(archive);
  let offset = 0;
  let total = 0;
  let entries = 0;
  let pax = {};
  while (offset + BLOCK <= tar.length) {
    const header = tar.subarray(offset, offset + BLOCK);
    if (header.every((byte) => byte === 0)) break;
    entries += 1;
    assertArchiveEntries(entries);
    const size = headerSize(header);
    const mode = octal(header.subarray(100, 108));
    const type = String.fromCharCode(header[156] ?? 0);
    const prefix = cString(header, 345, 155);
    const entryName = prefix === "" ? cString(header, 0, 100) : `${prefix}/${cString(header, 0, 100)}`;
    const name = pax.path ?? entryName;
    const link = pax.linkpath ?? cString(header, 157, 100);
    if (size > MAX_ARCHIVE_ENTRY_BYTES) throw new Error(`tar 条目过大：${entryName}`);
    if (total + size > MAX_ARCHIVE_TOTAL_BYTES) throw new Error("tar 解压后过大");
    offset += BLOCK;
    if (offset + size > tar.length) throw new Error(`tar 条目数据不完整：${entryName}`);
    verifyTarChecksum(header);
    const body = tar.subarray(offset, offset + size);
    offset += Math.ceil(size / BLOCK) * BLOCK;
    total += size;
    if (type === "x") {
      pax = { ...pax, ...parsePax(body) };
      continue;
    }
    if (type === "g") continue;
    pax = {};
    const target = archivePath(name);
    if (target === void 0) continue;
    if (type === "5") mkdirSync5(join5(destination, target), { recursive: true });
    else if (type === "2") createLink(destination, target, link);
    else if (type === "0" || type === "\0" || type === "7") writeEntry(destination, target, Buffer.from(body), mode);
  }
}
function extractArchive(archive, destination) {
  if (archive.length >= 4 && archive[0] === 80 && archive[1] === 75) extractZip(archive, destination);
  else if (archive.length >= 2 && archive[0] === 31 && archive[1] === 139) extractTarGz(archive, destination);
  else throw new Error("无法识别的压缩包格式，只支持 zip 与 tar.gz");
}

// src/host/jre.ts
var JAVA_FEATURE_VERSION = 21;
var DOWNLOAD_TIMEOUT_MS = 10 * 60 * 1e3;
var LISTING_TIMEOUT_MS = 20 * 1e3;
var MAX_LISTING_BYTES = 2 * 1024 * 1024;
var MIN_ARCHIVE_BYTES = 10 * 1024 * 1024;
var MAX_DOWNLOAD_BYTES = 512 * 1024 * 1024;
var TUNA_MIRROR = "https://mirrors.tuna.tsinghua.edu.cn/Adoptium";
var OS = {
  win32: "windows",
  darwin: "mac",
  linux: "linux"
};
function platformTarget(platform, arch) {
  const os = OS[platform];
  if (os === void 0) throw new DbError("unsupported", `暂不支持为 ${platform} 自动下载 Java，请手动安装 JDK 8+`);
  const cpu = arch === "arm64" ? "aarch64" : arch === "x64" ? "x64" : void 0;
  if (cpu === void 0) throw new DbError("unsupported", `暂不支持为 ${arch} 自动下载 Java，请手动安装 JDK 8+`);
  return { os, cpu };
}
function adoptiumUrl(platform = process.platform, arch = process.arch) {
  const { os, cpu } = platformTarget(platform, arch);
  return `https://api.adoptium.net/v3/binary/latest/${String(JAVA_FEATURE_VERSION)}/ga/${os}/${cpu}/jre/hotspot/normal/eclipse`;
}
function tunaMirrorUrl(platform = process.platform, arch = process.arch) {
  const { os, cpu } = platformTarget(platform, arch);
  return `${TUNA_MIRROR}/${String(JAVA_FEATURE_VERSION)}/jre/${cpu}/${os}/`;
}
var ARCHIVE_HREF = /href="([^"]+\.(?:zip|tar\.gz))"/g;
var ARCHIVE_VERSION = /hotspot_(\d+(?:\.\d+)*)_(\d+)\.(?:zip|tar\.gz)$/;
function versionScore(name) {
  const match = ARCHIVE_VERSION.exec(name);
  if (match === null) return [];
  return [...match[1].split(".").map(Number), Number(match[2])];
}
function compareScore(left, right) {
  for (let index = 0; index < Math.max(left.length, right.length); index += 1) {
    const difference = (left[index] ?? 0) - (right[index] ?? 0);
    if (difference !== 0) return difference;
  }
  return 0;
}
function pickMirrorArchive(html, extension) {
  let best;
  for (const match of html.matchAll(ARCHIVE_HREF)) {
    const name = match[1];
    if (!/[-_]jre_/.test(name) || !name.endsWith(extension)) continue;
    const score = versionScore(name);
    if (best === void 0 || compareScore(score, best.score) > 0) best = { name, score };
  }
  return best?.name;
}
function resolveMirrorArchive(listing, name) {
  const base = new URL(listing);
  const url = new URL(name, base);
  return url.origin === base.origin ? url.toString() : void 0;
}
function javaExecutablePath(directory, platform = process.platform) {
  return join6(directory, "bin", platform === "win32" ? "java.exe" : "java");
}
function isDirectory3(path) {
  try {
    return statSync6(path).isDirectory();
  } catch {
    return false;
  }
}
function findRuntimeRoot(directory, platform = process.platform) {
  if (existsSync7(javaExecutablePath(directory, platform))) return directory;
  let entries = [];
  try {
    entries = readdirSync3(directory);
  } catch {
    return void 0;
  }
  for (const entry of entries) {
    const child = join6(directory, entry);
    if (!isDirectory3(child)) continue;
    if (existsSync7(javaExecutablePath(child, platform))) return child;
    const bundle = join6(child, "Contents", "Home");
    if (existsSync7(javaExecutablePath(bundle, platform))) return bundle;
  }
  return void 0;
}
function messageOf2(error) {
  return error instanceof Error ? error.message : String(error);
}
function describe(error) {
  if (error instanceof DbError) return error.detail === void 0 ? error.message : `${error.message}（${error.detail}）`;
  return messageOf2(error);
}
var JreManager = class {
  constructor(paths, log2 = () => {
  }, fetchImpl = fetch) {
    this.paths = paths;
    this.log = log2;
    this.fetchImpl = fetchImpl;
  }
  paths;
  log;
  fetchImpl;
  inFlight;
  /** True once a downloaded runtime sits at `<data>/jre/bin/java(.exe)`. */
  get installed() {
    return existsSync7(javaExecutablePath(this.paths.jreDir));
  }
  async install() {
    if (this.installed) return;
    if (this.inFlight !== void 0) return this.inFlight;
    const task = this.performInstall().finally(() => {
      this.inFlight = void 0;
    });
    this.inFlight = task;
    return task;
  }
  async performInstall() {
    const tempDir = mkdtempSync(join6(this.paths.dataDir, ".jre-"));
    try {
      const archive = await this.download();
      const unpacked = join6(tempDir, "unpacked");
      mkdirSync6(unpacked, { recursive: true });
      let root;
      try {
        extractArchive(archive, unpacked);
        root = findRuntimeRoot(unpacked);
      } catch (error) {
        throw new DbError("download-failed", "解压 Java 运行环境失败", messageOf2(error));
      }
      if (root === void 0) {
        throw new DbError("download-failed", "下载的 Java 运行环境不完整", "解压后没有找到 bin/java");
      }
      rmSync(this.paths.jreDir, { recursive: true, force: true });
      renameSync3(root, this.paths.jreDir);
      this.log(`Java runtime installed: ${javaExecutablePath(this.paths.jreDir)}`);
    } finally {
      rmSync(tempDir, { recursive: true, force: true });
    }
  }
  /** Mirror first, official Adoptium API second; both failures are reported together. */
  async download() {
    const extension = process.platform === "win32" ? ".zip" : ".tar.gz";
    const failures = [];
    for (const source of ["mirror", "adoptium"]) {
      try {
        const url = source === "mirror" ? await this.mirrorArchiveUrl(extension) : adoptiumUrl();
        this.log(`downloading Java ${String(JAVA_FEATURE_VERSION)} runtime: ${url}`);
        return await this.fetchArchive(url, source === "mirror" ? new URL(url).origin : void 0);
      } catch (error) {
        if (error instanceof DbError && error.code === "unsupported") throw error;
        failures.push(describe(error));
      }
    }
    throw new DbError(
      "download-failed",
      "下载 Java 运行环境失败",
      `${failures.join("；")}。如果网络访问不了 GitHub，请手动安装 JDK 8+ 或在设置里填写 java 路径。`
    );
  }
  async mirrorArchiveUrl(extension) {
    const listing = tunaMirrorUrl();
    let response;
    try {
      response = await this.fetchImpl(listing, { signal: AbortSignal.timeout(LISTING_TIMEOUT_MS) });
    } catch (error) {
      throw new DbError("download-failed", `无法访问 Java 镜像 ${listing}`, messageOf2(error));
    }
    if (!response.ok) {
      throw new DbError("download-failed", `访问 Java 镜像失败（HTTP ${String(response.status)}）`, listing);
    }
    const finalUrl = response.url === "" ? listing : response.url;
    if (new URL(finalUrl).origin !== new URL(listing).origin) {
      throw new DbError("download-failed", "Java 镜像列表重定向到外部地址", finalUrl);
    }
    const html = await readResponseTextLimited(
      response,
      MAX_LISTING_BYTES,
      (size) => new DbError(
        "download-failed",
        "Java 镜像列表过大",
        `列表超过 ${String(MAX_LISTING_BYTES)} 字节（收到 ${String(size)} 字节）`
      )
    );
    const name = pickMirrorArchive(html, extension);
    if (name === void 0) {
      throw new DbError("download-failed", "Java 镜像里没有找到可下载的运行环境", listing);
    }
    const archive = resolveMirrorArchive(listing, name);
    if (archive === void 0) {
      throw new DbError("download-failed", "Java 镜像返回了外部下载地址", listing);
    }
    return archive;
  }
  /** A mirror archive may redirect, but never to another origin. */
  async fetchFollowingSameOrigin(url, origin, signal) {
    let current = url;
    for (let hop = 0; hop < 5; hop += 1) {
      const response = await this.fetchImpl(current, { redirect: "manual", signal });
      if (response.status < 300 || response.status >= 400) return response;
      const location = response.headers.get("location");
      if (location === null) return response;
      const next = new URL(location, current);
      await response.body?.cancel();
      if (next.origin !== origin) {
        throw new DbError("download-failed", "Java 镜像重定向到外部地址", next.toString());
      }
      current = next.toString();
    }
    throw new DbError("download-failed", "Java 镜像重定向次数过多", url);
  }
  async fetchArchive(url, allowedOrigin) {
    let response;
    try {
      response = allowedOrigin === void 0 ? await this.fetchImpl(url, {
        redirect: "follow",
        signal: AbortSignal.timeout(DOWNLOAD_TIMEOUT_MS)
      }) : await this.fetchFollowingSameOrigin(url, allowedOrigin, AbortSignal.timeout(DOWNLOAD_TIMEOUT_MS));
    } catch (error) {
      if (error instanceof DbError) throw error;
      throw new DbError("download-failed", `无法访问 ${url}`, messageOf2(error));
    }
    if (!response.ok) {
      throw new DbError("download-failed", `下载 Java 运行环境失败（HTTP ${String(response.status)}）`, url);
    }
    const tooLarge = (size) => new DbError(
      "download-failed",
      "下载的 Java 运行环境过大",
      `安装包超过 ${String(MAX_DOWNLOAD_BYTES)} 字节（收到 ${String(size)} 字节）`
    );
    let buffer;
    try {
      buffer = await readResponseLimited(response, MAX_DOWNLOAD_BYTES, tooLarge);
    } catch (error) {
      if (error instanceof DbError) throw error;
      throw new DbError("download-failed", "读取 Java 运行环境安装包失败", messageOf2(error));
    }
    if (buffer.length < MIN_ARCHIVE_BYTES) {
      throw new DbError("download-failed", "下载的 Java 运行环境不完整", `只收到 ${String(buffer.length)} 字节`);
    }
    return buffer;
  }
};

// src/host/prefetch.ts
var DESCRIPTION_CONCURRENCY = 2;
var PREFETCH_KINDS = /* @__PURE__ */ new Set(["table", "view", "procedure", "function", "sequence", "trigger"]);
function sameSchemaSet(left, right) {
  if (left === void 0 || right === void 0) return left === right;
  if (left.size !== right.size) return false;
  for (const value of left) if (!right.has(value)) return false;
  return true;
}
var DescriptionPrefetcher = class {
  constructor(deps) {
    this.deps = deps;
  }
  deps;
  active = /* @__PURE__ */ new Map();
  /** Start (or upgrade) a background pass for one connection. */
  schedule(connectionId, options = {}) {
    const refreshAll = options.refreshAll === true;
    const schemas = options.schemas === void 0 ? void 0 : new Set(options.schemas);
    const running = this.active.get(connectionId);
    if (running !== void 0) {
      if (sameSchemaSet(running.schemas, schemas) && (!refreshAll || running.refreshAll)) return;
      if (running.refreshAll && !refreshAll) return;
      this.active.delete(connectionId);
    }
    const session = {
      connectionId,
      total: 0,
      done: 0,
      refreshAll,
      schemas
    };
    this.active.set(connectionId, session);
    void this.run(connectionId, session);
  }
  /** Stop a pass, e.g. when the connection is closed, trashed or removed. */
  cancel(connectionId) {
    this.active.delete(connectionId);
  }
  /** Snapshot of the walks currently running, for the status bar. */
  progress() {
    return [...this.active.values()].map(({ connectionId, total, done }) => ({ connectionId, total, done }));
  }
  targets(connectionId, session) {
    const entry = this.deps.structure.get(connectionId);
    if (entry === void 0) return [];
    const targets = [];
    for (const [schema, objects] of Object.entries(entry.objects)) {
      if (session.schemas !== void 0 && !session.schemas.has(schema)) continue;
      for (const object of objects) {
        if (!PREFETCH_KINDS.has(object.kind)) continue;
        if (!session.refreshAll && this.deps.structure.hasDescription(connectionId, schema, object.name)) continue;
        targets.push({ schema, table: object.name, kind: object.kind });
      }
    }
    return targets;
  }
  /**
   * Read one cache entry: a relation's columns and indexes, or the definition
   * of a routine, sequence or trigger (they have no structure to describe).
   */
  async read(connectionId, target) {
    const { schema, table, kind } = target;
    if (kind === "table" || kind === "view") {
      return this.deps.sql.describe(connectionId, schema, table, kind);
    }
    const dialect = this.deps.dialect?.(connectionId);
    if (dialect === void 0) return void 0;
    const result = await this.deps.sql.ddl(connectionId, dialect, schema, table, kind);
    return {
      schema,
      table,
      kind,
      columns: [],
      indexes: [],
      ddl: result.ddl,
      ddlSource: result.source,
      ddlWarnings: result.warnings
    };
  }
  async run(connectionId, session) {
    const isCurrent = () => this.active.get(connectionId) === session;
    try {
      const targets = this.targets(connectionId, session);
      session.total = targets.length;
      let next = 0;
      const worker = async () => {
        while (isCurrent() && next < targets.length) {
          const target = targets[next];
          next += 1;
          if (target === void 0) return;
          try {
            const description = await this.read(connectionId, target);
            if (!isCurrent()) return;
            if (description !== void 0 && this.deps.structure.hasObject(connectionId, target.schema, target.table)) {
              this.deps.structure.putDescription(connectionId, target.schema, target.table, description);
            }
          } catch (error) {
            if (error instanceof DbError && error.code === "not-connected") {
              if (isCurrent()) this.active.delete(connectionId);
              return;
            }
            if (error instanceof DbError && error.code === "unsupported") {
            } else {
              const message = error instanceof Error ? error.message : String(error);
              this.deps.log(`后台结构缓存失败（${target.schema}.${target.table}）：${message}`);
            }
          }
          if (isCurrent()) session.done += 1;
        }
      };
      const workers = Math.min(DESCRIPTION_CONCURRENCY, targets.length);
      await Promise.all(Array.from({ length: workers }, () => worker()));
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      this.deps.log(`后台结构缓存失败：${message}`);
    } finally {
      if (isCurrent()) this.active.delete(connectionId);
    }
  }
};

// src/host/redis.ts
import { TextDecoder } from "node:util";

// src/shared/redisread.ts
var REDIS_READ_COMMANDS = /* @__PURE__ */ new Set([
  "get",
  "mget",
  "strlen",
  "type",
  "ttl",
  "pttl",
  "exists",
  "scan",
  "keys",
  "dbsize",
  "info",
  "ping",
  "echo",
  "time",
  "randomkey",
  "lrange",
  "llen",
  "lpos",
  "smembers",
  "scard",
  "sismember",
  "sscan",
  "hget",
  "hmget",
  "hgetall",
  "hlen",
  "hscan",
  "hkeys",
  "hvals",
  "zrange",
  "zrevrange",
  "zrangebyscore",
  "zcard",
  "zscan",
  "zscore",
  "xrange",
  "xrevrange",
  "xlen",
  "getrange",
  "object",
  "memory",
  "bitcount",
  "geopos",
  "xread",
  "xinfo",
  "lindex",
  "zcount",
  "zlexcount",
  "zrank",
  "zrevrank",
  "zmscore",
  "hstrlen",
  "hexists",
  "hrandfield",
  "getbit",
  "bitpos",
  "geodist",
  "geohash",
  "geosearch",
  "pfcount",
  "dump",
  "pubsub",
  "srandmember",
  "sinter",
  "sunion",
  "sdiff",
  "smismember",
  // Pure reads added in Redis 6/7.
  "zrandmember",
  "zunion",
  "zinter",
  "zintercard",
  "sintercard",
  "zdiff",
  "sort_ro",
  "lcs",
  "expiretime",
  "pexpiretime",
  "georadius_ro",
  "georadiusbymember_ro",
  // Sorted-set range variants and metadata reads.
  "zrangebylex",
  "zrevrangebylex",
  "zrevrangebyscore",
  "bitfield_ro",
  "xpending",
  "lolwut",
  "lastsave",
  "role",
  "command",
  "substr",
  // Redis 7 read-only script/function entry points.
  "eval_ro",
  "evalsha_ro",
  "fcall_ro"
]);
var MUTATING_SUBCOMMANDS = {
  memory: /* @__PURE__ */ new Set(["purge"])
};
var STORE_OPTION_COMMANDS = /* @__PURE__ */ new Set([
  "zunion",
  "zinter",
  "zdiff",
  "geosearch",
  "georadius_ro",
  "georadiusbymember_ro"
]);
var STORE_OPTIONS = /* @__PURE__ */ new Set(["store", "storedist"]);
function isRedisReadCommand(command, subcommand, tokens) {
  const name = command.toLowerCase();
  if (!REDIS_READ_COMMANDS.has(name)) return false;
  if (subcommand !== void 0) {
    const mutating = MUTATING_SUBCOMMANDS[name];
    if (mutating?.has(subcommand.toLowerCase())) return false;
  }
  if (tokens !== void 0 && STORE_OPTION_COMMANDS.has(name)) {
    for (let index = 1; index < tokens.length; index += 1) {
      if (STORE_OPTIONS.has(tokens[index]?.toLowerCase() ?? "")) return false;
    }
  }
  return true;
}
function tokenizeRedisCommand(input) {
  const tokens = [];
  let current = "";
  let quote = null;
  let escaped = false;
  for (const char of input) {
    if (escaped) {
      current += char;
      escaped = false;
      continue;
    }
    if (char === "\\" && quote !== "'") {
      escaped = true;
      continue;
    }
    if (quote !== null) {
      if (char === quote) quote = null;
      else current += char;
      continue;
    }
    if (char === '"' || char === "'") {
      quote = char;
      continue;
    }
    if (char === " " || char === "	" || char === "\n" || char === "\r") {
      if (current !== "") {
        tokens.push(current);
        current = "";
      }
      continue;
    }
    current += char;
  }
  if (current !== "") tokens.push(current);
  return tokens;
}

// src/host/redis.ts
var redisConstructor;
async function redisDriver() {
  if (redisConstructor !== void 0) return redisConstructor;
  try {
    const loaded = await Promise.resolve().then(() => __toESM(require_built3(), 1));
    const candidate = loaded.Redis ?? loaded.default?.Redis;
    if (typeof candidate !== "function") throw new Error("ioredis 未导出 Redis 构造器");
    redisConstructor = candidate;
    return candidate;
  } catch (error) {
    throw new DbError("driver-missing", `Redis 驱动不可用：${messageOf3(error)}`);
  }
}
function sessionKey(connId, db) {
  return `${connId}\0${db}`;
}
function messageOf3(error) {
  return error instanceof Error ? error.message : String(error);
}
function toJsonValue(value) {
  if (value === null || value === void 0) return null;
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") return value;
  if (typeof value === "bigint") return value.toString();
  if (Buffer.isBuffer(value)) return value.toString("utf8");
  if (Array.isArray(value)) return value.map((item) => toJsonValue(item));
  if (typeof value === "object") {
    const out = /* @__PURE__ */ Object.create(null);
    for (const [key, item] of Object.entries(value)) out[key] = toJsonValue(item);
    return out;
  }
  return String(value);
}
function truncateText(text2, limit) {
  return text2.length > limit ? { text: text2.slice(0, limit), truncated: true } : { text: text2, truncated: false };
}
function zsetEntries(reply2) {
  const flat = [];
  if (Array.isArray(reply2)) {
    for (const entry of reply2) {
      if (Array.isArray(entry)) flat.push(...entry.map((cell) => String(cell)));
      else flat.push(String(entry));
    }
  }
  const items = [];
  for (let index = 0; index + 1 < flat.length; index += 2) {
    const raw = flat[index + 1];
    const literal = raw.toLowerCase();
    if (literal === "inf" || literal === "-inf" || literal === "nan") {
      items.push({ member: flat[index], score: raw });
      continue;
    }
    const score = Number(raw);
    items.push({ member: flat[index], score: Number.isFinite(score) ? score : 0 });
  }
  return items;
}
var SIZE_COMMAND = {
  string: "strlen",
  list: "llen",
  set: "scard",
  zset: "zcard",
  hash: "hlen",
  stream: "xlen"
};
function slotAt(replies, index) {
  if (!Array.isArray(replies)) return { value: void 0 };
  const slot = replies[index];
  if (!Array.isArray(slot)) return { value: slot };
  return slot[0] === null || slot[0] === void 0 ? { value: slot[1] } : { error: slot[0] };
}
function ttlOf(slot) {
  const value = Number(slot.value);
  return slot.error === void 0 && Number.isFinite(value) ? value : -1;
}
function typeOf(slot, key) {
  if (slot.error !== void 0) throw new DbError("redis", `读取键 ${key} 的类型失败：${messageOf3(slot.error)}`);
  return slot.value === void 0 || slot.value === null ? "none" : String(slot.value);
}
async function keyInfos(client, keys) {
  if (keys.length === 0) return [];
  const meta = client.pipeline();
  for (const key of keys) {
    meta.type(key);
    meta.ttl(key);
  }
  const metaReplies = await meta.exec();
  const infos = keys.map((key, index) => {
    const type = typeOf(slotAt(metaReplies, index * 2), key);
    const ttl = ttlOf(slotAt(metaReplies, index * 2 + 1));
    return { key, type, ttl };
  });
  if (!infos.some((info) => SIZE_COMMAND[info.type] !== void 0)) return infos;
  const sizes = client.pipeline();
  const sized = infos.map((info) => SIZE_COMMAND[info.type]);
  for (let index = 0; index < infos.length; index += 1) {
    const command = sized[index];
    if (command === void 0) continue;
    if (command === "strlen") sizes.strlen(infos[index].key);
    else if (command === "llen") sizes.llen(infos[index].key);
    else if (command === "scard") sizes.scard(infos[index].key);
    else if (command === "zcard") sizes.zcard(infos[index].key);
    else if (command === "hlen") sizes.hlen(infos[index].key);
    else sizes.xlen(infos[index].key);
  }
  const sizeReplies = await sizes.exec();
  let slot = 0;
  for (let index = 0; index < infos.length; index += 1) {
    if (sized[index] === void 0) continue;
    const entry = slotAt(sizeReplies, slot);
    slot += 1;
    const size = Number(entry.value);
    if (entry.error === void 0 && entry.value !== null && Number.isFinite(size)) infos[index].size = size;
  }
  return infos;
}
function isReadOnlyCommand(command, subcommand, tokens) {
  return isRedisReadCommand(command, subcommand, tokens);
}
var DENIED_COMMANDS = /* @__PURE__ */ new Set(["shutdown", "monitor", "subscribe", "psubscribe", "sync", "psync", "replconf", "flushdb", "flushall"]);
var RedisManager = class {
  constructor(config, secrets, log2 = () => {
  }) {
    this.config = config;
    this.secrets = secrets;
    this.log = log2;
  }
  config;
  secrets;
  log;
  sessions = /* @__PURE__ */ new Map();
  /** Session opens in progress, keyed like `sessions`, so concurrent callers share one client. */
  opening = /* @__PURE__ */ new Map();
  /** Incremented on every disconnect; an open that started before it must not resurrect a session. */
  epochs = /* @__PURE__ */ new Map();
  isConnected(connId) {
    const prefix = `${connId}\0`;
    for (const [key, session] of this.sessions) {
      if (key.startsWith(prefix) && (session.client.status === "ready" || session.client.status === "connect")) return true;
    }
    return false;
  }
  connection(connId) {
    const conn = this.config.connection(connId);
    if (conn === void 0) throw new DbError("not-found", `连接不存在：${connId}`);
    if (conn.dialect !== "redis") throw new DbError("unsupported", "该连接不是 Redis 连接");
    return conn;
  }
  options(conn, db) {
    const settings = this.config.settings();
    const password = conn.secretName === void 0 ? void 0 : this.secrets.resolve(conn.secretName)?.value;
    return {
      host: conn.host,
      port: conn.port,
      ...conn.user === "" ? {} : { username: conn.user },
      ...password === void 0 ? {} : { password },
      db,
      connectTimeout: settings.connectTimeoutSec * 1e3,
      commandTimeout: settings.queryTimeoutSec * 1e3,
      lazyConnect: true,
      enableOfflineQueue: false,
      enableReadyCheck: false,
      maxRetriesPerRequest: 1,
      retryStrategy: () => null,
      ...conn.params
    };
  }
  epochOf(connId) {
    return this.epochs.get(connId) ?? 0;
  }
  /**
   * Open one client and register it, revalidating after the await so a concurrent
   * disconnect (epoch bump) or a winning opener never leaves an orphaned client
   * or resurrects a session the user already closed.
   */
  async openSession(connId, conn, db, epoch, failure, touch) {
    const Redis = await redisDriver();
    const client = new Redis(this.options(conn, db));
    try {
      await client.connect();
      await client.ping();
    } catch (error) {
      client.disconnect();
      throw failure(error);
    }
    const key = sessionKey(connId, db);
    if (this.epochOf(connId) !== epoch) {
      client.disconnect();
      throw new DbError("not-connected", "连接尚未打开");
    }
    const raced = this.sessions.get(key);
    if (raced !== void 0 && raced.client.status === "ready") {
      client.disconnect();
      return raced;
    }
    if (raced !== void 0) {
      try {
        raced.client.disconnect();
      } catch {
      }
    }
    const session = { client, readOnly: conn.readOnly, db };
    this.sessions.set(key, session);
    if (touch) this.config.touchConnection(connId);
    return session;
  }
  /** De-duplicate concurrent opens of the same connId+db into a single client. */
  openingSession(connId, conn, db, failure, touch) {
    const key = sessionKey(connId, db);
    let task = this.opening.get(key);
    if (task === void 0) {
      task = this.openSession(connId, conn, db, this.epochOf(connId), failure, touch);
      this.opening.set(key, task);
      const done = () => {
        if (this.opening.get(key) === task) this.opening.delete(key);
      };
      void task.then(done, done);
    }
    return task;
  }
  async connect(connId) {
    const conn = this.connection(connId);
    const db = conn.redisDb;
    const key = sessionKey(connId, db);
    const existing = this.sessions.get(key);
    if (existing !== void 0 && existing.client.status === "ready") return this.serverInfo(conn, existing.client);
    const session = await this.openingSession(
      connId,
      conn,
      db,
      (error) => new DbError("connect-failed", `无法连接 Redis ${conn.host}:${conn.port}：${messageOf3(error)}`),
      true
    );
    return this.serverInfo(conn, session.client);
  }
  /**
   * Another logical database is reached with its own pooled client, opened on
   * demand once the connection itself is live. Keeping one session per db avoids
   * `SELECT` racing between a scan and a key inspection.
   */
  async ensureSession(connId, db) {
    const conn = this.connection(connId);
    const key = sessionKey(connId, db);
    const existing = this.sessions.get(key);
    if (existing !== void 0 && existing.client.status === "ready") return existing;
    const live = [...this.sessions.keys()].some((entry) => entry.startsWith(`${connId}\0`));
    if (!live) throw new DbError("not-connected", "连接尚未打开");
    return this.openingSession(
      connId,
      conn,
      db,
      (error) => new DbError("connect-failed", `无法打开 Redis db${db}：${messageOf3(error)}`),
      false
    );
  }
  async serverInfo(conn, client) {
    let version = "";
    try {
      const info = await client.info("server");
      const match = /^redis_version:(.+)$/m.exec(info);
      if (match !== null) version = match[1].trim();
    } catch {
    }
    return {
      product: "Redis",
      version,
      ...conn.user === "" ? {} : { user: conn.user },
      database: String(conn.redisDb),
      url: `redis://${conn.host}:${conn.port}/${conn.redisDb}`
    };
  }
  async disconnect(connId) {
    this.epochs.set(connId, this.epochOf(connId) + 1);
    const prefix = `${connId}\0`;
    for (const key of this.opening.keys()) {
      if (key.startsWith(prefix)) this.opening.delete(key);
    }
    const closing = [...this.sessions.entries()].filter(([key]) => key.startsWith(prefix));
    for (const [key] of closing) this.sessions.delete(key);
    await Promise.all(
      closing.map(async ([, session]) => {
        try {
          await session.client.quit();
        } catch {
          session.client.disconnect();
        }
      })
    );
  }
  session(connId, db) {
    const session = db === void 0 ? [...this.sessions.entries()].find(([key]) => key.startsWith(`${connId}\0`))?.[1] : this.sessions.get(sessionKey(connId, db));
    if (session === void 0 || session.client.status !== "ready") {
      throw new DbError("not-connected", "连接尚未打开");
    }
    return session;
  }
  /** Logical database count, read from the server (`CONFIG GET databases`). */
  async databases(connId) {
    const session = this.session(connId);
    try {
      const reply2 = await session.client.call("CONFIG", "GET", "databases");
      if (Array.isArray(reply2) && reply2.length >= 2) {
        const count = Number(reply2[1]);
        if (Number.isFinite(count) && count > 0) return Math.trunc(count);
      }
    } catch {
    }
    return 16;
  }
  async scan(connId, db, cursor, pattern, type, limit) {
    const session = await this.ensureSession(connId, db);
    const count = Math.max(10, Math.min(Math.trunc(limit) || 200, 1e4));
    const match = pattern.trim() === "" ? "*" : pattern.trim();
    const args = [cursor === "" ? "0" : cursor, "MATCH", match, "COUNT", String(count)];
    const wanted = type === void 0 || type === "" ? void 0 : type;
    if (wanted !== void 0) args.push("TYPE", wanted);
    let reply2;
    try {
      reply2 = await session.client.call("SCAN", ...args);
    } catch (error) {
      if (wanted === void 0) throw new DbError("redis", `SCAN 失败：${messageOf3(error)}`);
      reply2 = await session.client.call("SCAN", cursor === "" ? "0" : cursor, "MATCH", match, "COUNT", String(count));
    }
    if (!Array.isArray(reply2) || reply2.length < 2) throw new DbError("redis", "SCAN 返回了意外的结果");
    const nextCursor = String(reply2[0]);
    const keys = Array.isArray(reply2[1]) ? reply2[1].map((key) => String(key)) : [];
    const infos = await keyInfos(session.client, keys);
    const filtered = wanted === void 0 ? infos : infos.filter((info) => info.type === wanted);
    return { cursor: nextCursor, done: nextCursor === "0", keys: filtered, scanned: keys.length };
  }
  async inspect(connId, db, key) {
    const session = await this.ensureSession(connId, db);
    const client = session.client;
    const [info] = await keyInfos(client, [key]);
    const { type, ttl, size } = info;
    if (type === "none") throw new DbError("not-found", `键不存在：${key}`);
    const maxRows = Math.max(1, this.config.settings().maxRows);
    let value = null;
    let truncated = false;
    try {
      switch (type) {
        case "string": {
          const length = size ?? Number(await client.strlen(key));
          const limit = 64 * 1024;
          let text2;
          if (length > limit) {
            const bytes = await client.getrangeBuffer(key, 0, limit - 1) ?? Buffer.alloc(0);
            text2 = new TextDecoder("utf-8").decode(bytes, { stream: true });
          } else {
            text2 = String(await client.get(key) ?? "");
          }
          const result = truncateText(text2, limit);
          value = result.text;
          truncated = length > limit || result.truncated;
          break;
        }
        case "hash": {
          const entries = [];
          let cursor = "0";
          do {
            const [next, chunk] = await client.hscan(key, cursor, "COUNT", String(Math.max(100, maxRows * 4)));
            entries.push(...chunk);
            cursor = next;
            if (entries.length >= maxRows * 2 + 2) {
              truncated = true;
              break;
            }
          } while (cursor !== "0");
          const object = /* @__PURE__ */ Object.create(null);
          const limit = entries.length > maxRows * 2 ? maxRows * 2 : entries.length;
          for (let index = 0; index + 1 < limit; index += 2) object[entries[index]] = entries[index + 1];
          if (entries.length > maxRows * 2) truncated = true;
          value = object;
          break;
        }
        case "list": {
          const items = await client.lrange(key, 0, maxRows);
          if (items.length > maxRows) {
            truncated = true;
            items.length = maxRows;
          }
          value = items;
          break;
        }
        case "set": {
          const members = [];
          let cursor = "0";
          do {
            const [next, chunk] = await client.sscan(key, cursor, "COUNT", String(Math.max(100, maxRows * 4)));
            members.push(...chunk);
            cursor = next;
          } while (cursor !== "0" && members.length < maxRows + 1);
          if (members.length > maxRows) {
            truncated = true;
            members.length = maxRows;
          }
          value = members;
          break;
        }
        case "zset": {
          const reply2 = await client.zrange(key, "0", String(maxRows - 1), "WITHSCORES");
          value = zsetEntries(reply2);
          if ((size ?? Number(await client.zcard(key))) > maxRows) truncated = true;
          break;
        }
        case "stream": {
          const reply2 = await client.call("XRANGE", key, "-", "+", "COUNT", String(maxRows + 1));
          const entries = Array.isArray(reply2) ? reply2 : [];
          const items = entries.slice(0, maxRows).map((entry) => toJsonValue(entry));
          if (entries.length > maxRows) truncated = true;
          value = items;
          break;
        }
        default:
          value = null;
          truncated = true;
      }
    } catch (error) {
      throw new DbError("redis", `读取键 ${key} 失败：${messageOf3(error)}`);
    }
    return {
      key,
      type,
      ttl,
      ...size === void 0 ? {} : { size },
      value,
      truncated,
      preview: JSON.stringify(value)?.slice(0, 400) ?? String(value)
    };
  }
  async command(connId, db, input, allowWrite) {
    const tokens = tokenizeRedisCommand(input);
    if (tokens.length === 0) throw new DbError("invalid", "命令不能为空");
    const command = tokens[0].toUpperCase();
    if (DENIED_COMMANDS.has(command.toLowerCase())) {
      throw new DbError("read-only", `该命令被插件禁止执行：${command}`);
    }
    const readOnlyCommand = isReadOnlyCommand(command, tokens[1], tokens);
    if (!readOnlyCommand && !allowWrite) {
      throw new DbError("read-only", "当前操作不允许写命令");
    }
    const session = await this.ensureSession(connId, db);
    if (!readOnlyCommand && session.readOnly) {
      throw new DbError("read-only", "该连接已标记为只读，拒绝写命令");
    }
    const started = Date.now();
    try {
      const reply2 = await session.client.call(command, ...tokens.slice(1));
      return { command: tokens.join(" "), value: toJsonValue(reply2), elapsedMs: Date.now() - started, readOnly: readOnlyCommand };
    } catch (error) {
      if (error instanceof DbError) throw error;
      throw new DbError("redis", `Redis 命令执行失败：${messageOf3(error)}`);
    }
  }
  async dispose() {
    const sessions = [...this.sessions.values()];
    this.sessions.clear();
    for (const key of this.opening.keys()) {
      const connId = key.slice(0, key.indexOf("\0"));
      if (connId.length > 0) this.epochs.set(connId, this.epochOf(connId) + 1);
    }
    this.opening.clear();
    await Promise.all(
      sessions.map(async (session) => {
        try {
          await session.client.quit();
        } catch {
          session.client.disconnect();
        }
      })
    );
  }
};

// src/shared/completionkey.ts
function completionColumnKey(schema, table) {
  return `${schema.length}:${schema}:${table.length}:${table}`;
}

// src/shared/notices.ts
var UPDATE_NOTICES = [
  {
    id: "table-comments",
    level: "success",
    get title() {
      return t("数据源树现在会显示表注释");
    },
    get body() {
      return t("表名后面带着表注释，达梦、Oracle 与 MySQL 都能读到；行宽不够时注释随表名一起截断。不想看注释的话，可以在「设置 → 数据源」里关掉。");
    },
    settingsAction: true
  }
];
function visibleNotices(dismissed) {
  const hidden = new Set(dismissed);
  return UPDATE_NOTICES.filter((notice) => !hidden.has(notice.id));
}

// src/host/services.ts
function optionalService(ctx, name) {
  try {
    return ctx.get(name, false) ?? void 0;
  } catch {
    return void 0;
  }
}

// src/host/wire.ts
import { gzipSync } from "node:zlib";
var GZIP_MIN_BYTES = 8 * 1024;
function acceptsGzip(header) {
  if (header === void 0) return false;
  const text2 = Array.isArray(header) ? header.join(",") : header;
  for (const part of text2.split(",")) {
    const tokens = part.split(";");
    const coding = (tokens[0] ?? "").trim().toLowerCase();
    if (coding !== "gzip" && coding !== "x-gzip") continue;
    const rejected = tokens.slice(1).some((token) => {
      const [name, value] = token.split("=");
      const quality = (value ?? "").trim();
      return (name ?? "").trim().toLowerCase() === "q" && /^(?:0\.?0*|\.0+)$/u.test(quality);
    });
    if (!rejected) return true;
  }
  return false;
}
function encodeJsonPayload(payload, acceptEncoding) {
  const body = Buffer.from(payload, "utf8");
  if (body.length < GZIP_MIN_BYTES || !acceptsGzip(acceptEncoding)) return { body, gzip: false };
  return { body: gzipSync(body), gzip: true };
}

// src/host/routes.ts
var BODY_LIMIT = 4 * 1024 * 1024;
function sendJson(response, status, body) {
  sendJsonText(response, status, JSON.stringify(body));
}
function sendJsonText(response, status, payload) {
  const { body, gzip } = encodeJsonPayload(payload, response.req?.headers["accept-encoding"]);
  response.statusCode = status;
  response.setHeader("content-type", "application/json; charset=utf-8");
  response.setHeader("cache-control", "no-store");
  response.setHeader("content-length", String(body.length));
  if (gzip) {
    response.setHeader("content-encoding", "gzip");
    response.setHeader("vary", "accept-encoding");
  }
  response.end(body);
}
function fail(response, error) {
  const { status, body } = toWireError(error);
  sendJson(response, status, { ok: false, error: body });
}
async function readJson(request) {
  let size = 0;
  const chunks = [];
  for await (const chunk of request) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk));
    size += buffer.length;
    if (size > BODY_LIMIT) throw new DbError("invalid", "请求体过大");
    chunks.push(buffer);
  }
  if (chunks.length === 0) return {};
  const text2 = Buffer.concat(chunks).toString("utf8").trim();
  if (text2 === "") return {};
  try {
    const parsed = JSON.parse(text2);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) throw new Error("not an object");
    return parsed;
  } catch {
    throw new DbError("invalid", "请求体必须是 JSON 对象");
  }
}
function rejectionOf(deps, request) {
  const connection = optionalService(deps.ctx, "connection");
  if (connection?.requestRejection !== void 0) {
    try {
      const rejection = connection.requestRejection(request);
      if (rejection !== void 0) return rejection;
      return void 0;
    } catch {
    }
  }
  const headers = request.headers;
  const origin = headers.origin;
  const host = headers.host;
  if (typeof origin === "string" && typeof host === "string") {
    try {
      if (new URL(origin).host !== host) return 403;
    } catch {
      return 403;
    }
  }
  const site = headers["sec-fetch-site"];
  if (typeof site === "string" && site !== "same-origin" && site !== "none") return 403;
  return void 0;
}
function sqlConnection(deps, id) {
  const connection = deps.config.connection(id);
  if (connection === void 0) throw new DbError("not-found", `连接不存在：${id}`);
  return connection;
}
async function readSchemas(deps, id, filter) {
  try {
    const schemas = await deps.sql.schemas(id, filter);
    if (filter.trim() === "") deps.structure.putSchemas(id, schemas);
    return { schemas, cached: false, fetchedAt: (/* @__PURE__ */ new Date()).toISOString() };
  } catch (error) {
    const cached = deps.structure.get(id);
    if (cached === void 0) throw error;
    const needle = filter.trim().toLowerCase();
    const schemas = needle === "" ? cached.schemas : cached.schemas.filter((entry) => entry.name.toLowerCase().includes(needle));
    return { schemas, cached: true, fetchedAt: cached.fetchedAt, error: errorText(error) };
  }
}
async function readDescription(deps, id, schema, table, kind) {
  try {
    const description = await deps.sql.describe(id, schema, table, kind);
    if (kind === "table" || kind === "view") {
      deps.structure.putDescription(id, schema, table, description);
    }
    return { ...description, cached: false, fetchedAt: (/* @__PURE__ */ new Date()).toISOString() };
  } catch (error) {
    const description = deps.structure.getDescription(id, schema, table);
    if (description === void 0) throw error;
    return { ...description, cached: true, fetchedAt: deps.structure.fetchedAt(id) };
  }
}
async function readObjects(deps, id, schema) {
  try {
    const objects = await deps.sql.objects(id, schema);
    deps.structure.putObjects(id, schema, objects);
    if (objects.length > 0) deps.prefetch?.schedule(id, { schemas: [schema] });
    return { objects, cached: false, fetchedAt: (/* @__PURE__ */ new Date()).toISOString() };
  } catch (error) {
    const cached = deps.structure.get(id);
    const objects = cached?.objects[schema];
    if (cached === void 0 || objects === void 0) throw error;
    return { objects, cached: true, fetchedAt: cached.fetchedAt, error: errorText(error) };
  }
}
function errorText(error) {
  return error instanceof Error ? error.message : String(error);
}
function localRepoStatusOf(deps) {
  const candidate = deps.drivers;
  return typeof candidate.localRepoStatus === "function" ? candidate.localRepoStatus() : void 0;
}
function localRepoOf(deps) {
  return localRepoStatusOf(deps) ?? resolveMavenLocalRepo(deps.config.settings());
}
var JAR_PART_PATTERN3 = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;
var LOCAL_JARS_MAX = 8;
function jarPartOf(record, key, max) {
  const value = record[key];
  if (typeof value !== "string") return void 0;
  const trimmed = value.trim();
  if (trimmed === "" || trimmed.length > max || !JAR_PART_PATTERN3.test(trimmed)) return void 0;
  return trimmed;
}
function parseLocalCheckJars(value) {
  if (!Array.isArray(value)) throw new DbError("invalid", "jars 必须是数组");
  if (value.length < 1 || value.length > LOCAL_JARS_MAX) {
    throw new DbError("invalid", `jars 必须包含 1-${LOCAL_JARS_MAX} 个坐标`);
  }
  return value.map((raw, index) => {
    if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
      throw new DbError("invalid", `第 ${index + 1} 个 jar 坐标必须是对象`);
    }
    const record = raw;
    const group = jarPartOf(record, "group", 200);
    const artifact = jarPartOf(record, "artifact", 200);
    const version = jarPartOf(record, "version", 100);
    const classifierRaw = record.classifier;
    const classifier = classifierRaw === void 0 || classifierRaw === null ? void 0 : jarPartOf(record, "classifier", 100);
    const invalidClassifier = classifierRaw !== void 0 && classifierRaw !== null && classifier === void 0;
    if (group === void 0 || artifact === void 0 || version === void 0 || invalidClassifier) {
      throw new DbError(
        "invalid",
        `非法的 Maven 坐标：${String(record.group ?? "")}:${String(record.artifact ?? "")}:${String(record.version ?? "")}`
      );
    }
    return {
      group,
      artifact,
      version,
      ...classifier === void 0 ? {} : { classifier }
    };
  });
}
function resolvedDriverOfStatus(deps, status) {
  return status.preset !== null ? deps.drivers.resolvePreset(status.preset) : deps.drivers.resolveCustom(status.id);
}
function envStatus(deps) {
  const settings = deps.config.settings();
  const java = deps.java.locate(settings.javaPath);
  const mavenLocalRepo = localRepoStatusOf(deps);
  return {
    java,
    dataDir: deps.paths.dataDir,
    configPath: deps.paths.configFile,
    bridgeJar: deps.paths.bridgeJar,
    bridgeBuilt: deps.java.bridgeReady(deps.paths.bridgeJar),
    pluginVersion: deps.paths.version,
    platform: `${process.platform}-${process.arch}`,
    ...mavenLocalRepo === void 0 ? {} : { mavenLocalRepo }
  };
}
async function handle(deps, request, response, path) {
  const data = await readJson(request);
  switch (path) {
    case "/status": {
      const snapshot = {
        ok: true,
        data: {
          config: deps.config.snapshot(),
          drivers: deps.drivers.statuses(),
          env: envStatus(deps),
          prefetch: deps.prefetch?.progress() ?? [],
          notices: visibleNotices(deps.config.dismissedNotices())
        }
      };
      sendJson(response, 200, snapshot);
      return;
    }
    case "/notices/dismiss": {
      const id = typeof data.id === "string" ? data.id : "";
      const dismissed = deps.config.dismissNotice(id);
      sendJson(response, 200, { ok: true, data: { notices: visibleNotices(dismissed) } });
      return;
    }
    case "/ui/visible-schema": {
      const id = typeof data.id === "string" ? data.id : "";
      sendJson(response, 200, { ok: true, data: { visibleSchemas: deps.config.setVisibleSchema(id, data.selection) } });
      return;
    }
    case "/ui/visible-redis-dbs": {
      const id = typeof data.id === "string" ? data.id : "";
      sendJson(response, 200, { ok: true, data: { visibleRedisDbs: deps.config.setVisibleRedisDbs(id, data.dbs) } });
      return;
    }
    case "/env": {
      sendJson(response, 200, { ok: true, data: envStatus(deps) });
      return;
    }
    case "/connections/save": {
      const previous = typeof data.id === "string" ? deps.config.connection(data.id) : void 0;
      const saved = deps.config.saveConnection(data);
      if (previous !== void 0) {
        const credentialsChanged = typeof data.password === "string" && data.password !== "" || data.clearPassword === true;
        const targetChanged = previous.driver !== saved.driver || previous.customDriverId !== saved.customDriverId || previous.host !== saved.host || previous.port !== saved.port || previous.user !== saved.user || previous.database !== saved.database || previous.redisDb !== saved.redisDb || previous.readOnly !== saved.readOnly || JSON.stringify(previous.params) !== JSON.stringify(saved.params);
        if (credentialsChanged || targetChanged) {
          deps.prefetch?.cancel(saved.id);
          await deps.sql.disconnect(saved.id);
          await deps.redis.disconnect(saved.id);
          deps.structure.clear(saved.id);
        }
      }
      const client = deps.config.snapshot().connections.find((entry) => entry.id === saved.id);
      sendJson(response, 200, { ok: true, data: { connection: client, config: deps.config.snapshot() } });
      return;
    }
    case "/connections/delete": {
      const id = typeof data.id === "string" ? data.id : "";
      deps.prefetch?.cancel(id);
      await deps.sql.disconnect(id);
      await deps.redis.disconnect(id);
      deps.config.trashConnection(id);
      sendJson(response, 200, { ok: true, data: { config: deps.config.snapshot() } });
      return;
    }
    case "/connections/restore": {
      const id = typeof data.id === "string" ? data.id : "";
      deps.config.restoreConnection(id);
      const client = deps.config.snapshot().connections.find((entry) => entry.id === id);
      sendJson(response, 200, { ok: true, data: { connection: client, config: deps.config.snapshot() } });
      return;
    }
    case "/connections/purge": {
      const id = typeof data.id === "string" ? data.id : "";
      const deleted = deps.config.purgeConnection(id);
      deps.prefetch?.cancel(id);
      deps.structure.clear(id);
      sendJson(response, 200, {
        ok: true,
        data: { deleted: { id: deleted.id, name: deleted.name, dialect: deleted.dialect }, config: deps.config.snapshot() }
      });
      return;
    }
    case "/connections/trash/empty": {
      const ids = deps.config.snapshot().trash.map((entry) => entry.id);
      const purged = deps.config.emptyTrash();
      for (const id of ids) {
        deps.prefetch?.cancel(id);
        deps.structure.clear(id);
      }
      sendJson(response, 200, { ok: true, data: { purged, config: deps.config.snapshot() } });
      return;
    }
    case "/connections/reorder": {
      const ids = data.ids;
      if (!Array.isArray(ids)) throw new DbError("invalid", "ids 必须是数组");
      const config = deps.config.reorderConnections(ids.filter((id) => typeof id === "string"));
      sendJson(response, 200, { ok: true, data: { config } });
      return;
    }
    case "/connections/test": {
      const draft = data.draft;
      if (typeof draft !== "object" || draft === null) throw new DbError("invalid", "缺少连接草稿");
      const result = await deps.sql.test(draft);
      sendJson(response, 200, { ok: true, data: result });
      return;
    }
    case "/connections/connect": {
      const id = typeof data.id === "string" ? data.id : "";
      const connection = sqlConnection(deps, id);
      const server = connection.dialect === "redis" ? await deps.redis.connect(id) : await deps.sql.connect(id);
      sendJson(response, 200, { ok: true, data: server });
      return;
    }
    // The client asks for descriptions after it knows which schemas are visible
    // (and with `refresh` when the user explicitly refreshes the data source).
    case "/connections/prefetch": {
      const id = typeof data.id === "string" ? data.id : "";
      const connection = sqlConnection(deps, id);
      if (connection.dialect !== "redis") {
        const schemas = Array.isArray(data.schemas) ? data.schemas.filter((name) => typeof name === "string") : void 0;
        deps.prefetch?.schedule(id, { refreshAll: data.refresh === true, schemas });
      }
      sendJson(response, 200, { ok: true, data: { id } });
      return;
    }
    // Completion resolves several schemas/tables per keystroke. Everything here
    // comes from the structure cache, so the popup costs no bridge round-trip.
    case "/completion/metadata": {
      const id = typeof data.id === "string" ? data.id : "";
      const connection = sqlConnection(deps, id);
      if (connection.dialect === "redis") {
        throw new DbError("unsupported", "Redis 连接没有补全元数据");
      }
      const schemaNames = Array.isArray(data.schemas) ? data.schemas.filter((name) => typeof name === "string" && name !== "") : [];
      const relations = Array.isArray(data.tables) ? data.tables.filter((entry) => {
        if (entry === null || typeof entry !== "object") return false;
        const record = entry;
        return typeof record.schema === "string" && record.schema !== "" && typeof record.table === "string" && record.table !== "";
      }).map((entry) => ({ schema: entry.schema, table: entry.table })) : [];
      const cached = deps.structure.get(id);
      const schemas = cached?.schemas ?? [];
      const tables = /* @__PURE__ */ Object.create(null);
      for (const schema of schemaNames) {
        const objects = cached?.objects[schema];
        if (objects !== void 0) tables[schema] = objects;
      }
      const columns = {};
      for (const relation of relations) {
        const description = deps.structure.getDescription(id, relation.schema, relation.table);
        if (description === void 0) continue;
        columns[completionColumnKey(relation.schema, relation.table)] = description.columns.map((column) => ({
          name: column.name,
          ...typeof column.typeName === "string" && column.typeName !== "" ? { typeName: column.typeName } : {}
        }));
      }
      sendJson(response, 200, { ok: true, data: { cached: cached !== void 0, schemas, tables, columns } });
      return;
    }
    case "/connections/disconnect": {
      const id = typeof data.id === "string" ? data.id : "";
      deps.prefetch?.cancel(id);
      await deps.sql.disconnect(id);
      await deps.redis.disconnect(id);
      sendJson(response, 200, { ok: true, data: { disconnected: id } });
      return;
    }
    case "/structure": {
      sendJsonText(response, 200, `{"ok":true,"data":{"structures":${deps.structure.snapshotJson()}}}`);
      return;
    }
    case "/schema/list": {
      const id = typeof data.id === "string" ? data.id : "";
      const filter = typeof data.filter === "string" ? data.filter : "";
      const result = await readSchemas(deps, id, filter);
      sendJson(response, 200, { ok: true, data: result });
      return;
    }
    case "/schema/objects": {
      const id = typeof data.id === "string" ? data.id : "";
      const schema = typeof data.schema === "string" ? data.schema : "";
      if (schema === "") throw new DbError("invalid", "必须选择 Schema");
      const result = await readObjects(deps, id, schema);
      sendJson(response, 200, { ok: true, data: result });
      return;
    }
    case "/schema/describe": {
      const id = typeof data.id === "string" ? data.id : "";
      const schema = typeof data.schema === "string" ? data.schema : "";
      const table = typeof data.table === "string" ? data.table : "";
      if (schema === "" || table === "") throw new DbError("invalid", "必须提供 schema 与表名");
      const kind = typeof data.kind === "string" ? data.kind : "table";
      const result = await readDescription(deps, id, schema, table, kind);
      sendJson(response, 200, { ok: true, data: result });
      return;
    }
    case "/schema/ddl": {
      const id = typeof data.id === "string" ? data.id : "";
      const schema = typeof data.schema === "string" ? data.schema : "";
      const table = typeof data.table === "string" ? data.table : "";
      if (schema === "" || table === "") throw new DbError("invalid", "必须提供 schema 与表名");
      const kind = typeof data.kind === "string" ? data.kind : "table";
      const connection = sqlConnection(deps, id);
      if (connection.dialect === "redis") throw new DbError("unsupported", "Redis 连接没有 DDL");
      const structureLess = kind !== "table" && kind !== "view";
      try {
        const result = await deps.sql.ddl(id, connection.dialect, schema, table, kind);
        if (structureLess && result.source === "server") {
          deps.structure.putDescription(id, schema, table, {
            schema,
            table,
            kind,
            columns: [],
            indexes: [],
            ddl: result.ddl,
            ddlSource: result.source,
            ddlWarnings: result.warnings
          });
        }
        sendJson(response, 200, { ok: true, data: result });
      } catch (error) {
        const cached = structureLess ? deps.structure.getDescription(id, schema, table) : void 0;
        if (cached?.ddl === void 0) throw error;
        const data2 = {
          schema,
          table,
          kind,
          ddl: cached.ddl,
          source: cached.ddlSource ?? "server",
          warnings: [...cached.ddlWarnings ?? [], "显示的是上次读取的缓存定义"]
        };
        sendJson(response, 200, { ok: true, data: data2 });
      }
      return;
    }
    case "/explain": {
      const id = typeof data.id === "string" ? data.id : "";
      const statement = typeof data.sql === "string" ? data.sql : "";
      if (statement.trim() === "") throw new DbError("invalid", "SQL 不能为空");
      const schema = typeof data.schema === "string" ? data.schema : "";
      sqlConnection(deps, id);
      const result = await deps.sql.explain(id, statement, {
        maxRows: 500,
        ...schema === "" ? {} : { schema }
      });
      sendJson(response, 200, { ok: true, data: result });
      return;
    }
    case "/query": {
      const id = typeof data.id === "string" ? data.id : "";
      const sql = typeof data.sql === "string" ? data.sql : "";
      const connection = sqlConnection(deps, id);
      const allowWrite = data.allowWrite === true && !connection.readOnly;
      const result = await deps.sql.query(id, sql, {
        ...typeof data.maxRows === "number" ? { maxRows: data.maxRows } : {},
        ...typeof data.timeoutSec === "number" ? { timeoutSec: data.timeoutSec } : {},
        ...typeof data.schema === "string" ? { schema: data.schema } : {},
        ...typeof data.stmtKey === "string" ? { stmtKey: data.stmtKey } : {},
        allowWrite
      });
      sendJson(response, 200, { ok: true, data: result });
      return;
    }
    case "/query/cell": {
      const column = typeof data.column === "string" ? data.column : "";
      const text2 = typeof data.text === "string" ? data.text : "";
      const full = await deps.sql.cellText(column, text2);
      sendJson(response, 200, { ok: true, data: { text: full } });
      return;
    }
    case "/tx": {
      const id = typeof data.id === "string" ? data.id : "";
      const action = data.action;
      if (action !== "start" && action !== "commit" && action !== "rollback") {
        throw new DbError("invalid", "action 必须是 start、commit 或 rollback");
      }
      await deps.sql.transaction(id, action);
      sendJson(response, 200, { ok: true, data: { ok: true } });
      return;
    }
    case "/query/cancel": {
      const stmtKey = typeof data.stmtKey === "string" ? data.stmtKey : "";
      const cancelled = await deps.sql.cancel(stmtKey);
      sendJson(response, 200, { ok: true, data: { cancelled } });
      return;
    }
    case "/redis/scan": {
      const id = typeof data.id === "string" ? data.id : "";
      const connection = sqlConnection(deps, id);
      if (connection.dialect !== "redis") throw new DbError("unsupported", "该连接不是 Redis 连接");
      const db = typeof data.db === "number" && Number.isFinite(data.db) ? Math.trunc(data.db) : connection.redisDb;
      const cursor = typeof data.cursor === "string" ? data.cursor : "0";
      const result = await deps.redis.scan(
        id,
        db,
        cursor,
        typeof data.pattern === "string" && data.pattern.trim() !== "" ? data.pattern.trim() : "*",
        typeof data.type === "string" ? data.type : void 0,
        typeof data.count === "number" ? data.count : deps.config.settings().redisScanCount
      );
      deps.structure.putRedisKeys(id, db, result.keys, result.cursor, cursor === "0");
      sendJson(response, 200, { ok: true, data: result });
      return;
    }
    case "/redis/databases": {
      const id = typeof data.id === "string" ? data.id : "";
      const connection = sqlConnection(deps, id);
      if (connection.dialect !== "redis") throw new DbError("unsupported", "该连接不是 Redis 连接");
      try {
        const databases = await deps.redis.databases(id);
        deps.structure.putRedisDatabases(id, databases);
        sendJson(response, 200, {
          ok: true,
          data: { databases, redisDb: connection.redisDb, cached: false }
        });
      } catch (error) {
        const cached = deps.structure.redisDatabases(id);
        if (cached === void 0) throw error;
        sendJson(response, 200, {
          ok: true,
          data: { databases: cached, redisDb: connection.redisDb, cached: true, error: errorText(error) }
        });
      }
      return;
    }
    case "/redis/key": {
      const id = typeof data.id === "string" ? data.id : "";
      const connection = sqlConnection(deps, id);
      if (connection.dialect !== "redis") throw new DbError("unsupported", "该连接不是 Redis 连接");
      const db = typeof data.db === "number" && Number.isFinite(data.db) ? Math.trunc(data.db) : connection.redisDb;
      const key = typeof data.key === "string" ? data.key : "";
      if (key === "") throw new DbError("invalid", "必须提供 key");
      const result = await deps.redis.inspect(id, db, key);
      sendJson(response, 200, { ok: true, data: result });
      return;
    }
    case "/redis/command": {
      const id = typeof data.id === "string" ? data.id : "";
      const command = typeof data.command === "string" ? data.command : "";
      const connection = sqlConnection(deps, id);
      if (connection.dialect !== "redis") throw new DbError("unsupported", "该连接不是 Redis 连接");
      const db = typeof data.db === "number" && Number.isFinite(data.db) ? Math.trunc(data.db) : connection.redisDb;
      const allowWrite = data.allowWrite === true && !connection.readOnly;
      const result = await deps.redis.command(id, db, command, allowWrite);
      sendJson(response, 200, { ok: true, data: result });
      return;
    }
    case "/java/download": {
      await deps.jre.install();
      deps.java.invalidate();
      sendJson(response, 200, { ok: true, data: envStatus(deps) });
      return;
    }
    case "/drivers/download": {
      const driverId = typeof data.driverId === "string" ? data.driverId : "";
      if (driverId === "") throw new DbError("invalid", "缺少 driverId");
      const status = await ensureDriver(deps, driverId);
      sendJson(response, 200, { ok: true, data: status });
      return;
    }
    case "/drivers/import-local": {
      const rawId = data.driverId;
      if (rawId !== void 0 && rawId !== null && typeof rawId !== "string") {
        throw new DbError("invalid", "driverId 必须是字符串");
      }
      const driverId = typeof rawId === "string" ? rawId.trim() : "";
      const statuses = deps.drivers.statuses();
      const targets = [];
      if (driverId !== "") {
        const status = statuses.find((entry) => entry.id === driverId);
        if (status === void 0) throw new DbError("not-found", `驱动不存在：${driverId}`);
        targets.push(status);
      } else {
        for (const status of statuses) {
          if (status.needsJava && status.jars.length > 0) targets.push(status);
        }
      }
      const imported = [];
      for (const status of targets) {
        if (!status.needsJava || status.jars.length === 0) continue;
        const resolved = resolvedDriverOfStatus(deps, status);
        const results = await deps.drivers.importLocalJars(resolved.jars, true);
        for (const result of results) {
          imported.push({
            driverId: status.id,
            coordinates: result.jar.coordinates,
            path: result.path,
            source: result.source
          });
        }
      }
      sendJson(response, 200, {
        ok: true,
        data: {
          repo: localRepoOf(deps),
          drivers: deps.drivers.statuses(),
          imported
        }
      });
      return;
    }
    case "/drivers/local-check": {
      const jars = parseLocalCheckJars(data.jars);
      const result = deps.drivers.searchLocalJars(jars, true);
      sendJson(response, 200, { ok: true, data: { repo: result.repo, matches: result.matches } });
      return;
    }
    case "/drivers/custom/save": {
      const driver = deps.config.upsertDriver(data.driver);
      sendJson(response, 200, { ok: true, data: { driver, drivers: deps.drivers.statuses() } });
      return;
    }
    case "/drivers/custom/delete": {
      const id = typeof data.id === "string" ? data.id : "";
      deps.config.deleteDriver(id);
      sendJson(response, 200, { ok: true, data: { drivers: deps.drivers.statuses() } });
      return;
    }
    case "/settings/update": {
      const before = deps.config.settings().javaPath;
      const settings = deps.config.updateSettings(data.settings);
      if (settings.javaPath !== before) deps.java.invalidate();
      sendJson(response, 200, { ok: true, data: { settings, env: envStatus(deps) } });
      return;
    }
    case "/health": {
      const java = deps.java.locate(deps.config.settings().javaPath);
      let bridgePing = null;
      if (java.available && deps.java.bridgeReady(deps.paths.bridgeJar)) {
        bridgePing = await deps.sql.ping().catch((error) => ({ error: toWireError(error).body }));
      }
      sendJson(response, 200, {
        ok: true,
        data: {
          plugin: PLUGIN_NAME,
          version: deps.paths.version,
          java,
          bridgePing,
          connected: deps.sql.connectedIds()
        }
      });
      return;
    }
    default:
      throw new DbError("not-found", `未知的接口：${path}`);
  }
}
async function ensureDriver(deps, driverId) {
  const presets = deps.drivers.statuses().filter((status2) => status2.preset !== null);
  const status = deps.drivers.statuses().find((entry) => entry.id === driverId);
  if (status === void 0) throw new DbError("not-found", `驱动不存在：${driverId}`);
  if (!status.needsJava) return status;
  const resolved = status.preset !== null && presets.some((entry) => entry.id === status.id) ? deps.drivers.resolvePreset(status.preset) : deps.drivers.resolveCustom(status.id);
  await deps.drivers.ensureJars(resolved);
  return deps.drivers.statuses().find((entry) => entry.id === driverId) ?? status;
}
function createRouteHandler(deps) {
  return async (request, response) => {
    try {
      const rejection = rejectionOf(deps, request);
      if (rejection !== void 0) {
        sendJson(response, rejection, { ok: false, error: { code: "forbidden", message: "请求被拒绝" } });
        return;
      }
      if (request.method !== "POST") {
        response.setHeader("allow", "POST");
        sendJson(response, 405, { ok: false, error: { code: "method-not-allowed", message: "只接受 POST 请求" } });
        return;
      }
      const url = new URL(String(request.url), "http://localhost");
      if (!url.pathname.startsWith(ROUTE_PREFIX)) {
        sendJson(response, 404, { ok: false, error: { code: "not-found", message: "未知接口" } });
        return;
      }
      const path = url.pathname.slice(ROUTE_PREFIX.length) || "/";
      await handle(deps, request, response, path);
    } catch (error) {
      if (error instanceof DbError && error.code === "not-found" && !response.headersSent) {
        fail(response, error);
        return;
      }
      if (!response.headersSent) fail(response, error);
      else deps.log(`route error after headers sent: ${String(error)}`);
    }
  };
}

// src/host/sql.ts
import { randomBytes as randomBytes2 } from "node:crypto";
import { existsSync as existsSync8 } from "node:fs";

// src/shared/dialect.ts
function sqlDialectOf(dialect) {
  return dialect === "redis" ? "generic" : dialect ?? "generic";
}

// src/shared/sqlcomment.ts
function blockCommentEnd(text2, index, dialect) {
  const nesting = dialect === "postgres" || dialect === "mssql";
  let depth = 1;
  let cursor = index + 2;
  while (cursor < text2.length) {
    if (text2[cursor] === "/" && text2[cursor + 1] === "*") {
      if (nesting) depth += 1;
      cursor += 2;
      continue;
    }
    if (text2[cursor] === "*" && text2[cursor + 1] === "/") {
      depth -= 1;
      cursor += 2;
      if (depth === 0) return cursor;
      continue;
    }
    cursor += 1;
  }
  return -1;
}

// src/shared/sqlitepragma.ts
var SQLITE_READ_PRAGMAS = /* @__PURE__ */ new Set([
  "table_info",
  "table_xinfo",
  "table_list",
  "index_info",
  "index_list",
  "index_xinfo",
  "foreign_key_list",
  "foreign_key_check",
  "database_list",
  "collation_list",
  "compile_options",
  "function_list",
  "module_list",
  "pragma_list",
  "integrity_check",
  "quick_check",
  "freelist_count",
  "page_count",
  "schema_version",
  "data_version",
  "user_version",
  "application_id"
]);
var SQLITE_ARGUMENT_PRAGMAS = /* @__PURE__ */ new Set([
  "table_info",
  "table_xinfo",
  "index_info",
  "index_list",
  "index_xinfo",
  "foreign_key_list",
  "foreign_key_check",
  "integrity_check",
  "quick_check"
]);
var PRAGMA_GAP = String.raw`(?:\s|--[^\n]*(?:\n|$)|\/\*(?:[^*]|\*(?!\/))*\*\/)+`;
var PRAGMA_GAP_OPT = String.raw`(?:\s|--[^\n]*(?:\n|$)|\/\*(?:[^*]|\*(?!\/))*\*\/)*`;
var PRAGMA_HEAD = new RegExp(
  "^pragma" + PRAGMA_GAP + '(?:(?:"[^"]*"|`[^`]*`|\\[[^\\]]*\\]|[^\\s."`\\[/]+)' + PRAGMA_GAP_OPT + "\\." + PRAGMA_GAP_OPT + ")?([A-Za-z_][A-Za-z0-9_]*)\\b",
  "iu"
);
function parseSqlitePragma(text2) {
  const trimmed = text2.trimStart();
  const match = PRAGMA_HEAD.exec(trimmed);
  if (match === null) return null;
  const name = match[1]?.toLowerCase();
  if (name === void 0) return null;
  return { name, rest: trimmed.slice(match[0].length) };
}

// src/host/bridge.ts
import { spawn } from "node:child_process";

// src/host/lines.ts
var LineSplitter = class {
  pending = [];
  /** Feed one chunk; return the complete lines it finished (newlines removed). */
  push(chunk) {
    if (!chunk.includes("\n")) {
      if (chunk !== "") this.pending.push(chunk);
      return [];
    }
    const text2 = this.pending.length === 0 ? chunk : this.pending.join("") + chunk;
    this.pending = [];
    const lines = text2.split("\n");
    const tail = lines.pop() ?? "";
    if (tail !== "") this.pending.push(tail);
    return lines;
  }
  /** Drop any partially received line (used when the child process restarts). */
  reset() {
    this.pending = [];
  }
};

// src/host/bridge.ts
var CODE_MAP = {
  cancelled: "cancelled",
  "java-version": "java-missing",
  "driver-load": "driver-missing",
  timeout: "timeout",
  sql: "query-failed",
  "bad-request": "invalid",
  bridge: "bridge"
};
function messageOf4(error) {
  return error instanceof Error ? error.message : String(error);
}
var BridgeClient = class {
  constructor(options) {
    this.options = options;
  }
  options;
  child;
  starting;
  lines = new LineSplitter();
  stderrTail = "";
  seq = 0;
  disposed = false;
  pending = /* @__PURE__ */ new Map();
  log(message) {
    this.options.log(message);
  }
  start() {
    if (this.child !== void 0) return Promise.resolve();
    if (this.starting !== void 0) return this.starting;
    this.starting = this.spawnOnce().finally(() => {
      this.starting = void 0;
    });
    return this.starting;
  }
  async spawnOnce() {
    if (this.disposed) throw new DbError("bridge", "插件已卸载，无法启动数据库桥");
    this.log(`starting java bridge: ${this.options.javaPath} -cp ${this.options.bridgeJar} dshdb.Bridge`);
    const child = spawn(this.options.javaPath, ["-cp", this.options.bridgeJar, "dshdb.Bridge"], {
      stdio: ["pipe", "pipe", "pipe"],
      windowsHide: true
    });
    this.child = child;
    this.lines.reset();
    this.stderrTail = "";
    child.stdout.setEncoding("utf8");
    child.stderr.setEncoding("utf8");
    child.stdout.on("data", (chunk) => this.onStdout(chunk));
    child.stderr.on("data", (chunk) => {
      this.stderrTail = `${this.stderrTail}${chunk}`.slice(-8192);
      this.log(`bridge stderr: ${chunk.trim()}`);
    });
    child.on("error", (error) => {
      if (this.child === child) this.child = void 0;
      this.failAll(new DbError("bridge", `无法启动 Java 进程：${messageOf4(error)}`, this.stderrTail || void 0));
    });
    child.on("exit", (code, signal) => {
      if (this.child === child) this.child = void 0;
      this.failAll(new DbError("bridge", `Java 数据库桥已退出（code=${String(code)}, signal=${String(signal)}）`, this.stderrTail || void 0));
    });
    const ping = await this.request("ping", {}, 15e3);
    this.log(`java bridge ready (${String(ping.java ?? "unknown")})`);
  }
  onStdout(chunk) {
    for (const line of this.lines.push(chunk)) {
      const text2 = line.trim();
      if (text2 !== "") this.onLine(text2);
    }
  }
  onLine(line) {
    let envelope;
    try {
      envelope = JSON.parse(line);
    } catch {
      this.log(`bridge non-JSON output: ${line.slice(0, 300)}`);
      return;
    }
    if (envelope.id === void 0) {
      if (envelope.event !== void 0) this.log(`bridge event: ${envelope.event} ${String(envelope.message ?? "")}`);
      return;
    }
    const pending = this.pending.get(envelope.id);
    if (pending === void 0) return;
    this.pending.delete(envelope.id);
    clearTimeout(pending.timer);
    if (envelope.ok === true) {
      pending.resolve(envelope.data);
      return;
    }
    const code = envelope.error?.code ?? "bridge";
    const mapped = CODE_MAP[code] ?? "bridge";
    pending.reject(
      new DbError(
        mapped,
        envelope.error?.message ?? "数据库桥返回未知错误",
        envelope.error?.detail
      )
    );
  }
  request(method, params, timeoutMs = 6e4) {
    if (this.disposed) return Promise.reject(new DbError("bridge", "插件已卸载"));
    const child = this.child;
    if (child === void 0 || child.stdin.destroyed) return Promise.reject(new DbError("bridge", "Java 数据库桥未启动"));
    const id = `${++this.seq}`;
    return new Promise((resolve4, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new DbError("timeout", `数据库操作超时（${Math.round(timeoutMs / 1e3)} 秒）`, method));
      }, timeoutMs);
      timer.unref();
      this.pending.set(id, { resolve: resolve4, reject, timer });
      const payload = `${JSON.stringify({ id, method, params })}
`;
      child.stdin.write(payload, (error) => {
        if (error === null || error === void 0) return;
        this.pending.delete(id);
        clearTimeout(timer);
        reject(new DbError("bridge", `写入 Java 桥失败：${messageOf4(error)}`));
      });
    });
  }
  failAll(error) {
    for (const [id, pending] of this.pending) {
      clearTimeout(pending.timer);
      pending.reject(error);
      this.pending.delete(id);
    }
  }
  dispose() {
    this.disposed = true;
    const child = this.child;
    this.child = void 0;
    this.failAll(new DbError("bridge", "插件已卸载"));
    if (child === void 0) return;
    try {
      child.stdin.write(`${JSON.stringify({ id: "close", method: "closeAll", params: {} })}
`);
      child.stdin.end();
    } catch {
    }
    const timer = setTimeout(() => {
      try {
        child.kill();
      } catch {
      }
    }, 2e3);
    timer.unref();
  }
};

// src/host/sql.ts
var READ_ONLY_STARTERS = /* @__PURE__ */ new Set(["select", "with", "show", "describe", "desc", "explain", "values"]);
function sqliteReadOnlyPragma(text2) {
  const pragma = parseSqlitePragma(text2);
  if (pragma === null || !SQLITE_READ_PRAGMAS.has(pragma.name)) return false;
  const rest = withoutLiterals(pragma.rest, "sqlite");
  if (rest.includes("=")) return false;
  return SQLITE_ARGUMENT_PRAGMAS.has(pragma.name) || rest.trim() === "";
}
function isWordChar(char) {
  if (char === "_" || char === "$") return true;
  const code = char.codePointAt(0) ?? 0;
  return code >= 48 && code <= 57 || code >= 65 && code <= 90 || code >= 97 && code <= 122 || code > 127;
}
function skipSpace(text2, index) {
  let cursor = index;
  while (cursor < text2.length) {
    const char = text2[cursor];
    if (char !== " " && char !== "	" && char !== "\n" && char !== "\r") break;
    cursor += 1;
  }
  return cursor;
}
function isMysqlDialect(dialect) {
  return dialect === "mysql";
}
function readWord(text2, index) {
  let end = index;
  while (end < text2.length && isWordChar(text2[end] ?? "")) end += 1;
  return { word: text2.slice(index, end).toLowerCase(), end };
}
function readIdentifierEnd(text2, index) {
  const start = skipSpace(text2, index);
  const open = text2[start];
  if (open === "[") return bracketIdentifierEnd(text2, start);
  if (open === '"' || open === "`") {
    let cursor = start + 1;
    while (cursor < text2.length) {
      if (text2[cursor] === open) {
        if (text2[cursor + 1] === open) {
          cursor += 2;
          continue;
        }
        return cursor + 1;
      }
      cursor += 1;
    }
    return null;
  }
  const word = readWord(text2, start);
  return word.word === "" ? null : word.end;
}
function isPostgresEscapeString(text2, quoteIndex) {
  const prefix = text2[quoteIndex - 1];
  if (prefix !== "E" && prefix !== "e") return false;
  const before = text2[quoteIndex - 2];
  return before === void 0 || !isWordChar(before);
}
function bracketIdentifierEnd(text2, index) {
  if (text2[index] !== "[") return null;
  let cursor = index + 1;
  while (cursor < text2.length) {
    if (text2[cursor] === "]") {
      if (text2[cursor + 1] === "]") {
        cursor += 2;
        continue;
      }
      return cursor + 1;
    }
    cursor += 1;
  }
  return null;
}
function startsLineComment(text2, index, dialect) {
  if (text2[index] !== "-" || text2[index + 1] !== "-") return false;
  if (!isMysqlDialect(dialect)) return true;
  const after = text2[index + 2];
  return after === void 0 || /\s/u.test(after);
}
function executableCommentOpener(text2, index) {
  if (text2[index] !== "/" || text2[index + 1] !== "*") return 0;
  if (text2[index + 2] === "!") return 3;
  if (text2[index + 2] === "M" && text2[index + 3] === "!") return 4;
  return 0;
}
function matchingParen(text2, open, dialect = "generic") {
  let depth = 0;
  for (let index = open; index < text2.length; index += 1) {
    const char = text2[index];
    if (isMysqlDialect(dialect) && char === "#") {
      const newline = text2.indexOf("\n", index);
      if (newline < 0) return -1;
      index = newline;
      continue;
    }
    if (char === "[") {
      const end = bracketIdentifierEnd(text2, index);
      if (end !== null) {
        index = end - 1;
        continue;
      }
    }
    if (dialect === "postgres" && char === "$") {
      const end = dollarQuotedLiteralEnd(text2, index);
      if (end !== null) {
        index = end - 1;
        continue;
      }
    }
    if (char === "q" || char === "Q") {
      const end = oracleQuotedLiteralEnd(text2, index);
      if (end !== null) {
        index = end - 1;
        continue;
      }
    }
    if (char === "'" || char === '"' || char === "`") {
      const quote = char;
      const escapes = dialect === "mysql" && quote !== "`" || dialect === "postgres" && quote === "'" && isPostgresEscapeString(text2, index);
      index += 1;
      while (index < text2.length) {
        if (escapes && text2[index] === "\\") {
          index += 2;
          continue;
        }
        if (text2[index] === quote) {
          if (text2[index + 1] === quote) {
            index += 2;
            continue;
          }
          break;
        }
        index += 1;
      }
      continue;
    }
    if (startsLineComment(text2, index, dialect)) {
      const newline = text2.indexOf("\n", index);
      if (newline < 0) return -1;
      index = newline;
      continue;
    }
    if (char === "/" && text2[index + 1] === "*") {
      if (isMysqlDialect(dialect) && executableCommentOpener(text2, index) > 0) {
        index += executableCommentOpener(text2, index) - 1;
        continue;
      }
      const end = text2.indexOf("*/", index + 2);
      if (end < 0) return -1;
      index = end + 1;
      continue;
    }
    if (char === "(") depth += 1;
    else if (char === ")") {
      depth -= 1;
      if (depth === 0) return index;
    }
  }
  return -1;
}
function parseWithClause(text2, dialect = "generic") {
  let cursor = skipSpace(text2, "with".length);
  const recursive = readWord(text2, cursor);
  if (recursive.word === "recursive") cursor = skipSpace(text2, recursive.end);
  const bodies = [];
  for (; ; ) {
    const nameEnd = readIdentifierEnd(text2, cursor);
    if (nameEnd === null) return null;
    cursor = skipSpace(text2, nameEnd);
    if (text2[cursor] === "(") {
      const close2 = matchingParen(text2, cursor, dialect);
      if (close2 < 0) return null;
      cursor = skipSpace(text2, close2 + 1);
    }
    const as = readWord(text2, cursor);
    if (as.word !== "as") return null;
    cursor = skipSpace(text2, as.end);
    for (; ; ) {
      const modifier = readWord(text2, cursor);
      if (modifier.word !== "not" && modifier.word !== "materialized") break;
      cursor = skipSpace(text2, modifier.end);
    }
    if (text2[cursor] !== "(") return null;
    const close = matchingParen(text2, cursor, dialect);
    if (close < 0) return null;
    bodies.push(text2.slice(cursor + 1, close));
    cursor = skipSpace(text2, close + 1);
    if (text2[cursor] !== ",") break;
    cursor = skipSpace(text2, cursor + 1);
  }
  return { bodies, statement: text2.slice(cursor) };
}
var FILE_WRITE = /\binto\s+(?:outfile|dumpfile)\b/;
var LOCKING_READ = /\bfor\s+(?:update|share|key\s+share|no\s+key\s+update)\b|\block\s+in\s+share\s+mode\b|\bwith\s*\(\s*(?:updlock|holdlock|tablockx|tablock|xlock|serializable|repeatableread|readcommittedlock)\b/;
var MSSQL_TABLE_HINT_LOCK = /\(\s*(?:updlock|holdlock|tablockx|tablock|xlock|serializable|repeatableread|readcommittedlock)\b/;
function oracleQuotedLiteralEnd(input, index) {
  const previous = input[index - 1];
  if (previous === "n" || previous === "N") {
    const before = input[index - 2];
    if (before !== void 0 && /[A-Za-z0-9_$]/u.test(before)) return null;
  } else if (previous !== void 0 && /[A-Za-z0-9_$]/u.test(previous)) {
    return null;
  }
  if (input[index + 1] !== "'") return null;
  const open = input[index + 2];
  if (open === void 0) return null;
  const close = open === "[" ? "]" : open === "{" ? "}" : open === "<" ? ">" : open === "(" ? ")" : open;
  const end = input.indexOf(`${close}'`, index + 3);
  return end === -1 ? null : end + 2;
}
function dollarQuotedLiteralEnd(input, index) {
  if (input[index] !== "$") return null;
  if (index > 0 && /[A-Za-z0-9_$]/u.test(input[index - 1] ?? "")) return null;
  let cursor = index + 1;
  while (cursor < input.length && /[A-Za-z0-9_]/u.test(input[cursor] ?? "")) cursor += 1;
  if (input[cursor] !== "$") return null;
  if (cursor > index + 1 && /[0-9]/u.test(input[index + 1] ?? "")) return null;
  const delimiter = input.slice(index, cursor + 1);
  const close = input.indexOf(delimiter, cursor + 1);
  return close === -1 ? null : close + delimiter.length;
}
function withoutLiterals(text2, dialect = "generic") {
  let out = "";
  for (let index = 0; index < text2.length; index += 1) {
    const char = text2[index] ?? "";
    if (dialect === "postgres" && char === "$") {
      const end = dollarQuotedLiteralEnd(text2, index);
      if (end !== null) {
        index = end - 1;
        out += " ";
        continue;
      }
    }
    if (char === "[") {
      const end = bracketIdentifierEnd(text2, index);
      if (end !== null) {
        index = end - 1;
        out += " ";
        continue;
      }
    }
    if (char === "q" || char === "Q") {
      const end = oracleQuotedLiteralEnd(text2, index);
      if (end !== null) {
        index = end - 1;
        out += " ";
        continue;
      }
    }
    if (char === "'" || char === '"' || char === "`") {
      const quote = char;
      const escapes = dialect === "mysql" && quote !== "`" || dialect === "postgres" && quote === "'" && isPostgresEscapeString(text2, index);
      index += 1;
      while (index < text2.length) {
        if (escapes && text2[index] === "\\") {
          index += 2;
          continue;
        }
        if (text2[index] === quote) {
          if (text2[index + 1] === quote) {
            index += 2;
            continue;
          }
          break;
        }
        index += 1;
      }
      out += " ";
      continue;
    }
    if (isMysqlDialect(dialect) && char === "#") {
      const newline = text2.indexOf("\n", index);
      if (newline < 0) return out;
      index = newline;
      out += " ";
      continue;
    }
    if (startsLineComment(text2, index, dialect)) {
      const newline = text2.indexOf("\n", index);
      if (newline < 0) return out;
      index = newline;
      out += " ";
      continue;
    }
    if (char === "/" && text2[index + 1] === "*") {
      const opener = isMysqlDialect(dialect) ? executableCommentOpener(text2, index) : 0;
      if (opener > 0) {
        out += " ".repeat(opener);
        index += opener - 1;
        while (index + 1 < text2.length && /\d/u.test(text2[index + 1] ?? "")) {
          out += " ";
          index += 1;
        }
        continue;
      }
      const close = blockCommentEnd(text2, index, dialect);
      if (close < 0) return out;
      index = close - 1;
      out += " ";
      continue;
    }
    if (isMysqlDialect(dialect) && char === "*" && text2[index + 1] === "/") {
      out += "  ";
      index += 1;
      continue;
    }
    out += char.toLowerCase();
  }
  return out;
}
function selectsIntoTable(text2, dialect = "generic") {
  const plain = withoutLiterals(text2, dialect);
  let depth = 0;
  for (let index = 0; index < plain.length; index += 1) {
    const char = plain[index] ?? "";
    if (char === "(") {
      depth += 1;
      continue;
    }
    if (char === ")") {
      depth = Math.max(0, depth - 1);
      continue;
    }
    if (depth !== 0 || !plain.startsWith("into", index)) continue;
    if (isWordChar(plain[index - 1] ?? "") || isWordChar(plain[index + 4] ?? "")) continue;
    const target = skipSpace(plain, index + 4);
    if ((plain[target] ?? "") === "@") continue;
    const word = readWord(plain, target).word;
    if (word === "outfile" || word === "dumpfile") continue;
    return true;
  }
  return false;
}
function stripLeadingComments(text2, dialect = "generic") {
  let rest = text2.trim();
  for (; ; ) {
    if (isMysqlDialect(dialect) && rest.startsWith("#")) {
      const newline = rest.indexOf("\n");
      if (newline < 0) return null;
      rest = rest.slice(newline + 1).trim();
      continue;
    }
    if (startsLineComment(rest, 0, dialect)) {
      const newline = rest.indexOf("\n");
      if (newline < 0) return null;
      rest = rest.slice(newline + 1).trim();
      continue;
    }
    if (isMysqlDialect(dialect) && (rest.startsWith("/*!") || rest.startsWith("/*M!"))) {
      return rest;
    }
    if (rest.startsWith("/*")) {
      const end = blockCommentEnd(rest, 0, dialect);
      if (end < 0) return null;
      rest = rest.slice(end).trim();
      continue;
    }
    return rest;
  }
}
function analyzeOptionEnabled(options) {
  const match = /\banaly[sz]e\b(?:\s*(?:=\s*)?(true|false|on|off|1|0))?/iu.exec(options);
  if (match === null) return false;
  const value = match[1]?.toLowerCase();
  return value !== "false" && value !== "off" && value !== "0";
}
function executableComment(text2) {
  const opener = executableCommentOpener(text2, 0);
  if (opener === 0) return null;
  const close = text2.indexOf("*/", opener);
  if (close < 0) return null;
  return { body: text2.slice(opener, close), end: close + 2 };
}
function isReadOnlySql(sql, dialect = "generic") {
  const source = sql.charCodeAt(0) === 65279 ? sql.slice(1) : sql;
  const text2 = stripLeadingComments(source, dialect);
  if (text2 === null) return false;
  if (isMysqlDialect(dialect)) {
    const executable = executableComment(text2);
    if (executable !== null) {
      const body = executable.body.trim().replace(/^\d{5,6}\s*/u, "").trim();
      const restText = stripLeadingComments(text2.slice(executable.end), dialect);
      if (restText === null) return false;
      const rest = restText.replace(/;+\s*$/u, "");
      return (body === "" || isReadOnlySql(body, dialect)) && (rest === "" || isReadOnlySql(rest, dialect));
    }
  }
  const withoutTrailing = text2.replace(/;+\s*$/, "");
  if (withoutLiterals(withoutTrailing, dialect).includes(";")) return false;
  const first = /^[A-Za-z]+/.exec(withoutTrailing);
  if (first === null) return false;
  const head = first[0].toLowerCase();
  if (dialect === "sqlite" && head === "pragma") return sqliteReadOnlyPragma(withoutTrailing);
  if (!READ_ONLY_STARTERS.has(head)) return false;
  if (head === "with") {
    const clause = parseWithClause(withoutTrailing, dialect);
    if (clause === null) return false;
    return clause.bodies.every((body) => isReadOnlySql(body, dialect)) && isReadOnlySql(clause.statement, dialect);
  }
  if (head === "explain") {
    if (dialect === "oracle" || dialect === "oceanbase-oracle") return false;
    let rest = stripLeadingComments(withoutTrailing.slice(first[0].length), dialect);
    if (rest === null || rest === "") return false;
    if (isMysqlDialect(dialect)) {
      for (; ; ) {
        const versioned = /^\/\*(?:!|M!)\d*\s*([\s\S]*?)\*\//u.exec(rest);
        if (versioned !== null) {
          const body = (versioned[1] ?? "").trim();
          const tail = rest.slice(versioned[0].length).trim();
          rest = (tail === "" ? body : `${body} ${tail}`).trim();
          continue;
        }
        const stripped = stripLeadingComments(rest, dialect);
        if (stripped === null) {
          rest = "";
          break;
        }
        if (stripped === rest) break;
        rest = stripped;
      }
    }
    if (rest.startsWith("(")) {
      const close = matchingParen(rest, 0, dialect);
      if (close < 0) return false;
      if (!analyzeOptionEnabled(withoutLiterals(rest.slice(1, close), dialect))) return true;
      const statement = stripLeadingComments(rest.slice(close + 1), dialect);
      return statement !== null && statement !== "" && isReadOnlySql(statement, dialect);
    }
    const analyze = readWord(rest, 0);
    if (analyze.word !== "analyze" && analyze.word !== "analyse") return true;
    rest = stripLeadingComments(rest.slice(analyze.end), dialect) ?? "";
    if (rest === "") return false;
    const format = readWord(rest, 0);
    if (format.word === "format") {
      const equals = rest.indexOf("=");
      if (equals < 0) return false;
      const value = readWord(rest, skipSpace(rest, equals + 1));
      if (value.word === "") return false;
      rest = stripLeadingComments(rest.slice(value.end), dialect) ?? "";
    }
    return rest !== "" && isReadOnlySql(rest, dialect);
  }
  if (head === "select" && selectsIntoTable(withoutTrailing, dialect)) return false;
  if (head === "select") {
    const code = withoutLiterals(withoutTrailing, dialect);
    if (LOCKING_READ.test(code) || dialect === "mssql" && MSSQL_TABLE_HINT_LOCK.test(code)) return false;
  }
  if (FILE_WRITE.test(withoutLiterals(withoutTrailing, dialect))) return false;
  return true;
}
function fileDatabaseNote(dialect, database, exists) {
  if (dialect !== "sqlite" || database.trim() === "" || exists) return null;
  return "文件不存在，连接时会新建一个空数据库";
}
function parseNumber(value, fallback) {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}
function quoteIdent(dialect, name) {
  if (dialect === "mysql") return `\`${name.replace(/`/g, "``")}\``;
  if (dialect === "mssql") return `[${name.replace(/]/g, "]]")}]`;
  return `"${name.replace(/"/g, '""')}"`;
}
function quoteLiteral(value, dialect = "generic") {
  const escaped = dialect === "mysql" ? value.replace(/\\/g, "\\\\") : value;
  return `'${escaped.replace(/'/g, "''")}'`;
}
function qualifies(schema, table) {
  return schema !== "" ? `${schema}.${table}` : table;
}
function objectKindName(kind) {
  switch (kind) {
    case "table":
      return "表";
    case "view":
      return "视图";
    case "procedure":
      return "存储过程";
    case "function":
      return "函数";
    case "sequence":
      return "序列";
    case "trigger":
      return "触发器";
    default:
      return "数据库对象";
  }
}
function trimDdlText(text2) {
  return text2.replace(/^(?:[ \t]*\r?\n)+/, "").replace(/^[ \t]+/, "").replace(/\s+$/, "");
}
function generateDdl(dialect, description) {
  const name = qualifies(quoteIdent(dialect, description.schema), quoteIdent(dialect, description.table));
  const commentSupported = dialect === "mysql";
  const lines = [];
  for (const column of description.columns) {
    const parts = [quoteIdent(dialect, column.name), column.typeName.trim() === "" ? "VARCHAR(255)" : column.typeName];
    if (column.nullable === false) parts.push("NOT NULL");
    const fallback = column.defaultValue?.trim() ?? "";
    if (fallback !== "") parts.push(`DEFAULT ${fallback}`);
    if (commentSupported && column.comment !== void 0 && column.comment !== "") parts.push(`COMMENT ${quoteLiteral(column.comment, dialect)}`);
    lines.push(`  ${parts.join(" ")}`);
  }
  const primary = description.indexes.find((index) => index.primary);
  if (primary !== void 0 && primary.columns.length > 0) {
    lines.push(`  PRIMARY KEY (${primary.columns.map((column) => quoteIdent(dialect, column)).join(", ")})`);
  }
  let ddl = `CREATE TABLE ${name} (
${lines.join(",\n")}
)`;
  for (const index of description.indexes) {
    if (index.primary || !index.unique || index.columns.length === 0) continue;
    ddl += `;
CREATE UNIQUE INDEX ${quoteIdent(dialect, index.name)} ON ${name} (${index.columns.map((column) => quoteIdent(dialect, column)).join(", ")})`;
  }
  return ddl;
}
var SqlService = class {
  constructor(paths, config, secrets, drivers, java, log2 = () => {
  }) {
    this.paths = paths;
    this.config = config;
    this.secrets = secrets;
    this.drivers = drivers;
    this.java = java;
    this.log = log2;
  }
  paths;
  config;
  secrets;
  drivers;
  java;
  log;
  bridge;
  bridgeJavaPath = "";
  bridgeStarting;
  connected = /* @__PURE__ */ new Map();
  // Bumped on every connect start and disconnect so a connect that resolves
  // after a concurrent disconnect cannot resurrect a closed session.
  connectEpoch = /* @__PURE__ */ new Map();
  isConnected(connId) {
    return this.connected.has(connId);
  }
  connectedIds() {
    return [...this.connected.keys()];
  }
  serverOf(connId) {
    return this.connected.get(connId)?.server;
  }
  requireConnection(connId) {
    const connection = this.config.connection(connId);
    if (connection === void 0) throw new DbError("not-found", `连接不存在：${connId}`);
    if (connection.dialect === "redis") throw new DbError("unsupported", "该连接不是 JDBC 连接");
    return connection;
  }
  async ensureBridge() {
    const settings = this.config.settings();
    const status = this.java.locate(settings.javaPath);
    if (!status.available || status.path === void 0) {
      throw new DbError("java-missing", status.message ?? "未找到 Java 运行时（需要 8 及以上）");
    }
    if (!this.java.bridgeReady(this.paths.bridgeJar)) {
      throw new DbError("bridge", "Java 数据库桥未构建", `缺少 ${this.paths.bridgeJar}，请在插件目录运行 npm run build:bridge。`);
    }
    if (this.bridge !== void 0 && this.bridgeJavaPath !== status.path) {
      this.connected.clear();
      this.bridge.dispose();
      this.bridge = void 0;
    }
    if (this.bridge !== void 0) {
      await this.bridge.start();
      return this.bridge;
    }
    if (this.bridgeStarting !== void 0) return this.bridgeStarting;
    this.bridgeJavaPath = status.path;
    const bridge = new BridgeClient({ javaPath: status.path, bridgeJar: this.paths.bridgeJar, log: this.log });
    this.bridge = bridge;
    this.bridgeStarting = bridge.start().then(() => bridge).catch((error) => {
      this.bridge = void 0;
      throw error instanceof DbError ? error : new DbError("bridge", `无法启动 Java 数据库桥：${errorMessage(error)}`);
    }).finally(() => {
      this.bridgeStarting = void 0;
    });
    return this.bridgeStarting;
  }
  async passwordFor(connection, draftPassword) {
    if (typeof draftPassword === "string" && draftPassword !== "") return draftPassword;
    if (connection.secretName === void 0) return "";
    return this.secrets.resolve(connection.secretName)?.value ?? "";
  }
  validateDatabase(connection, template) {
    if (template.startsWith("jdbc:sqlite:")) return;
    const database = connection.database.trim();
    if (/[?#\s]/.test(database)) throw new DbError("invalid", "数据库/服务名不能包含空白或 ? # 字符");
    if (template.includes("{{database}}") && database === "") {
      if (connection.driver === "oracle") throw new DbError("invalid", "Oracle 连接必须填写服务名（Service Name）");
    }
  }
  buildUrl(connection, driver) {
    this.validateDatabase(connection, driver.urlTemplate);
    return driver.urlTemplate.replaceAll("{{host}}", connection.host).replaceAll("{{port}}", String(connection.port)).replaceAll("{{database}}", connection.database.trim()).replaceAll("{{user}}", connection.user);
  }
  propertiesFor(connection, driver) {
    const settings = this.config.settings();
    const props = { ...connection.params };
    const timeoutMs = String(settings.connectTimeoutSec * 1e3);
    switch (driver.dialect) {
      case "mysql":
        props.connectTimeout ??= timeoutMs;
        props.allowPublicKeyRetrieval ??= "true";
        props.characterEncoding ??= "UTF-8";
        break;
      case "oracle":
      case "oceanbase-oracle":
        props["oracle.net.CONNECT_TIMEOUT"] ??= timeoutMs;
        break;
      case "dameng":
        props.connectTimeout ??= timeoutMs;
        break;
      case "postgres":
        props.connectTimeout ??= String(settings.connectTimeoutSec);
        props.ApplicationName ??= "zcode-ide-database";
        break;
      default:
        break;
    }
    return props;
  }
  async test(draft) {
    const started = Date.now();
    const lookupId = typeof draft.id === "string" && draft.id !== "" ? draft.id : void 0;
    const probeId = `probe-${randomBytes2(6).toString("hex")}`;
    const existing = lookupId === void 0 ? void 0 : this.config.connection(lookupId);
    let driver;
    try {
      driver = this.drivers.resolveDriver(draft.driver, draft.customDriverId);
      await this.drivers.ensureLocalJars?.(driver);
      this.drivers.assertJarsPresent(driver);
      const javaStatus = this.java.locate(this.config.settings().javaPath);
      if (!javaStatus.available) throw new DbError("java-missing", javaStatus.message ?? "未找到 Java");
      const connection = {
        id: probeId,
        name: draft.name,
        driver: draft.driver,
        ...draft.customDriverId === void 0 ? {} : { customDriverId: draft.customDriverId },
        dialect: driver.dialect,
        host: draft.host,
        port: draft.port,
        user: draft.user,
        // A blank password normally falls back to the stored secret so editing
        // a connection can be tested without re-typing it. But when the user
        // explicitly asked to clear the password, test with an empty one —
        // otherwise the probe would succeed with a credential that is about
        // to be removed.
        ...existing?.secretName === void 0 || draft.clearPassword === true ? {} : { secretName: existing.secretName },
        hasPassword: false,
        database: draft.database,
        redisDb: draft.redisDb,
        params: draft.params,
        readOnly: draft.readOnly,
        createdAt: existing?.createdAt ?? (/* @__PURE__ */ new Date()).toISOString()
      };
      const password = await this.passwordFor(connection, draft.password);
      const bridge = await this.ensureBridge();
      const settings = this.config.settings();
      const server = await bridge.request(
        "connect",
        {
          connId: probeId,
          url: this.buildUrl(connection, driver),
          driverClass: driver.driverClass,
          dialect: driver.dialect,
          user: connection.user,
          password,
          jars: driver.jars.map((jar) => jar.file),
          readOnly: true,
          properties: this.propertiesFor(connection, driver)
        },
        (settings.connectTimeoutSec + 15) * 1e3
      );
      await bridge.request("disconnect", { connId: probeId }, 15e3).catch(() => void 0);
      const note = fileDatabaseNote(driver.dialect, connection.database, existsSync8(connection.database));
      return { ok: true, server, latencyMs: Date.now() - started, ...note === null ? {} : { note } };
    } catch (error) {
      if (this.bridge !== void 0 && driver !== void 0) {
        await this.bridge.request("disconnect", { connId: probeId }, 1e4).catch(() => void 0);
      }
      return { ok: false, latencyMs: Date.now() - started, message: errorMessage(error) };
    }
  }
  async connect(connId) {
    const connection = this.requireConnection(connId);
    const driver = this.drivers.resolveDriver(connection.driver, connection.customDriverId);
    await this.drivers.ensureLocalJars?.(driver);
    this.drivers.assertJarsPresent(driver);
    const epoch = (this.connectEpoch.get(connId) ?? 0) + 1;
    this.connectEpoch.set(connId, epoch);
    const bridge = await this.ensureBridge();
    const settings = this.config.settings();
    const password = await this.passwordFor(connection);
    try {
      const server = await bridge.request(
        "connect",
        {
          connId,
          url: this.buildUrl(connection, driver),
          driverClass: driver.driverClass,
          dialect: driver.dialect,
          user: connection.user,
          password,
          jars: driver.jars.map((jar) => jar.file),
          readOnly: connection.readOnly,
          properties: this.propertiesFor(connection, driver)
        },
        (settings.connectTimeoutSec + 15) * 1e3
      );
      if (this.connectEpoch.get(connId) !== epoch) {
        throw new DbError("not-connected", "连接已断开");
      }
      this.connected.set(connId, { driver, server });
      this.config.touchConnection(connId);
      return server;
    } catch (error) {
      if (error instanceof DbError && error.code === "bridge") this.connected.clear();
      else this.connected.delete(connId);
      throw error instanceof DbError ? error : new DbError("connect-failed", `连接失败：${errorMessage(error)}`);
    }
  }
  async disconnect(connId) {
    this.connectEpoch.set(connId, (this.connectEpoch.get(connId) ?? 0) + 1);
    this.connected.delete(connId);
    if (this.bridge === void 0) return;
    await this.bridge.request("disconnect", { connId }, 15e3).catch(() => void 0);
  }
  requireConnected(connId) {
    const state = this.connected.get(connId);
    if (state === void 0) throw new DbError("not-connected", "连接尚未打开", "请先连接数据库。");
    return state;
  }
  async schemas(connId, filter = "") {
    this.requireConnected(connId);
    const bridge = await this.ensureBridge();
    const reply2 = await bridge.request("schemas", { connId, filter }, 6e4);
    const list = Array.isArray(reply2.schemas) ? reply2.schemas : [];
    return list.sort((a, b) => Number(Boolean(a.system)) - Number(Boolean(b.system)) || a.name.localeCompare(b.name));
  }
  async objects(connId, schema) {
    this.requireConnected(connId);
    const bridge = await this.ensureBridge();
    const reply2 = await bridge.request("objects", { connId, schema }, 6e4);
    const list = Array.isArray(reply2.objects) ? reply2.objects : [];
    return list.sort((a, b) => a.name.localeCompare(b.name));
  }
  async setSchema(connId, schema) {
    this.requireConnected(connId);
    const bridge = await this.ensureBridge();
    await bridge.request("setSchema", { connId, schema }, 3e4);
  }
  async describe(connId, schema, table, kind = "table") {
    this.requireConnected(connId);
    if (kind !== "table" && kind !== "view") {
      return { schema, table, kind, columns: [], indexes: [] };
    }
    const bridge = await this.ensureBridge();
    const reply2 = await bridge.request(
      "columns",
      { connId, schema, table },
      6e4
    );
    const comment = typeof reply2.comment === "string" && reply2.comment.trim() !== "" ? reply2.comment.trim() : void 0;
    return {
      schema,
      table,
      kind,
      ...comment === void 0 ? {} : { comment },
      columns: Array.isArray(reply2.columns) ? reply2.columns : [],
      indexes: Array.isArray(reply2.indexes) ? reply2.indexes : []
    };
  }
  /**
   * DDL of a database object. Tables and views fall back to a reconstruction
   * from the described structure when the server cannot provide one; routines,
   * sequences and triggers must come from the server (there is nothing to
   * reconstruct from).
   */
  async ddl(connId, dialect, schema, table, kind = "table") {
    this.requireConnected(connId);
    const supported = ["table", "view", "procedure", "function", "sequence", "trigger"];
    if (!supported.includes(kind)) {
      throw new DbError("unsupported", `不支持查看${objectKindName(kind)}的 DDL`);
    }
    const qualified = qualifies(quoteIdent(dialect, schema), quoteIdent(dialect, table));
    const warnings = [];
    try {
      if (dialect === "mysql") {
        const statement = kind === "view" ? `SHOW CREATE VIEW ${qualified}` : kind === "procedure" ? `SHOW CREATE PROCEDURE ${qualified}` : kind === "function" ? `SHOW CREATE FUNCTION ${qualified}` : kind === "trigger" ? `SHOW CREATE TRIGGER ${qualified}` : kind === "sequence" ? `SHOW CREATE SEQUENCE ${qualified}` : `SHOW CREATE TABLE ${qualified}`;
        const result = await this.query(connId, statement, { maxRows: 1 });
        const row = result.rows[0];
        const definitionColumns = [
          "create table",
          "create view",
          "create procedure",
          "create function",
          "create trigger",
          "create sequence",
          "sql original statement"
        ];
        const columns = Array.isArray(result.columns) ? result.columns : [];
        const nameIndex = columns.findIndex(
          (column) => definitionColumns.includes(String(column?.name ?? "").trim().toLowerCase())
        );
        let raw = nameIndex >= 0 && typeof row?.[nameIndex] === "string" ? row[nameIndex] : "";
        if (raw === "" && Array.isArray(row)) {
          for (const cell of row) {
            if (typeof cell === "string" && /\bcreate\b/iu.test(cell) && cell.length > raw.length) raw = cell;
          }
        }
        const ddl = trimDdlText(raw);
        if (ddl.trim() !== "") return { schema, table, kind, ddl, source: "server", warnings };
        warnings.push("服务器没有返回 DDL 文本");
      } else if (dialect === "sqlite" && (kind === "table" || kind === "view" || kind === "trigger")) {
        const statement = `SELECT sql FROM sqlite_master WHERE type = ${quoteLiteral(kind)} AND name = ${quoteLiteral(table)}`;
        const ddl = await this.firstCell(connId, statement);
        if (ddl.trim() !== "") return { schema, table, kind, ddl, source: "server", warnings };
        warnings.push("sqlite_master 没有返回定义");
      } else if (dialect === "mssql" && (kind === "view" || kind === "procedure" || kind === "function" || kind === "trigger")) {
        const statement = `SELECT OBJECT_DEFINITION(OBJECT_ID(${quoteLiteral(qualified)})) AS ddl`;
        const ddl = await this.firstCell(connId, statement);
        if (ddl.trim() !== "") return { schema, table, kind, ddl, source: "server", warnings };
        warnings.push("OBJECT_DEFINITION 没有返回内容（可能没有查看定义的权限）");
      } else if (dialect === "postgres" && kind === "sequence") {
        const statement = `SELECT 'CREATE SEQUENCE ' || quote_ident(schemaname) || '.' || quote_ident(sequencename) || ' START WITH ' || start_value || ' INCREMENT BY ' || increment_by FROM pg_sequences WHERE schemaname = ${quoteLiteral(schema)} AND sequencename = ${quoteLiteral(table)}`;
        const ddl = await this.firstCell(connId, statement);
        if (ddl.trim() !== "") return { schema, table, kind, ddl, source: "server", warnings };
        warnings.push("pg_sequences 没有返回内容");
      } else if (dialect === "mssql" && kind === "sequence") {
        const statement = `SELECT 'CREATE SEQUENCE [' + SCHEMA_NAME(schema_id) + '].[' + name + '] START WITH ' + CAST(start_value AS varchar(40)) + ' INCREMENT BY ' + CAST(increment AS varchar(40)) FROM sys.sequences WHERE SCHEMA_NAME(schema_id) = ${quoteLiteral(schema)} AND name = ${quoteLiteral(table)}`;
        const ddl = await this.firstCell(connId, statement);
        if (ddl.trim() !== "") return { schema, table, kind, ddl, source: "server", warnings };
        warnings.push("sys.sequences 没有返回内容");
      } else if (dialect === "postgres" && kind === "trigger") {
        const statement = `SELECT pg_get_triggerdef(t.oid) AS ddl FROM pg_trigger t JOIN pg_class c ON c.oid = t.tgrelid JOIN pg_namespace n ON n.oid = c.relnamespace WHERE t.tgname = ${quoteLiteral(table)} AND n.nspname = ${quoteLiteral(schema)} LIMIT 1`;
        const ddl = await this.firstCell(connId, statement);
        if (ddl.trim() !== "") return { schema, table, kind, ddl, source: "server", warnings };
        warnings.push("pg_get_triggerdef 没有返回内容");
      } else if (dialect === "postgres" && kind === "view") {
        const statement = `SELECT pg_get_viewdef(to_regclass(${quoteLiteral(qualified)}) , true) AS ddl`;
        const ddl = await this.firstCell(connId, statement);
        if (ddl.trim() !== "") return { schema, table, kind, ddl, source: "server", warnings };
        warnings.push("pg_get_viewdef 没有返回内容");
      } else if (dialect === "oracle" || dialect === "oceanbase-oracle" || dialect === "dameng") {
        const objectType = kind.toUpperCase();
        const statement = `SELECT DBMS_METADATA.GET_DDL(${quoteLiteral(objectType)}, ${quoteLiteral(table)}, ${quoteLiteral(schema)}) AS DDL FROM DUAL`;
        const ddl = await this.firstCell(connId, statement);
        if (ddl.trim() !== "") {
          const withComments = await this.withComments(connId, dialect, schema, table, kind, ddl);
          return { schema, table, kind, ddl: withComments, source: "server", warnings };
        }
        warnings.push("DBMS_METADATA.GET_DDL 没有返回内容");
      }
    } catch (error) {
      warnings.push(`服务器取不到 DDL：${errorMessage(error)}`);
    }
    if (kind !== "table" && kind !== "view") {
      throw new DbError(
        "unsupported",
        `服务器没有返回${objectKindName(kind)}的定义`,
        warnings.length > 0 ? warnings.join("；") : "可在 SQL 控制台查看定义。"
      );
    }
    const description = await this.describe(connId, schema, table, kind);
    if (dialect === "postgres" && kind === "table") {
      warnings.push("PostgreSQL 没有内置的建表语句查询，这张表是按结构重建的");
    }
    if (dialect === "mssql" && kind === "table") {
      warnings.push("SQL Server 没有内置的取建表语句的方法，这张表是按结构重建的");
    }
    return { schema, table, kind, ddl: generateDdl(dialect, description), source: "generated", warnings };
  }
  /**
   * Runs a one-row query and returns the first cell when it is a string.
   * Server DDL is shown verbatim, so blank lines around it are dropped here.
   */
  async firstCell(connId, statement) {
    const result = await this.query(connId, statement, { maxRows: 1 });
    const cell = result.rows[0]?.[0];
    return typeof cell === "string" ? trimDdlText(cell) : "";
  }
  /**
   * DM and Oracle keep table and column comments in the data dictionary, not in
   * the text DBMS_METADATA returns, so the structure panel shows comments while
   * the DDL right below it does not. Append the COMMENT ON statements behind
   * that panel, so the definition the dialog shows is the one that rebuilds the
   * table as it stands.
   */
  async withComments(connId, dialect, schema, table, kind, ddl) {
    if (kind !== "table" || /\bCOMMENT\s+ON\b/i.test(ddl)) return ddl;
    let description;
    try {
      description = await this.describe(connId, schema, table, kind);
    } catch {
      return ddl;
    }
    const name = qualifies(quoteIdent(dialect, schema), quoteIdent(dialect, table));
    const lines = [];
    const comment = description.comment?.trim() ?? "";
    if (comment !== "") lines.push(`COMMENT ON TABLE ${name} IS ${quoteLiteral(comment, dialect)};`);
    for (const column of description.columns) {
      const columnComment = column.comment?.trim() ?? "";
      if (columnComment === "") continue;
      lines.push(`COMMENT ON COLUMN ${name}.${quoteIdent(dialect, column.name)} IS ${quoteLiteral(columnComment, dialect)};`);
    }
    if (lines.length === 0) return ddl;
    return `${ddl}

${lines.join("\n")}`;
  }
  /** Fetch the execution plan (EXPLAIN) of a statement without running it. */
  async explain(connId, statement, options = {}) {
    const connection = this.requireConnection(connId);
    if (connection.dialect === "redis") {
      throw new DbError("unsupported", "Redis 连接没有执行计划");
    }
    this.requireConnected(connId);
    const sql = statement.trim();
    if (sql === "") throw new DbError("invalid", "SQL 不能为空");
    const queryOptions = { maxRows: 500, ...options };
    const statements = [];
    if (connection.dialect === "mssql") {
      const statements2 = ["SET SHOWPLAN_ALL ON"];
      const warnings = [];
      await this.query(connId, "SET SHOWPLAN_ALL ON", { ...queryOptions, allowWrite: true });
      try {
        statements2.push(sql);
        const plan2 = await this.query(connId, sql, { ...queryOptions, allowWrite: true });
        return { dialect: connection.dialect, statements: statements2, plan: plan2, warnings };
      } finally {
        statements2.push("SET SHOWPLAN_ALL OFF");
        try {
          await this.query(connId, "SET SHOWPLAN_ALL OFF", { ...queryOptions, allowWrite: true });
        } catch (error) {
          warnings.push(`恢复执行计划开关失败：${errorMessage(error)}`);
        }
      }
    }
    if (connection.dialect === "oracle" || connection.dialect === "oceanbase-oracle") {
      const explain2 = `EXPLAIN PLAN FOR ${sql}`;
      statements.push(explain2);
      await this.query(connId, explain2, { ...queryOptions, allowWrite: true });
      try {
        const display = "SELECT * FROM TABLE(DBMS_XPLAN.DISPLAY(NULL, NULL, 'BASIC'))";
        statements.push(display);
        const plan2 = await this.query(connId, display, queryOptions);
        return { dialect: connection.dialect, statements, plan: plan2, warnings: [] };
      } catch (displayError) {
        return {
          dialect: connection.dialect,
          statements,
          warnings: [`DBMS_XPLAN 不可用：${errorMessage(displayError)}`]
        };
      }
    }
    if (connection.dialect === "dameng") {
      const explain2 = `EXPLAIN ${sql}`;
      statements.push(explain2);
      const bridge = await this.ensureBridge();
      const plan2 = await bridge.request("explain", { connId, sql }, 6e4);
      return { dialect: connection.dialect, statements, plan: plan2, warnings: [] };
    }
    if (connection.dialect === "sqlite") {
      const explain2 = `EXPLAIN QUERY PLAN ${sql}`;
      statements.push(explain2);
      const plan2 = await this.query(connId, explain2, queryOptions);
      return { dialect: connection.dialect, statements, plan: plan2, warnings: [] };
    }
    const explain = `EXPLAIN ${sql}`;
    statements.push(explain);
    const plan = await this.query(connId, explain, queryOptions);
    return { dialect: connection.dialect, statements, plan, warnings: [] };
  }
  /**
   * Explicit transaction control. Switches the JDBC connection out of
   * auto-commit instead of posting SQL text, because Oracle has no `BEGIN`
   * statement (only a PL/SQL block opener).
   */
  async transaction(connId, action) {
    this.requireConnected(connId);
    const bridge = await this.ensureBridge();
    await bridge.request("tx", { connId, action }, 3e4);
  }
  async query(connId, sql, options = {}) {
    this.requireConnected(connId);
    const connection = this.requireConnection(connId);
    const dialect = sqlDialectOf(connection.dialect);
    const statement = sql.trim();
    if (statement === "") throw new DbError("invalid", "SQL 不能为空");
    if (options.allowWrite !== true && !isReadOnlySql(statement, dialect)) {
      throw new DbError("read-only", "该操作只允许只读语句（SELECT/SHOW/DESCRIBE/EXPLAIN 等）", "请打开连接或先在面板中确认执行。");
    }
    const bridge = await this.ensureBridge();
    const settings = this.config.settings();
    const maxRows = Math.min(Math.max(Math.trunc(options.maxRows ?? settings.maxRows) || settings.maxRows, 1), 5e3);
    const timeoutSec = Math.min(Math.max(Math.trunc(options.timeoutSec ?? settings.queryTimeoutSec) || settings.queryTimeoutSec, 1), 600);
    const stmtKey = options.stmtKey !== void 0 && options.stmtKey !== "" ? options.stmtKey.slice(0, 64) : `stmt-${randomBytes2(6).toString("hex")}`;
    try {
      const reply2 = await bridge.request(
        "query",
        { connId, sql: statement, maxRows, timeoutSec, stmtKey, schema: options.schema ?? "" },
        (timeoutSec + 10) * 1e3
      );
      return {
        columns: Array.isArray(reply2.columns) ? reply2.columns : [],
        rows: Array.isArray(reply2.rows) ? reply2.rows : [],
        rowCount: parseNumber(reply2.rowCount, 0),
        truncated: reply2.truncated === true,
        ...typeof reply2.updateCount === "number" ? { updateCount: reply2.updateCount } : {},
        elapsedMs: parseNumber(reply2.elapsedMs, 0),
        warnings: Array.isArray(reply2.warnings) ? reply2.warnings.filter((warning) => typeof warning === "string") : [],
        sql: typeof reply2.sql === "string" ? reply2.sql : statement,
        stmtKey
      };
    } catch (error) {
      if (error instanceof DbError && error.code === "timeout") {
        await this.cancel(stmtKey).catch(() => void 0);
      }
      if (error instanceof DbError && error.code === "bridge") this.connected.clear();
      throw error;
    }
  }
  /**
   * Full text of a cell whose result only carried its first 16 KB. Results stay
   * small that way, and the bridge keeps the cut part for the "full value"
   * dialog instead of re-running the statement — a sorted or filtered grid no
   * longer has a stable row to re-read. Returns null once it is gone.
   */
  async cellText(column, text2) {
    if (text2 === "") return null;
    const shown = text2.slice(0, 16448);
    const bridge = await this.ensureBridge();
    const reply2 = await bridge.request("cell", { column, text: shown }, 3e4);
    return typeof reply2.text === "string" ? reply2.text : null;
  }
  async cancel(stmtKey) {
    if (this.bridge === void 0) return false;
    const reply2 = await this.bridge.request("cancel", { stmtKey }, 15e3);
    return reply2.cancelled === true;
  }
  async ping() {
    const bridge = await this.ensureBridge();
    return bridge.request("ping", {}, 15e3);
  }
  async dispose() {
    this.connected.clear();
    if (this.bridge === void 0) return;
    const bridge = this.bridge;
    this.bridge = void 0;
    bridge.dispose();
  }
};

// src/host/structure.ts
import { existsSync as existsSync10, readFileSync as readFileSync6, renameSync as renameSync5, writeFileSync as writeFileSync5 } from "node:fs";
import { dirname as dirname6, join as join8 } from "node:path";

// src/host/descriptioncache.ts
import { appendFileSync, existsSync as existsSync9, mkdirSync as mkdirSync7, readFileSync as readFileSync5, renameSync as renameSync4, rmSync as rmSync2, writeFileSync as writeFileSync4 } from "node:fs";
import { join as join7 } from "node:path";
var ENTRY_PREFIX = "d";
function cacheKey(schema, table) {
  return `${schema.length}:${schema}:${table}`;
}
var DESCRIPTION_COMPACT_LINES = 2e3;
var FLUSH_DELAY_MS = 300;
function errorText2(error) {
  return error instanceof Error ? error.message : String(error);
}
var DescriptionCache = class {
  constructor(dir, log2) {
    this.dir = dir;
    this.log = log2;
  }
  dir;
  log;
  entries = /* @__PURE__ */ new Map();
  pending = /* @__PURE__ */ new Map();
  appended = /* @__PURE__ */ new Map();
  timer;
  file(connectionId) {
    return join7(this.dir, `${connectionId}.ndjson`);
  }
  ensure(connectionId) {
    const existing = this.entries.get(connectionId);
    if (existing !== void 0) return existing;
    const map = /* @__PURE__ */ new Map();
    const file = this.file(connectionId);
    if (existsSync9(file)) {
      let skipped = 0;
      let raw = "";
      try {
        raw = readFileSync5(file, "utf8");
      } catch (error) {
        this.log(`描述缓存读取失败，忽略：${errorText2(error)}`);
      }
      for (const line of raw.split("\n")) {
        if (line.trim() === "") continue;
        try {
          const record = JSON.parse(line);
          if (typeof record.s !== "string" || typeof record.t !== "string") {
            skipped += 1;
            continue;
          }
          const key = cacheKey(record.s, record.t);
          if (record.del === true) map.delete(key);
          else if (record.d !== null && typeof record.d === "object") map.set(key, record.d);
        } catch {
          skipped += 1;
        }
      }
      if (skipped > 0) this.log(`描述缓存有 ${skipped} 行无法解析，已跳过`);
    }
    this.entries.set(connectionId, map);
    return map;
  }
  get(connectionId, schema, table) {
    const description = this.ensure(connectionId).get(cacheKey(schema, table));
    return description === void 0 ? void 0 : JSON.parse(JSON.stringify(description));
  }
  has(connectionId, schema, table) {
    return this.ensure(connectionId).has(cacheKey(schema, table));
  }
  /** Store a description and append it to the log (the timestamp drives refreshes). */
  put(connectionId, schema, table, description) {
    const entry = { ...description, describedAt: (/* @__PURE__ */ new Date()).toISOString() };
    this.ensure(connectionId).set(cacheKey(schema, table), entry);
    this.append(connectionId, JSON.stringify({ s: schema, t: table, [ENTRY_PREFIX]: entry }));
  }
  /**
   * Bulk import from the old single-file cache; writes a compact log at once.
   *
   * TODO(0.5.0): 只服务于旧版缓存迁移，发布 0.5.0 时随 StructureStore.migrateDescriptions 一起删除。
   */
  import(connectionId, descriptions) {
    const map = this.ensure(connectionId);
    for (const description of Object.values(descriptions)) {
      if (description.table === "") continue;
      map.set(cacheKey(description.schema, description.table), description);
    }
    return this.rewrite(connectionId);
  }
  /** Drop descriptions of schemas the server no longer reports. */
  pruneSchemas(connectionId, schemas) {
    const keep = new Set(schemas);
    this.prune(connectionId, (_key, description) => keep.has(description.schema));
  }
  /** Drop descriptions of objects that disappeared from one schema's object list; keys are table names. */
  pruneObjects(connectionId, schema, keys) {
    this.prune(connectionId, (_key, description) => description.schema !== schema || keys.has(description.table));
  }
  prune(connectionId, keep) {
    const map = this.ensure(connectionId);
    for (const [key, description] of [...map]) {
      if (keep(key, description)) continue;
      map.delete(key);
      this.append(connectionId, JSON.stringify({ s: description.schema, t: description.table, del: true }));
      this.compactIfNeeded(connectionId);
    }
  }
  clear(connectionId) {
    this.entries.delete(connectionId);
    this.pending.delete(connectionId);
    this.appended.delete(connectionId);
    try {
      rmSync2(this.file(connectionId), { force: true });
    } catch (error) {
      this.log(`描述缓存删除失败：${errorText2(error)}`);
    }
  }
  /** Append buffered lines. Called by the debounce timer and by StructureStore.flush(). */
  flush() {
    for (const [connectionId, lines] of [...this.pending]) {
      if (lines.length === 0) {
        this.pending.delete(connectionId);
        continue;
      }
      try {
        mkdirSync7(this.dir, { recursive: true });
        appendFileSync(this.file(connectionId), `${lines.join("\n")}
`, { encoding: "utf8", mode: 384 });
        this.pending.delete(connectionId);
      } catch (error) {
        this.log(`描述缓存写入失败：${errorText2(error)}`);
      }
      this.compactIfNeeded(connectionId);
    }
  }
  append(connectionId, line) {
    const lines = this.pending.get(connectionId);
    if (lines === void 0) this.pending.set(connectionId, [line]);
    else lines.push(line);
    this.appended.set(connectionId, (this.appended.get(connectionId) ?? 0) + 1);
    if (this.timer !== void 0) return;
    this.timer = setTimeout(() => {
      this.timer = void 0;
      this.flush();
    }, FLUSH_DELAY_MS);
    this.timer.unref?.();
  }
  compactIfNeeded(connectionId) {
    const live = this.entries.get(connectionId)?.size ?? 0;
    const appended = this.appended.get(connectionId) ?? 0;
    if (appended < Math.max(DESCRIPTION_COMPACT_LINES, live * 2)) return;
    this.rewrite(connectionId);
  }
  /** Rewrite the log with one line per live entry. Returns true once on disk. */
  rewrite(connectionId) {
    const map = this.entries.get(connectionId) ?? /* @__PURE__ */ new Map();
    const lines = [];
    for (const description of map.values()) {
      lines.push(JSON.stringify({ s: description.schema, t: description.table, [ENTRY_PREFIX]: description }));
    }
    try {
      mkdirSync7(this.dir, { recursive: true });
      const temp = `${this.file(connectionId)}.tmp-${process.pid}`;
      writeFileSync4(temp, lines.length === 0 ? "" : `${lines.join("\n")}
`, { encoding: "utf8", mode: 384 });
      renameSync4(temp, this.file(connectionId));
      this.pending.delete(connectionId);
      this.appended.set(connectionId, 0);
      return true;
    } catch (error) {
      this.log(`描述缓存整理失败：${errorText2(error)}`);
      return false;
    }
  }
};

// src/host/structure.ts
var MAX_CACHED_KEYS = 2e3;
function normalizeKind(value) {
  switch (value) {
    case "table":
    case "view":
    case "procedure":
    case "function":
    case "sequence":
    case "trigger":
    case "other":
      return value;
    default:
      return "other";
  }
}
function normalizeSchemas(value) {
  if (!Array.isArray(value)) return [];
  const out = [];
  for (const entry of value) {
    if (entry === null || typeof entry !== "object") continue;
    const record = entry;
    const name = typeof record.name === "string" ? record.name : "";
    if (name === "") continue;
    out.push({ name, system: record.system === true ? true : void 0 });
  }
  return out;
}
function normalizeObjects(value) {
  const out = /* @__PURE__ */ Object.create(null);
  if (value === null || typeof value !== "object" || Array.isArray(value)) return out;
  for (const [schema, list] of Object.entries(value)) {
    if (!Array.isArray(list)) continue;
    const objects = [];
    for (const entry of list) {
      if (entry === null || typeof entry !== "object") continue;
      const record = entry;
      const name = typeof record.name === "string" ? record.name : "";
      if (name === "") continue;
      objects.push({
        name,
        kind: normalizeKind(record.kind),
        comment: typeof record.comment === "string" && record.comment !== "" ? record.comment : void 0
      });
    }
    out[schema] = objects;
  }
  return out;
}
function normalizeColumns(value) {
  if (!Array.isArray(value)) return [];
  const out = [];
  for (const entry of value) {
    if (entry === null || typeof entry !== "object") continue;
    const record = entry;
    const name = typeof record.name === "string" ? record.name : "";
    if (name === "") continue;
    out.push({
      name,
      typeName: typeof record.typeName === "string" ? record.typeName : "",
      nullable: record.nullable !== false,
      defaultValue: typeof record.defaultValue === "string" ? record.defaultValue : void 0,
      comment: typeof record.comment === "string" && record.comment !== "" ? record.comment : void 0,
      primaryKey: record.primaryKey === true ? true : void 0
    });
  }
  return out;
}
function normalizeIndexes(value) {
  if (!Array.isArray(value)) return [];
  const out = [];
  for (const entry of value) {
    if (entry === null || typeof entry !== "object") continue;
    const record = entry;
    const name = typeof record.name === "string" ? record.name : "";
    if (name === "") continue;
    out.push({
      name,
      columns: Array.isArray(record.columns) ? record.columns.filter((item) => typeof item === "string") : [],
      unique: record.unique === true ? true : void 0,
      primary: record.primary === true ? true : void 0
    });
  }
  return out;
}
function normalizeDescriptions(value) {
  const out = {};
  if (value === null || typeof value !== "object" || Array.isArray(value)) return out;
  for (const [key, entry] of Object.entries(value)) {
    if (entry === null || typeof entry !== "object") continue;
    const record = entry;
    const dot = key.lastIndexOf(".");
    const schema = dot > 0 ? key.slice(0, dot) : "";
    const table = dot > 0 ? key.slice(dot + 1) : key;
    out[key] = {
      schema: typeof record.schema === "string" ? record.schema : schema,
      table: typeof record.table === "string" ? record.table : table,
      kind: normalizeKind(record.kind),
      columns: normalizeColumns(record.columns),
      indexes: normalizeIndexes(record.indexes),
      ...typeof record.describedAt === "string" ? { describedAt: record.describedAt } : {}
    };
  }
  return out;
}
function normalizeRedisKeys(value) {
  if (!Array.isArray(value)) return [];
  const out = [];
  for (const entry of value) {
    if (entry === null || typeof entry !== "object") continue;
    const record = entry;
    const key = typeof record.key === "string" ? record.key : "";
    if (key === "") continue;
    out.push({
      key,
      type: typeof record.type === "string" ? record.type : "string",
      ttl: typeof record.ttl === "number" ? record.ttl : -1,
      size: typeof record.size === "number" ? record.size : void 0
    });
  }
  return out;
}
function normalizeRedis(value) {
  if (value === null || typeof value !== "object" || Array.isArray(value)) return void 0;
  const record = value;
  const databases = typeof record.databases === "number" && record.databases > 0 ? Math.trunc(record.databases) : 16;
  const dbs = {};
  if (record.dbs !== null && typeof record.dbs === "object" && !Array.isArray(record.dbs)) {
    for (const [db, entry] of Object.entries(record.dbs)) {
      if (entry === null || typeof entry !== "object") continue;
      const entryRecord = entry;
      dbs[db] = {
        keys: normalizeRedisKeys(entryRecord.keys),
        cursor: typeof entryRecord.cursor === "string" ? entryRecord.cursor : "0",
        fetchedAt: typeof entryRecord.fetchedAt === "string" ? entryRecord.fetchedAt : (/* @__PURE__ */ new Date(0)).toISOString()
      };
    }
  }
  return { databases, dbs };
}
var StructureStore = class {
  constructor(file, log2) {
    this.file = file;
    this.log = log2;
    this.descriptions = new DescriptionCache(join8(dirname6(file), "descriptions"), log2);
    this.load();
  }
  file;
  log;
  data = {};
  timer;
  dirty = false;
  /** Last JSON handed out by snapshotJson(), dropped whenever the data changes. */
  serialized;
  /** Descriptions grow large, so they live in per-connection append logs. */
  descriptions;
  load() {
    if (!existsSync10(this.file)) return;
    try {
      const raw = JSON.parse(readFileSync6(this.file, "utf8"));
      const next = {};
      for (const [connectionId, value] of Object.entries(raw)) {
        if (value === null || typeof value !== "object") continue;
        const record = value;
        const redis = normalizeRedis(record.redis);
        next[connectionId] = {
          fetchedAt: typeof record.fetchedAt === "string" ? record.fetchedAt : (/* @__PURE__ */ new Date(0)).toISOString(),
          schemas: normalizeSchemas(record.schemas),
          objects: normalizeObjects(record.objects),
          // TODO(0.5.0): 旧版缓存文件里的 descriptions 随迁移逻辑一起删除。
          descriptions: normalizeDescriptions(record.descriptions),
          ...redis === void 0 ? {} : { redis }
        };
      }
      this.migrateDescriptions(next);
      this.data = next;
    } catch (error) {
      this.log(`结构缓存读取失败，忽略：${error instanceof Error ? error.message : String(error)}`);
    }
  }
  /**
   * Older versions kept descriptions inside structure.json (tens of MB). Move
   * them into the per-connection logs once, then persist the slim tree file.
   *
   * TODO(0.5.0): 发布 0.5.0 时删除本方法及其调用，连同 DescriptionCache.import、
   * CachedStructure.descriptions 字段与 normalizeDescriptions，只保留「树文件 + 追加日志」一种格式。
   */
  migrateDescriptions(data) {
    let migrated = false;
    for (const [connectionId, entry] of Object.entries(data)) {
      const descriptions = entry.descriptions;
      if (descriptions === void 0 || Object.keys(descriptions).length === 0) continue;
      if (!this.descriptions.import(connectionId, descriptions)) continue;
      entry.descriptions = {};
      migrated = true;
    }
    if (migrated) this.schedule();
  }
  snapshot() {
    return JSON.parse(this.snapshotJson());
  }
  /**
   * The snapshot as JSON, reused until the cached structure changes: the tree
   * endpoint only serializes, so it does not need its own deep copy first.
   * Descriptions are not shipped here; they are fetched per table (and the host
   * keeps them warm in their own logs), so the payload stays small.
   */
  snapshotJson() {
    if (this.serialized === void 0) this.serialized = JSON.stringify(this.treeSnapshot());
    return this.serialized;
  }
  treeSnapshot() {
    const tree = {};
    for (const [connectionId, entry] of Object.entries(this.data)) {
      tree[connectionId] = {
        fetchedAt: entry.fetchedAt,
        schemas: entry.schemas,
        objects: entry.objects,
        // A failed legacy-description migration leaves the old payload in
        // memory so a later start can retry it. Keep writing it back to disk
        // until that retry succeeds (migrateDescriptions empties it then);
        // otherwise the next flush silently destroys the only remaining copy.
        ...entry.descriptions === void 0 || Object.keys(entry.descriptions).length === 0 ? {} : { descriptions: entry.descriptions },
        ...entry.redis === void 0 ? {} : { redis: entry.redis }
      };
    }
    return tree;
  }
  get(connectionId) {
    const entry = this.data[connectionId];
    return entry === void 0 ? void 0 : JSON.parse(JSON.stringify(entry));
  }
  /** When the entry was last refreshed, without cloning its (possibly large) payload. */
  fetchedAt(connectionId) {
    return this.data[connectionId]?.fetchedAt;
  }
  /** Cached `CONFIG GET databases` value, without cloning the whole entry. */
  redisDatabases(connectionId) {
    return this.data[connectionId]?.redis?.databases;
  }
  putSchemas(connectionId, schemas) {
    const previous = this.data[connectionId];
    const objects = /* @__PURE__ */ Object.create(null);
    for (const schema of schemas) {
      const kept = previous?.objects[schema.name];
      if (kept !== void 0) objects[schema.name] = kept;
    }
    this.descriptions.pruneSchemas(connectionId, schemas.map((schema) => schema.name));
    this.data[connectionId] = {
      fetchedAt: (/* @__PURE__ */ new Date()).toISOString(),
      schemas,
      objects,
      descriptions: {},
      ...previous?.redis === void 0 ? {} : { redis: previous.redis }
    };
    this.schedule();
  }
  putObjects(connectionId, schema, objects) {
    const previous = this.data[connectionId] ?? {
      fetchedAt: (/* @__PURE__ */ new Date()).toISOString(),
      schemas: [],
      objects: /* @__PURE__ */ Object.create(null),
      descriptions: {}
    };
    const listed = new Set(objects.map((object) => object.name));
    this.descriptions.pruneObjects(connectionId, schema, listed);
    previous.objects[schema] = objects;
    previous.fetchedAt = (/* @__PURE__ */ new Date()).toISOString();
    this.data[connectionId] = previous;
    this.schedule();
  }
  /** The description cache is keyed by the schema/table pair; relations only. */
  putDescription(connectionId, schema, table, description) {
    this.descriptions.put(connectionId, schema, table, description);
    const entry = this.data[connectionId] ?? {
      fetchedAt: (/* @__PURE__ */ new Date()).toISOString(),
      schemas: [],
      objects: /* @__PURE__ */ Object.create(null),
      descriptions: {}
    };
    entry.fetchedAt = (/* @__PURE__ */ new Date()).toISOString();
    this.data[connectionId] = entry;
    this.schedule();
  }
  getDescription(connectionId, schema, table) {
    return this.descriptions.get(connectionId, schema, table);
  }
  /** Whether a description is cached, without cloning it (the prefetcher asks this). */
  hasDescription(connectionId, schema, table) {
    return this.descriptions.has(connectionId, schema, table);
  }
  /**
   * Whether an object is still present in the cached tree. A background prefetch
   * read can resolve after the schema/object was pruned (putSchemas/putObjects);
   * the writer must not resurrect a description for an object that no longer
   * exists in the tree.
   */
  hasObject(connectionId, schema, table) {
    return (this.data[connectionId]?.objects[schema] ?? []).some((object) => object.name === table);
  }
  redisEntry(connectionId) {
    const entry = this.data[connectionId] ?? {
      fetchedAt: (/* @__PURE__ */ new Date()).toISOString(),
      schemas: [],
      objects: /* @__PURE__ */ Object.create(null),
      descriptions: {}
    };
    if (entry.redis === void 0) entry.redis = { databases: 16, dbs: {} };
    return entry;
  }
  /** Cache the server's database count so the picker works offline too. */
  putRedisDatabases(connectionId, databases) {
    if (!Number.isFinite(databases) || databases <= 0) return;
    const entry = this.redisEntry(connectionId);
    entry.redis.databases = Math.trunc(databases);
    entry.fetchedAt = (/* @__PURE__ */ new Date()).toISOString();
    this.data[connectionId] = entry;
    this.schedule();
  }
  /**
   * Cache one page of a Redis database's keys. `replace` starts a fresh scan
   * (first page) and drops keys the server no longer has; later pages merge.
   */
  putRedisKeys(connectionId, db, keys, cursor, replace) {
    const entry = this.redisEntry(connectionId);
    const id = String(db);
    const previous = replace ? [] : entry.redis.dbs[id]?.keys ?? [];
    const merged = new Map(previous.map((key) => [key.key, key]));
    for (const key of keys) merged.set(key.key, key);
    const cached = [...merged.values()].slice(0, MAX_CACHED_KEYS);
    entry.redis.dbs[id] = {
      keys: cached,
      // A capped cache stops paging: there is no room to remember more keys.
      cursor: cached.length >= MAX_CACHED_KEYS ? "0" : cursor,
      fetchedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    entry.fetchedAt = (/* @__PURE__ */ new Date()).toISOString();
    this.data[connectionId] = entry;
    this.schedule();
  }
  clear(connectionId) {
    this.descriptions.clear(connectionId);
    if (this.data[connectionId] === void 0) return;
    delete this.data[connectionId];
    this.schedule();
  }
  /** Drop entries whose connection no longer exists in the config. */
  retain(connectionIds) {
    const allowed = new Set(connectionIds);
    let changed = false;
    for (const id of Object.keys(this.data)) {
      if (allowed.has(id)) continue;
      delete this.data[id];
      this.descriptions.clear(id);
      changed = true;
    }
    if (changed) this.schedule();
  }
  schedule() {
    this.serialized = void 0;
    this.dirty = true;
    if (this.timer !== void 0) return;
    this.timer = setTimeout(() => {
      this.timer = void 0;
      this.flush();
    }, 400);
    this.timer.unref?.();
  }
  flush() {
    this.descriptions.flush();
    if (!this.dirty) return;
    try {
      const temp = `${this.file}.tmp-${process.pid}`;
      writeFileSync5(temp, `${JSON.stringify(this.treeSnapshot())}
`, { encoding: "utf8", mode: 384 });
      renameSync5(temp, this.file);
      this.dirty = false;
    } catch (error) {
      this.log(`结构缓存写入失败：${error instanceof Error ? error.message : String(error)}`);
    }
  }
};

// src/host/tools.ts
function fail2(error) {
  const message = error instanceof DbError && error.detail !== void 0 ? `${error.message}（${error.detail}）` : errorMessage(error);
  throw new Error(message);
}
function text(args, name, required = true) {
  const value = args[name];
  if (value === void 0 || value === null) {
    if (required) throw new DbError("invalid", `缺少参数 ${name}`);
    return "";
  }
  if (typeof value !== "string") throw new DbError("invalid", `参数 ${name} 必须是字符串`);
  return value;
}
function maybeText(args, name) {
  const value = args[name];
  if (value === void 0 || value === null) return void 0;
  if (typeof value !== "string") throw new DbError("invalid", `参数 ${name} 必须是字符串`);
  return value;
}
function integer(args, name, fallback, min, max) {
  const value = args[name];
  if (value === void 0 || value === null) return fallback;
  if (typeof value !== "number" || !Number.isFinite(value)) throw new DbError("invalid", `参数 ${name} 必须是数字`);
  return Math.min(Math.max(Math.trunc(value), min), max);
}
function redisDbArg(args, fallback) {
  const value = args.db;
  if (value === void 0 || value === null) return fallback;
  if (typeof value !== "number" || !Number.isFinite(value)) throw new DbError("invalid", "参数 db 必须是数字");
  return Math.min(Math.max(Math.trunc(value), 0), 255);
}
function objectArg(args, name) {
  const value = args[name];
  if (value === void 0 || value === null) return void 0;
  if (typeof value !== "object" || Array.isArray(value)) throw new DbError("invalid", `参数 ${name} 必须是对象`);
  return value;
}
function jarRefOf(jar) {
  return {
    group: jar.group,
    artifact: jar.artifact,
    version: jar.version,
    ...jar.classifier === void 0 ? {} : { classifier: jar.classifier }
  };
}
function resolveConnection(config, reference) {
  const direct = config.connection(reference);
  if (direct !== void 0) return direct;
  const all = config.get().connections;
  const byName = all.find((connection) => connection.name === reference) ?? all.find((connection) => connection.name.toLowerCase() === reference.toLowerCase());
  if (byName === void 0) {
    throw new DbError(
      "not-found",
      `连接不存在：${reference}`,
      all.length === 0 ? "请先在 ZCode 的数据库面板新建连接" : `可用连接：${all.map((connection) => connection.name).join("、")}`
    );
  }
  return byName;
}
var SECRET_PARAM = /pass|secret|token|credential|key/i;
function maskConnection(connection) {
  const params = connection.params ?? {};
  const masked = /* @__PURE__ */ Object.create(null);
  let changed = false;
  for (const [key, value] of Object.entries(params)) {
    if (SECRET_PARAM.test(key)) {
      masked[key] = "***";
      changed = true;
    } else {
      masked[key] = value;
    }
  }
  return changed ? { ...connection, params: masked } : connection;
}
async function ensureSql(deps, connection) {
  if (!deps.sql.isConnected(connection.id)) await deps.sql.connect(connection.id);
  return deps.sql;
}
var JSON_OUTPUT = {
  schema: { type: "json" },
  // Compact JSON: agent results are read by a model, and pretty-printing roughly
  // doubles the tokens of every returned row.
  render: (_args, value) => [{ type: "text", text: JSON.stringify(value) }]
};
function tool(definition) {
  return {
    ...definition,
    output: JSON_OUTPUT,
    // Match the original tool wrapper: a synchronous validation failure must
    // reject the returned promise so callers always handle one failure shape.
    execute: async (args, ctx) => definition.execute(args, ctx)
  };
}
function createDatabaseTools(deps) {
  return [
    tool({
      name: "db_list_connections",
      description: 'List configured database connections (MySQL, Oracle, Dameng, OceanBase, Redis) with their id, dialect, read-only flag and driver availability. Agent tools accept either the id or the name as the "connection" argument. Call this first when the user asks about a database.',
      parameters: {
        type: "object",
        properties: {
          includeDrivers: { type: "boolean", description: "Include JDBC driver jar status (default true)." }
        },
        required: []
      },
      execute: (args) => {
        try {
          const snapshot = deps.config.snapshot();
          const includeDrivers = args.includeDrivers !== false;
          return {
            connections: snapshot.connections.map(maskConnection),
            settings: snapshot.settings,
            ...includeDrivers ? { drivers: deps.drivers.statuses() } : {}
          };
        } catch (error) {
          return fail2(error);
        }
      }
    }),
    tool({
      name: "db_create_connection",
      description: "Create and save a database connection (MySQL/MariaDB, Oracle, Dameng, OceanBase, Postgres, SQLite, SQL Server, Redis or a custom JDBC driver). The password goes to the plugin secret store, never to the config file. host/port are optional: the preset supplies the standard port, and SQLite only needs database (a file path).",
      parameters: {
        type: "object",
        properties: {
          name: { type: "string", description: "Display name, for example 演示 MySQL." },
          driver: {
            type: "string",
            enum: [...PRESET_ORDER, "custom"],
            description: 'Driver preset id, or "custom" together with customDriverId.'
          },
          host: { type: "string", description: "Host name or IP address. Optional for SQLite." },
          port: { type: "number", description: "Port. Optional: the preset default is used (3306 MySQL, 5432 Postgres, 6379 Redis, ...)." },
          user: { type: "string", description: "User name (Redis ignores it)." },
          password: { type: "string", description: "Password; stored in the secret store, never echo it back to the user." },
          database: { type: "string", description: "Default database/schema; may be empty." },
          redisDb: { type: "number", description: "Redis logical database index (default 0)." },
          readOnly: {
            type: "boolean",
            description: "Mark the connection read-only (default false). Fixed when the connection is created; it cannot be changed later."
          },
          params: { type: "object", additionalProperties: true, description: "Extra JDBC parameters." },
          customDriverId: { type: "string", description: "Custom driver id to use when driver=custom." }
        },
        required: ["name", "driver"]
      },
      timeoutMs: 6e4,
      execute: (args) => {
        try {
          const driver = text(args, "driver");
          const preset = driver === "custom" ? void 0 : PRESETS[driver];
          const hostOptional = preset?.hostOptional === true;
          const draft = {
            name: text(args, "name"),
            driver,
            host: text(args, "host", !hostOptional),
            port: integer(args, "port", preset?.defaultPort ?? 0, 0, 65535),
            user: text(args, "user", false),
            database: text(args, "database", false),
            redisDb: integer(args, "redisDb", 0, 0, 255),
            readOnly: args.readOnly === true,
            params: objectArg(args, "params") ?? {}
          };
          const password = maybeText(args, "password");
          if (password !== void 0 && password !== "") draft.password = password;
          const customDriverId = maybeText(args, "customDriverId");
          if (customDriverId !== void 0 && customDriverId !== "") draft.customDriverId = customDriverId;
          if (driver === "custom" && args.port === void 0) {
            throw new DbError("invalid", "自定义驱动没有预设端口，必须显式指定 port（1-65535）");
          }
          const created = deps.config.saveConnection(draft);
          return { created: maskConnection(created), note: "已保存；可用 db_test_connection 验证，或 db_refresh_connection 拉取结构缓存。" };
        } catch (error) {
          return fail2(error);
        }
      }
    }),
    tool({
      name: "db_update_connection",
      description: "Update a saved connection by id or name. Only the given fields change; pass password to replace the stored secret, or clearPassword=true to remove it. The cached session is disconnected so the next call reconnects with the new settings. The read-only flag is fixed when the connection is created and cannot be changed here.",
      parameters: {
        type: "object",
        properties: {
          connection: { type: "string", description: "Saved connection id or name." },
          name: { type: "string", description: "New display name." },
          host: { type: "string", description: "New host." },
          port: { type: "number", description: "New port." },
          user: { type: "string", description: "New user name." },
          password: { type: "string", description: "New password (stored in the secret store)." },
          clearPassword: { type: "boolean", description: "Remove the stored password." },
          database: { type: "string", description: "New default database/schema." },
          redisDb: { type: "number", description: "New Redis logical database index." },
          readOnly: {
            type: "boolean",
            description: "Read-only flag. It is fixed when the connection was created; passing a different value is rejected."
          },
          params: { type: "object", additionalProperties: true, description: "Replacement JDBC parameters." }
        },
        required: ["connection"]
      },
      timeoutMs: 6e4,
      execute: async (args) => {
        try {
          const existing = resolveConnection(deps.config, text(args, "connection"));
          if (args.readOnly !== void 0 && args.readOnly === true !== existing.readOnly) {
            throw new DbError("invalid", "只读属性只在新增连接时设置，创建后不能修改；如需变更请新建一个连接");
          }
          const draft = {
            id: existing.id,
            name: maybeText(args, "name") ?? existing.name,
            driver: existing.driver,
            host: maybeText(args, "host") ?? existing.host,
            // Like create, allow 0 for hostOptional presets (SQLite). The
            // save layer re-normalises it; clamping to 1 here would corrupt it.
            port: args.port === void 0 ? existing.port : integer(args, "port", existing.port, existing.driver === "sqlite" ? 0 : 1, 65535),
            user: maybeText(args, "user") ?? existing.user,
            database: maybeText(args, "database") ?? existing.database,
            redisDb: args.redisDb === void 0 ? existing.redisDb : integer(args, "redisDb", existing.redisDb, 0, 255),
            readOnly: existing.readOnly,
            params: objectArg(args, "params") ?? existing.params
          };
          if (existing.customDriverId !== void 0) draft.customDriverId = existing.customDriverId;
          const password = maybeText(args, "password");
          if (password !== void 0 && password !== "") draft.password = password;
          if (args.clearPassword === true) draft.clearPassword = true;
          const updated = deps.config.saveConnection(draft);
          const credentialsChanged = password !== void 0 && password !== "" || args.clearPassword === true;
          const targetChanged = existing.driver !== updated.driver || existing.customDriverId !== updated.customDriverId || existing.host !== updated.host || existing.port !== updated.port || existing.user !== updated.user || existing.database !== updated.database || existing.redisDb !== updated.redisDb || existing.readOnly !== updated.readOnly || JSON.stringify(existing.params) !== JSON.stringify(updated.params);
          if (credentialsChanged || targetChanged) {
            deps.prefetch?.cancel(existing.id);
            await deps.sql.disconnect(existing.id).catch(() => void 0);
            await deps.redis.disconnect(existing.id).catch(() => void 0);
            deps.structure.clear(existing.id);
          }
          return { updated: maskConnection(updated), note: "已保存；下一次调用时会用新参数重新连接。" };
        } catch (error) {
          return fail2(error);
        }
      }
    }),
    tool({
      name: "db_delete_connection",
      description: "Delete a saved connection. By default it moves to the recycle bin and can be restored from there; pass permanent=true to purge it together with its stored password and cached structure. When the settings ask for destructive confirmation, pass confirm=true to proceed.",
      parameters: {
        type: "object",
        properties: {
          connection: { type: "string", description: "Saved connection id or name." },
          permanent: { type: "boolean", description: "Purge instead of moving to the recycle bin." },
          confirm: { type: "boolean", description: "Required when confirmDestructive is on." }
        },
        required: ["connection"]
      },
      timeoutMs: 6e4,
      execute: async (args) => {
        try {
          const connection = resolveConnection(deps.config, text(args, "connection"));
          if (deps.config.settings().confirmDestructive && args.confirm !== true) {
            throw new DbError(
              "invalid",
              "删除数据源需要确认",
              `请再次调用并传入 confirm: true 以删除「${connection.name}」。`
            );
          }
          await deps.sql.disconnect(connection.id).catch(() => void 0);
          await deps.redis.disconnect(connection.id).catch(() => void 0);
          const permanent = args.permanent === true;
          if (permanent) {
            deps.config.purgeConnection(connection.id);
            deps.structure.clear(connection.id);
          } else {
            deps.config.trashConnection(connection.id);
          }
          const snapshot = deps.config.get();
          return {
            deleted: { id: connection.id, name: connection.name, dialect: connection.dialect },
            trashed: !permanent,
            remaining: snapshot.connections.map((entry) => ({ id: entry.id, name: entry.name, dialect: entry.dialect })),
            trashCount: snapshot.trash.length
          };
        } catch (error) {
          return fail2(error);
        }
      }
    }),
    tool({
      name: "db_refresh_connection",
      description: "Reconnect a saved connection and refresh its cached structure (schemas are re-read; tables/routines reload lazily when browsed). Use this after changing a connection or when the data source looks stale.",
      parameters: {
        type: "object",
        properties: {
          connection: { type: "string", description: "Saved connection id or name." }
        },
        required: ["connection"]
      },
      timeoutMs: 12e4,
      execute: async (args) => {
        try {
          const connection = resolveConnection(deps.config, text(args, "connection"));
          if (connection.dialect === "redis") {
            await deps.redis.disconnect(connection.id);
            const server2 = await deps.redis.connect(connection.id);
            return {
              refreshed: true,
              connection: { id: connection.id, name: connection.name, dialect: connection.dialect },
              server: server2
            };
          }
          await deps.sql.disconnect(connection.id);
          const server = await deps.sql.connect(connection.id);
          const schemas = await deps.sql.schemas(connection.id);
          deps.structure.clear(connection.id);
          deps.structure.putSchemas(connection.id, schemas);
          return {
            refreshed: true,
            connection: { id: connection.id, name: connection.name, dialect: connection.dialect },
            server,
            schemaCount: schemas.length,
            schemas: schemas.map((entry) => entry.name),
            fetchedAt: (/* @__PURE__ */ new Date()).toISOString()
          };
        } catch (error) {
          return fail2(error);
        }
      }
    }),
    tool({
      name: "db_test_connection",
      description: "Test a saved connection (by id or name) or a draft connection object. Returns server version and latency on success, or a diagnostic message on failure.",
      parameters: {
        type: "object",
        properties: {
          connection: { type: "string", description: "Saved connection id or name." },
          draft: {
            type: "object",
            additionalProperties: true,
            description: "Draft connection: {driver, host, port, user, password?, database, redisDb, params, readOnly, customDriverId?}."
          }
        },
        required: []
      },
      execute: async (args) => {
        try {
          const draft = objectArg(args, "draft");
          const reference = text(args, "connection", false);
          if (draft !== void 0) {
            return await deps.sql.test(draft);
          }
          if (reference === "") throw new DbError("invalid", "必须提供 connection 或 draft");
          const connection = resolveConnection(deps.config, reference);
          if (connection.dialect === "redis") {
            const server = await deps.redis.connect(connection.id);
            return { ok: true, server, latencyMs: 0, note: "Redis 连接已建立" };
          }
          return await deps.sql.test({
            id: connection.id,
            name: connection.name,
            driver: connection.driver,
            ...connection.customDriverId === void 0 ? {} : { customDriverId: connection.customDriverId },
            host: connection.host,
            port: connection.port,
            user: connection.user,
            database: connection.database,
            redisDb: connection.redisDb,
            params: connection.params,
            readOnly: connection.readOnly
          });
        } catch (error) {
          return fail2(error);
        }
      }
    }),
    tool({
      name: "db_list_schemas",
      description: "List schemas/databases visible on a SQL connection. For MySQL/OceanBase-MySQL this lists databases, for Oracle/Dameng/OceanBase-Oracle it lists schemas. Use db_list_objects next to explore one schema.",
      parameters: {
        type: "object",
        properties: {
          connection: { type: "string", description: "Connection id or name." },
          filter: { type: "string", description: "Case-insensitive substring filter on the schema name." }
        },
        required: ["connection"]
      },
      execute: async (args) => {
        try {
          const connection = resolveConnection(deps.config, text(args, "connection"));
          if (connection.dialect === "redis") throw new DbError("unsupported", "Redis 连接没有 schema，请使用 db_redis_scan");
          const sql = await ensureSql(deps, connection);
          const schemas = await sql.schemas(connection.id, text(args, "filter", false));
          return { connection: { id: connection.id, name: connection.name, dialect: connection.dialect }, schemas };
        } catch (error) {
          return fail2(error);
        }
      }
    }),
    tool({
      name: "db_list_objects",
      description: "List objects (tables, views, procedures, functions, sequences, triggers) in a schema of a SQL connection. Requires a schema name from db_list_schemas. Large schemas are truncated at `limit`.",
      parameters: {
        type: "object",
        properties: {
          connection: { type: "string", description: "Connection id or name." },
          schema: { type: "string", description: "Schema or database name." },
          kind: {
            type: "string",
            enum: ["all", "table", "view", "procedure", "function", "sequence", "trigger", "other"],
            description: "Restrict the object kind (default all). Routines are procedure/function."
          },
          limit: { type: "number", description: "Maximum objects to return (1-2000, default 200)." }
        },
        required: ["connection", "schema"]
      },
      execute: async (args) => {
        try {
          const connection = resolveConnection(deps.config, text(args, "connection"));
          if (connection.dialect === "redis") throw new DbError("unsupported", "Redis 连接不支持对象浏览");
          const schema = text(args, "schema");
          const kind = text(args, "kind", false) || "all";
          const sql = await ensureSql(deps, connection);
          const objects = await sql.objects(connection.id, schema);
          const filtered = kind === "all" ? objects : objects.filter((object) => object.kind === kind);
          const limit = integer(args, "limit", 200, 1, 2e3);
          return {
            connection: { id: connection.id, name: connection.name },
            schema,
            kind,
            count: filtered.length,
            truncated: filtered.length > limit,
            objects: filtered.slice(0, limit)
          };
        } catch (error) {
          return fail2(error);
        }
      }
    }),
    tool({
      name: "db_describe_table",
      description: "Describe a table or view: columns (type, nullability, default, comment, primary key), indexes and the table comment. Use db_list_objects to find names first.",
      parameters: {
        type: "object",
        properties: {
          connection: { type: "string", description: "Connection id or name." },
          schema: { type: "string", description: "Schema or database name." },
          table: { type: "string", description: "Table or view name." },
          kind: { type: "string", enum: ["table", "view"], description: "Object kind (default table)." }
        },
        required: ["connection", "schema", "table"]
      },
      execute: async (args) => {
        const schema = text(args, "schema");
        const table = text(args, "table");
        const kind = text(args, "kind", false) || "table";
        let connection;
        try {
          connection = resolveConnection(deps.config, text(args, "connection"));
        } catch (error) {
          return fail2(error);
        }
        if (connection.dialect === "redis") return fail2(new DbError("unsupported", "Redis 连接不支持表结构"));
        try {
          const sql = await ensureSql(deps, connection);
          const description = await sql.describe(connection.id, schema, table, kind);
          return { connection: { id: connection.id, name: connection.name }, ...description };
        } catch (error) {
          const cached = deps.structure.getDescription(connection.id, schema, table);
          if (cached !== void 0) return { connection: { id: connection.id, name: connection.name }, ...cached, cached: true };
          return fail2(error);
        }
      }
    }),
    tool({
      name: "db_get_ddl",
      description: 'Get the DDL of a table, view, routine, sequence or trigger: the server-side definition when the driver can provide one, otherwise a reconstruction from the described columns and indexes. Check "source" and "warnings".',
      parameters: {
        type: "object",
        properties: {
          connection: { type: "string", description: "Connection id or name." },
          schema: { type: "string", description: "Schema or database name." },
          object: { type: "string", description: "Table, view, routine, sequence or trigger name." },
          kind: {
            type: "string",
            enum: ["table", "view", "procedure", "function", "sequence", "trigger"],
            description: "Object kind (default table)."
          }
        },
        required: ["connection", "schema", "object"]
      },
      execute: async (args) => {
        try {
          const connection = resolveConnection(deps.config, text(args, "connection"));
          if (connection.dialect === "redis") throw new DbError("unsupported", "Redis 连接不支持表结构");
          const schema = text(args, "schema");
          const object = text(args, "object");
          const kind = text(args, "kind", false) || "table";
          const sql = await ensureSql(deps, connection);
          const result = await sql.ddl(connection.id, connection.dialect, schema, object, kind);
          return { connection: { id: connection.id, name: connection.name }, ...result };
        } catch (error) {
          return fail2(error);
        }
      }
    }),
    tool({
      name: "db_execute_sql",
      description: 'Execute one SQL statement on a saved SQL connection and return rows (columns + values, capped by the row limit) or the affected row count. Only read-only statements are allowed unless "allowAgentWrites" is enabled in the Database settings; write statements affect the real database.',
      parameters: {
        type: "object",
        properties: {
          connection: { type: "string", description: "Connection id or name." },
          sql: { type: "string", description: "SQL statement to execute." },
          schema: { type: "string", description: "Optional current schema for unqualified names." },
          maxRows: { type: "number", description: "Row cap override (1-5000)." },
          timeoutSec: { type: "number", description: "Statement timeout override (1-600)." }
        },
        required: ["connection", "sql"]
      },
      timeoutMs: 66e4,
      execute: async (args) => {
        try {
          const connection = resolveConnection(deps.config, text(args, "connection"));
          if (connection.dialect === "redis") throw new DbError("unsupported", "Redis 连接请使用 db_redis_command");
          const statement = text(args, "sql");
          if (statement.trim() === "") throw new DbError("invalid", "SQL 不能为空");
          const settings = deps.config.settings();
          const allowWrite = settings.allowAgentWrites && !connection.readOnly;
          if (!allowWrite && !isReadOnlySql(statement, connection.dialect)) {
            throw new DbError(
              "read-only",
              "当前配置不允许代理执行写语句",
              "可在数据库面板的设置中开启 allowAgentWrites，或使用只读语句；只读连接永远拒绝写操作"
            );
          }
          const sql = await ensureSql(deps, connection);
          const schema = text(args, "schema", false);
          const options = {
            maxRows: integer(args, "maxRows", settings.maxRows, 1, 5e3),
            timeoutSec: integer(args, "timeoutSec", settings.queryTimeoutSec, 1, 600),
            allowWrite,
            ...schema === "" ? {} : { schema }
          };
          const result = await sql.query(connection.id, statement, options);
          return {
            connection: { id: connection.id, name: connection.name },
            sql: result.sql,
            columns: result.columns,
            rows: result.rows,
            rowCount: result.rowCount,
            truncated: result.truncated,
            ...result.updateCount === void 0 ? {} : { updateCount: result.updateCount },
            elapsedMs: result.elapsedMs,
            warnings: result.warnings,
            ...result.stmtKey === void 0 ? {} : { stmtKey: result.stmtKey }
          };
        } catch (error) {
          return fail2(error);
        }
      }
    }),
    tool({
      name: "db_explain",
      description: "Explain a SQL statement and return the plan rows. MySQL/OceanBase-MySQL/MariaDB use EXPLAIN; Oracle/OceanBase-Oracle run EXPLAIN PLAN FOR then read DBMS_XPLAN; Dameng uses EXPLAIN; PostgreSQL uses EXPLAIN FORMAT JSON; SQLite uses EXPLAIN QUERY PLAN; SQL Server reads SHOWPLAN_ALL instead of running the statement. EXPLAIN ANALYZE executes its statement, so it is subject to the same write protection as db_execute_sql.",
      parameters: {
        type: "object",
        properties: {
          connection: { type: "string", description: "Connection id or name." },
          sql: { type: "string", description: "SQL statement to explain." },
          schema: { type: "string", description: "Optional current schema." }
        },
        required: ["connection", "sql"]
      },
      timeoutMs: 12e4,
      execute: async (args) => {
        try {
          const connection = resolveConnection(deps.config, text(args, "connection"));
          if (connection.dialect === "redis") throw new DbError("unsupported", "Redis 连接请使用 db_redis_command");
          const statement = text(args, "sql");
          if (statement.trim() === "") throw new DbError("invalid", "SQL 不能为空");
          const settings = deps.config.settings();
          const allowWrite = settings.allowAgentWrites && !connection.readOnly;
          if (!allowWrite && !isReadOnlySql(statement, connection.dialect)) {
            throw new DbError(
              "read-only",
              "当前配置不允许代理执行会真实运行的写语句",
              "EXPLAIN ANALYZE 会执行语句；可改用不带 ANALYZE 的 EXPLAIN，或在设置中开启 allowAgentWrites"
            );
          }
          const schema = text(args, "schema", false);
          const sql = await ensureSql(deps, connection);
          const result = await sql.explain(connection.id, statement, schema === "" ? {} : { schema });
          return { connection: { id: connection.id, name: connection.name }, ...result };
        } catch (error) {
          return fail2(error);
        }
      }
    }),
    tool({
      name: "db_redis_scan",
      description: "Scan keys of a Redis connection (cursor-based SCAN). Returns the next cursor, key names, types and TTL. Read-only.",
      parameters: {
        type: "object",
        properties: {
          connection: { type: "string", description: "Redis connection id or name." },
          db: { type: "number", description: "Redis logical database (default: the connection redisDb)." },
          cursor: { type: "string", description: 'SCAN cursor (default "0").' },
          pattern: { type: "string", description: 'MATCH pattern (default "*").' },
          type: { type: "string", description: "Optional TYPE filter (string, hash, list, set, zset, stream)." },
          count: { type: "number", description: "SCAN COUNT hint (default from settings)." }
        },
        required: ["connection"]
      },
      execute: async (args) => {
        try {
          const connection = resolveConnection(deps.config, text(args, "connection"));
          if (connection.dialect !== "redis") throw new DbError("unsupported", "该连接不是 Redis 连接");
          const settings = deps.config.settings();
          await deps.redis.connect(connection.id);
          const db = redisDbArg(args, connection.redisDb);
          const result = await deps.redis.scan(
            connection.id,
            db,
            text(args, "cursor", false) || "0",
            text(args, "pattern", false) || "*",
            text(args, "type", false) || void 0,
            integer(args, "count", settings.redisScanCount, 1, 1e4)
          );
          return { connection: { id: connection.id, name: connection.name }, db, ...result };
        } catch (error) {
          return fail2(error);
        }
      }
    }),
    tool({
      name: "db_redis_inspect",
      description: "Inspect one Redis key: type, TTL, size and value preview (strings, lists, sets, hashes, sorted sets, streams). Read-only.",
      parameters: {
        type: "object",
        properties: {
          connection: { type: "string", description: "Redis connection id or name." },
          db: { type: "number", description: "Redis logical database (default: the connection redisDb)." },
          key: { type: "string", description: "Key to inspect." }
        },
        required: ["connection", "key"]
      },
      execute: async (args) => {
        try {
          const connection = resolveConnection(deps.config, text(args, "connection"));
          if (connection.dialect !== "redis") throw new DbError("unsupported", "该连接不是 Redis 连接");
          await deps.redis.connect(connection.id);
          const db = redisDbArg(args, connection.redisDb);
          return { connection: { id: connection.id, name: connection.name }, db, ...await deps.redis.inspect(connection.id, db, text(args, "key")) };
        } catch (error) {
          return fail2(error);
        }
      }
    }),
    tool({
      name: "db_redis_command",
      description: 'Run a raw Redis command (e.g. "GET foo", "HGETALL h"). Read-only commands are always allowed; write/destructive commands require "allowAgentWrites" in settings and a non-read-only connection. FLUSHDB, FLUSHALL and SHUTDOWN are always rejected.',
      parameters: {
        type: "object",
        properties: {
          connection: { type: "string", description: "Redis connection id or name." },
          db: { type: "number", description: "Redis logical database (default: the connection redisDb)." },
          command: { type: "string", description: "Full command line, split like a shell." }
        },
        required: ["connection", "command"]
      },
      execute: async (args) => {
        try {
          const connection = resolveConnection(deps.config, text(args, "connection"));
          if (connection.dialect !== "redis") throw new DbError("unsupported", "该连接不是 Redis 连接");
          const settings = deps.config.settings();
          await deps.redis.connect(connection.id);
          const db = redisDbArg(args, connection.redisDb);
          const allowWrite = settings.allowAgentWrites && !connection.readOnly;
          const result = await deps.redis.command(connection.id, db, text(args, "command"), allowWrite);
          return { connection: { id: connection.id, name: connection.name }, db, ...result };
        } catch (error) {
          return fail2(error);
        }
      }
    }),
    tool({
      name: "db_download_driver",
      description: "Prepare the JDBC driver jars for a preset (mysql, oracle, dameng, postgres, oceanbase-mysql, oceanbase-oracle) or a custom driver in the plugin data directory. When local search is enabled, matching jars are first imported from the local Maven repository (~/.m2, configurable) and Gradle module cache; only missing jars are downloaded from the configured Maven mirror. Needed before a JDBC connection can be opened.",
      parameters: {
        type: "object",
        properties: {
          driver: { type: "string", description: "Preset id (mysql, mariadb, postgres, oracle, dameng, oceanbase-mysql, oceanbase-oracle, sqlite, mssql) or a custom driver id." }
        },
        required: ["driver"]
      },
      timeoutMs: 3e5,
      execute: async (args) => {
        try {
          const driverId = text(args, "driver");
          const status = deps.drivers.statuses().find((entry) => entry.id === driverId);
          if (status === void 0) throw new DbError("not-found", `驱动不存在：${driverId}`);
          if (!status.needsJava) return { driverId, needsJava: false, status };
          const resolved = status.preset !== null ? deps.drivers.resolvePreset(status.preset) : deps.drivers.resolveCustom(status.id);
          const jars = await deps.drivers.ensureJars(resolved);
          return { driverId, needsJava: true, jars, dataDir: deps.paths.dataDir };
        } catch (error) {
          return fail2(error);
        }
      }
    }),
    tool({
      name: "db_search_local_drivers",
      description: "Search the user's local Maven repository (~/.m2, configurable) and Gradle module cache for JDBC driver jars. Pass a driver id (preset or custom) to search its configured coordinates, coordinates to search arbitrary group:artifact:version[:classifier] entries, or neither to search every configured driver. Reports matches by default; pass import=true to copy matched jars into the plugin data directory.",
      parameters: {
        type: "object",
        properties: {
          driver: { type: "string", description: "Preset id or custom driver id whose configured coordinates should be searched." },
          coordinates: {
            type: "array",
            items: { type: "string" },
            description: "Maven coordinates to search, each as group:artifact:version[:classifier]."
          },
          import: { type: "boolean", description: "Copy matched jars into the plugin data directory (default false)." }
        },
        required: []
      },
      timeoutMs: 12e4,
      execute: async (args) => {
        try {
          const driverId = (maybeText(args, "driver") ?? "").trim();
          const rawCoordinates = args.coordinates;
          let explicitCoordinates;
          if (rawCoordinates !== void 0 && rawCoordinates !== null) {
            if (!Array.isArray(rawCoordinates)) throw new DbError("invalid", "coordinates 必须是字符串数组");
            explicitCoordinates = rawCoordinates.map((entry) => {
              if (typeof entry !== "string") throw new DbError("invalid", `非法的 Maven 坐标：${String(entry)}`);
              const parsed = parseJarCoordinates(entry);
              if (parsed === void 0) throw new DbError("invalid", `非法的 Maven 坐标：${entry}`);
              return parsed;
            });
          }
          const targets = [];
          if (driverId !== "") {
            const status = deps.drivers.statuses().find((entry) => entry.id === driverId);
            if (status === void 0) throw new DbError("not-found", `驱动不存在：${driverId}`);
            for (const jar of status.jars) targets.push({ jar: jarRefOf(jar), driverId });
          }
          if (explicitCoordinates !== void 0 && explicitCoordinates.length > 0) {
            for (const jar of explicitCoordinates) targets.push({ jar });
          }
          if (driverId === "" && (explicitCoordinates === void 0 || explicitCoordinates.length === 0)) {
            for (const id of PRESET_ORDER) {
              const preset = PRESETS[id];
              if (preset.jar !== void 0) targets.push({ jar: jarRefOf(preset.jar), driverId: preset.id });
            }
            for (const driver of deps.config.get().drivers) {
              for (const jar of driver.jars) targets.push({ jar: jarRefOf(jar), driverId: driver.id });
            }
          }
          const seen = /* @__PURE__ */ new Set();
          const unique = [];
          for (const target of targets) {
            const coordinates = jarCoordinates(target.jar);
            if (seen.has(coordinates)) continue;
            seen.add(coordinates);
            unique.push(target);
          }
          const search = deps.drivers.searchLocalJars(unique.map((target) => target.jar), true);
          const matchByCoordinates = /* @__PURE__ */ new Map();
          for (const match of search.matches) {
            if (!match.found) continue;
            if (!matchByCoordinates.has(match.coordinates)) matchByCoordinates.set(match.coordinates, match);
          }
          const found = [];
          const missing = [];
          const imported = [];
          const shouldImport = args.import === true;
          for (const target of unique) {
            const coordinates = jarCoordinates(target.jar);
            const match = matchByCoordinates.get(coordinates);
            if (match === void 0) {
              missing.push({ coordinates, ...target.driverId === void 0 ? {} : { driverId: target.driverId } });
              continue;
            }
            let wasImported = false;
            if (shouldImport) {
              const status = await deps.drivers.importLocalJar(target.jar, true);
              if (status !== void 0) {
                wasImported = true;
                imported.push(coordinates);
              }
            }
            found.push({
              coordinates,
              ...match.path === void 0 ? {} : { path: match.path },
              ...match.source === void 0 ? {} : { source: match.source },
              ...match.sizeBytes === void 0 ? {} : { sizeBytes: match.sizeBytes },
              ...target.driverId === void 0 ? {} : { driverId: target.driverId },
              imported: wasImported
            });
          }
          return { repo: search.repo, found, missing, imported };
        } catch (error) {
          return fail2(error);
        }
      }
    })
  ];
}

// src/host/runtime.ts
var DatabaseRuntime = class {
  paths;
  secrets;
  config;
  java;
  jre;
  drivers;
  sql;
  redis;
  structure;
  prefetch;
  deps;
  constructor(options) {
    const { paths, log: log2 } = options;
    this.paths = paths;
    this.secrets = new SecretStore(paths.secretsFile, log2);
    this.config = new ConfigStore(paths.configFile, this.secrets, log2);
    this.config.load();
    this.java = new JavaLocator(paths.jreDir, paths.root);
    this.jre = new JreManager(paths, log2);
    this.drivers = new DriverManager(paths, this.config, log2);
    this.sql = new SqlService(paths, this.config, this.secrets, this.drivers, this.java, log2);
    this.redis = new RedisManager(this.config, this.secrets, log2);
    this.structure = new StructureStore(paths.structureFile, log2);
    const initial = this.config.snapshot();
    this.structure.retain([...initial.connections, ...initial.trash].map((entry) => entry.id));
    this.prefetch = new DescriptionPrefetcher({
      sql: this.sql,
      structure: this.structure,
      // Redis connections have no SQL dialect, so they never walk definitions.
      dialect: (id) => {
        const dialect = this.config.connection(id)?.dialect;
        return dialect === void 0 || dialect === "redis" ? void 0 : dialect;
      },
      log: log2
    });
    this.deps = {
      ctx: {},
      paths,
      config: this.config,
      secrets: this.secrets,
      drivers: this.drivers,
      java: this.java,
      jre: this.jre,
      sql: this.sql,
      redis: this.redis,
      structure: this.structure,
      prefetch: this.prefetch,
      log: log2
    };
  }
  /** Pick up config/secrets written by the other process before each request. */
  refresh() {
    this.config.refreshIfChanged();
  }
  /** In-process replacement for the HTTP panel API used by the extension view. */
  async api(path, body = {}) {
    this.refresh();
    return invokeRoute(this.deps, path, body);
  }
  /** Agent tools with cross-process config refresh and MCP-friendly shapes. */
  tools() {
    return createDatabaseTools({
      config: this.config,
      drivers: this.drivers,
      sql: this.sql,
      redis: this.redis,
      paths: this.paths,
      structure: this.structure,
      prefetch: this.prefetch
    }).map((tool2) => ({
      ...tool2,
      execute: async (args, ctx) => {
        this.refresh();
        return tool2.execute(args, ctx);
      }
    }));
  }
  dispose() {
    this.structure.flush();
    void this.sql.dispose();
    void this.redis.dispose();
  }
};
async function invokeRoute(deps, path, body = {}) {
  const handler = createRouteHandler(deps);
  const request = Readable.from([Buffer.from(JSON.stringify(body ?? {}), "utf8")]);
  Object.assign(request, {
    method: "POST",
    url: `${ROUTE_PREFIX}${path}`,
    headers: { "content-type": "application/json" }
  });
  let resolveResponse;
  const responseDone = new Promise((resolve4) => {
    resolveResponse = resolve4;
  });
  let status = 200;
  let finished = false;
  let headerSent = false;
  const response = {
    get statusCode() {
      return status;
    },
    set statusCode(value) {
      status = value;
    },
    get headersSent() {
      return headerSent;
    },
    req: void 0,
    setHeader() {
      headerSent = true;
    },
    getHeader() {
      return void 0;
    },
    end(chunk) {
      if (finished) return;
      finished = true;
      const payload2 = Buffer.isBuffer(chunk) ? chunk.toString("utf8") : typeof chunk === "string" ? chunk : chunk === void 0 || chunk === null ? "" : Buffer.from(chunk).toString("utf8");
      resolveResponse({ status, payload: payload2 });
    }
  };
  try {
    await handler(request, response);
  } catch (error) {
    if (!finished) {
      const { body: wire } = toWireError(error);
      return { ok: false, error: wire };
    }
  }
  if (!finished) {
    return { ok: false, error: { code: "internal", message: `接口没有返回响应：${path}` } };
  }
  const { status: statusCode, payload } = await responseDone;
  try {
    const parsed = JSON.parse(payload);
    if (typeof parsed === "object" && parsed !== null && typeof parsed.ok === "boolean") return parsed;
    return { ok: false, error: { code: "internal", message: `接口返回了无效响应（HTTP ${statusCode}）` } };
  } catch {
    return { ok: false, error: { code: "internal", message: `接口返回了无法解析的响应（HTTP ${statusCode}）` } };
  }
}

// src/mcp/main.ts
var PROTOCOL_VERSION = "2024-11-05";
var NOTIFY = /* @__PURE__ */ Symbol("notification");
function reply(id, result) {
  if (id === NOTIFY) return;
  process.stdout.write(`${JSON.stringify({ jsonrpc: "2.0", id: id ?? null, result })}
`);
}
function replyError(id, code, message) {
  if (id === NOTIFY && code !== -32700 && code !== -32600) return;
  process.stdout.write(
    `${JSON.stringify({ jsonrpc: "2.0", id: id === NOTIFY ? null : id ?? null, error: { code, message } })}
`
  );
}
function log(message) {
  process.stderr.write(`[zcode-ide-database] ${message}
`);
}
function readVersion2(root) {
  for (const relative3 of [".zcode-plugin/plugin.json", "package.json"]) {
    try {
      const parsed = JSON.parse(readFileSync7(join9(root, relative3), "utf8"));
      if (typeof parsed.version === "string" && parsed.version !== "") return parsed.version;
    } catch {
    }
  }
  return "0.0.0";
}
function errorText3(error) {
  if (error instanceof Error) return error.message;
  return String(error);
}
function main() {
  const paths = pluginPaths();
  const version = readVersion2(paths.root);
  const runtime = new DatabaseRuntime({ paths, log });
  const tools = runtime.tools();
  const byName = new Map(tools.map((tool2) => [tool2.name, tool2]));
  const listedTools = tools.map((tool2) => ({
    name: tool2.name,
    description: tool2.description,
    inputSchema: tool2.parameters
  }));
  let buffer = "";
  process.stdin.setEncoding("utf8");
  process.stdin.on("data", (chunk) => {
    buffer += chunk;
    let newline = buffer.indexOf("\n");
    while (newline >= 0) {
      const line = buffer.slice(0, newline).replace(/\r$/, "");
      buffer = buffer.slice(newline + 1);
      newline = buffer.indexOf("\n");
      if (line.trim() !== "") void handleLine(line);
    }
  });
  process.stdin.on("end", () => {
    const tail = buffer.trim();
    buffer = "";
    if (tail !== "") void handleLine(tail).finally(() => shutdown());
    else shutdown();
  });
  process.stdin.on("error", shutdown);
  let shuttingDown = false;
  function shutdown() {
    if (shuttingDown) return;
    shuttingDown = true;
    try {
      runtime.dispose();
    } catch (error) {
      log(`dispose failed: ${errorText3(error)}`);
    }
    setTimeout(() => process.exit(0), 50).unref();
    process.exitCode = 0;
  }
  async function handleLine(line) {
    let raw;
    try {
      raw = JSON.parse(line);
    } catch {
      replyError(null, -32700, "parse error");
      return;
    }
    if (raw === null || typeof raw !== "object" || Array.isArray(raw)) {
      replyError(null, -32600, "invalid request: batch is not supported");
      return;
    }
    const message = raw;
    const method = typeof message.method === "string" ? message.method : "";
    const id = Object.hasOwn(message, "id") ? message.id : NOTIFY;
    const params = message.params !== null && typeof message.params === "object" && !Array.isArray(message.params) ? message.params : {};
    if (method === "initialize") {
      reply(id, {
        protocolVersion: PROTOCOL_VERSION,
        capabilities: { tools: {} },
        serverInfo: { name: "zcode-ide-database", version }
      });
      return;
    }
    if (method === "notifications/initialized" || method === "notifications/cancelled") return;
    if (method === "ping") {
      reply(id, {});
      return;
    }
    if (method === "tools/list") {
      reply(id, { tools: listedTools });
      return;
    }
    if (method === "tools/call") {
      const name = typeof params.name === "string" ? params.name : "";
      const tool2 = byName.get(name);
      if (tool2 === void 0) {
        replyError(id, -32602, `unknown tool: ${JSON.stringify(name)}`);
        return;
      }
      const args = params.arguments;
      if (args !== void 0 && args !== null && (typeof args !== "object" || Array.isArray(args))) {
        replyError(id, -32602, "arguments must be an object");
        return;
      }
      try {
        const value = await tool2.execute(args ?? {}, {});
        const text2 = typeof value === "string" ? value : JSON.stringify(value);
        reply(id, { content: [{ type: "text", text: text2 ?? "null" }], isError: false });
      } catch (error) {
        reply(id, {
          content: [{ type: "text", text: errorText3(error) }],
          isError: true
        });
      }
      return;
    }
    if (method === "resources/list") {
      reply(id, { resources: [] });
      return;
    }
    if (method === "resources/templates/list") {
      reply(id, { resourceTemplates: [] });
      return;
    }
    if (method === "prompts/list") {
      reply(id, { prompts: [] });
      return;
    }
    replyError(id, -32601, `unknown method ${method}`);
  }
}
main();
