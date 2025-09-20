const router = require("express").Router();
const {
    createTodo,
    getOne,
    getAll,
    getAllForAUser,
    updateContent,
    deleteContent
 } = require("../controllers/todoController");
const {signUpUser, logIn, verifyEmail,deleteUser, forgotPassword, resetPassword} = require("../controllers/userController");
const {authorization} = require("../helpers/authorization");
const {validateLogin,} = require("../helpers/validator");


router.post("/signUpUser",signUpUser);
router.get("/verify/:id/:token",verifyEmail);
router.post("/logIn",validateLogin,logIn);
router.post("/forgotPassword/",forgotPassword);
router.delete('/deleteUser/:id',authorization, deleteUser);
router.get("/resetPassword/:id/:token", resetPassword)


router.post("/createTodo", createTodo);
router.get("/getOne", getOne);
router.get("/getAllForAUser/",authorization, getAllForAUser);
router.put("/updateContent/:id", updateContent);
router.delete("/deleteContent/:id", deleteContent);
router.get("/getAll", getAll);


module.exports = router;
