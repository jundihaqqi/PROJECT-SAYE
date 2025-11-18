'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Users extends Model {
    static associate(models) {
      // 1 User punya banyak Post
      Users.hasMany(models.Post, {
        foreignKey: 'userId',
        as: 'posts'
      });
    }
  }

  Users.init({
    nama: DataTypes.STRING,
    email: DataTypes.STRING,
  }, {
    sequelize,
    modelName: 'Users',
  });

  return Users;
};
