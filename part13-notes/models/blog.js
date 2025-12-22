const { Model, DataTypes } = require('sequelize')
const { sequelize } = require('../util/db')

class Blog extends Model {}

Blog.init({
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
}, {
  sequelize,
  underscored: true,
  timestamps: false,
  modelName: 'blog'
})

// define associations lazily to avoid circular requires
const defineAssociations = () => {
  const User = require('./user')
  const ReadingList = require('./readingList')
  if (User && ReadingList) {
    Blog.belongsToMany(User, { through: ReadingList, foreignKey: 'blogId', otherKey: 'userId' })
    User.belongsToMany(Blog, { through: ReadingList, foreignKey: 'userId', otherKey: 'blogId' })
  }
}

module.exports = { Blog, defineAssociations }
