
let gremlinsActive = false;


chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === 'toggleGremlins') {
        gremlinsActive = message.state;
        
        if (gremlinsActive) {
            unleashGremlins();
        } else {
            recallGremlins();
        }
        
        sendResponse({ success: true });
    }
});

async function unleashGremlins() {
    try {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        
        if (tab && tab.id && tab.url && (tab.url.startsWith('http://') || tab.url.startsWith('https://'))) {
            await chrome.scripting.insertCSS({
                target: { tabId: tab.id },
                files: ['content/gremlin.css']
            });
            
            await chrome.scripting.executeScript({
                target: { tabId: tab.id },
                files: ['content/content_script.js']
            });
        }
    } catch (error) {
        console.error('Error unleashing gremlins:', error);
    }
}

async function recallGremlins() {
    try {
        const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
        
        if (tab && tab.id && tab.url && (tab.url.startsWith('http://') || tab.url.startsWith('https://'))) {
            chrome.tabs.sendMessage(tab.id, { action: 'recall' }, () => { const _ = chrome.runtime.lastError; });
        }
    } catch (error) {
        console.error('Error recalling gremlins:', error);
    }
}

chrome.tabs.onUpdated.addListener(async (tabId, changeInfo, tab) => {
    if (changeInfo.status === 'complete' && gremlinsActive && tab.url) {
        if (tab.url.startsWith('http://') || tab.url.startsWith('https://')) {
            try {
                setTimeout(async () => {
                    await unleashGremlins();
                }, 500);
            } catch (error) {
                console.error('Error re-injecting on navigation:', error);
            }
        }
    }
});

chrome.runtime.onInstalled.addListener(() => {
    console.log('Page Gremlins extension installed');
});

chrome.runtime.onStartup.addListener(() => {
    console.log('Page Gremlins extension started');
});
