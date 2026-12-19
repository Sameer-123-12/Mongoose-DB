import express from "express";
import { getUser, createUser, updateUserPut, updateUserPatch, deleteUser  } from "../controllers/userController.js";

const router = express.Router();

router.get('/user', getUser);

router.post('/user', createUser );

router.put('/user/:id', updateUserPut);

router.patch('/user/:id', updateUserPatch);

router.delete("/user/:id", deleteUser);

export default router;
