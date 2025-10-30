// popup script - controls the toggle switch
document.addEventListener('DOMContentLoaded', function() {
    const toggle = document.getElementById('gremlinToggle');
    const toggleLabel = document.getElementById('toggleLabel');
    const status = document.getElementById('status');

    // load saved state from chrome storage
    chrome.storage.local.get(['gremlinsActive'], function(result) {
        const isActive = result.gremlinsActive || false;
        toggle.checked = isActive;
        updateUI(isActive); // update the text
    });

    // when someone clicks the toggle
    toggle.addEventListener('change', function() {
        const isActive = toggle.checked;
        
        chrome.storage.local.set({ gremlinsActive: isActive }); // save it
        
        updateUI(isActive); // update text
        
        // tell background script to do its thing
        chrome.runtime.sendMessage({
            action: 'toggleGremlins',
            state: isActive
        });
    });

    // updates the labels and status text
    function updateUI(isActive) {
        if (isActive) {
            toggleLabel.textContent = 'Recall Gremlins';
            status.textContent = 'Gremlins are unleashed! 🎉';
        } else {
            toggleLabel.textContent = 'Unleash Gremlins';
            status.textContent = 'Gremlins are sleeping... 😴';
        }
    }
});
