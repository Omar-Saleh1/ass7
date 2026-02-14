const { DataTypes } = require("sequelize");
const { sequelize } = require("..");

const User = sequelize.define("User",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true, 
      },
    },

    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {checkPasswordLength(value) { 
          if (value.length <= 6) {
            throw new Error("Password must be more than 6 characters");
          }
        },
      },
    },

    role: {
      type: DataTypes.ENUM("admin", "user"),
      defaultValue: "user",
    },

    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    hooks: {
      beforeCreate(user) { 
        if (user.name.length <= 2) {
          throw new Error("Name must be more than 2 characters");
        }
      },
    },
    paranoid: true
  }
  
);

module.exports = { User };
