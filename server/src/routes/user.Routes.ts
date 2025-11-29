import { Router } from "express";
import { testUser } from "../controller/user.controller";

const  UserRouter  = Router();

UserRouter.get("/test", testUser);

export default UserRouter;
