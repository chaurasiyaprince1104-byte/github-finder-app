// 1. Select HTML Elements

const searchInput = document.querySelector("#searchInput");
const searchBtn = document.querySelector("#searchBtn");

const avatar = document.querySelector("#avatar");
const nameElement = document.querySelector("#name");
const usernameElement = document.querySelector("#username");
const bioElement = document.querySelector("#bio");

const followersElement = document.querySelector("#followers");
const followingElement = document.querySelector("#following");
const reposElement = document.querySelector("#repos");

const locationElement = document.querySelector("#location");
const profileLink = document.querySelector("#profileLink");
const message = document.querySelector("#message");


// 2. Create API Function

async function getUser(username) {

    try {

        message.textContent = "Loading...";

        // Fetch API Data

        const response = await fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}`
        );

        // Check API Response

        if (!response.ok) {
            throw new Error("GitHub user not found!");
        }

        // Convert Response into JSON

        const data = await response.json();


        // 3. Display Profile Information

        avatar.src = data.avatar_url;

        nameElement.textContent =
            data.name || "Name not available";

        usernameElement.textContent =
            "@" + data.login;

        bioElement.textContent =
            data.bio || "No bio available";


        // 4. Display Statistics

        followersElement.textContent =
            data.followers;

        followingElement.textContent =
            data.following;

        reposElement.textContent =
            data.public_repos;


        // 5. Display Location

        locationElement.textContent =
            data.location || "Location not available";


        // 6. Update GitHub Profile Link

        profileLink.href = data.html_url;


        // 7. Clear Message

        message.textContent = "";

    }

    catch (error) {

        message.textContent = error.message;

    }

}


// 8. Search Button Event

searchBtn.addEventListener("click", function () {

    const username = searchInput.value.trim();

    if (username === "") {

        message.textContent =
            "Please enter a GitHub username!";

        return;

    }

    getUser(username);

});


// 9. Search Using Enter Key

searchInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        searchBtn.click();

    }

});