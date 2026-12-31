# Stopwatch-And-Timer-App

A React app with a stopwatch and a countdown timer.

## Live Link

https://stopwatch-timer-app-eight.vercel.app

## Tech stack

React 19, Vite, JavaScript, CSS

## Features

- Switch between Stopwatch and Timer
- Start, pause, continue and reset
- Timer from 1 to 60 minutes

## How it works

- `useState` stores the time and button states.
- The stopwatch compares the current time with the start time.
- The timer reduces the remaining seconds with `setInterval`.
- `clearInterval` stops the counting.

## Run locally

You need Node.js 22.13+ and pnpm.

```bash
git clone [https://github.com/HiteshChoudhary4554/Stopwatch-And-Timer-App.git](https://github.com/HiteshChoudhary4554/Stopwatch-And-Timer-App.git)
cd Stopwatch-And-Timer-App
pnpm install
pnpm dev
