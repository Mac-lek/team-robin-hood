'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    await queryInterface.sequelize.query(`
      ALTER TABLE users
      ADD COLUMN IF NOT EXISTS date_of_birth DATE;
    `);

    await queryInterface.sequelize.query(`
      ALTER TABLE users
      ADD COLUMN IF NOT EXISTS address VARCHAR(255);
    `);

    await queryInterface.sequelize.query(`
      ALTER TABLE users
      ADD COLUMN IF NOT EXISTS emergency_contact VARCHAR(255);
    `);
  },

  async down(queryInterface) {
    await queryInterface.sequelize.query(`
      ALTER TABLE users
      DROP COLUMN IF EXISTS date_of_birth;
    `);

    await queryInterface.sequelize.query(`
      ALTER TABLE users
      DROP COLUMN IF EXISTS address;
    `);

    await queryInterface.sequelize.query(`
      ALTER TABLE users
      DROP COLUMN IF EXISTS emergency_contact;
    `);
  },
};
