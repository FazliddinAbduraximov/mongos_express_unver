import { Router } from "express";
import { GroupController } from "../controllers/group.controller.js";

const router = Router();
const groupController = new GroupController();

router
    .post('/', groupController.create)
    .get('/', groupController.getAll)
    .get('/:id', groupController.getById)
    .patch('/:id', groupController.updata)
    .delete('/:id', groupController.deleted)


export default router;