import config from "../config/config.js"
import jwt from "jsonwebtoken"


export function createAccessToken({userId, role}) {
  const accessToken = jwt.sign({
    userId, role
  }, config.ACCESS_SECERT, {expiresIn: "15Min"})

  return accessToken
}



export function createRefreshToken({userId, role}) {
  const resfreshToken = jwt.sign({
    userId, role
  }, config.REFRESH_SECRET, 
  {expiresIn: "7Days"})

  return resfreshToken
}



export function readRefreshToken(refreshToken){
  return jwt.verify(refreshToken, config.REFRESH_SECRET)
}



export function readAccessToken(accessToken) {
  return jwt.verify(accessToken, config.ACCESS_SECERT)
}

