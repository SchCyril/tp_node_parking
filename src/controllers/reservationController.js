const reservationService = require('../services/reservationService');

// Récupérer toutes les réservations
exports.getAllReservations = (req, res) => {
    try {
        const reservations = reservationService.getAllReservations();
        res.status(200).json(reservations);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Récupérer les réservations pour un parking donné
exports.getReservationsByParkingId = (req, res) => {
    try {
        const parkingId = parseInt(req.params.id);
        const reservations = reservationService.getReservationsByParkingId(parkingId);
        res.status(200).json(reservations);
    } catch (err) {
        res.status(404).json({ error: err.message });
    }
};


// Récupérer une réservation spécifique
exports.getReservationIdForParkingId = (req, res) => {
    try {
        const parkingId = parseInt(req.params.id);
        const reservationId = parseInt(req.params.idreservation);
        const reservation = reservationService.getReservationIdForParkingId(parkingId, reservationId);
        res.status(200).json(reservation);
    } catch (err) {
        res.status(404).json({ error: err.message });
    }
};

// Ajouter une réservation
exports.addReservation = (req, res) => {
    try {
        const newReservation = reservationService.addReservation(req.body);
        res.status(201).json(newReservation);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Mettre à jour une réservation
exports.updateReservation = (req, res) => {
    try {
        const reservationId = parseInt(req.params.idreservation);
        const reservation = reservationService.updateReservation(reservationId, req.body);
        res.status(200).json(reservation);
    } catch (err) {
        res.status(404).json({ error: err.message });
    }
};

// Supprimer une réservation
exports.deleteReservation = (req, res) => {
    try {
        const reservationId = parseInt(req.params.idreservation);
        const deletedReservation = reservationService.deleteReservation(reservationId);
        res.status(200).json(deletedReservation);
    } catch (err) {
        res.status(404).json({ error: err.message });
    }
};
