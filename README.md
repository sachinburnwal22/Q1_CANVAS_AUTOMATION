# Q1 - Dynamic HTML5 Canvas State Drifts & Asynchronous Race Interceptions

## Objective

This project demonstrates automation against a dynamic HTML5 Canvas interface where standard DOM locators cannot identify the changing canvas state directly.

## Tech Stack

- Node.js
- Express.js
- WebSocket (`ws`)
- Playwright

## Core Features

- Local HTML5 Canvas streaming sandbox
- WebSocket-based state updates
- Fibonacci jitter delay model capped at 8000 ms
- Pixel-color based canvas state detection
- Dynamic coordinate calculation
- Rapid chained interaction: hover → drag → click
- Corrupted server state injection
- Structured exception boundary validation

## How to Run

Start the local server:

```bash
npm start
```
