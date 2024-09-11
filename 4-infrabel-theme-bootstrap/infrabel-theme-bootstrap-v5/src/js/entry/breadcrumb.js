export function initBreadcrumb () {
    const breadcrumbs = document.querySelectorAll('[data-js="breadcrumb"]');
    console.log(breadcrumbs);
    
    breadcrumbs.forEach(item => {
        const breadcrumb = initResponsiveBreadcrumb(item);
    })
}

function initResponsiveBreadcrumb(breadcrumb) {
    const desktopModel =  breadcrumb.querySelector('[data-js="desktop"]');
    const mobileModel =  breadcrumb.querySelector('[data-js="mobile"]');

    if(desktopModel && mobileModel) {
        const desktop_w = desktopModel.offsetWidth;

        updateBreadcrumb(breadcrumb, desktop_w, desktopModel, mobileModel);
    
        window.addEventListener('resize', function() {
            updateBreadcrumb(breadcrumb, desktop_w, desktopModel, mobileModel);
        });
    }
}


function updateBreadcrumb(breadcrumb, desktop_w, desktopModel, mobileModel) {
    const container_w = breadcrumb.offsetWidth;

    if(desktop_w >= container_w - 24) {
        desktopModel.classList.add('hidden');
        mobileModel.classList.remove('hidden');
    }
    else {
        desktopModel.classList.remove('hidden');
        mobileModel.classList.add('hidden');  
    }
}
