import { Request, Response } from "express";
import userModel from "../model/user.model";
import bcrypt from "bcrypt";
import { genPassword } from "../utils/genPassword";

export const createUser = async (req: Request, res: Response) => {
  try {
    const { 
      username, 
      email, 
      password, 
      role, 
      isRandomPassword,
      title,
      department,
      account 
    } = req.body;

    if (
        !username || 
        !email || 
        (!isRandomPassword && !password) || 
        !department || 
        !account
      ) {
        return res.status(400).json({
          msg: "All fields are required. Please, fill all the required input fields",
          success: false,
        });
      }

    if (role === "superadmin") {
      const existingSuperAdmin = await userModel.findOne({ role });
      if (existingSuperAdmin)
        return res.status(400).json({
          msg: "The database can have only one superadmin",
          success: false,
        });
    }
    const existingUser = await userModel.findOne({ email });

    if (existingUser)
      return res.status(400).json({
        msg: "A user with the same email has been found in the database. Please, try with a different email",
        success: false,
      });

    const salt = await bcrypt.genSalt(10);
    const randomPassword = genPassword();
    const finalPassword =
      (!password || isRandomPassword) ? randomPassword : password;
    const hashedPassword = await bcrypt.hash(finalPassword, salt);

    const user = new userModel({
      username,
      email: email.toLowerCase(),
      password: hashedPassword,
      role,
      title,
      department,
      account
    });

    await user.save();

    return res.status(201).json({
      msg: "User was created successfully",
      success: true,
      user,
      password: finalPassword,
    });
  } catch (error) {
    res.status(500).json({
      msg: "Something went wrong on the server side. Please, try again later",
      error,
    });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const user = await userModel.findByIdAndDelete(id);
    if (!user)
      return res.status(404).json({
        msg: "Oops! 404 user not found",
        success: false,
      });

    res.status(200).json({
      msg: "User was deleted successfully",
      success: true,
      user,
    });
  } catch (error) {
    res.status(500).json({
      msg: "Something went wrong on the server side. Please, try again later",
      error,
    });
  }
};

export const lookupUser = async (req: Request, res: Response) => {
  try {

    const { name } = req.query;

    if (typeof name !== 'string' || !name.trim()) return res.status(400).json({
      msg: "A valid lookup must at least contain one letter.",
      success: false,
    });

    const users = await userModel.find({
      username: { $regex: name, $options: 'i' }
    }).select('username role');

    if (!users.length) return res.status(404).json({
      msg: "No employee found.",
      success: false,
    });

    res.status(200).json({
      msg: "Users were fetched successfully",
      success: true,
      users
    });
    
  } catch (error) {
    res.status(500).json({
      msg: "Something went wrong on the server side. Please, try again later",
      error,
    });
  }
}

export const getEmployees = async (req: Request, res: Response) => {
  try {
    const queries = req.query;

    const filters = Object.keys(queries).length !== 0 ? queries : {};  
    const employees = await userModel.find({
      ...filters, 
      username: {
        $regex: queries.username ? String(queries.username) : '',
        $options: 'i'
      }
    }).select('-password -isPasswordUpdated -__v');

    if (!employees.length) 
      return res.status(404).json({
        msg: "No employees found!",
        success: false
      });

    res.status(200).json({
      msg: "The total employees number was fetched successfully",
      totalEmployees: employees.length,
      employees,
      success: true,
    });
    
  } catch (error) {
    res.status(500).json({
      msg: "Something went wrong on the server side. Please, try again later",
      error,
    });    
  }
}