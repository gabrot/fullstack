'use strict'
const { DataTypes } = require('sequelize')

module.exports = {
  up: async ({ context: queryInterface }) => {
    await queryInterface.createTable('blogs', {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false
      },
      author: {
        type: DataTypes.STRING
      },
      url: {
        type: DataTypes.STRING
      },
      likes: {
        type: DataTypes.INTEGER,
        defaultValue: 0
      }
    })
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('blogs')
  }
}
