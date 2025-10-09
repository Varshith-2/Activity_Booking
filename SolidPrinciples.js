// Solid Principles 

// 1. Single Respensobility Principle 
// According to this principle a class should have a single responsibility or a single task 
// Every module/class/function should have ONE reason to change.
// Keep responsibilities isolated — e.g., validation, DB, and response logic separated.
// Makes code easier to test, maintain, and reuse.
// userController.bad.js
import fs from "node:fs/promises";

export async function createUser(req, res) {
  // validation
  if (!req.body.email) return res.status(400).json({ error: "email required" });

  // persistence
  const users = JSON.parse(await fs.readFile("./users.json", "utf8"));
  users.push({ email: req.body.email });
  await fs.writeFile("./users.json", JSON.stringify(users, null, 2));

  // response formatting
  res.status(201).json({ ok: true });
}

// userRepo.js
import fs from "node:fs/promises";
const DB = "./users.json";
export const userRepo = {
  async add(user) {
    const users = JSON.parse(await fs.readFile(DB, "utf8").catch(() => "[]"));
    users.push(user);
    await fs.writeFile(DB, JSON.stringify(users, null, 2));
    return user;
  },
};

// userService.js
export const userService = {
  async create({ email }) {
    if (!email) throw new Error("email required");
    return userRepo.add({ email });
  },
};

// userController.good.js
import { userService } from "./userService.js";
export async function createUser(req, res) {
  try {
    const user = await userService.create({ email: req.body.email });
    res.status(201).json({ ok: true, user });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}

// variation (functional SRP via tiny pure functions)
// srp.functional.js
const validate = ({ email }) => {
  if (!email) throw new Error("email required");
  return { email };
};
const save = (repo) => (user) => repo.add(user);
const toResponse = (user) => ({ status: 201, body: { ok: true, user } });

export const createUser = (repo) => (req) =>
  Promise.resolve(req.body)
    .then(validate)
    .then(save(repo))
    .then(toResponse);

// 2.Open/Closed Principle (OCP)
// Software entities should be OPEN for extension but CLOSED for modification.
// Add new behavior via new classes/functions instead of editing existing ones.
// Prevents breaking old code when adding new features.

// price.bad.js
export function price(order, type) {
  switch (type) {
    case "regular": return order.base;
    case "blackFriday": return order.base * 0.5;
    default: throw new Error("unknown type");
  }
}

// price.strategies.js
export const strategies = {
  regular: (o) => o.base,
  blackFriday: (o) => o.base * 0.5,
};

export function getPricer(strategyMap = strategies) {
  return (kind) => {
    const fn = strategyMap[kind];
    if (!fn) throw new Error(`unknown pricing: ${kind}`);
    return (order) => fn(order);
  };
}

// usage
const pricer = getPricer();
const price = pricer("regular")({ base: 100 }); // 100

// variation (plugin registry / late binding)
// price.registry.js
const registry = new Map();
export const registerPriceRule = (name, fn) => registry.set(name, fn);
export const priceWith = (name, order) => {
  const fn = registry.get(name);
  if (!fn) throw new Error(`no rule ${name}`);
  return fn(order);
};

// add new rule without touching core:
registerPriceRule("loyalty10", (o) => o.base * 0.9);

//3.Liskov Substitution Principle (LSP)
// Subclasses (or derived types) must be substitutable for their base classes.
// A child should never break the behavior expected of the parent.
// Ensures reliable polymorphism and predictable contracts.

// repo.bad.js
class OrderRepo {
  save(order) { /* writes to DB, returns saved order */ return order; }
}
class CachedOrderRepo extends OrderRepo {
  save(order) { return null; } // breaks contract (should return order)
}

// repo.good.js
export class OrderRepo {
  async save(order) { /* ... persist ... */ return { ...order, id: "1" }; }
}

export class CachedOrderRepo extends OrderRepo {
  constructor(inner, cache) { super(); this.inner = inner; this.cache = cache; }
  async save(order) {
    const saved = await this.inner.save(order);
    await this.cache.set(saved.id, saved);
    return saved; // same postconditions as base
  }
}

// usage: any(OrderRepo) <- works with CachedOrderRepo too

//variation (LSP with duck-typing + tests)
// lsp.duck.js
export function worksLikeRepo(repo) {
  return typeof repo.save === "function";
}
export async function saveOrder(repo, order) {
  if (!worksLikeRepo(repo)) throw new Error("not a repo");
  const saved = await repo.save(order);
  if (!saved || !saved.id) throw new Error("invalid return");
  return saved;
}

//4.Interface Segregation Principle (ISP)
// Don’t force a class or function to depend on methods it doesn’t use.
// Split large interfaces into smaller, focused ones.
// Keeps dependencies minimal and avoids "fat" objects.

// notifier.bad.js
export class MegaClient {
  sendEmail() {}
  sendSms() {}
  sendPush() {}
  generatePdf() {}
  translate() {}
  // many unrelated methods...
}

// isp.good.js
export const EmailSender = (tx) => ({ sendEmail: (m) => tx.email(m) });
export const SmsSender   = (tx) => ({ sendSms:   (m) => tx.sms(m) });

export function SignupFlow({ emailSender }) {
  return {
    async run(user) {
      // only needs emailSender interface
      await emailSender.sendEmail({ to: user.email, subject: "Welcome!" });
    },
  };
}

// Variation(command per Interface)
// wiring (choose only needed parts)
import * as tx from "./transport.js";
const emailSender = EmailSender(tx);
const flow = SignupFlow({ emailSender });

// isp.commands.js
export const makeMailer = (send) => (msg) => send("email", msg);
export const makeTexter = (send) => (msg) => send("sms", msg);

// consumer picks only one:
const send = async (kind, msg) => {/* route */};
const mail = makeMailer(send);
// const text = makeTexter(send); // only if needed

//5.Dependency Inversion Principle (DIP)
// High-level modules shouldn’t depend on low-level modules.
// Both should depend on abstractions (interfaces, injected functions).
// Improves testability, flexibility, and reduces tight coupling.

// dip.bad.js
import fs from "node:fs/promises";
export async function audit(line) {
  await fs.appendFile("./audit.log", line + "\n"); // hard dependency
}

// dip.good.js
export function makeAuditor({ appendLine }) {
  return {
    async audit(line) { await appendLine(line); },
  };
}

// low-level #1: file
import fs from "node:fs/promises";
const fileAppender = { appendLine: (l) => fs.appendFile("./audit.log", l + "\n") };
export const fileAuditor = makeAuditor(fileAppender);

// low-level #2: stdout
const consoleAppender = { appendLine: (l) => Promise.resolve(process.stdout.write(l + "\n")) };
export const consoleAuditor = makeAuditor(consoleAppender);

// usage
await fileAuditor.audit("user:123 logged in");

// dip.container.js
export const container = new Map();
export const provide = (token, impl) => container.set(token, impl);
export const use = (token) => container.get(token);

// variation (DIP via higher-order function + DI container)
// define abstractions as tokens
const TOKENS = { Logger: Symbol("Logger"), Repo: Symbol("Repo") };

export const makeUserService = (c) => ({
  async create(u) {
    const repo = c(TOKENS.Repo);
    const log  = c(TOKENS.Logger);
    const saved = await repo.add(u);
    log.info("created", saved.id);
    return saved;
  },
});

// wire
provide(TOKENS.Logger, { info: console.log });
provide(TOKENS.Repo, { add: async (u) => ({ ...u, id: "42" }) });

// run
const userService = makeUserService((t) => use(t));
await userService.create({ email: "a@b.com" });

// solid.smoke.test.js (pseudo)
import assert from "node:assert/strict";
import { getPricer } from "./price.strategies.js";
import { saveOrder } from "./lsp.duck.js";

await (async function testOCP() {
  const pricer = getPricer({ student: (o) => o.base * 0.8 });
  assert.equal(pricer("student")({ base: 100 }), 80);
})();

await (async function testLSP() {
  const repo = { save: async (o) => ({ ...o, id: "1" }) };
  const saved = await saveOrder(repo, { total: 10 });
  assert.equal(saved.id, "1");
})();


