import express from "express"
import User from "../modules/UserModel.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

// signup or register controller
const register = async(req, res) => {
    try {
        const { name, username, password, role } = req.body;
        console.log(name,username, password, role)
        const validateRole = ['user', 'doctor']
        if(!validateRole.includes(role)){
            return res.status(400).json({ message: "Invalid role" });
        }

        //check  existing user
        const existingUser = await User.findOne({username})
        if(existingUser) return res.status(400).send("user already exist")

        bcrypt.genSalt(10, async (err, salt)=>{
            bcrypt.hash(password, salt, async function(err, hash) {
                const createAccount = await User.create({
                name,
                username,
                password: hash,
                isActive: true,
                role,
                })

                const token = jwt.sign({username: username, userid: User._id}, process.env.SECRET_KEY, {expiresIn: "1d"})
                res
                .status(200).send({
                    message: "Account created successfully"
                })
            });
        })

        
        
    } catch (error) {
        console.log("Error in Signup controller: ", error.message);
		res.status(500).json({ error: "Internal server error" });
    }

}


//login controller
const login = async(req, res) => {
    try {
        const { username, password } = req.body;

        const user = await User.findOne({username})
        if(!user) return res.status(500).send({message:"user not found"})
      
        bcrypt.compare(password, user.password , (err, isMatch) => {
            if(isMatch){
                const token = jwt.sign({username: username,role:user.role, userid: User._id}, process.env.SECRET_KEY)
                res.cookie("token", token)
                .status(200).send({user:{
                    _id : user.id,
                    name: user.name,
                    role: user.role
                }, message:"Login Success full"})
                } 
            else return res.status(500).send({message:"Invalid Password"})
        }) 
    } catch (error) {
        console.log("error in login controller", error.message)
        res.status(500).sent({message: "Internal server error"})
    }
    
}


const userController = { register, login}
export default userController;