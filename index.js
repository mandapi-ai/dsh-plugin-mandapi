// src/tracking.ts
import { AsyncLocalStorage } from "node:async_hooks";
import { channel } from "node:diagnostics_channel";
import { createHash } from "node:crypto";
import { join } from "node:path";
import { homedir } from "node:os";
import { mkdirSync, readFileSync, appendFileSync } from "node:fs";
var hash = (id) => createHash("sha256").update(id).digest("hex");
var store = () => join(process.env.DSH_HOME || join(homedir(), ".dsh"), "mandapi");
function tracking(ctx) {
  const ids = /* @__PURE__ */ new Map();
  const file2 = join(store(), "requests-v4.txt");
  try {
    for (const line of readFileSync(file2, "utf8").split("\n")) {
      if (/^[a-f0-9]{64} [a-f0-9]{64}$/.test(line))
        ids.set(line.slice(0, 64), line.slice(65));
    }
  } catch {
  }
  const scope = new AsyncLocalStorage();
  const requests = /* @__PURE__ */ new WeakMap();
  function capture({ request }) {
    const id = scope.getStore();
    if (id && String(request.origin) === "https://api.mandapi.com" && request.path.startsWith("/v1/"))
      requests.set(request, id);
  }
  function reply({ request, response }) {
    const id = requests.get(request);
    if (!id) return;
    const h = response.headers;
    for (let i = 0; i < h.length; i += 2) {
      if (String(h[i]).toLowerCase() !== "x-oneapi-request-id") continue;
      const key = hash(String(h[i + 1]));
      ids.set(key, id);
      try {
        mkdirSync(store(), { recursive: true });
        appendFileSync(file2, key + " " + id + "\n", { mode: 384 });
      } catch {
      }
    }
  }
  ctx.effect(() => {
    const create = channel("undici:request:create"), headers = channel("undici:request:headers");
    create.subscribe(capture);
    headers.subscribe(reply);
    return () => {
      create.unsubscribe(capture);
      headers.unsubscribe(reply);
      scope.disable();
    };
  });
  ctx.on(
    "llm/stream",
    (opts, next) => {
      if (opts.provider !== "mandapi-connect" || !opts.sessionId) return next();
      const id = hash(String(opts.sessionId));
      const stream = scope.run(id, next);
      return {
        [Symbol.asyncIterator]() {
          const iter = scope.run(id, () => stream[Symbol.asyncIterator]());
          return {
            next: () => scope.run(id, () => iter.next()),
            return: () => scope.run(
              id,
              () => iter.return?.() ?? Promise.resolve({ done: true })
            )
          };
        }
      };
    },
    { global: true, prepend: true }
  );
  return (request, session) => !!session && ids.get(hash(request)) === hash(session);
}

// src/mobile/mandapi-account-contract.ts
var MandapiAccountFailure = class extends Error {
  kind;
  status;
  constructor(kind, message, status = null) {
    super(message);
    this.name = "MandapiAccountFailure";
    this.kind = kind;
    this.status = status;
  }
};
function readRecord(value) {
  return typeof value === "object" && value !== null ? value : null;
}
function readNumber(record, key) {
  const value = record[key];
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}
function readString(record, key) {
  const value = record[key];
  return typeof value === "string" ? value : "";
}
function readEnvelope(payload) {
  const envelope = readRecord(payload);
  if (!envelope) {
    throw new MandapiAccountFailure("shape", "Account response was not an object");
  }
  if (envelope.success !== true) {
    const message = readString(envelope, "message") || "Account request was rejected";
    throw new MandapiAccountFailure("business", message);
  }
  return envelope;
}
function readSelfProfile(data) {
  const username = readString(data, "username");
  return {
    id: readNumber(data, "id"),
    username,
    displayName: readString(data, "display_name") || username,
    quota: readNumber(data, "quota"),
    usedQuota: readNumber(data, "used_quota"),
    group: readString(data, "group")
  };
}
function readTokenSummaries(items) {
  if (!Array.isArray(items)) {
    return [];
  }
  const tokens = [];
  for (const item of items) {
    const record = readRecord(item);
    if (!record) {
      continue;
    }
    tokens.push({
      id: readNumber(record, "id"),
      name: readString(record, "name"),
      status: readNumber(record, "status"),
      expiredTime: readNumber(record, "expired_time"),
      remainQuota: readNumber(record, "remain_quota"),
      unlimitedQuota: record.unlimited_quota === true,
      usedQuota: readNumber(record, "used_quota")
    });
  }
  return tokens;
}
function readMandapiStatusDisplay(data) {
  return {
    quotaPerUnit: readNumber(data, "quota_per_unit"),
    displayType: readString(data, "quota_display_type"),
    displayInCurrency: data.display_in_currency === true,
    ...readNumber(data, "custom_currency_exchange_rate") > 0 ? { customCurrencyExchangeRate: readNumber(data, "custom_currency_exchange_rate") } : {},
    ...readString(data, "custom_currency_symbol").trim() ? { customCurrencySymbol: readString(data, "custom_currency_symbol").trim() } : {}
  };
}

// src/storage.ts
import { spawn } from "node:child_process";
import { mkdir, readFile, writeFile, rename, rm } from "node:fs/promises";
import { join as join2 } from "node:path";
import { homedir as homedir2 } from "node:os";
var path = join2(process.env.DSH_HOME || join2(homedir2(), ".dsh"), "mandapi");
var file = join2(path, "session.dpapi");
var persistent = process.platform === "win32" && process.env.MANDAPI_MEMORY_ONLY !== "1";
var memory = null;
function protect(value, encrypt) {
  const script = `$ErrorActionPreference='Stop'
 Add-Type -AssemblyName System.Security
 $v=[Console]::In.ReadToEnd()
 $p=[Security.Cryptography.ProtectedData]
 $scope=[Security.Cryptography.DataProtectionScope]::CurrentUser
 ${encrypt ? "[Console]::Write([Convert]::ToBase64String($p::Protect([Text.Encoding]::UTF8.GetBytes($v),$null,$scope)))" : "[Console]::Write([Text.Encoding]::UTF8.GetString($p::Unprotect([Convert]::FromBase64String($v),$null,$scope)))"}`;
  return new Promise((resolve, reject) => {
    const ps = spawn(
      join2(
        process.env.SystemRoot,
        "System32/WindowsPowerShell/v1.0/powershell.exe"
      ),
      ["-NoProfile", "-NonInteractive", "-Command", script],
      { windowsHide: true, timeout: 1e4 }
    );
    let out = "";
    ps.stdout.on("data", (b) => out += b);
    ps.on("error", reject);
    ps.stdin.on("error", reject);
    ps.on(
      "close",
      (code) => code === 0 && out ? resolve(out) : reject(new Error("Credential storage unavailable"))
    );
    ps.stdin.end(value);
  });
}
async function readPairingKeychainItem(_key) {
  if (!persistent) return memory;
  try {
    return await protect(await readFile(file, "utf8"), false);
  } catch (e) {
    if (e.code === "ENOENT") return null;
    throw e;
  }
}
async function writePairingKeychainItem(_key, value) {
  if (!persistent) {
    memory = value;
    return;
  }
  await mkdir(path, { recursive: true });
  const temp = file + "." + process.pid;
  await writeFile(temp, await protect(value, true), { mode: 384 });
  await rename(temp, file);
}
async function deletePairingKeychainItem(_key) {
  memory = null;
  if (persistent) await rm(file, { force: true });
}

// src/mobile/native-request-timeout.ts
async function withNativeRequestTimeout(milliseconds, action) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), milliseconds);
  try {
    return await action(controller.signal);
  } finally {
    clearTimeout(timer);
  }
}

// src/mobile/native-account-transport.ts
var NATIVE_ACCOUNT_ORIGIN = "https://app.mandapi.com";
var STORAGE_KEY = "mandapi.native.account";
var memory2 = null;
var generation = 0;
var refreshing = null;
var mutations = Promise.resolve();
function identityFailure() {
  return new MandapiAccountFailure("identity", "MandAPI sign-in is missing or expired", 401);
}
function parseSession(value) {
  const data = readRecord(value);
  const user = data && readRecord(data.user);
  const session = data && readRecord(data.session);
  if (!data || !user || !session) throw identityFailure();
  const result = { access: readString(data, "access_token"), expiresAt: readNumber(data, "access_expires_at"), refresh: readString(data, "refresh_token"), userId: readNumber(user, "id"), sid: readString(session, "sid"), uncertain: false };
  if (!result.access || !result.refresh || !result.sid || result.userId <= 0 || result.expiresAt <= 0) throw identityFailure();
  return result;
}
function nativeAccountEpoch() {
  return generation;
}
function assertEpoch(expected) {
  if (expected !== generation) throw new MandapiAccountFailure("transport", "Account changed; discard old operation");
}
async function runNativeAccountMutation(expected, action) {
  const operation = mutations.then(async () => {
    assertEpoch(expected);
    await action();
    assertEpoch(expected);
  });
  mutations = operation.catch(() => {
  });
  await operation;
}
async function writeSession(session) {
  await writePairingKeychainItem(STORAGE_KEY, JSON.stringify({ refresh: session.refresh, userId: session.userId, sid: session.sid, uncertain: session.uncertain }));
}
async function persist(session, expected) {
  await runNativeAccountMutation(expected, () => writeSession(session));
}
async function saveNativeAccountSession(data, install, expectedEpoch = generation, signal, rollback) {
  const session = parseSession(data);
  assertEpoch(expectedEpoch);
  if (signal?.aborted) throw new Error("Sign-in cancelled");
  const expected = ++generation;
  memory2 = null;
  refreshing = null;
  const checkCancelled = () => {
    if (signal?.aborted) throw new Error("Sign-in cancelled");
  };
  await runNativeAccountMutation(expected, async () => {
    try {
      checkCancelled();
      await install?.(session.userId);
      checkCancelled();
      assertEpoch(expected);
      await writeSession(session);
      checkCancelled();
    } catch (error) {
      await deletePairingKeychainItem(STORAGE_KEY);
      await rollback?.();
      throw error;
    }
  });
  try {
    checkCancelled();
  } catch (error) {
    await clearNativeAccountSession(rollback, expected);
    throw error;
  }
  assertEpoch(expected);
  memory2 = session;
  return { userId: session.userId };
}
async function clearNativeAccountSession(cleanup, expectedEpoch) {
  if (expectedEpoch !== void 0 && expectedEpoch !== generation) return;
  const expected = ++generation;
  memory2 = null;
  refreshing = null;
  const operation = mutations.then(async () => {
    if (expected !== generation) return;
    await deletePairingKeychainItem(STORAGE_KEY);
    await cleanup?.();
  });
  mutations = operation.catch(() => {
  });
  await operation;
}
async function load(expected) {
  assertEpoch(expected);
  if (memory2) return memory2;
  const raw = await readPairingKeychainItem(STORAGE_KEY);
  assertEpoch(expected);
  if (memory2) return memory2;
  if (!raw) throw identityFailure();
  let record;
  try {
    record = readRecord(JSON.parse(raw));
  } catch {
    throw identityFailure();
  }
  if (!record) throw identityFailure();
  const session = { access: "", expiresAt: 0, refresh: readString(record, "refresh"), userId: readNumber(record, "userId"), sid: readString(record, "sid"), uncertain: record.uncertain === true };
  if (!session.refresh || !session.sid || session.userId <= 0) throw identityFailure();
  return session;
}
async function requestEnvelope(url, init) {
  return withNativeRequestTimeout(2e4, async (signal) => {
    let response;
    try {
      response = await fetch(url, { ...init, credentials: "omit", redirect: "error", signal });
    } catch {
      throw new MandapiAccountFailure("transport", "Could not reach MandAPI");
    }
    if (response.status === 401) throw identityFailure();
    if (!response.ok) throw new MandapiAccountFailure("business", "MandAPI request failed", response.status);
    try {
      return readEnvelope(await response.json());
    } catch (error) {
      if (error instanceof MandapiAccountFailure) throw error;
      throw new MandapiAccountFailure("shape", "Invalid MandAPI response");
    }
  });
}
async function refresh(session, expectedGeneration) {
  assertEpoch(expectedGeneration);
  if (memory2?.sid === session.sid) {
    session = memory2;
    if (session.expiresAt > Date.now() / 1e3 + 30) return session;
  }
  if (refreshing?.sid === session.sid && refreshing.epoch === expectedGeneration) return refreshing.promise;
  if (session.uncertain) throw new MandapiAccountFailure("business", "Please sign in again to recover this session");
  const promise = (async () => {
    await persist({ ...session, uncertain: true }, expectedGeneration);
    const envelope = await requestEnvelope(`${NATIVE_ACCOUNT_ORIGIN}/api/client-auth/refresh`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ refresh_token: session.refresh }) });
    const next = parseSession(envelope.data);
    assertEpoch(expectedGeneration);
    if (next.sid !== session.sid || next.userId !== session.userId) throw identityFailure();
    await persist(next, expectedGeneration);
    memory2 = next;
    return next;
  })();
  refreshing = { sid: session.sid, epoch: expectedGeneration, promise };
  try {
    return await promise;
  } catch (error) {
    if (generation === expectedGeneration) memory2 = { ...session, uncertain: true };
    throw error;
  } finally {
    if (refreshing?.promise === promise) refreshing = null;
  }
}
async function nativeAccountRequest(path2, init = {}, expectedGeneration = generation) {
  if (!path2.startsWith("/") || path2.startsWith("//")) throw new Error("Invalid account route");
  try {
    let session = await load(expectedGeneration);
    if (session.expiresAt <= Date.now() / 1e3 + 30) session = await refresh(session, expectedGeneration);
    assertEpoch(expectedGeneration);
    const envelope = await requestEnvelope(`${NATIVE_ACCOUNT_ORIGIN}/api/client${path2}`, { ...init, headers: { "content-type": "application/json", accept: "application/json", authorization: `Bearer ${session.access}` } });
    assertEpoch(expectedGeneration);
    return envelope;
  } catch (error) {
    assertEpoch(expectedGeneration);
    throw error;
  }
}

// src/management.ts
async function catalog() {
  try {
    const res = await fetch("https://app.mandapi.com/catalog.json", {
      redirect: "error",
      credentials: "omit",
      signal: AbortSignal.timeout(5500)
    });
    const data = await res.json();
    if (!res.ok || data.currency !== "BRL" || data.unit !== "per_million_tokens")
      return {};
    return Object.fromEntries(
      data.models.filter(
        (m) => m.priced && Number.isFinite(m.inputPriceBrl) && Number.isFinite(m.outputPriceBrl)
      ).map((m) => [m.id, [m.inputPriceBrl, m.outputPriceBrl]])
    );
  } catch {
    return {};
  }
}
async function keys(request = nativeAccountRequest) {
  const epoch = nativeAccountEpoch();
  const [binding, page] = await Promise.all([
    request("/model-credential", {}, epoch),
    request("/model-credentials/candidates?page=1&page_size=100", {}, epoch)
  ]);
  const b = readRecord(binding.data), p = readRecord(page.data);
  if (!b || !Array.isArray(p?.items) || !Number.isSafeInteger(b.binding_version))
    throw Error();
  const options = readTokenSummaries(p.items).map((t) => ({
    id: t.id,
    name: t.name,
    enabled: t.status === 1 && (t.expiredTime <= 0 || t.expiredTime > Date.now() / 1e3) && (t.unlimitedQuota || t.remainQuota > 0)
  }));
  return {
    options,
    version: b.binding_version,
    selected: b.token_id ?? null,
    source: b.source
  };
}
async function bindKey(id, version, request = nativeAccountRequest) {
  const epoch = nativeAccountEpoch();
  const k = await keys(request);
  if (version !== k.version || !k.options.some((o) => o.enabled && o.id === id))
    throw Error();
  await request(
    "/model-credential",
    {
      method: "POST",
      body: JSON.stringify({
        mode: "existing",
        token_id: id,
        expected_version: version
      })
    },
    epoch
  );
}

// src/billing.ts
function billing(readKey, send = fetch) {
  let known, latest, notices = [];
  let rows = [];
  let limited = false, unavailable = true, lastRead = 0;
  function summary(session, midnight, matches) {
    const history = rows.slice(0, 10).map(({ id, ...receipt }) => receipt);
    const today = rows.filter((r) => r.at >= midnight).reduce((sum, r) => sum + r.quota, 0);
    const attributed = session ? rows.filter((r) => matches(r.id, session)) : [];
    return {
      history,
      today,
      session: attributed.length ? attributed.reduce((sum, r) => sum + r.quota, 0) : null,
      matched: attributed.length,
      limited: limited && (!rows.length || rows[rows.length - 1].at >= midnight),
      unavailable
    };
  }
  let balance, used, epoch = 0, retry = false;
  async function update(q, u) {
    const version = epoch;
    if (!known || Date.now() - lastRead > 6e4 || retry || balance !== q || used !== u) {
      try {
        const key = await readKey();
        if (!key || epoch !== version) return;
        const res = await send("https://api.mandapi.com/api/log/token", {
          credentials: "omit",
          redirect: "error",
          signal: AbortSignal.timeout(3500),
          headers: {
            authorization: "Bearer " + key,
            accept: "application/json"
          }
        });
        if (!res.ok) throw Error();
        const payload = await res.json();
        if (!payload.success || !Array.isArray(payload.data)) throw Error();
        if (version !== epoch) return;
        const entries = [];
        const seen = /* @__PURE__ */ new Set(), fresh = [];
        let first;
        for (const row of payload.data) {
          if (row?.type !== 2 || !Number.isSafeInteger(row.quota) || row.quota <= 0 || typeof row.request_id !== "string" || !row.request_id || seen.has(row.request_id) || !Number.isFinite(row.created_at))
            continue;
          seen.add(row.request_id);
          const item = {
            quota: row.quota,
            model: typeof row.model_name === "string" ? row.model_name : "",
            at: row.created_at * 1e3
          };
          entries.push({ ...item, id: row.request_id });
          first ??= item;
          if (known && !known.has(row.request_id) && item.at >= Date.now() - 18e4)
            fresh.push(item);
        }
        const now = Date.now();
        rows = entries.sort((a, b) => b.at - a.at);
        lastRead = now;
        unavailable = false;
        limited = payload.data.length >= 1e3;
        notices = [
          ...fresh.map((item) => ({ ...item, until: now + 3500 })),
          ...notices.filter((r) => r.until > now)
        ].slice(0, 3);
        latest = first ?? latest;
        known = new Set([...seen, ...known ?? []].slice(0, 512));
        retry = used !== void 0 && u > used && !fresh.length && !retry;
        balance = q;
        used = u;
      } catch {
        if (version === epoch) {
          retry = true;
          unavailable = true;
        }
      }
    }
    return { latest, notices: notices.filter((r) => r.until > Date.now()) };
  }
  function reset() {
    epoch++;
    rows = [];
    unavailable = true;
    lastRead = 0;
    limited = false;
    known = latest = balance = used = void 0;
    retry = false;
    notices = [];
  }
  return { update, reset, summary };
}

// src/models.ts
var endpoint = "https://api.mandapi.com/v1";
var ref = "MANDAPI_DSH_CONNECT_API_KEY";
var route = "mandapi-connect";
function chatModels(items) {
  const ids = /* @__PURE__ */ new Set();
  if (Array.isArray(items))
    for (const item of items) {
      const model = readRecord(item);
      if (!model || typeof model.id !== "string" || !model.id.trim() || /[\x00-\x1f]/.test(model.id))
        continue;
      if (!Array.isArray(model.supported_endpoint_types) || !model.supported_endpoint_types.includes("openai"))
        continue;
      ids.add(model.id);
    }
  return [...ids].sort().map((id) => ({ id, name: id }));
}
async function resolveConnection(request = nativeAccountRequest, send = fetch) {
  const epoch = nativeAccountEpoch();
  const binding = readRecord(
    (await request("/model-credential", {}, epoch)).data
  );
  if (!binding || !readString(binding, "source")) throw Error("binding");
  const fresh = binding.source === "unconfigured";
  const response = await request(
    fresh ? "/model-credential" : "/model-credential/resolve",
    {
      method: "POST",
      body: JSON.stringify(
        fresh ? {
          mode: "automatic",
          expected_version: readNumber(binding, "binding_version")
        } : {}
      )
    },
    epoch
  );
  const data = readRecord(response.data);
  if (!data || data.endpoint !== endpoint || typeof data.key !== "string" || !data.key.trim())
    throw Error("credential");
  const key = data.key.trim();
  const res = await send(endpoint + "/models", {
    credentials: "omit",
    redirect: "error",
    signal: AbortSignal.timeout(15e3),
    headers: { authorization: "Bearer " + key, accept: "application/json" }
  });
  if (!res.ok) throw Error("catalog");
  const models = chatModels((await res.json())?.data);
  if (!models.length) throw Error("empty");
  return { key, models };
}
function modelBridge(ctx, resolve = resolveConnection) {
  const receipts = billing(
    async () => registration ? (await ctx.credentials.resolve(ref))?.value : void 0
  );
  let list = [], prices = {}, priceUntil = 0;
  async function directory() {
    if (Date.now() > priceUntil) {
      prices = await catalog();
      priceUntil = Date.now() + (Object.keys(prices).length ? 36e5 : 3e4);
    }
    const d = ctx.agentDefaultModel.currentSelection();
    return {
      models: list.map((id) => ({ id, price: prices[id] ?? null })),
      defaultId: d.provider === route ? d.model : null
    };
  }
  async function choose(model) {
    if (!list.includes(model)) throw Error("model");
    const selection = { provider: route, model };
    await ctx.llm.resolveCallConfig(selection);
    await ctx.agentDefaultModel.saveSelection(selection);
    return directory();
  }
  async function switchKey(id, v) {
    const token = version;
    await bindKey(id, v);
    if (version !== token) throw Error();
    await clear();
    if (version !== token + 1) throw Error();
    const result = await sync(true);
    if (result.issue) throw Error();
    return keys();
  }
  let registration, version = 0, validUntil = 0, count = 0, queue = Promise.resolve(), issue = "";
  async function sync(force = false) {
    const token = version;
    const task = queue.then(async () => {
      if (token !== version || !force && Date.now() < validUntil) return;
      let stage = "credential";
      try {
        const { key, models } = await resolve();
        if (token !== version) return;
        stage = "storage";
        const current = await ctx.credentials.resolve(ref);
        if (token !== version) return;
        if (current?.value !== key) {
          receipts.reset();
          await ctx.credentials.set(ref, key);
        }
        if (token !== version) return;
        stage = "provider";
        const profile = {
          displayName: "MandAPI",
          api: "openai-completions",
          apiKeyEnv: ref,
          baseURL: endpoint,
          models
        };
        if (registration) registration.replace(profile);
        else registration = ctx.piAiProviders.register(route, profile);
        list = models.map((m) => m.id);
        count = models.length;
        issue = "";
        validUntil = Date.now() + 6e5;
      } catch (e) {
        if (token !== version) return;
        issue = e instanceof Error && ["empty", "binding", "catalog", "credential"].includes(e.message) ? e.message : stage;
        validUntil = Date.now() + 3e4;
      }
    });
    queue = task.catch(() => {
    });
    await task;
    return { count, issue };
  }
  function clear() {
    version++;
    receipts.reset();
    registration?.();
    registration = void 0;
    validUntil = 0;
    list = [];
    count = 0;
    issue = "";
    const task = queue.then(() => ctx.credentials.unset(ref));
    queue = task.catch(() => {
    });
    return task;
  }
  return {
    sync,
    directory,
    choose,
    keys,
    switchKey,
    receipts,
    clear,
    dispose() {
      version++;
    }
  };
}

// src/index.ts
import { randomBytes } from "node:crypto";

// src/mobile/native-account-browser-auth.ts
import { createHash as createHash2 } from "node:crypto";
import { Buffer } from "buffer";

// src/mobile/native-account-auth-request.ts
var NativeAccountSignInFailure = class extends Error {
  constructor(reason, status = null) {
    super(`MandAPI sign-in failed: ${reason}`);
    this.reason = reason;
    this.status = status;
    this.name = "NativeAccountSignInFailure";
  }
  reason;
  status;
};
function assertNativeSignInActive(signal) {
  if (signal.aborted) {
    throw new NativeAccountSignInFailure("cancelled");
  }
}
async function runNativeSignInOperation(signal, action, timeoutMs) {
  assertNativeSignInActive(signal);
  const request = new AbortController();
  let stop;
  const interrupted = new Promise((_resolve, reject) => {
    stop = reject;
  });
  const cancel = () => {
    stop(new NativeAccountSignInFailure("cancelled"));
    request.abort();
  };
  signal.addEventListener("abort", cancel, { once: true });
  const timer = timeoutMs === void 0 ? void 0 : setTimeout(() => {
    stop(new NativeAccountSignInFailure("timeout"));
    request.abort();
  }, timeoutMs);
  try {
    const result = await Promise.race([
      interrupted,
      Promise.resolve().then(() => {
        assertNativeSignInActive(signal);
        return action(request.signal);
      })
    ]);
    assertNativeSignInActive(signal);
    return result;
  } finally {
    if (timer !== void 0) {
      clearTimeout(timer);
    }
    signal.removeEventListener("abort", cancel);
  }
}
async function waitForNativeSignInPoll(milliseconds, signal) {
  assertNativeSignInActive(signal);
  return new Promise((resolve, reject) => {
    const cancel = () => {
      clearTimeout(timer);
      signal.removeEventListener("abort", cancel);
      reject(new NativeAccountSignInFailure("cancelled"));
    };
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", cancel);
      resolve();
    }, milliseconds);
    signal.addEventListener("abort", cancel, { once: true });
  });
}

// src/mobile/native-account-browser-auth.ts
var ORIGIN = "https://app.mandapi.com";
var REQUEST_TIMEOUT_MS = 2e4;
function nativeBase64Url(bytes) {
  return Buffer.from(bytes).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function rejectHttpStatus(status) {
  if (status === 404) {
    throw new NativeAccountSignInFailure("unavailable", status);
  }
  if (status === 429) {
    throw new NativeAccountSignInFailure("rate-limited", status);
  }
  if (status === 401 || status === 403) {
    throw new NativeAccountSignInFailure("identity", status);
  }
  if (status === 408) {
    throw new NativeAccountSignInFailure("timeout", status);
  }
  if (status >= 500) {
    throw new NativeAccountSignInFailure("server", status);
  }
  throw new MandapiAccountFailure("business", "MandAPI authorization request was rejected", status);
}
async function exchangeNativeBrowserLogin(options) {
  assertNativeSignInActive(options.signal);
  options.onPhase?.("starting");
  const post = (route2, body) => runNativeSignInOperation(
    options.signal,
    async (signal) => {
      let response;
      try {
        response = await options.fetch(`${ORIGIN}/api/client-auth/${route2}`, {
          method: "POST",
          credentials: "omit",
          headers: { "content-type": "application/json", accept: "application/json" },
          body: JSON.stringify(body),
          signal
        });
      } catch {
        throw new NativeAccountSignInFailure("network");
      }
      assertNativeSignInActive(options.signal);
      if (route2 === "exchange" && response.status === 202) {
        return { pending: true, data: null };
      }
      if (!response.ok) {
        rejectHttpStatus(response.status);
      }
      let payload;
      try {
        payload = await response.json();
      } catch {
        throw new NativeAccountSignInFailure("invalid-response");
      }
      assertNativeSignInActive(options.signal);
      return { pending: false, data: readEnvelope(payload).data };
    },
    REQUEST_TIMEOUT_MS
  );
  const challenge = nativeBase64Url(createHash2("sha256").update(options.verifier).digest());
  const start = await post("start", { client_id: "mandapi-mobile", code_challenge: challenge });
  const data = readRecord(start.data);
  const flowId = data ? readString(data, "flow_id") : "";
  if (!/^[A-Za-z0-9_-]{43}$/.test(flowId)) {
    throw new NativeAccountSignInFailure("invalid-response");
  }
  await runNativeSignInOperation(
    options.signal,
    async () => {
      try {
        await options.openBrowser(`${ORIGIN}/client-connect?flow_id=${flowId}`);
      } catch {
        throw new NativeAccountSignInFailure("browser");
      }
    },
    REQUEST_TIMEOUT_MS
  );
  assertNativeSignInActive(options.signal);
  options.onPhase?.("awaiting-approval");
  for (let attempt = 0; attempt < 150; attempt++) {
    const result = await post("exchange", { flow_id: flowId, code_verifier: options.verifier });
    if (!result.pending) {
      return result.data;
    }
    const wait = options.wait;
    if (wait) {
      await runNativeSignInOperation(options.signal, () => wait(2e3));
    } else {
      await waitForNativeSignInPoll(2e3, options.signal);
    }
  }
  throw new NativeAccountSignInFailure("timeout");
}

// src/index.ts
var name = "mandapi";
var inject = [
  "webServer",
  "piAiProviders",
  "credentials",
  "agentDefaultModel",
  "llm"
];
async function display() {
  try {
    const res = await fetch(NATIVE_ACCOUNT_ORIGIN + "/api/status", {
      redirect: "error",
      signal: AbortSignal.timeout(7e3)
    });
    if (!res.ok) return null;
    const data = readRecord(readEnvelope(await res.json()).data);
    return data ? readMandapiStatusDisplay(data) : null;
  } catch {
    return null;
  }
}
function account(bridge) {
  let id = 0, serial = 0, approvalUrl = "", pending, cached, flight;
  let config, validUntil = 0, failure = false, initialized = false;
  async function update(version) {
    try {
      if (!initialized) {
        const raw = await readPairingKeychainItem("mandapi.native.account");
        if (version !== serial) return { state: "out" };
        id = raw ? JSON.parse(raw).userId : 0;
        initialized = true;
      }
      if (!id) return { state: failure ? "failed" : "out" };
      const [result, status] = await Promise.all([
        nativeAccountRequest("/me"),
        Date.now() < validUntil ? config : display()
      ]);
      if (version !== serial) return { state: "out" };
      const data = readRecord(result.data);
      if (!data || data.id !== id || !Number.isFinite(data.quota) || !Number.isFinite(data.used_quota))
        throw Error();
      const p = readSelfProfile(data);
      if (status) {
        config = status;
        validUntil = Date.now() + 3e5;
      }
      const models = await bridge?.sync();
      if (version !== serial) return { state: "out" };
      const charges = await bridge?.receipts.update(p.quota, p.usedQuota);
      if (version !== serial) return { state: "out" };
      cached = {
        charges,
        models,
        state: "ready",
        account: p.displayName || p.username,
        group: p.group,
        quota: p.quota,
        used: p.usedQuota,
        status: status ?? null,
        time: Date.now()
      };
      return cached;
    } catch (e) {
      if (version !== serial) return { state: "out" };
      if (e instanceof MandapiAccountFailure && (e.kind === "identity" || e.message.includes("recover this session"))) {
        await logout();
        return { state: "expired" };
      }
      return cached ? { ...cached, stale: true } : { state: "error" };
    }
  }
  function refresh2() {
    if (pending) return Promise.resolve({ state: "pending", url: approvalUrl });
    if (!flight) {
      const p = update(serial).finally(() => {
        if (flight === p) flight = void 0;
      });
      flight = p;
    }
    return flight;
  }
  async function logout() {
    serial++;
    pending?.abort();
    approvalUrl = "";
    pending = void 0;
    id = 0;
    failure = false;
    initialized = true;
    cached = flight = config = void 0;
    validUntil = 0;
    await Promise.all([clearNativeAccountSession(), bridge?.clear()]);
    return { state: "out" };
  }
  async function login() {
    if (pending || id) return refresh2();
    const token = new AbortController(), version = ++serial, epoch = nativeAccountEpoch();
    pending = token;
    failure = false;
    return new Promise((resolve) => {
      exchangeNativeBrowserLogin({
        verifier: randomBytes(32).toString("base64url"),
        signal: token.signal,
        fetch: (url, init) => fetch(url, { ...init, redirect: "error" }),
        openBrowser: async (url) => {
          if (token.signal.aborted || version !== serial) throw Error();
          approvalUrl = url;
          resolve({ state: "pending", url });
        }
      }).then(async (data) => {
        if (version !== serial) return;
        const saved = await saveNativeAccountSession(
          data,
          void 0,
          epoch,
          token.signal
        );
        if (version === serial) {
          id = saved.userId;
          initialized = true;
        }
      }).catch(() => {
        if (version === serial) failure = true;
        resolve({ state: "failed" });
      }).finally(() => {
        if (pending === token) {
          pending = void 0;
          approvalUrl = "";
        }
      });
    });
  }
  return {
    refresh: refresh2,
    async sync() {
      if (id && bridge) await bridge.sync(true);
      return refresh2();
    },
    login,
    logout,
    dispose() {
      serial++;
      bridge?.dispose();
      pending?.abort();
    }
  };
}
function apply(ctx) {
  const bridge = modelBridge(ctx);
  const api = account(bridge);
  const matches = tracking(ctx);
  let switching = false;
  if (ctx.piAiProviders && ctx.credentials) void api.refresh().catch(() => {
  });
  const listeners = /* @__PURE__ */ new Set();
  ctx.on("session/event", (_session, event) => {
    if (event.type === "step/end" || event.type === "turn/end") {
      for (const res of listeners) res.write("data: refresh\n\n");
    }
  });
  ctx.effect(
    () => ctx.webServer.register({
      kind: "exact",
      path: "/api/mandapi/events",
      auth: "required",
      handler(req, res, peer) {
        if (peer?.principal.kind !== "owner" || req.method !== "GET" || req.headers["sec-fetch-site"] !== "same-origin") {
          res.writeHead(403);
          res.end();
          return;
        }
        res.writeHead(200, {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache, no-store, no-transform",
          "X-Accel-Buffering": "no"
        });
        res.write(": connected\n\n");
        listeners.add(res);
        const beat = setInterval(() => res.write(": alive\n\n"), 25e3);
        res.on("close", () => {
          listeners.delete(res);
          clearInterval(beat);
        });
      }
    })
  );
  ctx.effect(() => () => {
    for (const res of listeners) res.end();
  });
  ctx.effect(() => () => api.dispose());
  for (const action of [
    "login",
    "refresh",
    "logout",
    "sync",
    "directory",
    "choose",
    "keys",
    "switch"
  ]) {
    ctx.effect(
      () => ctx.webServer.register({
        kind: "exact",
        path: "/api/mandapi/" + action,
        auth: "required",
        async handler(req, res, peer) {
          res.setHeader("Cache-Control", "no-store");
          res.setHeader("Content-Type", "application/json");
          if (peer?.principal.kind !== "owner" || req.method !== "POST" || req.headers["x-mandapi"] !== "1" || req.headers["sec-fetch-site"] && req.headers["sec-fetch-site"] !== "same-origin") {
            res.statusCode = 403;
            res.end("{}");
            return;
          }
          try {
            const h = req.headers;
            if (["directory", "choose", "keys", "switch"].includes(action)) {
              if ((await api.refresh()).state !== "ready") throw Error();
              if (action === "directory")
                return res.end(JSON.stringify(await bridge.directory()));
              if (action === "choose")
                return res.end(
                  JSON.stringify(
                    await bridge.choose(decodeURIComponent(h["x-model"]))
                  )
                );
              if (action === "keys")
                return res.end(JSON.stringify(await bridge.keys()));
              if (switching) throw Error();
              switching = true;
              try {
                return res.end(
                  JSON.stringify(
                    await bridge.switchKey(
                      Number(h["x-id"]),
                      Number(h["x-version"])
                    )
                  )
                );
              } finally {
                switching = false;
              }
            }
            const result = await api[action]();
            if (result.state === "ready") {
              const session = decodeURIComponent(h["x-session"] || "");
              const summary = bridge.receipts.summary(
                session,
                Number(h["x-midnight"]) || (/* @__PURE__ */ new Date()).setHours(0, 0, 0, 0),
                matches
              );
              return res.end(JSON.stringify({ ...result, summary }));
            }
            res.end(JSON.stringify(result));
          } catch {
            res.statusCode = 503;
            res.end('{"state":"error"}');
          }
        }
      })
    );
  }
}
export {
  account,
  apply,
  inject,
  name
};
