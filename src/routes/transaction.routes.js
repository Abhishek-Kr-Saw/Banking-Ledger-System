const express = require('express')
const authMiddleware = require('../Middlewares/auth.middleware')
const transactionController = require('../controllers/transaction.controller')

const transactionRoutes = express.Router()

/**
 * - POST /api/transaction
 * - Create a new transaction
 */
transactionRoutes.post('/',authMiddleware.authMiddleware,transactionController.createTransaction)

/**
 * - POST /api/transaction/system/initial-funds
 * - Create initial fund transaction from system user
 */
transactionRoutes.post('/system/initial-funds',authMiddleware.authSystemUserMiddleware,transactionController.createIntialFunds)


module.exports = transactionRoutes