import assert from "node:assert/strict";
import test from "node:test";
import {
  ADMIN_LOGIN_LOCK_MS,
  ADMIN_LOGIN_MAX_ATTEMPTS,
  ADMIN_LOGIN_WINDOW_MS,
  getClientIp,
  getRetryAfterSeconds,
  hashClientIp,
} from "../lib/admin-login-policy";

test("applies the documented attempt and time windows", () => {
  assert.equal(ADMIN_LOGIN_MAX_ATTEMPTS, 10);
  assert.equal(ADMIN_LOGIN_WINDOW_MS, 15 * 60 * 1000);
  assert.equal(ADMIN_LOGIN_LOCK_MS, 15 * 60 * 1000);
});

test("prefers Cloudflare's verified client IP", () => {
  const headers = new Headers({
    "cf-connecting-ip": "203.0.113.8",
    "x-forwarded-for": "198.51.100.4",
  });

  assert.equal(getClientIp(headers), "203.0.113.8");
});

test("validates forwarded IP addresses and falls back safely", () => {
  assert.equal(
    getClientIp(new Headers({ "x-forwarded-for": "198.51.100.9, 10.0.0.1" })),
    "198.51.100.9",
  );
  assert.equal(
    getClientIp(new Headers({ "x-forwarded-for": "not-an-ip" })),
    "unknown",
  );
  assert.equal(
    getClientIp(
      new Headers({
        "cf-connecting-ip": "not-an-ip",
        "x-forwarded-for": "198.51.100.7",
      }),
    ),
    "198.51.100.7",
  );
  assert.equal(getClientIp(new Headers()), "unknown");
});

test("hashes client addresses with a keyed digest", () => {
  const hash = hashClientIp("203.0.113.8", "test-secret");

  assert.match(hash, /^[a-f0-9]{64}$/);
  assert.notEqual(hash, "203.0.113.8");
  assert.notEqual(hash, hashClientIp("203.0.113.8", "another-secret"));
});

test("calculates retry delay and allows expired or missing locks", () => {
  const now = new Date("2026-10-06T12:00:00Z");

  assert.equal(
    getRetryAfterSeconds(new Date("2026-10-06T12:00:01.001Z"), now),
    2,
  );
  assert.equal(
    getRetryAfterSeconds(new Date("2026-10-06T11:59:59Z"), now),
    0,
  );
  assert.equal(getRetryAfterSeconds(null, now), 0);
});
