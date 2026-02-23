# Day 54: Prepaid Meter Tracker (Infrastructure)

A smart, offline‑first prepaid electricity tracker built with vanilla JavaScript and localStorage. Monitor your units, forecast days remaining, and receive alerts before the lights go out.

## Overview

**Day 54** of the 90 Days Challenge addresses a daily frustration in millions of households: **unexpected power outages due to prepaid meter exhaustion**. In many regions, electricity is purchased in advance as units (kWh). When units run out, the power cuts – often at the worst moment.

This tool helps users stay in control. By tracking current units, daily consumption, and a personal alert threshold, it provides:
- A clear dashboard of remaining units and estimated days left.
- Visual progress bar showing how close you are to the threshold.
- Dynamic alerts (green/yellow/red) that warn you before it's too late.
- Quick‑adjust buttons to simulate usage or top‑ups.
- Persistent storage using localStorage – your data stays in your browser.

All of this in a single HTML file, built with vanilla JavaScript, CSS, and HTML.

## Features

### Core Functionality
- **Unit & Consumption Tracking** – Store current meter reading and average daily usage.
- **Days Left Calculation** – Automatically estimates how many days until zero.
- **Custom Alert Threshold** – Set the level at which you want to be warned (e.g., 10 kWh).
- **Visual Progress Bar** – Shows units relative to your threshold.
- **Smart Alerts** – Messages change based on urgency:
  - Green: sufficient units.
  - Yellow/Orange: below threshold or less than 2 days left.
  - Red: zero units – immediate recharge needed.
- **Quick Adjust Buttons** – Add/subtract units or consume one day’s worth with a single click.
- **Persistent Storage** – All data saved in `localStorage`; no account needed.

### User Experience
- **Clean, Modern UI** – Soft blues and rounded cards evoke a calm, trustworthy feel.
- **Real‑time Updates** – Dashboard refreshes instantly after any action.
- **Offline Capable** – Works without internet after first load.
- **Responsive Design** – Adapts to mobile, tablet, and desktop.
- **No Dependencies** – Pure vanilla implementation.

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **HTML5** | Structure and semantic markup |
| **CSS3** | Styling, glassmorphism, responsive grid, progress bar |
| **Vanilla JavaScript** | All logic: state management, calculations, localStorage, UI updates |
| **localStorage** | Persistent client‑side storage |

The entire application is a single HTML file – no build steps, no frameworks.


