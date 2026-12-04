
import { body, validationResult } from "express-validator";

const createProductValidator = [
  // Title
  body("title")
    .exists({ values: "falsy" }).withMessage("Title is required").bail()
    .isString().withMessage("Title must be a string").bail()
    .trim()
    .notEmpty().withMessage("Title cannot be empty").bail()
    .isLength({ min: 2, max: 100 })
    .withMessage("Title length must be between 2 to 100 characters"),

  // Description
  body("description")
    .exists({ values: "falsy" }).withMessage("Description is required").bail()
    .isString().withMessage("Description must be a string").bail()
    .trim()
    .notEmpty().withMessage("Description cannot be empty").bail()
    .isLength({ min: 10, max: 200 })
    .withMessage("Description length must be between 10 to 200 characters"),

  // Price Amount
  body("price.amount")
    .exists({ values: "falsy" }).withMessage("Price amount is required").bail()
    .isFloat({ min: 0 })
    .withMessage("Price amount must be a number greater than or equal to 0"),

  // Price Currency
  body("price.currency")
    .exists({ values: "falsy" }).withMessage("Price currency is required").bail()
    .isString().withMessage("Price currency must be a string").bail()
    .isIn(["INR", "USD"])
    .withMessage("Currency must be either INR or USD"),

  // Sizes
  body("sizes")
    .exists({ values: "falsy" }).withMessage("Sizes are required").bail()
    .isArray({ min: 1 }).withMessage("Sizes must be a non-empty array"),

  // Individual Size
  body("sizes.*.size")
    .exists({ values: "falsy" }).withMessage("Size must be present in every entry").bail()
    .isString().withMessage("Size must be a string").bail()
    .isIn(["XS", "S", "M", "L", "XL", "XXL"])
    .withMessage("Size must be one of XS, S, M, L, XL, XXL"),

  // Individual Stock
  body("sizes.*.stock")
    .exists({ values: "falsy" }).withMessage("Stock must be present in every entry").bail()
    .isInt({ min: 0 })
    .withMessage("Stock must be a non-negative integer"),

  // Error Handler
  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: "Invalid request",
        errors: errors.array()
      });
    }

    next();
  }
];

export { createProductValidator };
