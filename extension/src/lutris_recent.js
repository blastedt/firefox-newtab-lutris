const RECENT_GAMES_URL = browser.runtime.getURL("./lutris_recent.json");

async function getRecent() {
    const res = await browser.runtime.sendNativeMessage("lutris_recently_played", "");
    return res;
}

async function renderGames(gameJson) {
    const container = document.getElementById("lutris-recent");
    for (const game of gameJson) {
        const a = document.createElement("a");
        a.className = "lutris-card";
        a.href = `lutris:rungame/${game.slug}`;
        const coverUrl = `https://lutris.net/games/cover/${game.slug}.jpg`
        a.innerHTML = `
<img class="lutris-cover" src="${coverUrl}">
<span class="lutris-title">${game.name}</span>
`;
        container.appendChild(a);
    }
}

async function main() {
    const games = await getRecent();
    renderGames(games);
}

main();