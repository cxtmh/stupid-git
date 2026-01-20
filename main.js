
// Interactive Logic for Stupid Git

// 1. The "Run Away" Button
const signupBtn = document.getElementById('signup-btn');
const toast = document.getElementById('toast');

if (signupBtn) {
    signupBtn.addEventListener('mouseover', (e) => {
        const x = Math.random() * (window.innerWidth - signupBtn.offsetWidth);
        const y = Math.random() * (window.innerHeight - signupBtn.offsetHeight);

        signupBtn.style.position = 'absolute';
        signupBtn.style.left = `${x}px`;
        signupBtn.style.top = `${y}px`;

        showToast("Catch me if you can, slowpoke!");
    });

    signupBtn.addEventListener('click', () => {
        // In case they actually catch it (e.g. using Tab)
        showToast("How did you do that? You must be using vim.");
    });
}

// 2. Search Button -> Stack Overflow redirect (or just mockery)
const searchBtn = document.getElementById('search-btn');
if (searchBtn) {
    searchBtn.addEventListener('click', () => {
        const questions = [
            "Why is my code broken?",
            "How to exit vim?",
            "What is a monad?",
            "Copy paste jquery",
            "Git force push master"
        ];
        const randomQ = questions[Math.floor(Math.random() * questions.length)];
        window.location.href = `https://stackoverflow.com/search?q=${encodeURIComponent(randomQ)}`;
    });
}

// 3. Infinite Bugs
const stats = document.querySelectorAll('.stat-item h3');
if (stats.length > 1) {
    const bugsStat = stats[1]; // The second one is merge conflicts/bugs
    setInterval(() => {
        bugsStat.textContent = '∞' + '!'.repeat(Math.floor(Math.random() * 5));
    }, 500);
}

// Helper to show toasts
function showToast(msg) {
    if (!toast) return;
    toast.textContent = `Error: ${msg}`;
    toast.style.display = 'block';
    setTimeout(() => {
        toast.style.display = 'none';
    }, 3000);
}

// Console mockery
console.log("%c STOP!", "color: red; font-size: 50px; font-weight: bold;");
console.log("This is a browser feature intended for developers. Since you are using Stupid Git, you clearly aren't one.");
