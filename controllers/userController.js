import User from '../models/userModel.js';

export const getUser = async (req,res) => {
    try{
        const users = await User.find();
        res.json(users);
    }catch(error){
        res.status(500).json({message: "Error fetching user", error});
    }
};

export const createUser = async (req,res) => {
    try{
        const user = new User(req.body);
        const result = await user.save();
        res.status(201).json({
            message:"User Created",
            success: true,
            data: result
        })
    } catch(error){
        res.status(500).json({message:"Error Creating the User", error});
    };
};

export const updateUserPut = async (req,res) => {
    try{
        const {id} = req.params;
        const updateUser = await User.findByIdAndUpdate(id,req.body,{
            new: true,
            overwrite: true
        })
        res.json({
            message:"User updated",
            success: true,
            data: updateUser
        })
    } catch(error){
        res.status(500).json({message:"Error Updating the User", error});
    };
};
   
export const updateUserPatch = async (req,res) => {
    try{
        const {id} = req.params;
        const updateUser = await User.findByIdAndUpdate(id,req.body,{
            new: true,
        })
        res.json({
            message:"User updated by patch",
            success: true,
            data: updateUser
        })
    } catch(error){
        res.status(500).json({message:"Error Updating the User(patch)", error});
    };
};

export const deleteUser = async (req,res) => {
    try{
        const {id} = req.params;
        const deletedUser = await User.findByIdAndDelete(id);
        if(!deletedUser){
            return res.status(404).json({message:"User is not Found"});
        }
        res.json({
            message:"User deleted",
            success: true,
            data: deletedUser
        })
    } catch(error){
        res.status(500).json({message:"Error Deleting the User", error});
    };
};