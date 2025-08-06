 import { Router } from 'express';
import  getHome  from '../controller/controller.js';

const router = Router();

router.get('/ash',getHome);
console.log("router")

export default router;
