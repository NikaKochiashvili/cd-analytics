// Lightweight no-op queue implementation for environments without Redis/BullMQ installed.
// This keeps the API surface but avoids requiring external services or packages during build.

type RsgeDateRange = { start: string; end: string };

export async function queueRsgeSync(_companyId: string, _dateRange: RsgeDateRange) {
  // Intentionally left blank for now (internal demo mode).
}

export async function queueGpsSync(_companyId: string, _date: string) {
  // Intentionally left blank for now (internal demo mode).
}

export async function setupScheduledSyncs() {
  // Intentionally left blank; production cron/queue wiring can be added later.
}
