/**
 * This is the entrypoint of the development preview file index.html
 */
import {ClassicEditor, Heading, Essentials, Paragraph, ContextualBalloon, Bold, Alignment, SourceEditing} from 'ckeditor5';
import QzLink from "./plugins/QzLink/Plugin";
import QzIcons from "./plugins/QzIcons/Plugin";
import QzTooltip from "./plugins/QzTooltip/Plugin";
import EnhancedLink from "./plugins/enhancedLink/enhancedLink";

// Dark Mode Toggle Functionality
function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

    // Check for saved theme preference or default to system preference
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'dark' || (!currentTheme && prefersDarkScheme.matches)) {
        document.body.classList.add('dark-mode');
    }

    // Toggle theme on button click
    themeToggle?.addEventListener('click', () => {
        const isDarkMode = document.body.classList.toggle('dark-mode');
        localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    });

    // Listen for system theme changes
    prefersDarkScheme.addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            if (e.matches) {
                document.body.classList.add('dark-mode');
            } else {
                document.body.classList.remove('dark-mode');
            }
        }
    });
}

// Initialize theme toggle when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initThemeToggle);
} else {
    initThemeToggle();
}

// Initialize CKEditor
ClassicEditor
    .create(document.querySelector('#editor') as HTMLElement, {
        plugins: [
            // Our plugins:
            QzLink, QzTooltip, QzIcons, EnhancedLink,
            // Ckeditor extra tools.
            Essentials, Heading, Paragraph, ContextualBalloon, Bold, Alignment, SourceEditing
        ],
        toolbar: [
            'btnQzLink',
            'btnQzIcons',
            'btnQzTooltip',
            '|',
            'heading', 'bold', 'alignment', 'sourceediting', 'enhancedLink'
        ],
        heading: {
            options: [
                {
                    model: 'paragraph',
                    title: 'Paragraph',
                    class: 'ck-heading_paragraph'
                },
                {
                    model: 'heading2',
                    view: 'h2',
                    title: 'Heading 2',
                    class: 'ck-heading_heading2'
                },
                {
                    model: 'heading3',
                    view: 'h3',
                    title: 'Heading 3',
                    class: 'ck-heading_heading3'
                },
            ]
        },
    })
    .then(editor => {
        console.log('✨ CKEditor initialized successfully!');
        console.log('Editor instance:', editor);
    })
    .catch(error => {
        console.error('Error initializing CKEditor:', error);
    });
