const { DataTypes } = require("sequelize")
const sequelize = require("../config/database")

const Booking = sequelize.define("Booking", {
  customerName: {
    type: DataTypes.STRING,
    allowNull: false
  },

  vehicleNumber: {
    type: DataTypes.STRING,
    allowNull: false
  },

  location: {
    type: DataTypes.STRING,
    allowNull: false
  },

  date: {
    type: DataTypes.STRING,
    allowNull: false
  },

   status: {
    type: DataTypes.STRING,
    defaultValue: "Pending"
  }
})

module.exports = Booking