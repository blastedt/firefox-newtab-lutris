import fs from "node:fs/promises";
import path from "node:path";


const MAIN = "main.js";

async function get_manifest(manifest_location) {
    const contents = await fs.readFile(manifest_location);
    const json = JSON.parse(contents);
    return json;
}

function mutate_manifest(manifest, install_location) {
    manifest.path = path.resolve(install_location, MAIN);
    return manifest;
}


async function main() {
    const [manifest_location, install_location] = process.argv.slice(2);
    const manifest = await get_manifest(manifest_location);
    const remedied = mutate_manifest(manifest, install_location);
    const json = JSON.stringify(remedied);
    console.log(json);
}

main();