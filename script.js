// ============================================================
// FYP: FORK YOUR PATH - JAVASCRIPT LOGIC
// ============================================================

class FYPController {
    constructor() {
        this.data = null;
        this.currentEntry = null;
        this.init();
    }

    async init() {
        try {
            // Load journey.json
            const response = await fetch('journey.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            this.data = await response.json();

            // Render UI
            this.renderHeader();
            this.renderTimeline();
            this.setupEventListeners();
        } catch (error) {
            console.error('Failed to load journey.json:', error);
            this.showError('Failed to load journey data. Check that journey.json exists in the same directory.');
        }
    }

    renderHeader() {
        if (!this.data || !this.data.entries) return;

        const entryCount = this.data.entries.length;
        document.getElementById('entry-count').textContent = `${entryCount} ENTRIES`;
        document.getElementById('timeline-count').textContent = entryCount;

        // Glitch effect on hover
        const title = document.querySelector('.title');
        title.addEventListener('mouseenter', () => {
            title.classList.add('glitch');
            setTimeout(() => title.classList.remove('glitch'), 300);
        });
    }

    renderTimeline() {
        const timeline = document.getElementById('timeline');
        timeline.innerHTML = '';

        if (!this.data || !this.data.entries) return;

        // Sort entries by timestamp
        const sorted = [...this.data.entries].sort((a, b) => {
            return new Date(a.timestamp) - new Date(b.timestamp);
        });

        sorted.forEach((entry, index) => {
            const node = this.createTimelineNode(entry);
            timeline.appendChild(node);
        });
    }

    createTimelineNode(entry) {
        const node = document.createElement('div');
        node.className = `timeline-node type-${entry.type}`;
        node.dataset.id = entry.id;

        const date = new Date(entry.timestamp);
        const formattedDate = date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });

        const content = document.createElement('div');
        content.className = 'timeline-node-content';
        content.innerHTML = `
            <div class="timeline-node-date">${formattedDate}</div>
            <div class="timeline-node-title">${this.escapeHtml(entry.title || entry.id)}</div>
            <div class="timeline-node-type">${entry.type}</div>
        `;

        node.appendChild(content);
        node.addEventListener('click', () => this.selectEntry(entry, node));

        return node;
    }

    selectEntry(entry, nodeElement) {
        // Remove previous active state
        document.querySelectorAll('.timeline-node').forEach(n => n.classList.remove('active'));
        nodeElement.classList.add('active');

        // Update current entry
        this.currentEntry = entry;

        // Render details
        this.renderEntryDetails(entry);

        // Show terminal on mobile
        if (window.innerWidth <= 1024) {
            const terminalSection = document.querySelector('.terminal-section');
            terminalSection.classList.add('active');
        }
    }

    renderEntryDetails(entry) {
        const terminalContent = document.getElementById('terminal-content');
        const template = document.getElementById('entry-template');
        const clone = template.content.cloneNode(true);

        // Fill in details
        clone.querySelector('.entry-title').textContent = entry.title || entry.id;
        clone.querySelector('.entry-type-badge').textContent = entry.type;
        clone.querySelector('.entry-type-badge').style.borderColor = this.getColorForType(entry.type);
        clone.querySelector('.entry-type-badge').style.color = this.getColorForType(entry.type);

        const date = new Date(entry.timestamp);
        clone.querySelector('.entry-date').textContent = date.toLocaleString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });

        // Context
        const contextSections = clone.querySelectorAll('.entry-section');
        contextSections[0].querySelector('.entry-text').textContent = entry.context || '—';

        // Reasoning
        contextSections[1].querySelector('.entry-text').textContent = entry.reasoning || '—';

        // Outcome
        contextSections[2].querySelector('.entry-text').textContent = entry.outcome || '—';

        // Lessons (if available)
        if (entry.lessons && entry.lessons.length > 0) {
            const lessonsSection = clone.getElementById('lessons-section');
            lessonsSection.style.display = 'block';
            const lessonsList = lessonsSection.querySelector('.lessons-list');
            lessonsList.innerHTML = '';
            entry.lessons.forEach(lesson => {
                const li = document.createElement('li');
                li.textContent = lesson;
                lessonsList.appendChild(li);
            });
        }

        // Metadata
        clone.querySelector('.entry-id').textContent = entry.id;
        clone.querySelector('.entry-verified').textContent = entry.verified ? '✓ YES' : '○ NO';

        if (entry.tags && entry.tags.length > 0) {
            const tagsContainer = clone.querySelector('.entry-tags');
            tagsContainer.innerHTML = '';
            entry.tags.forEach(tag => {
                const tagEl = document.createElement('span');
                tagEl.className = 'tag';
                tagEl.textContent = tag;
                tagsContainer.appendChild(tagEl);
            });
        }

        // Replace content
        terminalContent.innerHTML = '';
        terminalContent.appendChild(clone);
    }

    setupEventListeners() {
        // Close terminal on mobile
        const closeBtn = document.getElementById('close-terminal');
        closeBtn.addEventListener('click', () => {
            const terminalSection = document.querySelector('.terminal-section');
            terminalSection.classList.remove('active');
        });

        // Fork button
        const forkBtn = document.querySelector('.fork-button');
        forkBtn.addEventListener('click', (e) => {
            e.preventDefault();
            // Opens in new tab (href handles it)
        });

        // Auto-select first entry on load
        const firstNode = document.querySelector('.timeline-node');
        if (firstNode) {
            setTimeout(() => {
                firstNode.click();
            }, 500);
        }
    }

    getColorForType(type) {
        const colorMap = {
            'breakthrough': '#00ff41',
            'dead_end': '#ff003c',
            'pivot': '#00d4ff',
            'entry': '#ffaa00',
            'exit': '#ff6600'
        };
        return colorMap[type] || '#e0e0e0';
    }

    escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, m => map[m]);
    }

    showError(message) {
        const terminal = document.getElementById('terminal-content');
        terminal.innerHTML = `
            <div style="color: #ff003c; padding: 2rem; text-align: center;">
                <p style="font-size: 1rem; margin-bottom: 1rem;">[ ERROR ]</p>
                <p style="font-size: 0.9rem; line-height: 1.6;">${this.escapeHtml(message)}</p>
                <p style="font-size: 0.8rem; margin-top: 1.5rem; color: #888;">Create or edit <span style="color: #00ff41;">journey.json</span> and reload.</p>
            </div>
        `;
    }
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    new FYPController();
});

// Handle window resize for responsive behavior
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Reset mobile panel state on resize to desktop
        if (window.innerWidth > 1024) {
            const terminalSection = document.querySelector('.terminal-section');
            terminalSection.classList.remove('active');
        }
    }, 250);
});
