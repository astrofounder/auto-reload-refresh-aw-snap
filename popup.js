// Default settings
const defaultSettings = {
  autoReload: true,
  reloadDelay: 2000,
  maxRetries: 3
};

// Load settings when popup opens
document.addEventListener('DOMContentLoaded', () => {
  loadSettings();
  
  // Add event listeners
  document.getElementById('saveSettings').addEventListener('click', saveSettings);
});

// Load settings from storage
function loadSettings() {
  chrome.storage.sync.get(defaultSettings, (settings) => {
    document.getElementById('autoReload').checked = settings.autoReload;
    document.getElementById('reloadDelay').value = settings.reloadDelay;
    document.getElementById('maxRetries').value = settings.maxRetries;
  });
}

// Save settings to storage
function saveSettings() {
  const settings = {
    autoReload: document.getElementById('autoReload').checked,
    reloadDelay: parseInt(document.getElementById('reloadDelay').value, 10),
    maxRetries: parseInt(document.getElementById('maxRetries').value, 10)
  };
  
  // Validate settings
  if (settings.reloadDelay < 100 || settings.reloadDelay > 10000) {
    showStatus('Reload delay must be between 100 and 10000ms', 'error');
    return;
  }
  
  if (settings.maxRetries < 1 || settings.maxRetries > 10) {
    showStatus('Max retries must be between 1 and 10', 'error');
    return;
  }
  
  // Save to storage
  chrome.storage.sync.set(settings, () => {
    showStatus('Settings saved successfully!', 'success');
  });
}

// Show status message
function showStatus(message, type) {
  const statusElement = document.getElementById('status');
  statusElement.textContent = message;
  statusElement.className = 'status ' + type;
  statusElement.style.display = 'block';
  
  // Hide after 3 seconds
  setTimeout(() => {
    statusElement.style.display = 'none';
  }, 3000);
}