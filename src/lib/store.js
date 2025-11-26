// Simple in-memory store for demo purposes.
const events = new Map();

function hasEvent(id) {
  return events.has(id);
}

function saveEvent(id, payload) {
  events.set(id, { payload, createdAt: Date.now() });
}

function listEvents() {
  return Array.from(events.entries()).map(([id, val]) => ({ id, ...val }));
}

module.exports = { hasEvent, saveEvent, listEvents };
