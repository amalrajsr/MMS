// Local browser timings only. A host can subscribe to these marks with a
// PerformanceObserver, without sending visitor data from this prototype.
export function markJourney(action, detail) {
  const name = "mms:" + action;
  performance.clearMarks(name);
  performance.mark(name, { detail });
}
