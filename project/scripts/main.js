import { upcoming } from "../data/upcoming.mjs";
import { premierLeagueClubs, laLigaClubs } from "../data/clubs.mjs";
let matches = [];
async function loadMatches() {
    try {
        const response = await fetch("data/matches.json");
        if (!response.ok) {
            throw new Error("Could not load match data");
        }
        matches = await response.json();
        displayMatches();
    } catch (error) {
        console.error("Error loading matches:", error);
    }
}
const navbuttom  = document.querySelector('#ham-btn');
const navlink  = document.querySelector('#nav-bar');
if (navbuttom && navlink) {
    navbuttom.addEventListener('click', () => {
        navbuttom.classList.toggle('show');
        navlink.classList.toggle('show');
    });
}
const year = document.querySelector("#currentyear");
const today = new Date();
const modified = document.querySelector('#lastModified')
if (year) {
    year.textContent = today.getFullYear();
}
if (modified) {
    modified.textContent = document.lastModified;
}
const scoresContainer = document.querySelector("#scores-container");
const premierResults = document.querySelector("#premier-results");
const laligaResults = document.querySelector("#laliga-results");
const upcomingContainer = document.querySelector("#upcoming-container");
const premierUpcoming = document.querySelector("#premier-upcoming");
const laligaUpcoming = document.querySelector("#laliga-upcoming");
function displayMatches() {
if (scoresContainer) {
    matches.forEach((match) => {
        const card = document.createElement("section");
        card.classList.add("match-card");
        const league = document.createElement("p");
        league.textContent = match.league;
        league.classList.add("league-name");
        const homeTeam = document.createElement("p");
        homeTeam.textContent = match.homeTeam;
        const awayTeam = document.createElement("p");
        awayTeam.textContent = match.awayTeam;
        const score = document.createElement("p");
        score.textContent = `${match.homeScore} - ${match.awayScore}`;
        score.classList.add("match-score");
        const status = document.createElement("span");
        status.textContent = match.status;
        status.classList.add("match-status");
        const homeLogo = document.createElement("img");
        homeLogo.src = `images/${match.homeLogo}`;
        homeLogo.alt = `${match.homeTeam} logo`;
        const awayLogo = document.createElement("img");
        awayLogo.src = `images/${match.awayLogo}`;
        awayLogo.alt = `${match.awayTeam} logo`;
        const home = document.createElement("div");
        home.classList.add("team");
        const away = document.createElement("div");
        away.classList.add("team");
        home.appendChild(homeLogo);
        home.appendChild(homeTeam);
        away.appendChild(awayLogo);
        away.appendChild(awayTeam);
        const matchInfo = document.createElement("div");
        matchInfo.classList.add("match-info");
        matchInfo.appendChild(home);
        matchInfo.appendChild(score);
        matchInfo.appendChild(away);
        card.appendChild(league);
        card.appendChild(status);
        card.appendChild(matchInfo);
        scoresContainer.appendChild(card);
    });
}
if (premierResults) {
    const premierMatches = matches.filter((match) => {
        return match.league === "Premier League";
    });
    premierMatches.forEach((match) => {
        const card = document.createElement("section");
        card.classList.add("match-card");
        const league = document.createElement("p");
        league.textContent = match.league;
        league.classList.add("league-name");
        const homeTeam = document.createElement("p");
        homeTeam.textContent = match.homeTeam;
        const awayTeam = document.createElement("p");
        awayTeam.textContent = match.awayTeam;
        const score = document.createElement("p");
        score.textContent = `${match.homeScore} - ${match.awayScore}`;
        score.classList.add("match-score");
        const status = document.createElement("span");
        status.textContent = match.status;
        status.classList.add("match-status");
        const homeLogo = document.createElement("img");
        homeLogo.src = `images/${match.homeLogo}`;
        homeLogo.alt = `${match.homeTeam} logo`;
        const awayLogo = document.createElement("img");
        awayLogo.src = `images/${match.awayLogo}`;
        awayLogo.alt = `${match.awayTeam} logo`;
        const home = document.createElement("div");
        home.classList.add("team");
        const away = document.createElement("div");
        away.classList.add("team");
        home.appendChild(homeLogo);
        home.appendChild(homeTeam);
        away.appendChild(awayLogo);
        away.appendChild(awayTeam);
        const matchInfo = document.createElement("div");
        matchInfo.classList.add("match-info");
        matchInfo.appendChild(home);
        matchInfo.appendChild(score);
        matchInfo.appendChild(away);
        card.appendChild(league);
        card.appendChild(status);
        card.appendChild(matchInfo);
        premierResults.appendChild(card);
    });
}
if (laligaResults) {
    const laligaMatches = matches.filter((match) => {
        return match.league === "La Liga";
    });

    laligaMatches.forEach((match) => {
        const card = document.createElement("section");
        card.classList.add("match-card");
        const league = document.createElement("p");
        league.textContent = match.league;
        league.classList.add("league-name");
        const homeTeam = document.createElement("p");
        homeTeam.textContent = match.homeTeam;
        const awayTeam = document.createElement("p");
        awayTeam.textContent = match.awayTeam;
        const score = document.createElement("p");
        score.textContent = `${match.homeScore} - ${match.awayScore}`;
        score.classList.add("match-score");
        const status = document.createElement("span");
        status.textContent = match.status;
        status.classList.add("match-status");
        const homeLogo = document.createElement("img");
        homeLogo.src = `images/${match.homeLogo}`;
        homeLogo.alt = `${match.homeTeam} logo`;
        const awayLogo = document.createElement("img");
        awayLogo.src = `images/${match.awayLogo}`;
        awayLogo.alt = `${match.awayTeam} logo`;
        const home = document.createElement("div");
        home.classList.add("team");
        const away = document.createElement("div");
        away.classList.add("team");
        home.appendChild(homeLogo);
        home.appendChild(homeTeam);
        away.appendChild(awayLogo);
        away.appendChild(awayTeam);
        const matchInfo = document.createElement("div");
        matchInfo.classList.add("match-info");
        matchInfo.appendChild(home);
        matchInfo.appendChild(score);
        matchInfo.appendChild(away);
        card.appendChild(league);
        card.appendChild(status);
        card.appendChild(matchInfo);
        laligaResults.appendChild(card);
    });
}
}
loadMatches();
if (upcomingContainer) {
    upcoming.forEach((match) => {
        const card = document.createElement("section");
        card.classList.add("match-card");
        const league = document.createElement("p");
        league.textContent = match.league;
        league.classList.add("league-name");
        const dateTime = document.createElement("p");
        dateTime.textContent = `${match.date} | ${match.time}`;
        dateTime.classList.add("match-date");
        const homeTeam = document.createElement("p");
        homeTeam.textContent = match.homeTeam;
        const awayTeam = document.createElement("p");
        awayTeam.textContent = match.awayTeam;
        const homeLogo = document.createElement("img");
        homeLogo.src = `images/${match.homeLogo}`;
        homeLogo.alt = `${match.homeTeam} logo`;
        const awayLogo = document.createElement("img");
        awayLogo.src = `images/${match.awayLogo}`;
        awayLogo.alt = `${match.awayTeam} logo`;
        const home = document.createElement("div");
        home.classList.add("team");
        const away = document.createElement("div");
        away.classList.add("team");
        home.appendChild(homeLogo);
        home.appendChild(homeTeam);
        away.appendChild(awayLogo);
        away.appendChild(awayTeam);
        const matchInfo = document.createElement("div");
        matchInfo.classList.add("match-info");
        matchInfo.appendChild(home);
        matchInfo.appendChild(away);
        const versus = document.createElement("span");
        versus.textContent = "VS";
        versus.classList.add("match-score");
        matchInfo.insertBefore(versus, away);
        card.appendChild(league);
        card.appendChild(dateTime);
        card.appendChild(matchInfo);
        upcomingContainer.appendChild(card);
    });
}
if (premierUpcoming) {
    const premierFixtures = upcoming.filter((match) => {
        return match.league === "Premier League";
    });

    premierFixtures.forEach((match) => {
        const card = document.createElement("section");
        card.classList.add("match-card");
        const league = document.createElement("p");
        league.textContent = match.league;
        league.classList.add("league-name");
        const dateTime = document.createElement("p");
        dateTime.textContent = `${match.date} | ${match.time}`;
        dateTime.classList.add("match-date");
        const homeTeam = document.createElement("p");
        homeTeam.textContent = match.homeTeam;
        const awayTeam = document.createElement("p");
        awayTeam.textContent = match.awayTeam;
        const homeLogo = document.createElement("img");
        homeLogo.src = `images/${match.homeLogo}`;
        homeLogo.alt = `${match.homeTeam} logo`;
        const awayLogo = document.createElement("img");
        awayLogo.src = `images/${match.awayLogo}`;
        awayLogo.alt = `${match.awayTeam} logo`;
        const home = document.createElement("div");
        home.classList.add("team");
        const away = document.createElement("div");
        away.classList.add("team");
        home.appendChild(homeLogo);
        home.appendChild(homeTeam);
        away.appendChild(awayLogo);
        away.appendChild(awayTeam);
        const matchInfo = document.createElement("div");
        matchInfo.classList.add("match-info");
        matchInfo.appendChild(home);
        matchInfo.appendChild(away);
        const versus = document.createElement("span");
        versus.textContent = "VS";
        versus.classList.add("match-score");
        matchInfo.insertBefore(versus, away);
        card.appendChild(league);
        card.appendChild(dateTime);
        card.appendChild(matchInfo);
        premierUpcoming.appendChild(card);
    });
}
if (laligaUpcoming) {
    const laligaFixtures = upcoming.filter((match) => {
        return match.league === "La Liga";
    });
    laligaFixtures.forEach((match) => {
        const card = document.createElement("section");
        card.classList.add("match-card");
        const league = document.createElement("p");
        league.textContent = match.league;
        league.classList.add("league-name");
        const dateTime = document.createElement("p");
        dateTime.textContent = `${match.date} | ${match.time}`;
        dateTime.classList.add("match-date");
        const homeTeam = document.createElement("p");
        homeTeam.textContent = match.homeTeam;
        const awayTeam = document.createElement("p");
        awayTeam.textContent = match.awayTeam;
        const homeLogo = document.createElement("img");
        homeLogo.src = `images/${match.homeLogo}`;
        homeLogo.alt = `${match.homeTeam} logo`;
        const awayLogo = document.createElement("img");
        awayLogo.src = `images/${match.awayLogo}`;
        awayLogo.alt = `${match.awayTeam} logo`;
        const home = document.createElement("div");
        home.classList.add("team");
        const away = document.createElement("div");
        away.classList.add("team");
        home.appendChild(homeLogo);
        home.appendChild(homeTeam);
        away.appendChild(awayLogo);
        away.appendChild(awayTeam);
        const matchInfo = document.createElement("div");
        matchInfo.classList.add("match-info");
        matchInfo.appendChild(home);
        matchInfo.appendChild(away);
        const versus = document.createElement("span");
        versus.textContent = "VS";
        versus.classList.add("match-score");
        matchInfo.insertBefore(versus, away);
        card.appendChild(league);
        card.appendChild(dateTime);
        card.appendChild(matchInfo);
        laligaUpcoming.appendChild(card);
    });
}
const clubDialog = document.querySelector("#club-dialog");
const favoriteButton = document.querySelector("#favorite-button");
let selectedClub = null;
const savedFavorite = localStorage.getItem("favoriteClub");
let favoriteClub = savedFavorite ? JSON.parse(savedFavorite) : null;
const closeDialog = document.querySelector("#close-dialog");
const dialogLogo = document.querySelector("#dialog-logo");
const dialogName = document.querySelector("#dialog-name");
const dialogStadium = document.querySelector("#dialog-stadium");
const dialogLocation = document.querySelector("#dialog-location");
const dialogDescription = document.querySelector("#dialog-description");
const clubsContainer = document.querySelector("#clubs-container");
if (clubsContainer && clubDialog && dialogLogo && dialogName && dialogStadium && dialogLocation && dialogDescription) {
    premierLeagueClubs.forEach((club) => {
        const card = document.createElement("div");
        card.classList.add("club-card");
        const logo = document.createElement("img");
        logo.src = `images/${club.logo}`;
        logo.alt = `${club.name} logo`;
        const name = document.createElement("p");
        name.textContent = club.name;
        card.appendChild(logo);
        card.appendChild(name);
        card.addEventListener("click", () => {
            dialogLogo.src = `images/${club.logo}`;
            dialogLogo.alt = `${club.name} logo`;
            selectedClub = club;
            favoriteButton.textContent =
                favoriteClub && favoriteClub.name === club.name
                    ? "Favorite Saved!"
                    : "Save as Favorite";
            dialogName.textContent = club.name;
            dialogStadium.textContent = `Stadium: ${club.stadium}`;
            dialogLocation.textContent = `Location: ${club.location}`;
            dialogDescription.textContent = club.description;
            clubDialog.showModal();
    });
    clubsContainer.appendChild(card);
});
}
const laLigaClubsContainer = document.querySelector("#laliga-clubs-container");
if (laLigaClubsContainer && clubDialog && dialogLogo && dialogName && dialogStadium && dialogLocation && dialogDescription){
    laLigaClubs.forEach((club) => {
        const card = document.createElement("div");
        card.classList.add("club-card");
        const logo = document.createElement("img");
        logo.src = `images/${club.logo}`;
        logo.alt = `${club.name} logo`;
        const name = document.createElement("p");
        name.textContent = club.name;
        card.appendChild(logo);
        card.appendChild(name);
        card.addEventListener("click", () => {
            dialogLogo.src = `images/${club.logo}`;
            dialogLogo.alt = `${club.name} logo`;
            selectedClub = club;
            favoriteButton.textContent =
            favoriteClub && favoriteClub.name === club.name
                ? "Favorite Saved!"
                : "Save as Favorite";
            dialogName.textContent = club.name;
            dialogStadium.textContent = `Stadium: ${club.stadium || "Information coming soon"}`;
            dialogLocation.textContent = `Location: ${club.location || "Information coming soon"}`;
            dialogDescription.textContent = club.description || "Club information coming soon.";
            clubDialog.showModal();
    });
        laLigaClubsContainer.appendChild(card);
    });
}
if (closeDialog && clubDialog) {
    closeDialog.addEventListener("click", () => {
    clubDialog.close();
});
}
if (favoriteButton) {
    favoriteButton.addEventListener("click", () => {
        if (selectedClub) {
            localStorage.setItem("favoriteClub", JSON.stringify(selectedClub));
            favoriteClub = selectedClub;
            favoriteButton.textContent = "Favorite Saved!";
        }
    });
}