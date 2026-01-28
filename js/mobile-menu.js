// Mobile Menu Toggle Script
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('nav > ul');
    const dropdownLinks = document.querySelectorAll('nav > ul > li > a');

    // Toggle main menu
    if (menuToggle) {
        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            navMenu.classList.toggle('active');
            
            // Change icon
            const icon = this.querySelector('span');
            if (navMenu.classList.contains('active')) {
                icon.textContent = '✕';
            } else {
                icon.textContent = '☰';
            }
        });
    }

    // Handle dropdown menus on mobile
    dropdownLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                const parentLi = this.parentElement;
                const hasDropdown = parentLi.querySelector('ul');
                
                if (hasDropdown) {
                    e.preventDefault();
                    parentLi.classList.toggle('active');
                }
            }
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            if (!e.target.closest('nav')) {
                navMenu.classList.remove('active');
                if (menuToggle) {
                    menuToggle.querySelector('span').textContent = '☰';
                }
            }
        }
    });

    // Reset menu on window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            navMenu.classList.remove('active');
            if (menuToggle) {
                menuToggle.querySelector('span').textContent = '☰';
            }
            // Remove active class from all dropdown parents
            document.querySelectorAll('nav > ul > li.active').forEach(li => {
                li.classList.remove('active');
            });
        }
    });
});
