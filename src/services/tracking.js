// Simule le tracking en temps réel

export function startTracking(userId) {
  // Commencer le suivi GPS
  return { userId, tracking: true, startedAt: new Date().toISOString() };
}

export function stopTracking(userId) {
  // Arrêter le suivi GPS
  return { userId, tracking: false, stoppedAt: new Date().toISOString() };
}
