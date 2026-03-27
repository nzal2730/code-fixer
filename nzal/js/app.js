// Frontend App Logic

document.addEventListener('DOMContentLoaded', () => {
    // Basic navigation highlighting
    const currentPath = window.location.pathname.split('/').pop();
    
    // Fallback for root (index.html)
    const targetPath = currentPath === '' ? 'index.html' : currentPath;

    document.querySelectorAll('.nav-item').forEach(item => {
        if (item.getAttribute('href') === targetPath) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Add glowing hover effect tracking to glass panels
    document.querySelectorAll('.glass-panel').forEach(panel => {
        panel.addEventListener('mousemove', (e) => {
            const rect = panel.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            panel.style.background = `
                radial-gradient(
                    800px circle at ${x}px ${y}px, 
                    rgba(255,255,255,0.06),
                    transparent 40%
                ), var(--bg-glass)
            `;
        });
        
        panel.addEventListener('mouseleave', () => {
            panel.style.background = `var(--bg-glass)`;
        });
    });

    // Dynamic User Profile Population
    const savedUsername = localStorage.getItem('codefixer_user') || 'Alex Coder';
    
    // Update header names if elements exist
    const navUserName = document.getElementById('nav-user-name');
    if(navUserName) navUserName.innerText = savedUsername;

    const welcomeName = document.getElementById('welcome-name');
    if(welcomeName) {
        welcomeName.innerText = savedUsername.split(' ')[0]; // First name only
    }

    // Update Initials in Header
    const navUserAvatar = document.getElementById('nav-user-avatar');
    if(navUserAvatar && savedUsername.length > 0) {
        navUserAvatar.innerText = savedUsername.substring(0, 2).toUpperCase();
    }

    // Update Leaderboard specific elements
    const leaderboardName = document.getElementById('leaderboard-user-name');
    if(leaderboardName) {
        leaderboardName.innerText = savedUsername + ' (You)';
    }

    const leaderboardAvatar = document.getElementById('leaderboard-user-avatar');
    if(leaderboardAvatar && savedUsername.length > 0) {
        leaderboardAvatar.innerText = savedUsername.substring(0, 2).toUpperCase();
    }
});
