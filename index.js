// Initialize Animations
AOS.init({ 
    duration: 1000, 
    once: true,
    mirror: false
});

// Toggle Mobile Menu Navigation
function toggleMenu() {
    const menu = document.getElementById('mobile-menu');
    if (menu) {
        menu.classList.toggle('hidden');
    }
}

// Light / Dark Theme Switcher
function toggleTheme() {
    const icon = document.getElementById('theme-icon');
    const isDark = document.documentElement.classList.contains('dark');
    
    if (isDark) {
        document.documentElement.classList.remove('dark');
        icon.classList.replace('fa-moon', 'fa-sun');
    } else {
        document.documentElement.classList.add('dark');
        icon.classList.replace('fa-sun', 'fa-moon');
    }
}