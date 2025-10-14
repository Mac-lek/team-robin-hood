// const paymentService = require('../paymentService');

// exports.verifyPayment = async (req, res) => {
//   try {
//     const { amount, reference } = req.body;

//     const result = await paymentService.processPayment({ amount, reference });

//     if (result.success) {
//       return res.status(200).json(result);
//     } else {
//       return res.status(400).json(result);
//     }

//   } catch (error) {
//     res.status(500).json({ message: 'Internal Server Error', error: error.message });
//   }
// };
