module.exports = function generateVehicle() {
  const vehicles = [
    'Camión Escalera',
    'Unidad Cisterna',
    'Dron de Reconocimiento',
    'Camioneta de Rescate',
  ];
  return vehicles[Math.floor(Math.random() * vehicles.length)];
};