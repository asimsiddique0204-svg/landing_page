document.addEventListener('DOMContentLoaded', () => {
    const processItems = document.querySelectorAll('.process-item');

    processItems.forEach(item => {
        const header = item.querySelector('.process-header');
        
        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // 1. Close all other open items
            processItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.toggle-icon').textContent = '+';
            });

            // 2. If the clicked item was not active, open it
            if (!isActive) {
                item.classList.add('active');
                item.querySelector('.toggle-icon').textContent = '−';
            }
        });
    });
});
