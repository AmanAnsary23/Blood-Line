import express from 'express';
import { doctor, docvari, donor} from '../Controllers/controles.js';

const router = express.Router();

router.post('/donor' , donor);

router.post('/doctor' , doctor);

router.post('/docvari' , docvari);

export default router