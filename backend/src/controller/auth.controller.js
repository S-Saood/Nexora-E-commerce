import userModel from "../models/user.model.js"
import bcrypt from "bcrypt"
import {createAccessToken, createRefreshToken, readRefreshToken, readAccessToken} from "../utils/auth.utils.js"



//regsiter controller fucntion
export const register = async (req, res)=>{
  const {name, email, password} = req.body

  const isUserAlreadyExists  = await userModel.findOne({email})



  if(isUserAlreadyExists){
    return res.status(400).json({
      message: "User already exists with this email",
      errors: [
        {
          field: "email",
          message: "user already exists with this email"
        }
      ]
    })
  }


  //create new user
  const user  = await userModel.create({
    name, 
    email, 
    passwordHash: await bcrypt.hash(password, 10)
  })


  //create access and reftesh token

  const accessToken = createAccessToken({
    userId: user._id,
    role: user.role
  })


  const refreshToken = createRefreshToken({
    userId: user._id, 
    role: user.role
  })


  //save refresh token in cookie
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true
  })


  //save refresh token in Db also
  await userModel.findByIdAndUpdate(user._id, {
    refreshToken : refreshToken
  })


  //send status
  res.status(201).json({
    message: "User registered successfully", 
    data: {
      user: {
        name: user.name,
        email: user.email, 
        userId: user._id
      }, accessToken
    }
  })

}





//login controller fucntion
export const login = async (req, res)=>{
  const {email, password} = req.body

  //check user exists with this email
  const user = await userModel.findOne({email})

  if(!user){
    return res.status(400).json({
      message: "User not exists with this email "
    })
  }

  //if use exists so check password
  const isPasswordValid = await bcrypt.compare(password, user.passwordHash)


  if(!isPasswordValid){
    return res.status(400).json({
      message: "Invalid email or password"
    })
  }


  //create refresh token
  const refreshToken = createRefreshToken({
    userId: user._id, 
    role: user.role
  })

  //creaet access token
  const accessToken = createAccessToken({
    userId: user._id, 
    role: user.role
  })


  //save in cookie
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true
  })

  //save in Db
  await userModel.findByIdAndUpdate(user._id, {
    refreshToken: refreshToken
  })

  //return res

  return res.status(200).json({
    message: "User loggedIn successfully", 
    data:{
      user: {
        userId: user._id, 
        name: user.name, 
        email: user.email
      },  
      accessToken
    }
  })

}




//refresh token controller
export const refresh = async (req, res) => {
  const refreshToken = req.cookies.refreshToken

  if(!refreshToken){
    return res.status(401).json({
      message: "Refresh token is required"
    })
  }

  //if got refreshToken so varify it
  try {
    const decoded = readRefreshToken(refreshToken)
    
    const {userId, role} = decoded

    const user = await userModel.findById(userId)


    if(!user){
      return res.status(400).json({
        message: "User not found with this token"
      })
    }

    //check both tokens


    if(refreshToken != user.refreshToken){
      await userModel.findByIdAndUpdate(user._id, {
        refreshToken : null
      })

      return res.status(401).json({
        message: "Refresh token mismatch"
      })
    }


    //if both tokens matched create new tokens

    const newRefreshToken = createRefreshToken({
      userId: user._id, 
      role: user.role
    })

    const accessToken = createAccessToken({
      userId: user._id, 
      role: user.role
    })

    //save in DB
    await userModel.findByIdAndUpdate(user._id, {
      refreshToken: newRefreshToken
    })

    //save in cookie
    res.cookie("refreshToken", newRefreshToken, {
      httpOnly:true
    })


    //status
    return res.status(200).json({
      message: "Token rotated successfully", 
      data: {
        user: {
          email: user.email, 
          name: user.name,
          userId: user._id
        }, accessToken
      }
    })


  } catch (error) {
    
    return res.status(401).json({
      message: "Invalid refresh token"
    })
  }
}





//get me user controller
export const getMe = async(req, res)=>{
  const {userId, role} = req.user

  const user = await userModel.findById(userId)

  res.status(200).json({
    message: "User data fetched successfully", 
    data: {
      user: {
        email: user.email, 
        name: user.name, 
        userId: user._id, 
        createdAt: user.createdAt
      }
    }
  })
}





//logout controller
export const logout = async (req, res)=>{
  const refreshToken = req.cookies.refreshToken

  if(!refreshToken){
    return res.status(401).json({
      message: "Refresh token is required"
    })
  }

    //if got refreshToken so varify it
  try {
    const decoded = readRefreshToken(refreshToken)
    
    const {userId} = decoded

    //find user also 
    const user = await userModel.findById(userId)

    if(!user){
      return res.status(401).json({
        message: "User not found"
      })
    }

    //check that this is user's refresh token na

    if(user.refreshToken !== refreshToken){
      return res.status(401).json({
        message: "Invalid refresh token"
      })
    }

    //remove resfresh token from Db
    await userModel.findByIdAndUpdate(user._id, {
      $set: {refreshToken: null}
    })


    //clear from cookie
    res.clearCookie("refreshToken", {
      httpOnly: true,
    })


    return res.status(200).json({
      message: "user logout successfully",
      data: {
        user: {
          userId: user.user._id
        }
      }
    })

  } catch (error){
     return res.status(401).json({
      message: "Invalid refresh token"
    })
  }


}