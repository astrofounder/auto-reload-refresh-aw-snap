// Function to check if the current page is an "Aw, Snap!" error page
function isAwSnapPage() {
  // Check for common indicators of Aw, Snap! page
  const title = document.title;
  const body = document.body;
  
  // Check title
  if (title && title.toLowerCase().includes('aw, snap!')) {
    return true;
  }
  
  // Check for specific elements that appear on Aw, Snap! pages
  const errorIcon = document.querySelector('iron-icon[icon="cr:error"]') || 
                   document.querySelector('.error-icon') ||
                   document.querySelector('[id*="error-icon"]');
  
  const errorCode = document.querySelector('.error-code') ||
                   document.querySelector('[id*="error-code"]');
  
  // Check for specific text content
  const pageText = body.innerText.toLowerCase();
  const awSnapKeywords = [
    'aw, snap!',
    'something went wrong',
    'error code',
    'chromium',
    'reload'
  ];
  
  let keywordMatches = 0;
  awSnapKeywords.forEach(keyword => {
    if (pageText.includes(keyword)) {
      keywordMatches++;
    }
  });
  
  // If we find the error icon and at least 2 keywords, it's likely an Aw, Snap! page
  if ((errorIcon && keywordMatches >= 2) || keywordMatches >= 3) {
    return true;
  }
  
  // Check for specific Chromium error page structure
  const reloadButton = document.querySelector('button[onclick*="reload"]') ||
                      document.querySelector('button[id*="reload"]') ||
                      document.querySelector('.reload-button');
  
  if (reloadButton && keywordMatches >= 2) {
    return true;
  }
  
  return false;
}

// Function to detect and report Aw, Snap! error
function detectAwSnap() {
  if (isAwSnapPage()) {
    console.log('Aw, Snap! page detected');
    
    // Send message to background script
    chrome.runtime.sendMessage({
      action: 'awSnapDetected',
      url: window.location.href
    });
  }
}

// Initial check when page loads
if (document.readyState === 'complete') {
  setTimeout(detectAwSnap, 1000);
} else {
  window.addEventListener('load', () => {
    setTimeout(detectAwSnap, 1000);
  });
}

// Also check periodically in case the error page loads dynamically
setInterval(detectAwSnap, 3000);

// Listen for DOM changes that might indicate an error page
const observer = new MutationObserver((mutations) => {
  let shouldCheck = false;
  
  mutations.forEach((mutation) => {
    if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
      // Check if any added nodes contain error-related content
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) {
          const text = node.innerText || node.textContent || '';
          if (text.toLowerCase().includes('aw, snap!') || 
              text.toLowerCase().includes('something went wrong')) {
            shouldCheck = true;
          }
        }
      });
    }
  });
  
  if (shouldCheck) {
    setTimeout(detectAwSnap, 500);
  }
});

// Start observing the document body for changes
observer.observe(document.body, {
  childList: true,
  subtree: true
});