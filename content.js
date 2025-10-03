let clickCount = 0;
let maxClicks = 50;
let minDelay = 2000; // in ms
let maxDelay = 5000; // in ms
let isRunning = false;
let timerId = null;
const BUTTON_ID = "karan"; // Default button ID

function getRandomDelay() {
    return Math.floor(Math.random() * (maxDelay - minDelay + 1)) + minDelay;
}

function autoClick() {
    if (!isRunning || clickCount >= maxClicks) {
        console.log("⏹️ Auto Clicker stopped.");
        isRunning = false;
        clearTimeout(timerId);
        return;
    }

    const button = document.getElementById(BUTTON_ID);

    if (!button) {
        console.error(`❌ Button with ID "${BUTTON_ID}" not found.`);
        stopClicking();
        return;
    }

    clickCount++;
    console.log(`🔁 Clicking [${clickCount}/${maxClicks}]`);
    button.click();

    timerId = setTimeout(autoClick, getRandomDelay());
}

function stopClicking() {
    isRunning = false;
    clearTimeout(timerId);
    timerId = null;
    console.log("🛑 Clicking stopped manually.");
}

// Listen for popup messages
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === "START_CLICKING") {
        stopClicking(); // ✅ Make sure no old loop is running
        clickCount = 0;

        maxClicks = parseInt(message.maxClicks) || 50;
        minDelay = parseInt(message.minDelay) || 2000;
        maxDelay = parseInt(message.maxDelay) || 5000;

        isRunning = true;
        console.log("🚀 Auto Clicker Started...");
        autoClick();
        sendResponse({ status: "started" });
    } else if (message.action === "STOP_CLICKING") {
        stopClicking();
        sendResponse({ status: "stopped" });
    }
});
