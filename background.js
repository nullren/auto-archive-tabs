// Archive threshold: 24 hours (in milliseconds)
const ARCHIVE_THRESHOLD = 24 * 60 * 60 * 1000;

// Store last access time for each tab
const tabLastAccessed = new Map();

// Initialize: track all existing tabs
browser.tabs.query({}).then(tabs => {
  const now = Date.now();
  tabs.forEach(tab => {
    tabLastAccessed.set(tab.id, now);
  });
});

// Update access time when tab is activated
browser.tabs.onActivated.addListener(activeInfo => {
  tabLastAccessed.set(activeInfo.tabId, Date.now());
});

// Track new tabs
browser.tabs.onCreated.addListener(tab => {
  tabLastAccessed.set(tab.id, Date.now());
});

// Clean up closed tabs from our map
browser.tabs.onRemoved.addListener(tabId => {
  tabLastAccessed.delete(tabId);
});

// Set up periodic check (every 5 minutes)
browser.alarms.create('archiveCheck', { periodInMinutes: 5 });

// Check for old tabs and close them
browser.alarms.onAlarm.addListener(alarm => {
  if (alarm.name === 'archiveCheck') {
    const now = Date.now();

    browser.tabs.query({}).then(tabs => {
      tabs.forEach(tab => {
        const lastAccessed = tabLastAccessed.get(tab.id) || now;
        const age = now - lastAccessed;

        // Close tabs older than threshold (except pinned tabs)
        if (age > ARCHIVE_THRESHOLD && !tab.pinned) {
          browser.tabs.remove(tab.id);
          console.log(`Archived tab: ${tab.title}`);
        }
      });
    });
  }
});
