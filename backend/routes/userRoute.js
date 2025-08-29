import express from "express"
import userController from "../controller/userController.js";

const router = express.Router()


//register or signup route 
router.post('/register', userController.register );


//login route
router.post('/login', userController.login);

// //logout route
// router.post('/logout', userLogout);


export default router;