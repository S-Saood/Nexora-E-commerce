import dotenv from "dotenv"
dotenv.config()


const config = {
  MONGO_URI: process.env.MONGO_URI,
  PORT: process.env.PORT,
  REFRESH_SECRET: process.env.REFRESH_SECRET,
  ACCESS_SECERT: process.env.ACCESS_SECERT
}


export default config
