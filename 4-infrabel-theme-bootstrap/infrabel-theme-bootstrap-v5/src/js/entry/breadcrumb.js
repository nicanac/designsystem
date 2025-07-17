export function initBreadcrumb() {
    const breadcrumbs = document.querySelectorAll('[data-js="breadcrumb"]');
    
    breadcrumbs.forEach(item => {
        const breadcrumb = initResponsiveBreadcrumb(item);
    })
}

function initResponsiveBreadcrumb(breadcrumb) {
    const desktopModel = breadcrumb.querySelector('[data-js="desktop"]');
    const mobileModel = breadcrumb.querySelector('[data-js="mobile"]');

    if (desktopModel && mobileModel) {
        // Find the parent tab pane
        const tabPane = breadcrumb.closest('.tab-pane');
        
        if (tabPane) {
            // The breadcrumb is in a Bootstrap tab pane
            handleTabPaneBreadcrumb(breadcrumb, desktopModel, mobileModel, tabPane);
        } else {
            // No tab pane, normal behavior
            handleNormalBreadcrumb(breadcrumb, desktopModel, mobileModel);
        }
    }
}

function handleTabPaneBreadcrumb(breadcrumb, desktopModel, mobileModel, tabPane) {
    let desktop_w = 0;
    let resizeObserver = null;

    function initializeBreadcrumb() {
        // Check if the tab pane is active
        if (tabPane.classList.contains('active') || tabPane.classList.contains('show')) {
            // Force desktop model to be visible temporarily to measure its real width
            const wasHidden = desktopModel.classList.contains('hidden');
            desktopModel.classList.remove('hidden');
            
            // Recalculate the desktop model size
            desktop_w = desktopModel.offsetWidth;
            
            // Restore hidden state if it was hidden
            if (wasHidden) {
                desktopModel.classList.add('hidden');
            }
            
            // Update the breadcrumb with the correct logic
            updateBreadcrumb(breadcrumb, desktop_w, desktopModel, mobileModel);
            
            // Add/reinitialize the resize observer
            if (resizeObserver) {
                window.removeEventListener('resize', resizeObserver);
            }
            
            resizeObserver = function() {
                updateBreadcrumb(breadcrumb, desktop_w, desktopModel, mobileModel);
            };
            
            window.addEventListener('resize', resizeObserver);
        }
    }

    // Initialize on load
    initializeBreadcrumb();

    // Listen for Bootstrap tab changes
    // Bootstrap 5 uses 'shown.bs.tab'
    document.addEventListener('shown.bs.tab', function(event) {
        // Check if the new tab contains our breadcrumb
        const newTabPane = document.querySelector(event.target.getAttribute('href') || event.target.getAttribute('data-bs-target'));
        if (newTabPane && newTabPane.contains(breadcrumb)) {
            initializeBreadcrumb();
        }
    });

    // Support for Bootstrap 4 (optional)
    document.addEventListener('shown.bs.tab', function(event) {
        const targetSelector = event.target.getAttribute('href') || event.target.getAttribute('data-target');
        if (targetSelector) {
            const newTabPane = document.querySelector(targetSelector);
            if (newTabPane && newTabPane.contains(breadcrumb)) {
                initializeBreadcrumb();
            }
        }
    });
}

function handleNormalBreadcrumb(breadcrumb, desktopModel, mobileModel) {
    const desktop_w = desktopModel.offsetWidth;

    updateBreadcrumb(breadcrumb, desktop_w, desktopModel, mobileModel);

    window.addEventListener('resize', function() {
        updateBreadcrumb(breadcrumb, desktop_w, desktopModel, mobileModel);
    });
}

function updateBreadcrumb(breadcrumb, desktop_w, desktopModel, mobileModel) {
    const container_w = breadcrumb.offsetWidth;

    if (desktop_w >= container_w - 24) {
        desktopModel.classList.add('hidden');
        mobileModel.classList.remove('hidden');
    } else {
        desktopModel.classList.remove('hidden');
        mobileModel.classList.add('hidden');
    }
}