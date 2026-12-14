
let games = [];

const gameList = document.getElementById("game-list");
const search = document.getElementById("search");

// Load games from JSON
fetch("games.json")
    .then(response => response.json())
    .then(data => {
        games = data;
        showGames(games);
    })
    .catch(error => {
        gameList.textContent = "Could not load games.";
        console.log(error);
    });

// Show games
function showGames(gameArray) {
    gameList.innerHTML = "";

    gameArray.forEach(game => {
        gameList.innerHTML += `
            <div class="game-card">
                <h3>${game.name}</h3>
                <p>Genre: ${game.genre}</p>
                <p>Playtime: ${game.playTime}</p>
                <p>Console: ${game.console}</p>
            </div>
        `;
    });
}

// Search for games
search.addEventListener("input", function () {
    const searchText = search.value.toLowerCase();

    const filteredGames = games.filter(game =>
        game.name.toLowerCase().includes(searchText)
    );

    showGames(filteredGames);
});
