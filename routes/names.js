import express from "express";
import {getNames,CreateNames} from "../controller/names.js"

const router = express.Router();

router.get("/", getNames)

 router.post("/:myName", CreateNames)



export default router
