import express from "express";
import createTodo from "../controller/createController.js";
import updateController from "../controller/updateController.js";
import DltTodo from "../controller/deleteController.js";

const router = express.Router();

router.post("/createtodo", createTodo);
router.put("/updatetodo/:id", updateController);
router.delete("/deletetodo/:id", DltTodo);

export default router;