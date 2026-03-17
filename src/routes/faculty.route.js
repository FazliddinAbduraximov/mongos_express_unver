import { Router } from "express";
import { FacultyController } from "../controllers/faculty.controller.js";


const router=Router();
const facultyController=new FacultyController();

export default router
    .post('/',facultyController.create)
    .get('/',facultyController.getAll)
    .get('/:id',facultyController.getById)
    .patch('/:id',facultyController.update)
    .delete('/:id',facultyController.deleted)
