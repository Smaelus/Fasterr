// Simule la logique de gestion des courses

export function requestRide(pickup, dropoff, userId) {
  // Logique pour créer une demande de course (à brancher sur Firestore)
  return {
    id: Date.now().toString(),
    pickup,
    dropoff,
    userId,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
}

export function acceptRide(rideId, driverId) {
  // Logique pour accepter une course
  return {
    rideId,
    driverId,
    status: 'accepted',
  };
}
