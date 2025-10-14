'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // ✅ Correct column name: supabase_id
    await queryInterface.changeColumn('users', 'supabase_id', {
      type: Sequelize.UUID,
      allowNull: true,
      unique: true,
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.changeColumn('users', 'supabase_id', {
      type: Sequelize.UUID,
      allowNull: false,
      unique: true,
    });
  },
};
