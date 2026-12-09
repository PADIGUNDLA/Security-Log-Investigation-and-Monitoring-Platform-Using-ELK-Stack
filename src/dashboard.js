const severityOrder = { critical: 0, high: 1, medium: 2, low: 3 };

export function filterLogs(logs, { query = "", severity = "all", hours = 24, now = Date.now() } = {}) {
  const normalizedQuery = query.trim().toLowerCase();
  const cutoff = now - Number(hours) * 60 * 60 * 1000;

  return logs
    .filter((log) => severity === "all" || log.severity === severity)
    .filter((log) => new Date(log.timestamp).getTime() >= cutoff && new Date(log.timestamp).getTime() <= now)
    .filter((log) => {
      if (!normalizedQuery) return true;
      return [log.id, log.title, log.source, log.user, log.category, log.ip, log.rule, ...log.tags]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery);
    })
    .sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity] || new Date(b.timestamp) - new Date(a.timestamp));
}

export function summarizeLogs(logs) {
  return {
    total: logs.length,
    critical: logs.filter((log) => log.severity === "critical").length,
    high: logs.filter((log) => log.severity === "high").length,
    sources: new Set(logs.map((log) => log.source)).size
  };
}

export function buildActivityBuckets(logs, { now = Date.now(), hours = 24, bucketCount = 12 } = {}) {
  const duration = Number(hours) * 60 * 60 * 1000;
  const bucketDuration = duration / bucketCount;
  const buckets = Array.from({ length: bucketCount }, (_, index) => ({
    start: now - duration + index * bucketDuration,
    total: 0,
    high: 0
  }));

  for (const log of logs) {
    const age = now - new Date(log.timestamp).getTime();
    const index = Math.floor((duration - age) / bucketDuration);
    if (index >= 0 && index < buckets.length) {
      buckets[index].total += 1;
      if (log.severity === "critical" || log.severity === "high") buckets[index].high += 1;
    }
  }

  return buckets;
}

function escapeCsv(value) {
  const text = String(value ?? "");
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export function logsToCsv(logs) {
  const columns = ["id", "timestamp", "severity", "title", "source", "user", "category", "ip", "rule", "description"];
  return [
    columns.join(","),
    ...logs.map((log) => columns.map((column) => escapeCsv(log[column])).join(","))
  ].join("\r\n");
}
