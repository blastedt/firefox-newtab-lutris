#!/usr/bin/env -S /usr/bin/node
import { execSync } from "node:child_process";
import { getMessage, sendMessage } from "./native_messaging.js";

const MAX_GAME_COUNT = 5;

function get_lutris_recent() {
    const response = execSync("lutris -loj", { encoding: "utf-8" });
    const json = JSON.parse(response);
    const recent = json
        .filter(game => game.lastplayed != null)
        .map(game => ({
            slug: game.slug,
            name: game.name,
            lastplayed: new Date(game.lastplayed),
        }))
        .sort((a, b) => b.lastplayed - a.lastplayed)
        .slice(0, MAX_GAME_COUNT);
    return recent;
}


async function native_messenger() {
    try {
        await getMessage(); // we have to get a message or firefox will poop its pants (i think)
        const lutris_recent = JSON.stringify(get_lutris_recent(), null, 3);
        await sendMessage(lutris_recent); // ignore the message and reply with recently played lutris games
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
}

native_messenger();