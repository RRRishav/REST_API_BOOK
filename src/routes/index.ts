import { Router } from "express";
import bookRouter from "./bookRoute";
const routes = Router();

routes.use('/book',bookRouter)
// routes.use('/auth',authRouter)


export default routes;