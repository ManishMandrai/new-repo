function sendMessage(action) {
    const maxClicks = document.getElementById("maxClicks").value;
    const minDelay = document.getElementById("minDelay").value;
    const maxDelay = document.getElementById("maxDelay").value;

    // Convert seconds → milliseconds
    const minDelayMs = minDelay ? parseInt(minDelay) * 1000 : null;
    const maxDelayMs = maxDelay ? parseInt(maxDelay) * 1000 : null;

    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        chrome.tabs.sendMessage(
            tabs[0].id,
            {
                action,
                maxClicks,
                minDelay: minDelayMs,
                maxDelay: maxDelayMs
            },
            (response) => {
                document.getElementById("status").textContent =
                    "Status: " + (response?.status || "No response");
            }
        );
    });
}

document.getElementById("startBtn").addEventListener("click", () => {
    sendMessage("START_CLICKING");
});

document.getElementById("stopBtn").addEventListener("click", () => {
    sendMessage("STOP_CLICKING");
});
