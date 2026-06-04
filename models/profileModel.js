const db = require("../config/db");

const findByUsername = async (username) => {
    return db.execute(
        "SELECT * FROM github_profiles WHERE username=?",
        [username]
    );
};

const saveProfile = async (profile) => {

    return db.execute(
        `INSERT INTO github_profiles
        (
            username,
            name,
            followers,
            following,
            public_repos,
            public_gists,
            github_score,
            profile_url
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            profile.username,
            profile.name,
            profile.followers,
            profile.following,
            profile.public_repos,
            profile.public_gists,
            profile.github_score,
            profile.profile_url
        ]
    );
};

const getAllProfiles = async () => {
    return db.execute(
        "SELECT * FROM github_profiles ORDER BY id DESC"
    );
};

const getProfileById = async (id) => {
    return db.execute(
        "SELECT * FROM github_profiles WHERE id=?",
        [id]
    );
};

module.exports = {
    findByUsername,
    saveProfile,
    getAllProfiles,
    getProfileById
};