/** @odoo-module **/

function applyTheme() {
    const style = document.createElement("style");

    style.textContent = `
        .o_main_navbar {
            background-color: #000000 !important;
        }

        .o_menu_sections button,
        .o_menu_sections .o-dropdown-item,
        .o_menu_sections span,
        .o_menu_sections [data-section] {
            color: #ffffff !important;
        }

        .o_menu_sections button:hover,
        .o_menu_sections .o-dropdown-item:hover {
            background-color: #333333 !important;
        }

        .oe_topbar_name {
            color: #ffffff !important;
        }

        .btn-link {
            color: #000000 !important;
        }

        .btn-primary {
            background-color: #000000 !important;
        }

        .oi-apps {
            color: #999999 !important;
        }
    `;

    const oldStyle = document.getElementById("custom_theme");
    if (oldStyle) {
        oldStyle.remove();
    }

    style.id = "custom_theme";
    document.head.appendChild(style);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyTheme);
} else {
    applyTheme();
}

window.addEventListener("load", () => {
    if (document.body) {
        new MutationObserver(applyTheme).observe(document.body, {
            childList: true,
            subtree: true,
        });
    }
});