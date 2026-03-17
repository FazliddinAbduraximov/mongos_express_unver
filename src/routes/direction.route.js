import { Router } from "express";
import { DirectionController } from "../controllers/direction.controller.js";


const router=Router();
const directionController=new DirectionController();


export default router
    .post('/',directionController.create)
    .get('/',directionController.getAll)
    .get('/:id',directionController.getById)
    .patch('/:id',directionController.update)
    .delete('/:id',directionController.deleted)
