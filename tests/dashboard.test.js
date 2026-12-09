import test from "node:test";
import assert from "node:assert/strict";
import { buildActivityBuckets, filterLogs, logsToCsv, summarizeLogs } from "../src/dashboard.js";

const now = Date.parse("2026-12-09T12:00:00.000Z");
const logs = [
  { id: "1", timestamp: new Date(now - 10 * 60_000).toISOString(), severity: "critical", title: "Repeated sign-in failures", source: "host-a", user: "sam", category: "Identity", ip: "192.0.2.1", rule: "AUTH-1", description: "Several failures", tags: ["auth"] },
  { id: "2", timestamp: new Date(now - 90 * 60_000).toISOString(), severity: "high", title: "Agent stopped", source: "host-b", user: "lee", category: "Endpoint", ip: "192.0.2.2", rule: "EDR-2", description: "Agent stopped", tags: ["health"] },
  { id: "3", timestamp: new Date(now - 30 * 60 * 60_000).toISOString(), severity: "low", title: "Old event", source: "host-c", user: "system", category: "System", ip: "192.0.2.3", rule: "SYS-3", description: "Old", tags: [] }
];

test("filters by severity, time window, and searchable event fields", () => {
  assert.deepEqual(filterLogs(logs, { severity: "critical", hours: 24, now }).map((log) => log.id), ["1"]);
  assert.deepEqual(filterLogs(logs, { query: "HOST-B", hours: 24, now }).map((log) => log.id), ["2"]);
  assert.deepEqual(filterLogs(logs, { hours: 1, now }).map((log) => log.id), ["1"]);
});

test("summarizes the visible events and unique sources", () => {
  assert.deepEqual(summarizeLogs(logs.slice(0, 2)), { total: 2, critical: 1, high: 1, sources: 2 });
});

test("builds activity buckets with high severity counts", () => {
  const buckets = buildActivityBuckets(logs.slice(0, 2), { now, hours: 2, bucketCount: 4 });
  assert.equal(buckets.reduce((sum, bucket) => sum + bucket.total, 0), 2);
  assert.equal(buckets.reduce((sum, bucket) => sum + bucket.high, 0), 2);
});

test("exports correctly escaped CSV values", () => {
  const csv = logsToCsv([{ ...logs[0], title: 'Review, "urgent"\nnow' }]);
  assert.match(csv, /"Review, ""urgent""\nnow"/);
  assert.match(csv, /^id,timestamp,severity,title/);
});
