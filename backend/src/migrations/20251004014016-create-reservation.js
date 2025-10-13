'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('reservations', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      // Foreign Key based on User association: 'customer_id'
      user_id: { 
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'users',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
      },
      car_id: { 
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'cars',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      guest_id: {
        type: Sequelize.STRING,
        allowNull: true
      },
      reservation_type: {
        type: Sequelize.ENUM('guest', 'personal_account'),
        allowNull: false
      },
      start_date: {
        type: Sequelize.DATEONLY,
        allowNull: false
      },
      end_date: {
        type: Sequelize.DATEONLY,
        allowNull: false
      },
      status: {
        type: Sequelize.ENUM('pending', 'confirmed', 'canceled', 'soft'),
        allowNull: false,
        defaultValue: 'soft'
      },
      expires_at: {
        type: Sequelize.DATE,
        allowNull: true
      },
      overriden_by: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      total_cost: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
      payment_status: {
        type: Sequelize.ENUM('unpaid', 'paid', 'refunded'),
        allowNull: false,
        defaultValue: 'unpaid'
      },
      pickup_location: {
        type: Sequelize.STRING,
        allowNull: false
      },
      dropoff_location: {
        type: Sequelize.STRING,
        allowNull: false
      },
      total_days: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('reservations');
  }
};
