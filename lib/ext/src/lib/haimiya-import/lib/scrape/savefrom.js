// cr: Abdul MD
'use strict'
Object.defineProperty(exports, "__esModule", { value: true });
const __hmExports = {};
const { createRequire } = require("node:module");
const __require = require;
const __esmExports = {};
const axios = __require("axios");



async function savefrom(videoUrl) {
    let body = new URLSearchParams({
        "sf_url": encodeURI(videoUrl),
        "sf_submit": "",
        "new": 2,
        "lang": "id",
        "app": "",
        "country": "id",
        "os": "Windows",
        "browser": "Chrome",
        "channel": " main",
        "sf-nomad": 1
    });

    try {
        const { data } = await axios({
            url: "https://worker.sf-tools.com/savefrom.php",
            method: "POST",
            data: body, timeout: 15000, maxContentLength: 2000000,
            headers: {
                "content-type": "application/x-www-form-urlencoded",
                "origin": "https://id.savefrom.net",
                "referer": "https://id.savefrom.net/",
                "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/99.0.4844.74 Safari/537.36"
            }
        });

        // Accept a JSON payload or literal callback data. Never evaluate a provider script.
        if (data && typeof data === 'object') return data;
        const match = String(data).match(/window\.parent\.sf\.videoResult\.show\((\{[\s\S]*?\})\);/);
        if (!match) return null;
        return JSON.parse(match[1]);
    } catch (error) {
        console.error('Error:', error.message);
        throw error;
    }
}

__esmExports.savefrom = savefrom;

const __hmDefault = __esmExports;

Object.defineProperty(__hmExports, "default", { enumerable: true, get: () => __hmDefault });
Object.defineProperties(exports, Object.getOwnPropertyDescriptors(__hmExports));
