'use strict';
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn('cars', 'rules', {
      type: Sequelize.JSONB,
      allowNull: true,    
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.removeColumn('cars', 'rules');
  }
};