const Joi = require("joi");

    const logInValidator = Joi.object({
        email: Joi.string()
        .email()
        .pattern(/^[a-zA-Z0-9._%+-]+@gmail\.com$/)
        .trim()
        .required()
        .messages({
          "string.email": "Please enter a valid email address.",
          "string.empty": "Email cannot be empty.",
          "any.required": "Email is required.",
          "string.pattern.base": "Please enter a valid email address.",
        }),
    
        password: Joi.string().trim().min(6).required().messages({
            "string.min": "Password must be at least 6 characters long.",
            "string.empty": "Password cannot be empty.",
            "any.required": "Password is required.",
          }),
    })
    
const validateLogin = (req, res, next) => {
    const { error } = logInValidator.validate(req.body, { abortEarly: false }); // Add abortEarly: false to collect all errors
  
    if (error) {
      return res
        .status(400)
        .json({ errors: error.details.map((detail) => detail.message) });
    }
  
    next();
  };





// const signUpValidator = Joi.object({
//   fullName: Joi.string()
//     .min(3)
//     .trim()
//     .max(20)
//     .pattern(/^[A-Za-z]+([ '-][A-Za-z]+)*$/
// ) // Allow only English alphabet characters
//     .required()
//     .messages({
//       "string.pattern.base":
//         "Full name must contain only alphabetic characters.",
//       "string.base": "name must be a string.",
//       "string.empty": " name cannot be empty.",
//       "string.min": "name should have a minimum length of 3 characters.",
//       "string.max": "name should have a maximum length of 20 characters.",
//       "any.required": "name is required.",
//     }),

  

//   email: Joi.string()
//     .email()
//     .trim()
//     .required()
//     .messages({
//       "string.email": "Please enter a valid email address.",
//       "string.empty": "Email cannot be empty.",
//       "any.required": "Email is required.",
//       "string.pattern.base": "Please enter a valid email address.",
//     }),




//   password: Joi.string().trim().min(6).required().messages({
//     "string.min": "Password must be at least 6 characters long.",
//     "string.empty": "Password cannot be empty.",
//     "any.required": "Password is required.",
//   }),
 
// });

// const validateSignUp = (req, res, next) => {
//   const { error } = signUpValidator.validate(req.body, { abortEarly: false }); // Add abortEarly: false to collect all errors

//   if (error) {
//     return res
//       .status(400)
//       .json({ errors: error.details.map((detail) => detail.message) });
//   }

//   next();
// };






module.exports = {validateLogin};
