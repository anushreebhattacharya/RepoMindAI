const User = require("../models/User");
const generateToken = require("../utils/generateToken");

const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");

const {
    registerSchema,
    loginSchema
} = require("../validators/authValidator");


const formatUser = (user) => ({
    _id: user._id,
    name: user.name,
    email: user.email,
    profileImage: user.profileImage
});


const registerUser = asyncHandler(async (req, res) => {

    const validation = registerSchema.safeParse(req.body);

    if (!validation.success) {
        throw new ApiError(
            400,
            validation.error.issues[0].message
        );
    }

    const {
        name,
        email,
        password,
        profileImage
    } = validation.data;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        throw new ApiError(409, "User already exists");
    }

    const user = await User.create({
        name,
        email,
        password,
        profileImage: profileImage || ""
    });

    return res.status(201).json({
        success: true,
        message: "User registered successfully",
        user: formatUser(user),
        token: generateToken(user._id)
    });
});


const loginUser = asyncHandler(async (req, res) => {

    const validation = loginSchema.safeParse(req.body);

    if (!validation.success) {
        throw new ApiError(
            400,
            validation.error.issues[0].message
        );
    }

    const { email, password } = validation.data;

    const user = await User.findOne({ email })
        .select("+password");

    if (!user || !(await user.matchPassword(password))) {
        throw new ApiError(401, "Invalid email or password");
    }

    return res.status(200).json({
        success: true,
        message: "User logged in successfully",
        user: formatUser(user),
        token: generateToken(user._id)
    });
});

module.exports = {
    registerUser,
    loginUser
};