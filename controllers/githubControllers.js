const githubService =
require("../services/githubService");

const profileModel =
require("../models/profileModel");

const analyzeProfile = async (req, res) => {

    try {

        const username =
        req.params.username;

        const [existing] =
        await profileModel.findByUsername(
            username
        );

        if (existing.length > 0) {

            return res.status(400).json({
                message:
                "Profile already analyzed"
            });
        }

        const profile =
        await githubService.fetchProfile(
            username
        );

        await profileModel.saveProfile(
            profile
        );

        res.status(201).json(profile);

    } catch (error) {
    console.error("FULL ERROR:", error);

    res.status(500).json({
        message: error.message
    });
 }
};

const getAllProfiles =
async (req, res) => {

    const [profiles] =
    await profileModel.getAllProfiles();

    res.json(profiles);
};

const getProfileById =
async (req, res) => {

    const [profile] =
    await profileModel.getProfileById(
        req.params.id
    );

    res.json(profile);
};

module.exports = {
    analyzeProfile,
    getAllProfiles,
    getProfileById
};