# Pulse
 
Pulse is an introductory health dashboard for logging sleep, resting heart rate, daily steps and activity, built with HTML, CSS and JavaScript.
 
**Live site:** https://clairde-luna.github.io/pulse/
 
## Features
 
- **Add record:** enter one day's values in a pop-up form
- **Metric cards:** averages of your 7 latest records
- **Sleep trend:** a chart of sleep across those records
- **Records table:** every entry, newest first
- **Responsive layout:** a sticky sidebar on wider screens and a stacked layout on phones
 
## Using it
 
1. Select **Add record**.
2. Choose a date, fill in the four values and select **Save record**.
3. To correct an entry, save a new record with the same date.
 
Records are saved in your browser with `localStorage`. They are not uploaded or synced to other devices, and clearing your browser's site data removes them.
 
## Running it locally
 
Download the files into one folder and open `index.html` in a web browser. There is nothing to install.
 
## How it was built
 
- [x] **Phase 1:** HTML skeleton
- [x] **Phase 2:** Visual design and CSS
- [x] **Phase 3:** JavaScript
 
## Project structure
 
```
pulse/
├── index.html
├── styles.css
├── script.js
└── README.md
```
 
## Possible improvements
 
- Edit and delete buttons for records
- Trend charts for the other metrics
- Goal progress
- A monthly view
