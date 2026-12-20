// routes/classRoutes.js
import express from 'express';
import * as classController from '../controllers/classController.js';
import { verifyToken, optionalAuth, isAdmin, isTrainer, isTrainee } from '../middleware/authMiddleware.js';
import { validate, createClassSchema, updateClassSchema } from '../middleware/validationMiddleware.js';

const router = express.Router();

router.post('/', verifyToken, isAdmin, validate(createClassSchema), classController.createClass);
router.get('/', optionalAuth, classController.getAllClasses);
router.get('/my-registrations', verifyToken, isTrainee, classController.getRegisteredClassesForUser);
router.get('/:id', verifyToken, classController.getClassById);
router.put('/:id', verifyToken, isAdmin, validate(updateClassSchema), classController.updateClass);
router.delete('/:id', verifyToken, isAdmin, classController.deleteClass);
router.post('/:classId/pay-and-register', verifyToken, isTrainee, classController.payAndRegisterForClass);
router.post('/:classId/register', verifyToken, isTrainee, classController.registerForClass);
router.delete('/:classId/unregister', verifyToken, isTrainee, classController.unregisterFromClass);
router.get('/:classId/registrations', verifyToken, isTrainer, classController.getClassRegistrations);


export default router;