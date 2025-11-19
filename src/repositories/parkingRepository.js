const parkings = require('../../parkings.json')

exports.getAllParkings = () => {
    return parkings;
}

exports.getParkingById = (id) => {
    const parking = parkings.find(parking => parking.id === id)
    return parking;
}


exports.postParking = (parking) => {
    parkings.push(parking)
    return parkings;
}


exports.putParkingById = (id, data) => {
    let parking = parkings.find(parking => parking.id === id)
    parking.name = data.name
    parking.city = data.city
    parking.type = data.type
    return parking;
}

exports.deleteParkingById = (id) => {
    let parking = parkings.find(parking => parking.id === id)
    parkings.splice(parkings.indexOf(parking), 1)
    return parkings;
}
