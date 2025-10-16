'use strict';
module.exports = (sequelize, DataTypes) => {
  const Payment = sequelize.define('Payment', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    userId: { type: DataTypes.INTEGER, allowNull: false },
    reservationId: { type: DataTypes.INTEGER, allowNull: false },
    amount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    currency: { type: DataTypes.STRING, defaultValue: 'USD' },
    paymentIntentId: { type: DataTypes.STRING },
    paymentId: { type: DataTypes.STRING },
    status: { 
      type: DataTypes.ENUM(
        'processing', 'succeeded', 'failed', 'declined', 'expired',
        'cancelled', 'timeout', 'uncertain', 'refunded', 'chargeback'
      ),
      defaultValue: 'processing'
    },
    providerMessage: { type: DataTypes.TEXT },
    metadata: { type: DataTypes.JSONB },
  }, {
    timestamps: true,
    tableName: 'Payments'
  });

  Payment.associate = (models) => {
    Payment.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
    Payment.belongsTo(models.Reservation, { foreignKey: 'reservationId', as: 'reservation' });
  };
  return Payment;
};
