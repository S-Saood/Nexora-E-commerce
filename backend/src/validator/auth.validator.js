
import { body, validationResult } from "express-validator"

const registerValidator = [
  body("email")
    .exists().withMessage("Email is required").bail()
    .trim()
    .notEmpty().withMessage("Email cannot be empty").bail()
    .isEmail().withMessage("Enter a valid email"),

  body("name")
    .exists().withMessage("Name is required").bail()
    .isString().withMessage("Name must be a string").bail()
    .trim()
    .notEmpty().withMessage("Name cannot be empty").bail()
    .isLength({ min: 2, max: 50 })
    .withMessage("Name must be between 2 and 50 characters"),

  body("password")
    .exists().withMessage("Password is required").bail()
    .isString().withMessage("Password must be a string").bail()
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),

  (req, res, next) => {
    const errors = validationResult(req)

    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: "Invalid request",
        errors: errors.array()
      })
    }

    next()
  }
]


const loginValidator = [
  body("email")
    .exists().withMessage("Email is required").bail()
    .trim()
    .notEmpty().withMessage("Email cannot be empty").bail()
    .isEmail().withMessage("Enter a valid email"),

  body("password")
    .exists().withMessage("Password is required").bail()
    .isString().withMessage("Password must be a string").bail()
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),

  (req, res, next) => {
    const errors = validationResult(req)

    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: "Invalid request",
        errors: errors.array()
      })
    }

    next()
  }
]




export {
  registerValidator, 
  loginValidator
}
