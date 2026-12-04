BACKEND FLOW

A - =================================
1 - authentication
Databse Schema/model --> {name, email, password, refreshToken, role="user", "seller"}


2 - validator register/login --> {registerValidator: name, email, password}
{loginvValidator: name, email, password}

3 - API's router + controller:---------
register api 
login api
rotate token api
get me user api

extra:
utils fucntions :
generateAccessToken/generateRefreshToken/verify both token/authntication middlewear


======================================

B - ==================================
1 - Product management
database Schema/model --->
  {
  title, description, images:[5imgURl] 
  price:[amount:Number, currency:String],
  sizes : {size : "M", stock : 10},
  sellecr: mongoDb_Id
}


2 - validator product validator
