const { Model, DataTypes } = require('sequelize')
const { sequelize } = require('../util/db')

class ReadingList extends Model {}

ReadingList.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'user_id'
  },
  blogId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'blog_id'
  },
  read: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  }
}, {
  sequelize,
  underscored: true,
  timestamps: false,
  modelName: 'readingList'
})

// associations: link back to blog and user for easy includes
const { Blog } = require('./blog')
const User = require('./user')

ReadingList.belongsTo(Blog, { foreignKey: 'blogId', as: 'blog' })
ReadingList.belongsTo(User, { foreignKey: 'userId', as: 'user' })

module.exports = ReadingList
