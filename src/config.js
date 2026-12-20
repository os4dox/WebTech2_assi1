const path = require('path');
module.exports = {
  PORT: process.env.PORT || 3000,
  DATA_FILE: path.join(__dirname, '..', 'data', 'products.json'),
  STUDENT: {
    fullName: 'Toleugali Alimger',
    group: 'SE-2534',
    variant: 4,
  },
};
