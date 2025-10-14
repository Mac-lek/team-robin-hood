'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('cars', 'tag', {
      type: Sequelize.ENUM('economy', 'business', 'luxury', 'family', 'lifestyle'),
      allowNull: false,
      defaultValue: 'economy'
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('cars', 'tag');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_cars_tag";');
  }
};