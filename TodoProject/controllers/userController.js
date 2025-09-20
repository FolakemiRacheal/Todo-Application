const userModel = require("../models/userModel");
 const jwt = require('jsonwebtoken'); 
 const sendMail = require('../helpers/email') ;
 const html = require('../helpers/html')
  const forgotPasswordhtml = require('../helpers/forgotPasswordHTML')
   const bcrypt = require('bcryptjs'); 
   require('dotenv').config();

exports.signUpUser = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    // Validation
    if (!fullName || fullName.trim().length === 0) {
      return res.status(400).json({ message: "Full name field cannot be empty" });
    }

    if (!email) {
      return res.status(400).json({ message: "Invalid email" });
    }

    const existingEmail = await userModel.findOne({ email });
    if (existingEmail) {
      return res.status(400).json({ 
        message: "User with this email already exists"
     });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = new userModel({
      fullName,
      email: email.toLowerCase(),
      password: hashedPassword,
    });

    const createdUser = await user.save();

    // Create token
    const userToken = jwt.sign(
      { id: createdUser._id, email: createdUser.email },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    );

   
    const verifyLink = `${process.env.FRONTEND_URL}/verify/${createdUser._id}/${userToken}`;

    await sendMail({
      subject: "Kindly verify your email.",
      email: createdUser.email,
      html: html(verifyLink, createdUser.fullName),
    });

    res.status(201).json({
      message: `Welcome ${createdUser.fullName}, kindly check your email to verify your account.`,
      data: createdUser,
    });

  } catch (error) {
    res.status(500).json({
         message: error.message
         });
  }
};


exports.verifyEmail = async (req, res) => {
  try {
    const { id, token } = req.params;

    const findUser = await userModel.findById(id);
    if (!findUser) {
      return res.status(404).json({ message: "User not found" });
    }

    jwt.verify(token, process.env.JWT_SECRET, async (error) => {
      if (error) {
        return res.status(400).json({
          message: "This link has expired or is invalid. Please request a new verification email.",
        });
      }

      if (findUser.isVerified) {
        return res.status(400).json({ 
            message: "Your account has already been verified." 
        });
      }

      await userModel.findByIdAndUpdate(id, { isVerified: true });
      return res.status(200).json({
         message: "Account verified successfully" 
        });
    });

  } catch (error) {
    return res.status(500).json({ 
        message: error.message 
    });
  }
};





exports.logIn = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await userModel.findOne({ email: email.toLowerCase() });

        if (!user) {
            return res.status(404).json({
                message: `User with email ${email} does not exist.`
            });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(400).json({
                message: `Incorrect password.`
            });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "10 minutes" });
        res.status(200).json({
            message: `Login successful.`,
            token: token
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.makeAdmin= async(req,res)=>{
    try {
        const newAdmin = await userModel.findByIdAndUpdate(req.params.id,{isAdmin:true});

        res.status(200).json({
            message:`${newAdmin.fullName} is now an ADMIN.`
        })
        
    } catch (error) {
        res.status(500).json({
            message:error.message 
        })
        
    }
};


exports.getAllUsers = async(req,res)=>{
    try {
        const allUsers = await userModel.find().populate('todo').exec();
       
        res.status(200).json({
            message:`list of all users:`,
            data: allUsers
        })


        
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}


exports.getAllUsers = async(req,res)=>{
    try {
        const getAllUsers = await userModel.find();
       if(getAllUsers)
        res.status(200).json({
            message:`list of all users:`,
            data: allUsers
        })


        
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}




exports.deleteUser = async (req, res) => {
  try {
    const deletedUser = await userModel.findByIdAndDelete(req.params.id);

    if (!deletedUser) {
      return res.status(404).json({
        message: `User with ID: ${req.params.id} not found.`,
      });
    }

    res.status(200).json({
      message: `User with ID: ${req.params.id} has been deleted successfully.`,
      data: deletedUser, 
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(404).json({ 
        message: "User with this email does not exist"
     });
    }

    const fullName = user.fullName;

   
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

   
    const resetLink = `${process.env.FRONTEND_URL}/resetPassword/${user._id}/${token}`;


    const forgotPassword = forgotPasswordhtml(fullName, resetLink);

    await sendMail({
      email: user.email,
      subject: "Reset Password",
      html: forgotPassword,
    });

    res.status(200).json({ message: "Reset email sent successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.resetPassword = async (req, res) => {
  try {
    const { id, token } = req.params;
    const { newPassword, confirmPassword } = req.body;

    if (newPassword !== confirmPassword) {
      return res.status(400).json({
         message: "Passwords do not match"
         });
    }

    // verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.userId !== id) {
      return res.status(400).json({
         message: "Invalid token for this user"
         });
    }

    const user = await userModel.findById(id);
    if (!user) {
      return res.status(404).json({
         message: "User not found"
         });
    }

    // hash password
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();

    return res.status(200).json({ message: "Password reset successful" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
