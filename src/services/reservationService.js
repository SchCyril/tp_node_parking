const reservationRepository = require('../repositories/reservationRepository');

// Sauvegarder les réservations dans le fichier JSON
exports.saveReservations = (reservations) => {
    reservationRepository.saveReservations(reservations);
};

// Récupérer toutes les réservations
exports.getAllReservations = () => {
    return reservationRepository.getAllReservations();
};

// Récupérer les réservations pour un parking donné
exports.getReservationsByParkingId = (parkingId) => {
    return reservationRepository.getReservationsByParkingId(parkingId);
};

// Récupérer une réservation spécifique
exports.getReservationIdForParkingId = (parkingId, reservationId) => {
    return reservationRepository.getReservationIdForParkingId(parkingId, reservationId);
};


// Mettre à jour une réservation
exports.updateReservation = (id, reservation) => {
    return reservationRepository.putReservation(id, reservation);
};

// Supprimer une réservation
exports.deleteReservation = (id) => {
    return reservationRepository.deleteReservation(id);
};
