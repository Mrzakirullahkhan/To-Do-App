import express from "express";
import { AddData } from "./controller.js";
import { getData } from "./controller.js";
import { DeleteData } from "./controller.js";
import { EditData } from "./controller.js";


const router = express.Router();

router.route("/add").post(AddData);
router.route("/get").get(getData);
router.route("/delete/:id").delete(DeleteData);
router.route("/edit/:id").put(EditData);



export default router;