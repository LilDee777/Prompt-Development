// Tailored Tailwind Extender Integration Configurations
try {
  tailwind.config = {
    darkMode: "class",
    theme: {
      extend: {
        colors: {
          "surface-container": "var(--surface-container)",
          "on-secondary": "var(--on-secondary)",
          "surface-container-high": "var(--surface-container-high)",
          "error": "var(--error)",
          "on-tertiary": "var(--on-tertiary)",
          "surface-bright": "var(--surface-bright)",
          "on-primary": "var(--on-primary)",
          "surface-dim": "var(--surface-dim)",
          "secondary-fixed-dim": "var(--secondary-fixed-dim)",
          "tertiary-fixed-dim": "var(--tertiary-fixed-dim)",
          "on-secondary-fixed-variant": "var(--on-secondary-fixed-variant)",
          "on-error-container": "var(--on-error-container)",
          "on-error": "var(--on-error)",
          "secondary-container": "var(--secondary-container)",
          "primary-fixed-dim": "var(--primary-fixed-dim)",
          "inverse-on-surface": "var(--inverse-on-surface)",
          "surface-variant": "var(--surface-variant)",
          "on-surface-variant": "var(--on-surface-variant)",
          "surface": "var(--surface)",
          "surface-tint": "var(--surface-tint)",
          "tertiary-fixed": "var(--tertiary-fixed)",
          "surface-container-low": "var(--surface-container-low)",
          "primary-container": "var(--primary-container)",
          "error-container": "var(--error-container)",
          "inverse-surface": "var(--inverse-surface)",
          "on-surface": "var(--on-surface)",
          "on-tertiary-container": "var(--on-tertiary-container)",
          "tertiary-container": "var(--tertiary-container)",
          "surface-container-highest": "var(--surface-container-highest)",
          "on-secondary-fixed": "var(--on-secondary-fixed)",
          "surface-container-lowest": "var(--surface-container-lowest)",
          "on-primary-fixed": "var(--on-primary-fixed)",
          "background": "var(--background)",
          "tertiary": "var(--tertiary)",
          "secondary": "var(--secondary)",
          "secondary-fixed": "var(--secondary-fixed)",
          "on-tertiary-fixed-variant": "var(--on-tertiary-fixed-variant)",
          "primary": "var(--primary)",
          "outline-variant": "var(--outline-variant)",
          "on-tertiary-fixed": "var(--on-tertiary-fixed)",
          "on-primary-fixed-variant": "var(--on-primary-fixed-variant)",
          "on-secondary-container": "var(--on-secondary-container)",
          "primary-fixed": "var(--primary-fixed)",
          "on-background": "var(--on-background)",
          "inverse-primary": "var(--inverse-primary)",
          "outline": "var(--outline)",
          "on-primary-container": "var(--on-primary-container)"
        },
        borderRadius: {
          "DEFAULT": "0.125rem",
          "lg": "0.25rem",
          "xl": "0.5rem",
          "full": "0.75rem"
        },
        spacing: {
          "stack-lg": "var(--stack-lg)",
          "stack-md": "var(--stack-md)",
          "gutter": "var(--gutter)",
          "margin-desktop": "var(--margin-desktop)",
          "stack-sm": "var(--stack-sm)",
          "base": "var(--base)",
          "container-max": "var(--container-max)",
          "margin-mobile": "var(--margin-mobile)"
        },
        fontFamily: {
          "display-lg": ["Geist"],
          "display-lg-mobile": ["Geist"],
          "label-md": ["Geist"],
          "headline-sm": ["Geist"],
          "headline-md": ["Geist"],
          "body-md": ["Inter"],
          "mono-sm": ["Geist"],
          "body-lg": ["Inter"]
        },
        fontSize: {
          "display-lg": ["48px", { "lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "600" }],
          "display-lg-mobile": ["32px", { "lineHeight": "1.2", "fontWeight": "600" }],
          "label-md": ["14px", { "lineHeight": "1", "letterSpacing": "0.05em", "fontWeight": "500" }],
          "headline-sm": ["24px", { "lineHeight": "1.3", "fontWeight": "500" }],
          "headline-md": ["30px", { "lineHeight": "1.2", "letterSpacing": "-0.01em", "fontWeight": "600" }],
          "body-md": ["16px", { "lineHeight": "1.6", "fontWeight": "400" }],
          "mono-sm": ["13px", { "lineHeight": "1.5", "fontWeight": "400" }],
          "body-lg": ["18px", { "lineHeight": "1.6", "letterSpacing": "0.01em", "fontWeight": "400" }]
        }
      }
    }
  };
} catch (_e) {}

// Wait for the DOM to load before binding events
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Unified Comparison Slider Controller
    document.querySelectorAll('.comparison-slider').forEach(slider => {
        const handle = slider.querySelector('.slider-handle');
        const overlay = slider.querySelector('.comparison-overlay');
        let isResizing = false;

        const updateSlider = (clientX) => {
            const rect = slider.getBoundingClientRect();
            let position = ((clientX - rect.left) / rect.width) * 100;
            position = Math.max(0, Math.min(100, position));
            
            if (handle) handle.style.left = `${position}%`;
            if (overlay) overlay.style.width = `${position}%`;
        };

        const handleMove = (e) => {
            if (!isResizing) return;
            const clientX = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX;
            updateSlider(clientX);
        };

        if (handle) {
            handle.addEventListener('mousedown', () => isResizing = true);
            handle.addEventListener('touchstart', () => isResizing = true);
        }

        window.addEventListener('mouseup', () => isResizing = false);
        window.addEventListener('touchend', () => isResizing = false);
        window.addEventListener('mousemove', handleMove);
        window.addEventListener('touchmove', handleMove);

        // Click directly on container to jump slider
        slider.addEventListener('mousedown', (e) => {
            if (e.target === handle) return;
            isResizing = true;
            updateSlider(e.clientX);
        });
    });

    // 2. Global Copy Prompt Trigger
    document.querySelectorAll('.copy-btn').forEach(button => {
        button.addEventListener('click', async () => {
            const textToCopy = button.getAttribute('data-clipboard-text');
            if (!textToCopy) return;

            try {
                await navigator.clipboard.writeText(textToCopy);
                const originalHTML = button.innerHTML;
                
                button.innerHTML = `
                    <span class="material-symbols-outlined text-sm text-indigo-500">check</span>
                    <span class="font-label-md text-label-md text-indigo-500">Copied!</span>
                `;
                button.classList.add('copy-success-state');

                setTimeout(() => {
                    button.innerHTML = originalHTML;
                    button.classList.remove('copy-success-state');
                }, 2000);
            } catch (err) {
                console.error('Failed to copy text: ', err);
            }
        });
    });

    // 3. Navigation link effects
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('mouseenter', () => {
            if (!link.classList.contains('font-bold')) {
                link.style.transform = 'translateY(-1px)';
                link.style.transition = 'transform 0.2s ease';
            }
        });
        link.addEventListener('mouseleave', () => {
            link.style.transform = 'translateY(0)';
        });
    });
});