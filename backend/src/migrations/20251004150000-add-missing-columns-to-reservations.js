'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Add missing columns one by one, only if they don’t already exist
    
    await queryInterface.addColumn('reservations', 'confirmation_sent_at', {
      type: Sequelize.DATE,
      allowNull: true
    });

    await queryInterface.addColumn('reservations', 'reminder_sent_at', {
      type: Sequelize.DATE,
      allowNull: true
    });

    await queryInterface.addColumn('reservations', 'notes', {
      type: Sequelize.TEXT,
      allowNull: true
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('reservations', 'special_requests');
    await queryInterface.removeColumn('reservations', 'confirmation_sent_at');
    await queryInterface.removeColumn('reservations', 'reminder_sent_at');
    await queryInterface.removeColumn('reservations', 'notes');
  }
};
