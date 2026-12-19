// server/routes/adminRoutes.js
import express from 'express';
import adminController from '../controllers/adminController.js';
import { verifyToken, isAdmin } from '../middleware/authMiddleware.js';
const router = express.Router();

router.get('/reports/summary', verifyToken, isAdmin, adminController.getAdminDashboardData);

export default router;
