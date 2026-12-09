const samples = [
  {
    severity: "critical",
    title: "Repeated authentication failures",
    source: "workstation-07",
    user: "j.morgan",
    category: "Identity",
    description: "Multiple failed sign-in events were recorded for the same account from an unfamiliar network location.",
    ip: "192.0.2.44",
    rule: "AUTH-104",
    tags: ["authentication", "account-monitoring"]
  },
  {
    severity: "high",
    title: "Unusual administrator sign-in",
    source: "idp-gateway-01",
    user: "a.patel",
    category: "Identity",
    description: "An administrator account signed in outside its typical activity window.",
    ip: "198.51.100.23",
    rule: "IDP-220",
    tags: ["identity", "privileged-account"]
  },
  {
    severity: "medium",
    title: "Endpoint protection update delayed",
    source: "laptop-12",
    user: "m.chen",
    category: "Endpoint",
    description: "The endpoint reported an outdated protection definition; no threat was detected.",
    ip: "203.0.113.8",
    rule: "EDR-031",
    tags: ["endpoint-health"]
  },
  {
    severity: "low",
    title: "New device enrolled",
    source: "idp-gateway-01",
    user: "r.singh",
    category: "Identity",
    description: "A new device was registered to an existing user account.",
    ip: "192.0.2.120",
    rule: "IDP-018",
    tags: ["device-registration"]
  },
  {
    severity: "high",
    title: "Unexpected service configuration change",
    source: "server-app-03",
    user: "svc-deploy",
    category: "System",
    description: "A service configuration changed outside the scheduled maintenance window.",
    ip: "198.51.100.67",
    rule: "SYS-082",
    tags: ["configuration-change", "change-monitoring"]
  },
  {
    severity: "medium",
    title: "Outbound traffic volume increased",
    source: "gateway-east-02",
    user: "system",
    category: "Network",
    description: "Outbound traffic exceeded the host's recent baseline for a short period.",
    ip: "203.0.113.55",
    rule: "NET-047",
    tags: ["network", "baseline"]
  },
  {
    severity: "critical",
    title: "Sensitive group membership changed",
    source: "directory-01",
    user: "a.patel",
    category: "Identity",
    description: "A privileged directory group membership changed and should be confirmed by an administrator.",
    ip: "192.0.2.77",
    rule: "IDP-301",
    tags: ["identity", "privileged-account"]
  },
  {
    severity: "low",
    title: "Firewall policy sync completed",
    source: "firewall-west-01",
    user: "system",
    category: "Network",
    description: "The scheduled firewall policy synchronization completed successfully.",
    ip: "198.51.100.14",
    rule: "NET-006",
    tags: ["firewall", "change-monitoring"]
  },
  {
    severity: "high",
    title: "Endpoint agent stopped unexpectedly",
    source: "workstation-19",
    user: "t.wilson",
    category: "Endpoint",
    description: "The endpoint monitoring agent stopped and has not yet reported a restart.",
    ip: "203.0.113.90",
    rule: "EDR-114",
    tags: ["endpoint-health"]
  },
  {
    severity: "medium",
    title: "Sign-in from new geographic region",
    source: "idp-gateway-02",
    user: "l.garcia",
    category: "Identity",
    description: "A successful sign-in was observed from a region not seen for this account in the demo baseline.",
    ip: "192.0.2.201",
    rule: "IDP-066",
    tags: ["identity", "location-review"]
  },
  {
    severity: "low",
    title: "Scheduled backup completed",
    source: "server-db-02",
    user: "svc-backup",
    category: "System",
    description: "The scheduled backup completed and reported a normal status.",
    ip: "198.51.100.102",
    rule: "SYS-009",
    tags: ["system-health"]
  },
  {
    severity: "high",
    title: "Multiple access denials detected",
    source: "api-edge-04",
    user: "api-client-demo",
    category: "Application",
    description: "Several requests from a demo client were denied by the application's access policy.",
    ip: "203.0.113.111",
    rule: "APP-073",
    tags: ["application", "access-policy"]
  },
  {
    severity: "medium",
    title: "Certificate nearing expiration",
    source: "gateway-east-02",
    user: "system",
    category: "Network",
    description: "A service certificate is approaching its configured renewal window.",
    ip: "192.0.2.12",
    rule: "NET-028",
    tags: ["certificate", "maintenance"]
  },
  {
    severity: "low",
    title: "New application integration registered",
    source: "idp-gateway-01",
    user: "r.singh",
    category: "Identity",
    description: "A demo application integration was added and is awaiting routine review.",
    ip: "198.51.100.206",
    rule: "IDP-041",
    tags: ["identity", "application"]
  },
  {
    severity: "high",
    title: "Unusual access pattern flagged",
    source: "server-files-01",
    user: "m.chen",
    category: "Endpoint",
    description: "A sequence of file access events differed from the host's normal demo baseline.",
    ip: "203.0.113.31",
    rule: "EDR-091",
    tags: ["endpoint", "behavior-review"]
  },
  {
    severity: "medium",
    title: "DNS request blocked by policy",
    source: "workstation-07",
    user: "j.morgan",
    category: "Network",
    description: "A test-domain request was blocked by the demo network policy.",
    ip: "192.0.2.44",
    rule: "NET-056",
    tags: ["network", "policy"]
  },
  {
    severity: "critical",
    title: "Privileged access review overdue",
    source: "directory-01",
    user: "system",
    category: "Identity",
    description: "A scheduled review for a privileged access group is overdue.",
    ip: "198.51.100.8",
    rule: "IDP-318",
    tags: ["identity", "access-review"]
  },
  {
    severity: "low",
    title: "System time synchronized",
    source: "server-app-03",
    user: "system",
    category: "System",
    description: "The host successfully synchronized its system clock.",
    ip: "203.0.113.73",
    rule: "SYS-004",
    tags: ["system-health"]
  }
];

export function createDemoLogs(now = new Date()) {
  return samples.map((sample, index) => ({
    ...sample,
    id: `EVT-${String(index + 1).padStart(4, "0")}`,
    timestamp: new Date(now.getTime() - index * 47 * 60_000 - (index % 3) * 11 * 60_000).toISOString()
  }));
}
