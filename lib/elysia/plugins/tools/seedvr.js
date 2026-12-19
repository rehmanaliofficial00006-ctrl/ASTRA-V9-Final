/**
 * Name   : seedvr (hd in)
 * Creator: diki (hasil ai: meta ai)
 * Type   : Plugins ESM
 * Adapted for Elysia by: Elysia
 * Note   : jangan hapus wm plis hargai
 */

import path from "node:path";
import { pathToFileURL } from "node:url";
import axios from "axios";
import sharp from "sharp";
import FormData from "form-data";

const BOT_NAME = "Elysia";
const ORIGINAL_CREATOR = "diki (hasil ai: meta ai)";
const ADAPTER_CREDIT = "Elysia";
const WM_NOTE = "jangan hapus wm plis hargai";
const WM_FOOTER = `\n\nSource: ${ORIGINAL_CREATOR}\n✨ ${ADAPTER_CREDIT} · _${WM_NOTE}_`;

const BASE = "https://image-upscaling.net";
const CLIENT_ID = "a1b2c3d4e5f60718293a4b5c6d7e8f90";
const MODEL = "SeedVR2-7b";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const pluginConfig = {
	name: "seedvr",
	alias: ["hdin", "seedvr2", "upscale2"],
	category: "tools",
	description: "Memperjelas & meningkatkan resolusi foto (2x / 4x) menggunakan SeedVR2-7b",
	usage: ".seedvr [2x|4x] (kirim atau reply foto)",
	example: ".seedvr 4x",
	isOwner: false,
	isPremium: false,
	isGroup: false,
	isPrivate: false,
	cooldown: 10,
	energi: 1,
	isEnabled: true
};

async function loadDataHelpers() {
	const cwd = process.cwd();
	let handleError = null;
	let AIRich = null;

	for (const p of [
		pathToFileURL(path.join(cwd, "src/lib/data/data-error.js")).href,
		"../../src/lib/data/data-error.js",
		"../src/lib/data/data-error.js",
		"./src/lib/data/data-error.js"
	]) {
		try {
			const mod = await import(p);
			handleError = mod?.handleError || mod?.default || null;
			if (handleError) break;
		} catch {}
	}

	for (const p of [
		pathToFileURL(path.join(cwd, "src/lib/data/data-builder.js")).href,
		pathToFileURL(path.join(cwd, "lib/ui/MessageBuilder.js")).href,
		"../../src/lib/data/data-builder.js",
		"../src/lib/data/data-builder.js"
	]) {
		try {
			const mod = await import(p);
			AIRich = mod?.AIRich || mod?.default?.AIRich || mod?.default || null;
			if (AIRich) break;
		} catch {}
	}

	return { handleError, AIRich };
}

async function handler(m, extra = {}) {
	const sock = extra.sock || extra.conn || extra.client;
	const text = extra.text ?? (Array.isArray(extra.args) ? extra.args.join(" ") : "");
	const usedPrefix = extra.usedPrefix || ".";
	const command = extra.command || "seedvr";

	const { handleError, AIRich } = await loadDataHelpers();

	const sendText = async (msg) => {
		const fullMsg = `${msg}${WM_FOOTER}`;
		if (typeof AIRich === "function") {
			try {
				const builder = new AIRich(sock);
				if (typeof builder.text === "function") {
					builder.text(fullMsg);
					if (typeof extra.reply === "function") {
						return await extra.reply(builder.build ? builder.build() : fullMsg);
					}
				}
			} catch {}
		}
		if (sock?.sendMessage) {
			return await sock.sendMessage(m.chat, { text: fullMsg }, { quoted: m });
		}
		if (typeof extra.reply === "function") return await extra.reply(fullMsg);
		if (typeof m.reply === "function") return await m.reply(fullMsg);
	};

	const scale = /4\s*x/i.test(text || "") ? 4 : 2;
	const qmsg = m.quoted || m;
	const mime = qmsg?.msg?.mimetype || qmsg?.mimetype || qmsg?.mtype || m.mtype || "";
	const isImage =
		/image/i.test(mime) ||
		m.mtype === "imageMessage" ||
		qmsg?.mtype === "imageMessage" ||
		Boolean(qmsg?.message?.imageMessage || m?.message?.imageMessage);

	if (!isImage) {
		return await sendText(
			`Reply atau kirim foto yang mau di-HD-in.\nContoh: reply foto + *${usedPrefix + command}* atau *${usedPrefix + command} 4x*`
		);
	}

	await sendText(`Lagi di-HD-in (${scale}x · ${MODEL}) untuk *${BOT_NAME}*, tunggu sebentar ya...`);

	// Download buffer foto
	let buf;
	try {
		if (m.quoted && typeof m.quoted.download === "function") {
			buf = await m.quoted.download();
		} else if (typeof m.download === "function") {
			buf = await m.download();
		} else if (sock?.downloadMediaMessage) {
			buf = await sock.downloadMediaMessage(qmsg);
		}
		if (!buf || !Buffer.isBuffer(buf) || buf.length === 0) {
			throw new Error("empty");
		}
	} catch (e) {
		const msg = String(e?.message || e);
		if (/not-authorized|expired|404|410/i.test(msg)) {
			return await sendText("Fotonya udah expired, kirim ulang fotonya ya.");
		}
		return await sendText("Gagal mengunduh foto dari WhatsApp, coba kirim ulang.");
	}

	// Cek dimensi awal
	let meta = {};
	try {
		meta = await sharp(buf).metadata();
	} catch {}
	const w0 = meta.width || 0;
	const h0 = meta.height || 0;

	// Kompres bertahap jika > 10MB
	let kirim = buf;
	let q = 85;
	while (kirim.length > 10 * 1024 * 1024 && q > 30) {
		kirim = await sharp(buf).jpeg({ quality: q }).toBuffer();
		q -= 15;
	}

	try {
		const form = new FormData();
		form.append("image", kirim, { filename: "hd.jpg", contentType: "image/jpeg" });
		form.append("scale", String(scale));
		form.append("model", MODEL);

		const up = await axios.post(`${BASE}/upscaling_upload`, form, {
			headers: {
				...form.getHeaders(),
				Cookie: `client_id=${CLIENT_ID}`
			},
			maxBodyLength: Infinity,
			timeout: 60000
		});

		const original = String(up.data || "").trim();
		if (!original) throw new Error("Upload gagal (response kosong)");

		// Polling status hingga selesai
		let imageUrl = "";
		for (let i = 0; i < 60; i++) {
			await sleep(3000);
			const st = await axios.get(`${BASE}/upscaling_get_status_v2`, {
				headers: { Cookie: `client_id=${CLIENT_ID}` },
				timeout: 30000
			});
			const list = Array.isArray(st.data) ? st.data : [];
			const entry = list.find((x) => x.original_filename === original);
			if (entry?.completed && entry.image_url) {
				imageUrl = entry.image_url;
				break;
			}
		}

		if (!imageUrl) throw new Error("Timeout menunggu hasil upscale");

		const hasil = await axios.get(imageUrl, {
			headers: { Cookie: `client_id=${CLIENT_ID}` },
			params: { delete_after_download: "" },
			responseType: "arraybuffer",
			timeout: 60000
		});

		const out = Buffer.from(hasil.data);
		const meta2 = await sharp(out).metadata().catch(() => ({}));
		const w1 = meta2.width || w0 * scale;
		const h1 = meta2.height || h0 * scale;

		const info =
			w0 && h0
				? `Dari *${w0}x${h0}* jadi *${w1}x${h1}* (${scale}x)`
				: `HD *${scale}x* selesai`;
		const udahHD = w0 >= 1080 ? "Fotonya udah HD, ini hasil peningkatannya:\n" : "";

		if (sock?.sendMessage) {
			return await sock.sendMessage(
				m.chat,
				{
					image: out,
					caption: `${udahHD}${info}${WM_FOOTER}`
				},
				{ quoted: m }
			);
		}

		return await sendText(`${udahHD}${info}`);
	} catch (err) {
		console.error("[SEEDVR PLUGIN ERROR]", err?.message || err);
		if (typeof handleError === "function") {
			try {
				await handleError(err, m, pluginConfig.name);
			} catch {}
		}
		return await sendText("API HD lagi error atau sibuk, coba lagi 5 menit lagi.");
	}
}

export { pluginConfig as config, pluginConfig, handler };
export default handler;