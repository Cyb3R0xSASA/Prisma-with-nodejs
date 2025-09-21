import { Router } from "express";
import userController from "../controllers/user.controller.js";

const router = Router();


router.route('/')
    .post(userController.add)
    .get(userController.items);

router.route('/:id')
    .get(userController.item)
    .patch(userController.update)
    .delete(userController.remove);

export default router;