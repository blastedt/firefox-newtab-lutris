#!/usr/bin/env -S /usr/bin/node

import fs from "node:fs/promises";
import { execSync } from "node:child_process";

import { getMessage, sendMessage } from "./native_messaging.js";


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
        .sort((a, b) => a - b)
    return recent;
}


async function native_messenger() {
    while (true) {
    try {
        const message = await getMessage();
        await sendMessage(message);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
    }
}

console.log(get_lutris_recent());