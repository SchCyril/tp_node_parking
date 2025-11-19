let reservations = require('../../reservations.json');

exports.getAllReservations = () => {
    return reservations;
}

exports.getReservationById = (id) => {
    return reservations.find((reservation) => reservation.id === id);
}

exports.getReservationsByParkingId = (parkingId) => {
    return reservations.find((reservation) => reservation.parkingId === parkingId);
}

exports.getReservationIdForParkingId = (parkingId, reservationId) => {
    return reservations.find((reservation) => reservation.parkingId === parkingId && reservationId === reservationId);
}

exports.postReservation = (reservation) => {
    reservations.push(reservation);
    return reservation;
}

exports.putReservation = (id, data) => {
    let reservation = reservations.find(reservation => reservation.id === id);
    reservation.parkingId = data.parkingId;
    reservation.parking = data.parking;
    reservation.city = data.city;
    reservation.id = data.id;
    reservation.clientName = data.clientName;
    reservation.vehicle = data.vehicle;
    reservation.licensePlate = data.licensePlate;
    reservation.checkin = data.checkin;
    reservation.checkout = data.checkout;
    reservation.ok = data.ok;
    return reservation;
}

exports.deleteReservation = (id) => {
    let reservation = reservations.find(reservation => reservation.id === id);
    reservations.splice(reservations.indexOf(reservation), 1);
    return reservation;
}