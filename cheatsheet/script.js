document.addEventListener('DOMContentLoaded', () => {
    const contentContainer = document.getElementById('content');
    const sidebarNav = document.getElementById('sidebar-nav');

    // Render Sections
    cheatsheetData.forEach(section => {
        // Create Sidebar Link
        const link = document.createElement('a');
        link.href = `#${section.id}`;
        link.className = 'block px-4 py-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors mb-1';
        link.textContent = section.title;
        sidebarNav.appendChild(link);

        // Create Section Content
        const sectionEl = document.createElement('section');
        sectionEl.id = section.id;
        sectionEl.className = 'scroll-mt-24';
        sectionEl.innerHTML = `
            <h2 class="text-3xl font-bold mb-6 text-white flex items-center">
                <span class="mr-3 text-blue-500">#</span> ${section.title}
            </h2>
            <div class="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
                ${section.content}
            </div>
        `;
        contentContainer.appendChild(sectionEl);
    });

    // Handle Active Link on Scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('#sidebar-nav a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 120) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('bg-blue-600', 'text-white');
            link.classList.add('text-slate-400');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('bg-blue-600', 'text-white');
                link.classList.remove('text-slate-400');
            }
        });
    });

    // Re-highlight code
    Prism.highlightAll();
});
