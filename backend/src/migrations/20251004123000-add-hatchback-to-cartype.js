'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    // Postgres ENUM alter: add 'hatchback'
    await queryInterface.sequelize.query(`
      ALTER TYPE "enum_cars_car_type" ADD VALUE IF NOT EXISTS 'hatchback';
    `);
  },

  async down (queryInterface, Sequelize) {
    // ⚠️ Removing values from ENUM in Postgres is tricky.
    // Instead of DROP, we can recreate without 'hatchback' if needed.
    // Here’s a safe approach:

    await queryInterface.sequelize.query(`
      CREATE TYPE "enum_cars_car_type_old" AS ENUM ('sedan', 'suv', 'truck', 'coupe', 'convertible', 'van', 'wagon', 'other');
    `);

    await queryInterface.sequelize.query(`
      ALTER TABLE "cars" ALTER COLUMN "car_type" DROP DEFAULT;
    `);

    await queryInterface.sequelize.query(`
      ALTER TABLE "cars" ALTER COLUMN "car_type" TYPE "enum_cars_car_type_old"
      USING "car_type"::text::"enum_cars_car_type_old";
    `);

    await queryInterface.sequelize.query(`
      DROP TYPE "enum_cars_car_type";
    `);

    await queryInterface.sequelize.query(`
      ALTER TYPE "enum_cars_car_type_old" RENAME TO "enum_cars_car_type";
    `);
  }
};
