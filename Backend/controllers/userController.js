const User = require("../models/User");

const {
    registerUser,
    loginUser
} = require("./authController");

const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");


const getUserProfile = asyncHandler(async (req, res) => {

    const user = await User.findById(req.user._id)
        .select("-password");

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    return res.status(200).json({
        success: true,
        user
    });
});


const updateUserProfile = asyncHandler(async (req, res) => {

    const { name, profileImage } = req.body;

    const updates = {};

    if (name !== undefined) {

        if (
            typeof name !== "string" ||
            !name.trim() ||
            name.trim().length > 100
        ) {
            throw new ApiError(400, "Invalid name");
        }

        updates.name = name.trim();
    }

    if (profileImage !== undefined) {

        if (
            typeof profileImage !== "string" ||
            profileImage.length > 2048
        ) {
            throw new ApiError(400, "Invalid profile image");
        }

        updates.profileImage = profileImage;
    }

    const user = await User.findByIdAndUpdate(
        req.user._id,
        { $set: updates },
        {
            new: true,
            runValidators: true
        }
    ).select("-password");

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    return res.status(200).json({
        success: true,
        message: "Profile updated successfully",
        user
    });
});

module.exports = {
    registerUser,
    loginUser,
    getUserProfile,
    updateUserProfile
};