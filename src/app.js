import { createDemoLogs } from "./data.js";
import { buildActivityBuckets, filterLogs, logsToCsv, summarizeLogs } from "./dashboard.js";

const logs = createDemoLogs();
const elements = {
  currentTime: document.querySelector("#current-time"),
  total: document.querySelector("#metric-total"),
  critical: document.querySelector("#metric-critical"),
  high: document.querySelector("#metric-high"),
  sources: document.querySelector("#metric-sources"),
  eventCount: document.querySelector("#nav-event-count"),
  search: document.querySelector("#search-input"),
  severity: document.querySelector("#severity-filter"),
  time: document.querySelector("#time-filter"),
  table: document.querySelector("#events-table"),
  chart: document.querySelector("#activity-chart"),
  chartLabels: document.querySelector("#chart-labels"),
  resultCount: document.querySelector("#result-count"),
  tableFooter: document.querySelector("#table-footer"),
  emptyState: document.querySelector("#empty-state"),
  export: document.querySelector("#export-button"),
  dialog: document.querySelector("#event-dialog"),
  detail: document.querySelector("#event-detail")
};

const dateTimeFormat = new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
const relativeFormat = new Intl.RelativeTimeFormat(undefined, { numeric: "auto" });

function getVisibleLogs() {
  return filterLogs(logs, {
    query: elements.search.value,
    severity: elements.severity.value,
    hours: Number(elements.time.value)
  });
}

function timeAgo(timestamp) {
  const minutes = Math.round((new Date(timestamp).getTime() - Date.now()) / 60_000);
  if (Math.abs(minutes) < 60) return relativeFormat.format(minutes, "minute");
  return relativeFormat.format(Math.round(minutes / 60), "hour");
}

function renderMetrics(visibleLogs) {
  const summary = summarizeLogs(visibleLogs);
  elements.total.textContent = summary.total;
  elements.critical.textContent = summary.critical;
  elements.high.textContent = summary.high;
  elements.sources.textContent = summary.sources;
  elements.eventCount.textContent = summary.total;
}

function renderChart(visibleLogs) {
  const buckets = buildActivityBuckets(visibleLogs, { hours: Number(elements.time.value) });
  const max = Math.max(4, ...buckets.map((bucket) => bucket.total));
  elements.chart.replaceChildren();
  elements.chartLabels.replaceChildren();

  buckets.forEach((bucket, index) => {
    const bar = document.createElement("div");
    const height = Math.max(3, (bucket.total / max) * 100);
    const highHeight = bucket.total ? (bucket.high / bucket.total) * height : 0;
    bar.className = "chart-bar";
    bar.style.height = `${height}%`;
    bar.setAttribute("role", "presentation");
    bar.title = `${bucket.total} events, ${bucket.high} high severity`;
    const alertPart = document.createElement("span");
    alertPart.className = "chart-bar-alert";
    alertPart.style.height = `${highHeight}%`;
    bar.append(alertPart);
    elements.chart.append(bar);

    const label = document.createElement("span");
    label.textContent = index % 2 === 0 ? dateTimeFormat.format(new Date(bucket.start)).split(", ")[1] : "";
    elements.chartLabels.append(label);
  });

  const maxBar = Math.max(1, ...buckets.map((bucket) => bucket.total));
  elements.chart.setAttribute("aria-label", `Event activity chart showing up to ${maxBar} events per interval.`);
}

function createCell(text, className = "") {
  const cell = document.createElement("td");
  if (className) cell.className = className;
  cell.textContent = text;
  return cell;
}

function renderTable(visibleLogs) {
  elements.table.replaceChildren();
  for (const log of visibleLogs) {
    const row = document.createElement("tr");
    row.className = "event-row";
    row.tabIndex = 0;
    row.setAttribute("aria-label", `${log.severity} event: ${log.title}, source ${log.source}`);

    const severityCell = document.createElement("td");
    const badge = document.createElement("span");
    badge.className = `severity-badge ${log.severity}`;
    badge.textContent = log.severity;
    severityCell.append(badge);
    row.append(severityCell);

    const titleCell = document.createElement("td");
    titleCell.className = "event-title-cell";
    titleCell.innerHTML = `<span class="event-title"></span><span class="event-id"></span>`;
    titleCell.querySelector(".event-title").textContent = log.title;
    titleCell.querySelector(".event-id").textContent = log.id;
    row.append(titleCell);

    row.append(createCell(log.source, "source-cell"));
    row.append(createCell(log.user, "user-cell"));
    row.append(createCell(log.category, "category-cell"));

    const timeCell = document.createElement("td");
    timeCell.className = "time-cell";
    timeCell.textContent = timeAgo(log.timestamp);
    timeCell.title = dateTimeFormat.format(new Date(log.timestamp));
    row.append(timeCell);

    row.addEventListener("click", () => showDetails(log));
    row.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        showDetails(log);
      }
    });
    elements.table.append(row);
  }

  const count = visibleLogs.length;
  elements.resultCount.textContent = `${count} ${count === 1 ? "event" : "events"}`;
  elements.tableFooter.textContent = `Showing ${count} of ${logs.length} synthetic events`;
  elements.emptyState.hidden = count !== 0;
}

function showDetails(log) {
  const fields = [
    ["Event ID", log.id],
    ["Severity", log.severity],
    ["Category", log.category],
    ["Source host", log.source],
    ["User", log.user],
    ["Timestamp", dateTimeFormat.format(new Date(log.timestamp))],
    ["Source IP", log.ip],
    ["Detection rule", log.rule]
  ];
  elements.detail.replaceChildren();

  const summary = document.createElement("div");
  summary.className = "detail-summary";
  const badge = document.createElement("span");
  badge.className = `severity-badge ${log.severity}`;
  badge.textContent = log.severity;
  const title = document.createElement("strong");
  title.textContent = log.title;
  summary.append(badge, title);
  elements.detail.append(summary);

  const description = document.createElement("p");
  description.className = "detail-description";
  description.textContent = log.description;
  elements.detail.append(description);

  const list = document.createElement("dl");
  list.className = "detail-grid";
  for (const [label, value] of fields) {
    const wrapper = document.createElement("div");
    const term = document.createElement("dt");
    term.textContent = label;
    const detail = document.createElement("dd");
    detail.textContent = value;
    wrapper.append(term, detail);
    list.append(wrapper);
  }
  elements.detail.append(list);

  const tags = document.createElement("div");
  tags.className = "detail-tags";
  for (const tag of log.tags) {
    const item = document.createElement("span");
    item.textContent = tag;
    tags.append(item);
  }
  elements.detail.append(tags);
  elements.dialog.showModal();
}

function render() {
  const visibleLogs = getVisibleLogs();
  renderMetrics(visibleLogs);
  renderChart(visibleLogs);
  renderTable(visibleLogs);
}

function exportCsv() {
  const blob = new Blob([`\uFEFF${logsToCsv(getVisibleLogs())}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "sentinel-security-events.csv";
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

document.querySelector("#close-dialog").addEventListener("click", () => elements.dialog.close());
elements.dialog.addEventListener("click", (event) => {
  if (event.target === elements.dialog) elements.dialog.close();
});
elements.search.addEventListener("input", render);
elements.severity.addEventListener("change", render);
elements.time.addEventListener("change", render);
elements.export.addEventListener("click", exportCsv);

elements.currentTime.textContent = new Intl.DateTimeFormat(undefined, {
  weekday: "short",
  month: "short",
  day: "numeric"
}).format(new Date());

render();
