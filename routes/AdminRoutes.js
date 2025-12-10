import express from 'express';
import { createPlan, getAllPlans } from '../controllers/plans.controller.js';

const AdminRouter = express.Router();

AdminRouter.post('/create-plan', createPlan);
AdminRouter.get('/get-all-plans', getAllPlans);

export default AdminRouter;