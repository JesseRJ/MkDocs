function updateTabTOC() {
    const content = document.querySelector(".md-content");

    if (!content?.querySelector(".tabbed-set")) {
        return;
    }

    const links = document.querySelectorAll(
        ".md-sidebar--primary .md-nav--secondary a.md-nav__link"
    );

    links.forEach(link => {
        const hash = new URL(link.href, location.href).hash;

        if (!hash) return;

        const heading = document.getElementById(
            decodeURIComponent(hash.slice(1))
        );

        if (!heading || !content.contains(heading)) return;

        const tab = heading.closest(".tabbed-block");
        const navItem = link.closest(".md-nav__item");

        if (!navItem) return;

        // Hide headings belonging to inactive tabs.
        const isHidden = tab && tab.getClientRects().length === 0;

        navItem.style.display = isHidden ? "none" : "";
    });
}

function refreshTabTOC() {
    requestAnimationFrame(() => {
        requestAnimationFrame(updateTabTOC);
    });

    setTimeout(updateTabTOC, 100);
}

// When switching between content tabs.
document.addEventListener("change", event => {
    if (event.target.matches('.tabbed-set input[type="radio"]')) {
        refreshTabTOC();
    }
});

// When using timeline or previous/next links.
window.addEventListener("hashchange", refreshTabTOC);

// Support Zensical instant navigation.
if (typeof document$ !== "undefined") {
    document$.subscribe(refreshTabTOC);
} else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", refreshTabTOC);
} else {
    refreshTabTOC();
}