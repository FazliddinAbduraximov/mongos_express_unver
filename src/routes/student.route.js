import { Router } from "express";
import { StudentController } from "../controllers/student.controller.js";

const router=Router();
const studentController = new StudentController();

router
    .post('/',studentController.create)
    .get('/',studentController.getAll)
    .get('/:id',studentController.getById)
    .patch('/:id',studentController.update)
    .delete('/:id',studentController.deleted)

export default router;