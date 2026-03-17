import { Router } from "express";
import {UnversitetController} from '../controllers/unversitet.controller.js'

const router=Router();
const unversitetController=new UnversitetController();

router
    .post('/',unversitetController.create)
    .get('/',unversitetController.getAll)
    .get('/:id',unversitetController.getById)
    .patch('/:id',unversitetController.update)
    .delete('/:id',unversitetController.deleted)



export default router;
