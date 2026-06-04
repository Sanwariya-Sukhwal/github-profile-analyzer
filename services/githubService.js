const axios = require("axios");

const fetchProfile = async (username) => {

    const response = await axios.get(
        `https://api.github.com/users/${username}`
    );

    const data = response.data;

    return {
        username: data.login,
        name: data.name,
        followers: data.followers,
        following: data.following,
        public_repos: data.public_repos,
        public_gists: data.public_gists,
        github_score:
            (data.followers * 2) +
            data.public_repos +
            data.public_gists,
        profile_url: data.html_url
    };
};

module.exports = {
    fetchProfile
};