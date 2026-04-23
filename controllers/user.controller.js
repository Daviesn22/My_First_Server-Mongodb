import {User} from '../models/user_models.js'



const registerUser = async (req, res) =>{
    try {
        const {username, email, password} = req.body

        // Basic validation

        if (  !username ||  !email  ||  !password) {
           return res.status(400).json({message: "All fields are important."}) 
        }


        //Check if the user exist already and comment it out.

        const existing = await User.findOne({email: email.toLowerCase()})
        if(existing) {
           return res.status(400).json({message: "User already exist"}) 
        }

        //Create user
        const user = await User.create({
           username,
           email: email.toLowerCase(),
           password

        })

        res.status(201).json({
            message: "User regsistered successful",
            user:{
              id: user._id, 
              email: user.email,
              username: user.username,
              password: user.password

            }
        })
    
    } catch (error) {
        res.status(500).json({message: "Internal server error",  error:error.message})
    }
}

const loginUser = async(req, res) =>{
    try{
        //checking if the user exist
        const{email, password} = req.body
        
        const user = await User.findOne({
            email:email.toLowerCase()
        });
        if (!user)return res.status(400).json( {
            message: 'user not found'
        })

        //compare password
        const ismatch = await user.comparePassword(password)
        if (!ismatch) return res.status(400).json({
            message: 'invalid credential'
        })

        res.status(200).json({
            message: "user logged in",
            user: {
                id: user._id,
                email: user.email,
                username: user.username
            }
        })
    }catch(error){
       res.status(500).json({
        message: "internal server error"
       })
    }
}

const logoutuser = async (req, res) => {
try {
        const {email} = req.body
        const user  = await User.findOne({
            email
        });

        if (!user) return res.status(404).json({
            message: "User not found"
        })

        res.status(200).json({
            message: "Logout successful"
        })
} catch (error) {
    res.status(500).json({
        message: "internal server error", error
    })
}
}



export { 
    registerUser,
    loginUser,
    logoutuser
};