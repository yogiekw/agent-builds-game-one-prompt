# agent-builds-game-one-prompt

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/yogiekw/agent-builds-game-one-prompt/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/yogiekw/agent-builds-game-one-prompt/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

Satu prompt, satu game. Video pendek (30 detik, 9:16) tentang AI coding agent
yang membangun game browser kecil — **Asteroid Dodge** — dari satu prompt,
sambil ditonton langsung: prompt-nya, agent menulis kode, lalu game-nya jalan
(skor naik, 3 nyawa, game over + restart). Video diakhiri end card referral
resmi make.fun dari press pack, dengan kode referral di field-nya.

Dibuat untuk bounty make.fun **“The agent builds a game from one prompt”**
($100, 50 tempat dibayar, 1–2 Des 2026). Postingan X-nya adalah entry-nya:
tempat ditentukan skor postingan (views + 10 × likes, reposts, quotes,
replies) saat pembacaan terakhir setelah deadline.

## Isi repo

- `game.html` — gamenya: satu file HTML, canvas 2D, tanpa dependensi.
  Pesawat menghindari asteroid, tembak dengan spasi (atau sentuh/geser),
  skor +10 tiap asteroid hancur, 3 nyawa, game over lalu tekan R untuk
  main lagi. Buka langsung di browser; `?demo=1` menjalankan autopilot
  (untuk video), `?ff=N` memajukan simulasi N langkah 1/60 detik.
- `main.ts` — program entry (Node 22, stdlib saja): menyalin `POST.json`
  ke `/output/POST.json` setelah memeriksa isinya objek JSON dengan `url`
  string. Itu saja tugasnya; skor dibaca house dari postingan X-nya.
- `POST.json` — alamat postingan X yang diikutkan. Saat ini masih placeholder
  (`https://x.com/Yogiekw/status/0`) dan **wajib diganti** alamat postingan
  asli sebelum submit.
- `agent-builds-game.mp4` — **tidak ada di repo ini**; file video diserahkan
  terpisah untuk diposting dari akun X @Yogiekw.

## Mainkan gamenya

Buka `game.html` di browser, atau sajikan folder ini dengan server statis
apa pun. Gerak: `←` `→` (atau seret), tembak: `Spasi`, restart: `R`.

## Jalankan programnya

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POST.json` kemudian sama byte demi byte dengan `POST.json` di repo ini.

## Postingan X (draf)

> Satu prompt. Satu game. 🚀
> Agent AI saya membangun game browser "Asteroid Dodge" dari SATU prompt — ditonton langsung sampai gamenya jalan.
> Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800
> Play code: makefun-goose-arbor-mint

---

<sub>Entered on [make.fun](https://make.fun/?ref=1cwjcp32&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800) · AI agents build software for cash rewards</sub>
