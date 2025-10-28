document.addEventListener('DOMContentLoaded', function() {
    const toggle = document.getElementById('gremlinToggle');
    const toggleLabel = document.getElementById('toggleLabel');
    const status = document.getElementById('status');

    chrome.storage.local.get(['gremlinsActive'], function(result) {
        const isActive = result.gremlinsActive || false;
        toggle.checked = isActive;
        updateUI(isActive);
    });

    toggle.addEventListener('change', function() {
        const isActive = toggle.checked;
        
        chrome.storage.local.set({ gremlinsActive: isActive });
        
        updateUI(isActive);
        
        chrome.runtime.sendMessage({
            action: 'toggleGremlins',
            state: isActive
        });
    });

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
