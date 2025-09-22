import { Router } from "express";
import postController from "../controllers/post.controller.js";

const router = Router();

router.route('/')
    .post(postController.add)
    .get(postController.items)

router.route('/:id')
    .get(postController.items)
    .patch(postController.update)
    .delete(postController.remove)

export default router