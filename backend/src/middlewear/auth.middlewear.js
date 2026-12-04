import {readAccessToken} from "../utils/auth.utils.js"

export function authenticate(req, res, next) {
  
  const accessToken = req.headers.authorization?.split(" ")[1]

  if(!accessToken){
    message : "Access token not found in the request header"
  }


  // if got access token so verify it
  try {
    const decoded = readAccessToken(accessToken)

  const {userId, role} = decoded

  req.user = {userId, role}

  next()


  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expire access token"
    })
  }
}