// Default settings
const defaultSettings = {
  autoReload: true,
  reloadDelay: 2000, // 2 seconds
  maxRetries: 3,
  retryCount: 0
};

// Initialize settings on install
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.set(defaultSettings);
});

// Listen for messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'awSnapDetected') {
    handleAwSnapError(sender.tab.id, sender.tab.url);
  }
  return true;
});

// Handle Aw, Snap! error
async function handleAwSnapError(tabId, url) {
  try {
    const settings = await chrome.storage.sync.get(defaultSettings);
    
    if (settings.autoReload) {
      // Check if we haven't exceeded max retries
      if (settings.retryCount < settings.maxRetries) {
        console.log(`Aw, Snap! detected. Reloading in ${settings.reloadDelay}ms...`);
        
        // Increment retry count
        const newRetryCount = settings.retryCount + 1;
        await chrome.storage.sync.set({ retryCount: newRetryCount });
        
        // Schedule reload
        setTimeout(() => {
          chrome.tabs.reload(tabId);
        }, settings.reloadDelay);
      } else {
        console.log(`Maximum retry attempts (${settings.maxRetries}) reached for ${url}`);
        // Reset retry count for future use
        await chrome.storage.sync.set({ retryCount: 0 });
      }
    }
  } catch (error) {
    console.error('Error handling Aw, Snap!:', error);
  }
}

// Reset retry count when tab is successfully loaded
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete') {
    chrome.storage.sync.get('retryCount', (data) => {
      if (data.retryCount > 0) {
        chrome.storage.sync.set({ retryCount: 0 });
      }
    });
  }
});