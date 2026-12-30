window.__ModuleLoader__.load({id:"dsh-plugin-mandapi",factory:require=>{var module={exports:{}};var exports=module.exports;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client.tsx
var client_exports = {};
__export(client_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(client_exports);

// src/locale.ts
var supported = ["pt-BR", "es", "en", "zh-CN"];
function resolveLocale(selection, preferences, system) {
  if (supported.includes(selection)) return selection;
  for (const code of [...preferences, system]) {
    const language = code?.split(/[-_]/)[0]?.toLowerCase();
    const match = supported.find((item) => item.split("-")[0] === language);
    if (match) return match;
  }
  return "en";
}

// src/management-ui.tsx
var import_react = require("react");
var import_jsx_runtime = require("react/jsx-runtime");
var copy = {
  en: "Overview|Charges|Models|Keys|Today|Session|Current key \xB7 local day|Matched requests since v0.4|Latest 10 charges|Search models|Input / output \xB7 R$ per 1M tokens|Default|Set default|Favorite|Unavailable|Retry|Choose an existing key|Switch key|This changes the account binding and may affect mobile. Finish active tasks first.|Active|Cancel|Confirm|No records|Partial|Refresh failed|Select for this session|Loading\u2026|No match|Saved|Last 1,000 records|Hide balance to protect your key names|Show balance to manage keys",
  pt: "Resumo|Consumo|Modelos|Chaves|Hoje|Sess\xE3o|Chave atual \xB7 dia local|Requisi\xE7\xF5es identificadas desde v0.4|\xDAltimas 10 cobran\xE7as|Buscar modelos|Entrada / sa\xEDda \xB7 R$ por 1M tokens|Padr\xE3o|Definir padr\xE3o|Favorito|Indispon\xEDvel|Tentar novamente|Escolha uma chave existente|Trocar chave|Altera o v\xEDnculo da conta e pode afetar o celular. Conclua as tarefas antes de trocar.|Ativa|Cancelar|Confirmar|Sem registros|Parcial|Falha ao atualizar|Usar nesta sess\xE3o|Carregando\u2026|Sem resultado|Salvo|\xDAltimos 1.000 registros||Exiba o saldo para gerenciar chaves",
  es: "Resumen|Consumo|Modelos|Claves|Hoy|Sesi\xF3n|Clave actual \xB7 d\xEDa local|Solicitudes identificadas desde v0.4|\xDAltimos 10 cargos|Buscar modelos|Entrada / salida \xB7 R$ por 1M tokens|Inicial|Predeterminar|Favorito|No disponible|Reintentar|Elige una clave existente|Cambiar clave|Cambia la clave de la cuenta y puede afectar al m\xF3vil. Finaliza las tareas primero.|Activa|Cancelar|Confirmar|Sin registros|Parcial|Error de actualizaci\xF3n|Usar en esta sesi\xF3n|Cargando\u2026|Sin resultados|Guardado|\xDAltimos 1.000 registros||Muestra el saldo para gestionar claves",
  zh: "\u6982\u89C8|\u6D88\u8D39|\u6A21\u578B|\u5BC6\u94A5|\u4ECA\u65E5\u6D88\u8D39|\u672C\u6B21\u4F1A\u8BDD|\u5F53\u524D Key \xB7 \u672C\u5730\u65E5\u671F|\u4EC5\u7EDF\u8BA1 v0.4 \u8D77\u5339\u914D\u7684\u8BF7\u6C42|\u6700\u8FD1 10 \u7B14\u6263\u8D39|\u641C\u7D22\u6A21\u578B|\u8F93\u5165 / \u8F93\u51FA \xB7 R$ \u6BCF\u767E\u4E07 Token|\u9ED8\u8BA4|\u8BBE\u4E3A\u9ED8\u8BA4|\u6536\u85CF|\u4E0D\u53EF\u7528|\u91CD\u8BD5|\u9009\u62E9\u5DF2\u6709 Key|\u5207\u6362 Key|\u6B64\u64CD\u4F5C\u5C06\u4FEE\u6539\u8D26\u53F7\u7ED1\u5B9A\uFF0C\u53EF\u80FD\u5F71\u54CD\u624B\u673A\u7248\u3002\u8BF7\u5148\u7ED3\u675F\u8FD0\u884C\u4E2D\u7684\u4EFB\u52A1\u3002|\u5F53\u524D|\u53D6\u6D88|\u786E\u8BA4\u5207\u6362|\u6682\u65E0\u8BB0\u5F55|\u90E8\u5206\u8BB0\u5F55|\u5237\u65B0\u5931\u8D25|\u672C\u4F1A\u8BDD\u4F7F\u7528|\u52A0\u8F7D\u4E2D\u2026|\u6CA1\u6709\u5339\u914D\u9879|\u5DF2\u4FDD\u5B58|\u6700\u8FD1 1,000 \u6761\u8BB0\u5F55||\u8BF7\u5148\u5173\u95ED\u9690\u79C1\u6A21\u5F0F\u518D\u7BA1\u7406\u5BC6\u94A5"
};
var words = (locale) => (copy[locale.slice(0, 2)] || copy.en).split("|");
function Stats({ s, w, money }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "stats", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: w[6] }),
      s?.unavailable ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { className: "warn", children: w[24] }) : s?.limited ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: w[23] }) : null
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: w[4] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { "data-today": true, children: !s || s.unavailable ? "\u2014" : money(s.today) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: w[5] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { "data-session": true, children: s?.session == null || s.unavailable ? "\u2014" : money(s.session) })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
      w[7],
      " \xB7 ",
      s?.matched ?? 0
    ] })
  ] });
}
function Management({
  tab,
  w,
  v,
  locale,
  masked,
  charge,
  refresh,
  running,
  select
}) {
  const [data, set] = (0, import_react.useState)(null), [error, fail] = (0, import_react.useState)(false), [busy, spin] = (0, import_react.useState)(false), [query, search] = (0, import_react.useState)(""), [choice, pick] = (0, import_react.useState)(null);
  const [favorites, fav] = (0, import_react.useState)(() => {
    try {
      return JSON.parse(localStorage.getItem("mandapi.favorites") || "[]");
    } catch {
      return [];
    }
  });
  async function ask(action, headers2 = {}) {
    spin(true);
    fail(false);
    try {
      const response = await fetch("/api/mandapi/" + action, {
        method: "POST",
        headers: { "x-mandapi": "1", ...headers2 },
        signal: AbortSignal.timeout(6e4)
      });
      if (!response.ok) throw Error();
      set(await response.json());
      if (action === "switch") {
        pick(null);
        await refresh("refresh");
      }
    } catch {
      fail(true);
    } finally {
      spin(false);
    }
  }
  const load = () => ask(tab === 2 ? "directory" : "keys");
  (0, import_react.useEffect)(() => {
    if (tab === 2 || tab === 3 && !masked) load();
  }, [tab, masked]);
  if (tab === 1)
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: w[8] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: w[6] }),
      v.summary?.unavailable && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "warn", children: w[24] }),
      v.summary?.history?.length ? v.summary.history.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "row receipt", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: r.model }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: new Date(r.at).toLocaleString(locale) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "debit", children: masked ? "\u2022\u2022\u2022\u2022" : charge(r.quota) })
      ] }, i)) : w[22]
    ] });
  if (tab === 3 && masked) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: w[31] });
  const filtered = (data?.models || []).filter((m) => m.id.toLowerCase().includes(query.trim().toLowerCase())).sort(
    (a, b) => Number(favorites.includes(b.id)) - Number(favorites.includes(a.id))
  );
  const price = (n) => new Intl.NumberFormat(locale, { maximumFractionDigits: 6 }).format(n);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { className: "warn", onClick: load, children: [
      w[24],
      " \xB7 ",
      w[15]
    ] }),
    busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { role: "status", children: w[26] }),
    tab === 2 && data?.models && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "input",
        {
          "aria-label": w[9],
          placeholder: w[9],
          value: query,
          onChange: (e) => search(e.target.value)
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: w[10] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "model-list", children: [
        filtered.length === 0 && w[27],
        filtered.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "row model-item", "data-id": m.id, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              className: "star",
              "aria-label": w[13],
              "aria-pressed": favorites.includes(m.id),
              onClick: () => {
                const next = favorites.includes(m.id) ? favorites.filter((i) => i !== m.id) : [...favorites, m.id];
                localStorage.setItem(
                  "mandapi.favorites",
                  JSON.stringify(next)
                );
                fav(next);
              },
              children: favorites.includes(m.id) ? "\u2605" : "\u2606"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { flex: 1 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: m.id }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: m.price ? price(m.price[0]) + " / " + price(m.price[1]) : "\u2014" }),
            select && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "button",
              {
                disabled: busy || running,
                onClick: async () => {
                  try {
                    spin(true);
                    if (!(await select(m.id))?.ok) throw Error();
                    await load();
                  } catch {
                    fail(true);
                  } finally {
                    spin(false);
                  }
                },
                children: w[25]
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              className: "default-model",
              "aria-pressed": data.defaultId === m.id,
              disabled: busy || data.defaultId === m.id,
              onClick: () => ask("choose", { "x-model": encodeURIComponent(m.id) }),
              children: data.defaultId === m.id ? "\u2713 " + w[11] : w[12]
            }
          )
        ] }, m.id))
      ] })
    ] }),
    tab === 3 && data?.options && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: w[16] }),
      !data.options.length && w[22],
      data.options.map((k) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "row key-option", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: k.name || "#" + k.id }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "button",
          {
            disabled: busy || running || !k.enabled || data.selected === k.id,
            onClick: () => pick(k),
            children: data.selected === k.id ? "\u2713 " + w[19] : k.enabled ? w[17] : w[14]
          }
        )
      ] }, k.id)),
      choice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "stats", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: choice.name || "#" + choice.id }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: w[18] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "row", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { disabled: busy, onClick: () => pick(null), children: w[20] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              className: "cta",
              disabled: busy || running,
              onClick: () => ask("switch", {
                "x-id": String(choice.id),
                "x-version": String(data.version)
              }),
              children: w[21]
            }
          )
        ] })
      ] })
    ] })
  ] });
}

// src/mark.svg
var mark_default = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">%0A  <defs>%0A    <linearGradient id="arc" x1="64" y1="73" x2="64" y2="97" gradientUnits="userSpaceOnUse">%0A      <stop stop-color="%232354F4"/>%0A      <stop offset=".55" stop-color="%233694FF"/>%0A      <stop offset=".84" stop-color="%23A1DEFF"/>%0A      <stop offset="1" stop-color="%2358A9FF"/>%0A    </linearGradient>%0A    <linearGradient id="coral" x1="65" y1="27" x2="104" y2="103" gradientUnits="userSpaceOnUse">%0A      <stop stop-color="%23FF712E"/>%0A      <stop offset=".35" stop-color="%23FF4358"/>%0A      <stop offset="1" stop-color="%23EF39B1"/>%0A    </linearGradient>%0A    <linearGradient id="gold" x1="63" y1="27" x2="23" y2="103" gradientUnits="userSpaceOnUse">%0A      <stop stop-color="%23FFE565"/>%0A      <stop offset=".46" stop-color="%23FFC040"/>%0A      <stop offset="1" stop-color="%23FF892F"/>%0A    </linearGradient>%0A  </defs>%0A  <path fill="url(%23arc)" d="M35 99c10-12 17-25 29-25s19 13 29 25c-11-6-20-9-29-9s-18 3-29 9Z"/>%0A  <path fill="url(%23coral)" d="M64 27c8 0 14 4 19 12l27 46c5 8 3 15-4 16-6 1-10-2-14-8L69 55c-2-4-6-5-9-2l-8 9-5-18 8-12Z"/>%0A  <path fill="url(%23gold)" d="M64 27c6 0 11 2 15 7-5-1-9 3-12 8L36 94c-4 6-9 9-15 7-6-2-8-9-4-16l28-46c5-8 11-12 19-12Z"/>%0A</svg>%0A';

// src/client.tsx
var import_react2 = require("react");

// src/mobile/mandapi-account-contract.ts
function formatMandapiBalance(quota, status, locale = "en-US", quotaLabel = "quota", digits = 4) {
  if (!status || status.quotaPerUnit <= 0 || !status.displayInCurrency) {
    return new Intl.NumberFormat(locale).format(quota) + " " + quotaLabel;
  }
  const value = quota / status.quotaPerUnit;
  if (status.displayType === "CUSTOM") {
    const rate = status.customCurrencyExchangeRate ?? 0;
    if (!(rate > 0) || !Number.isFinite(rate) || !status.customCurrencySymbol) {
      return new Intl.NumberFormat(locale).format(quota) + " " + quotaLabel;
    }
    return status.customCurrencySymbol + " " + new Intl.NumberFormat(locale, {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits
    }).format(value * rate);
  }
  const label = status.displayType.length > 0 ? status.displayType : "credits";
  return new Intl.NumberFormat(locale, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits
  }).format(value) + " " + label;
}

// src/mobile/mandapi-portal.ts
var MANDAPI_PORTAL_TOPUP_URL = "https://app.mandapi.com/console/topup";
var MANDAPI_PORTAL_USAGE_URL = "https://app.mandapi.com/console/usage";

// src/client.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
var translations = {
  en: "Sign in|Available balance|Total used|Usage history|Add funds|Sign out|Refresh|Hide balance|Waiting for approval|Cancel|Last updated|Could not refresh|Try again|Session expired|Open authorization|Low balance alert|Language|Show balance|Authorization failed|Automatic",
  pt: "Entrar|Saldo dispon\xEDvel|Consumo acumulado|Hist\xF3rico de uso|Adicionar saldo|Sair|Atualizar|Ocultar saldo|Aguardando autoriza\xE7\xE3o|Cancelar|Atualizado \xE0s|Falha ao atualizar|Tentar novamente|Sess\xE3o expirada|Abrir autoriza\xE7\xE3o|Alerta de saldo baixo|Idioma|Mostrar saldo|Falha na autoriza\xE7\xE3o|Autom\xE1tico",
  es: "Iniciar sesi\xF3n|Saldo disponible|Consumo acumulado|Historial de uso|Recargar|Cerrar sesi\xF3n|Actualizar|Ocultar saldo|Esperando autorizaci\xF3n|Cancelar|Actualizado a las|Error al actualizar|Reintentar|Sesi\xF3n caducada|Abrir autorizaci\xF3n|Alerta de saldo bajo|Idioma|Mostrar saldo|Error de autorizaci\xF3n|Autom\xE1tico",
  zh: "\u767B\u5F55|\u53EF\u7528\u4F59\u989D|\u7D2F\u8BA1\u6D88\u8D39|\u6D88\u8D39\u660E\u7EC6|\u5B98\u7F51\u5145\u503C|\u9000\u51FA\u767B\u5F55|\u5237\u65B0|\u9690\u85CF\u4F59\u989D|\u7B49\u5F85\u6D4F\u89C8\u5668\u6388\u6743|\u53D6\u6D88|\u4E0A\u6B21\u66F4\u65B0|\u5237\u65B0\u5931\u8D25|\u91CD\u8BD5|\u767B\u5F55\u5DF2\u8FC7\u671F|\u6253\u5F00\u6388\u6743\u9875|\u4F4E\u4F59\u989D\u63D0\u9192|\u8BED\u8A00|\u663E\u793A\u4F59\u989D|\u6388\u6743\u5931\u8D25|\u81EA\u52A8"
};
function usePref(key, initial = "") {
  const [value, set] = (0, import_react2.useState)(
    () => localStorage.getItem("mandapi." + key) ?? initial
  );
  return [
    value,
    (v) => {
      localStorage.setItem("mandapi." + key, v);
      set(v);
    }
  ];
}
function Balance({
  running = false,
  side = false,
  wide = true,
  sessionId = "",
  select = void 0
}) {
  const [selection, language] = usePref("lang"), [masked, mask] = usePref("masked"), [threshold, limit] = usePref("limit", "0");
  const [, refreshLanguage] = (0, import_react2.useState)(0);
  (0, import_react2.useEffect)(() => {
    const change = () => refreshLanguage((n) => n + 1);
    window.addEventListener("languagechange", change);
    return () => window.removeEventListener("languagechange", change);
  }, []);
  const locale = resolveLocale(selection, [...navigator.languages || [], navigator.language], Intl.DateTimeFormat().resolvedOptions().locale);
  const [tab, view] = (0, import_react2.useState)(0);
  const w = words(locale);
  const t = (translations[locale.slice(0, 2)] || translations.pt).split("|");
  const labels = {
    pt: [
      "modelos",
      "Sincronizar",
      "Falha ao conectar",
      "Escolha MandAPI no seletor de modelos"
    ],
    es: [
      "modelos",
      "Sincronizar",
      "Error de conexi\xF3n",
      "Elige MandAPI en el selector de modelos"
    ],
    zh: [
      "\u4E2A\u6A21\u578B",
      "\u91CD\u65B0\u540C\u6B65",
      "\u8FDE\u63A5\u5931\u8D25",
      "\u5728\u8F93\u5165\u6846\u4E0B\u65B9\u7684\u6A21\u578B\u83DC\u5355\u9009\u62E9 MandAPI"
    ],
    en: [
      "models",
      "Sync",
      "Connection failed",
      "Choose MandAPI in the model selector"
    ]
  }[locale.slice(0, 2)] || [
    "models",
    "Sync",
    "Connection failed",
    "Choose MandAPI in the model selector"
  ];
  const [v, set] = (0, import_react2.useState)({ state: "loading" }), [open, toggle] = (0, import_react2.useState)(false), [busy, spin] = (0, import_react2.useState)(false);
  const root = (0, import_react2.useRef)(null), seq = (0, import_react2.useRef)(0), active = (0, import_react2.useRef)(false), wasRunning = (0, import_react2.useRef)(false);
  const ready = v.state === "ready", pending = v.state === "pending", error = v.state === "error";
  const refresh = (0, import_react2.useCallback)(
    async (action = "refresh") => {
      if (active.current && action === "refresh") return;
      const n = ++seq.current;
      active.current = true;
      spin(true);
      try {
        const res = await fetch("/api/mandapi/" + action, {
          method: "POST",
          headers: {
            "x-mandapi": "1",
            "x-session": encodeURIComponent(sessionId),
            "x-midnight": String((/* @__PURE__ */ new Date()).setHours(0, 0, 0, 0))
          },
          cache: "no-store",
          signal: AbortSignal.timeout(48e3)
        });
        if (n !== seq.current) return;
        if (res.status === 403) {
          set({ state: "forbidden" });
          return;
        }
        if (!res.ok) throw Error();
        const next = await res.json();
        if (n !== seq.current) return;
        if (next.url && /^https:\/\/app\.mandapi\.com\/client-connect\?flow_id=[\w-]{43}$/.test(
          next.url
        )) {
          if (action === "login")
            window.open(next.url, "_blank", "noopener,noreferrer");
        } else delete next.url;
        set(next);
      } catch {
        if (n === seq.current)
          set(
            (old) => old.state === "ready" ? { ...old, stale: true } : { state: "error" }
          );
      } finally {
        if (n === seq.current) {
          active.current = false;
          spin(false);
        }
      }
    },
    [sessionId]
  );
  (0, import_react2.useEffect)(() => {
    refresh();
    return () => {
      seq.current++;
      active.current = false;
    };
  }, [sessionId]);
  (0, import_react2.useEffect)(() => {
    if (!ready && !pending && !error && v.state !== "out") return;
    let timer;
    function schedule() {
      clearInterval(timer);
      timer = setInterval(
        () => refresh(),
        pending ? 2e3 : document.hidden ? 12e4 : running ? 5e3 : 3e4
      );
    }
    function focus() {
      schedule();
      if (!document.hidden) refresh();
    }
    schedule();
    document.addEventListener("visibilitychange", focus);
    window.addEventListener("focus", focus);
    window.addEventListener("online", focus);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", focus);
      window.removeEventListener("focus", focus);
      window.removeEventListener("online", focus);
    };
  }, [ready, pending, error, running, sessionId, v.state]);
  (0, import_react2.useEffect)(() => {
    if (!ready || typeof EventSource === "undefined") return;
    const events = new EventSource("/api/mandapi/events");
    let last = 0;
    events.onmessage = () => {
      if (!document.hidden && Date.now() - last >= 5e3) {
        last = Date.now();
        refresh();
      }
    };
    return () => events.close();
  }, [ready, sessionId]);
  (0, import_react2.useEffect)(() => {
    const done = wasRunning.current && !running;
    wasRunning.current = running;
    if (done && ready) {
      refresh();
      const id = setTimeout(() => refresh(), 3e3);
      return () => clearTimeout(id);
    }
  }, [running, sessionId]);
  (0, import_react2.useEffect)(() => {
    function outside(e) {
      if (!root.current?.contains(e.target)) toggle(false);
    }
    function escape(e) {
      if (e.key === "Escape") toggle(false);
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  const [, tick] = (0, import_react2.useState)(0);
  const live = (v.charges?.notices ?? []).filter((r) => r.until > Date.now());
  const expiry = live.length ? Math.min(...live.map((r) => r.until)) : 0;
  (0, import_react2.useEffect)(() => {
    if (!expiry) return;
    const timer = setTimeout(
      () => tick((n) => n + 1),
      Math.max(1, expiry - Date.now() + 5)
    );
    return () => clearTimeout(timer);
  }, [expiry]);
  const lastCharge = {
    zh: "\u6B64 Key \u6700\u8FD1\u6263\u8D39",
    pt: "\xDAltima cobran\xE7a da chave",
    es: "\xDAltimo cargo de la clave"
  }[locale.slice(0, 2)] || "Last charge on this key";
  const latest = v.charges?.latest;
  if (v.state === "forbidden") return null;
  const money = (q) => masked ? "\u2022\u2022\u2022\u2022\u2022\u2022" : formatMandapiBalance(q, v.status, locale);
  const charge = (q) => "\u2212" + (money(q) === money(0) ? formatMandapiBalance(q, v.status, locale, "quota", 6) : money(q));
  const status = v.status, custom = status?.displayType === "CUSTOM";
  const amount = status?.displayInCurrency && status.quotaPerUnit > 0 && (!custom || status.customCurrencySymbol && status.customCurrencyExchangeRate > 0) ? v.quota / status.quotaPerUnit * (custom ? status.customCurrencyExchangeRate : 1) : NaN;
  const low = ready && !masked && !v.stale && (v.quota <= 0 || amount <= Number(threshold));
  const stale = error || v.stale;
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { ref: root, className: side ? "mapi mapi-side" : "mapi", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("style", { children: `
 .mapi{position:relative;font:13px/1.45 system-ui;font-variant-numeric:tabular-nums;white-space:nowrap;color:inherit}
 .mapi button,.mapi a{font:inherit;color:inherit;background:none;border:0;cursor:pointer;padding:5px 7px;border-radius:7px;text-decoration:none}
 .mapi button:hover,.mapi a:hover{background:color-mix(in srgb,currentColor 9%,transparent)}
 .mapi .chip,.mapi section,.mapi input,.mapi select{border:1px solid color-mix(in srgb,currentColor 16%,transparent)}
 .mapi section{position:fixed;right:14px;top:54px;width:min(306px,94vw);max-height:80vh;overflow:auto;box-sizing:border-box;z-index:9999;background:Canvas;color:CanvasText;box-shadow:0 12px 40px #0002;padding:16px;border-radius:14px;display:grid;gap:11px;text-align:left}
 .mapi-side section{left:14px;right:auto;top:auto;bottom:78px}.dark .mapi section{color-scheme:dark}
 .mapi .row{display:flex;align-items:center;justify-content:space-between;gap:6px}
 .mapi small{opacity:.72;font-size:12px}
 .mapi .big{font-size:26px;font-weight:600;overflow-wrap:anywhere;white-space:normal}
 .mapi .cta{background:CanvasText;color:Canvas;padding:9px;text-align:center}
 .mapi input,.mapi select{border-radius:6px;color:inherit;background:Canvas;padding:3px}
 .mapi .chip,.mapi strong{display:inline-flex;align-items:center;gap:5px;-webkit-app-region:no-drag}
 .mapi img{width:23px;height:23px}
 .mapi .chip{padding:4px 8px}
 .mapi .cta:hover{background:#2354f4;color:white}
 .mapi .cta{background:#2354f4;color:white;border-radius:9px;font-weight:600}
 .mapi section{gap:12px;padding:18px;box-shadow:0 6px 28px #0002}
 .mapi section small{font-size:12px}
 .mapi .spend{position:fixed;right:16px;top:58px;border-radius:10px;background:Canvas;color:CanvasText;box-shadow:0 4px 20px #0002;z-index:9998;pointer-events:none;padding:9px 14px;border:1px solid color-mix(in srgb,currentColor 14%,transparent)}
 .mapi-side .spend{left:14px;right:auto;bottom:90px;top:auto}
 .dark .mapi .spend{color-scheme:dark}
 .mapi .debit{font-weight:600;color:#c25b12}
 .dark .mapi .debit{color:#ffb677}
 .mapi section{width:min(385px,95vw);max-height:min(78vh,780px);overscroll-behavior:contain}
 .mapi section nav{display:flex;background:color-mix(in srgb,currentColor 6%,transparent);padding:3px;border-radius:10px}
 .mapi section nav button{flex:1;font-size:12px}
 .mapi section nav button[aria-pressed=true]{background:Canvas;box-shadow:0 1px 4px #0002;font-weight:600}
 .mapi .stats{border-radius:10px;padding:10px 12px;background:color-mix(in srgb,#2354f4 7%,transparent);white-space:normal}
 .mapi .stats .row{margin:4px 0}
 .mapi .stats b{display:block;font-size:16px}
 .mapi .stats .row>div{flex:1}
 .mapi .model-list{max-height:36vh;overflow:auto}
 .mapi .receipt,.mapi .key-option,.mapi .model-item{white-space:normal;overflow-wrap:anywhere;padding:7px 0;border-bottom:1px solid color-mix(in srgb,currentColor 10%,transparent)}
 .mapi .model-item button{font-size:11px;padding:5px}
 .mapi button:disabled{cursor:default;opacity:.7}
 .mapi .model-item .star{font-size:18px}
 .mapi .star[aria-pressed=true]{color:#de8a06}
 .mapi .model-item .default-model{color:#3972ef;max-width:95px}
 .mapi .model-item div button{display:block}
 .mapi input{min-width:0}
 .mapi .warn{color:#d97706}
 ` }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
      "button",
      {
        className: "chip " + (low ? "warn" : ""),
        "aria-label": "MandAPI",
        "aria-expanded": open,
        onClick: () => {
          toggle(!open);
          if (!open && ready) refresh();
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src: mark_default, alt: "" }),
          wide ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: "MandAPI" }),
            " ",
            stale || low ? "\u26A0 " : "",
            ready ? money(v.quota) : pending || busy ? "\u2026" : error ? t[12] : t[0],
            " ",
            "\u25BE"
          ] }) : null
        ]
      }
    ),
    ready && !masked && !stale && !open && live.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "spend", role: "status", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: lastCharge }),
      live.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: r.model }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { className: "debit", children: charge(r.quota) })
      ] }, i))
    ] }),
    open && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { role: "dialog", "aria-label": "MandAPI", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("strong", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src: mark_default, alt: "" }),
          "MandAPI"
        ] }),
        ready && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            title: masked ? t[17] : t[7],
            onClick: () => mask(masked ? "" : "1"),
            children: masked ? t[17] : t[7]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { title: t[6], disabled: busy, onClick: () => refresh(), children: busy ? "\u2026" : "\u21BB" })
      ] }),
      stale && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { role: "alert", className: "warn", children: t[11] }),
      ready && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("nav", { children: w.slice(0, 4).map((label, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "button",
        {
          "aria-pressed": tab === i,
          onClick: () => view(i),
          children: label
        },
        i
      )) }),
      ready ? tab !== 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        Management,
        {
          ...{
            tab,
            w,
            v,
            locale,
            masked,
            charge,
            refresh,
            running,
            select
          }
        },
        tab
      ) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
        !masked && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          "small",
          {
            style: { whiteSpace: "normal", overflowWrap: "anywhere" },
            children: [
              v.account,
              " \xB7 ",
              v.group
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: t[1] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "big " + (low ? "warn" : ""), children: money(v.quota) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "row", children: [
          t[2],
          " ",
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { children: money(v.used) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Stats, { s: v.summary, w, money }),
        !masked && latest && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "last-charge", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: lastCharge }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { className: "debit", children: charge(latest.quota) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
            "small",
            {
              style: { whiteSpace: "normal", overflowWrap: "anywhere" },
              children: [
                latest.model,
                " \xB7",
                " ",
                new Date(latest.at).toLocaleString(locale)
              ]
            }
          )
        ] }),
        v.models && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("b", { className: v.models.issue ? "warn" : "", children: v.models.issue ? labels[2] : "\u2713 MandAPI \xB7 " + v.models.count + " " + labels[0] }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("button", { disabled: busy, onClick: () => refresh("sync"), children: [
              labels[1],
              " \u21BB"
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("small", { children: v.models.issue ? v.models.issue : labels[3] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("small", { children: [
          t[10],
          " ",
          new Date(v.time).toLocaleString(locale)
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          "a",
          {
            href: MANDAPI_PORTAL_USAGE_URL,
            target: "_blank",
            rel: "noreferrer",
            children: [
              t[3],
              " \u2197"
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          "a",
          {
            className: "cta",
            href: MANDAPI_PORTAL_TOPUP_URL,
            target: "_blank",
            rel: "noreferrer",
            children: [
              t[4],
              " \u2197"
            ]
          }
        ),
        Number.isFinite(amount) && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "row", children: [
          t[15],
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "input",
            {
              style: { width: 72 },
              type: "number",
              min: "0",
              step: "0.0001",
              value: threshold,
              onChange: (e) => limit(e.target.value)
            }
          )
        ] })
      ] }) : pending ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: t[8] }),
        v.url && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { href: v.url, target: "_blank", rel: "noreferrer", children: [
          t[14],
          " \u2197"
        ] })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
        v.state === "expired" && t[13],
        v.state === "failed" && t[18],
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            className: "cta",
            disabled: busy,
            onClick: () => refresh(error ? "refresh" : "login"),
            children: error ? t[12] : t[0] + " \xB7 MandAPI"
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "row", children: [
        t[16],
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          "select",
          {
            value: supported.includes(selection) ? selection : "",
            onChange: (e) => language(e.target.value),
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "", children: t[19] }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "pt-BR", children: "Portugu\xEAs (Brasil)" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "es", children: "Espa\xF1ol" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "en", children: "English" }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("option", { value: "zh-CN", children: "\u7B80\u4F53\u4E2D\u6587" })
            ]
          }
        )
      ] }),
      (ready || pending || error) && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { onClick: () => refresh("logout"), children: pending ? t[9] : t[5] })
    ] })
  ] });
}
var headers = 0;
var changes = new EventTarget();
function Header({ useSession, sessionId, select }) {
  const running = useSession((s) => s.running);
  (0, import_react2.useEffect)(() => {
    headers++;
    changes.dispatchEvent(new Event("change"));
    return () => {
      headers--;
      changes.dispatchEvent(new Event("change"));
    };
  }, []);
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
    Balance,
    {
      running,
      sessionId,
      select
    },
    sessionId
  );
}
function Sidebar({ wide }) {
  const [hidden, hide] = (0, import_react2.useState)(headers > 0);
  (0, import_react2.useEffect)(() => {
    const sync = () => hide(headers > 0);
    sync();
    changes.addEventListener("change", sync);
    return () => changes.removeEventListener("change", sync);
  }, []);
  return hidden ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Balance, { side: true, wide });
}
var inject = ["slots", "modelDirectories"];
function apply(ctx) {
  ctx.slots.inject(
    "conversation.session.header.utilities",
    () => ctx.slots.register(
      {
        name: "conversation.session.header.utilities",
        id: "mandapi",
        inject: (sessionId) => ({
          sessionId,
          select: ctx.modelDirectories ? (model) => ctx.modelDirectories.directoryFor(sessionId).select({ provider: "mandapi-connect", model }) : void 0
        }),
        order: 100
      },
      Header
    )
  );
  ctx.slots.inject(
    "sidebar.footer.action",
    () => ctx.slots.register(
      { name: "sidebar.footer.action", id: "mandapi", order: 100 },
      Sidebar
    )
  );
}
return module.exports}});
