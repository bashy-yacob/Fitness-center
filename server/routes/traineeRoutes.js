// בקובץ: server/routes/traineeRoutes.js

import express from 'express';
import { verifyToken, isTrainee, isAdminOrTrainer } from '../middleware/authMiddleware.js';
import * as traineeController from '../controllers/traineeController.js';

const router = express.Router();

router.get('/dashboard/:traineeId', verifyToken, isTrainee, traineeController.getTraineeDashboard);

router.get('/my-training-program', verifyToken, isTrainee,traineeController.getActiveTrainingProgram );

router.get('/programs/all', verifyToken, traineeController.getAllTrainingPrograms);

// היסטוריית תוכניות וביטול שיוך (מאמן או מנהל)
router.get('/:traineeId/programs/history', verifyToken, isAdminOrTrainer, traineeController.getTraineeProgramHistory);
router.post('/:traineeId/programs/unassign', verifyToken, isAdminOrTrainer, traineeController.unassignActiveProgram);

export default router;