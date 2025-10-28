 // Run Feather Icons
        feather.replace();

        // Get all the DOM elements we need
        const menu = document.getElementById('circle-menu');
        const toggle = document.getElementById('menu-toggle');
        const items = document.querySelectorAll('.menu-item');
        
        const itemCount = items.length;
        const angleIncrement = 360 / itemCount;

        // --- 1. Toggle Menu Open/Close ---
        toggle.addEventListener('click', () => {
            menu.classList.toggle('active');
        });

        // --- 2. Animate Indicator on Hover ---
        items.forEach(item => {
            item.addEventListener('mouseenter', () => {
                // Remove 'active' from all other items
                items.forEach(i => i.classList.remove('active'));
                
                // Add 'active' to the one we're hovering
                item.classList.add('active');

                // Get the index of the hovered item
                const index = item.dataset.index;
                // Calculate the angle for the indicator
                const newAngle = angleIncrement * index;

                // Set the CSS variable on the parent
                // This makes the .menu-indicator rotate
                menu.style.setProperty('--indicator-angle', newAngle + 'deg');
            });
        });
