class MainNav extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <header class="bg-white pt-4 mb-8 md:mb-12 relative">
  <div class="max-w-[1200px] mx-auto px-4 md:px-8">
    <div class="flex justify-between items-center min-h-[32px] pb-4 border-b border-[#141413]">
      <!-- Brand Logo Monogram -->
      <a
        href="index.html"
        aria-label="Leon Hayes — Home"
        class="inline-flex items-center focus-ring-accent group"
      >
        <span
          aria-hidden="true"
          class="inline-flex items-center justify-center w-8 h-8 bg-[#0038cc] border-2 border-[#141413] font-mono text-sm font-bold leading-none tracking-tight text-white group-hover:bg-[#141413] transition-colors"
        >LH</span>
      </a>

      <!-- Desktop Navigation Links -->
      <nav
        class="hidden md:flex space-x-6 font-mono text-xs font-medium uppercase tracking-wider items-center"
        aria-label="Main Navigation"
      >
        <a
          href="lab.html"
          class="nav-link text-[#595955] hover:text-[#0038cc] focus-ring-accent transition-colors py-1"
        >
          Lab
        </a>
        <a
          href="about.html"
          class="nav-link text-[#595955] hover:text-[#0038cc] focus-ring-accent transition-colors py-1"
        >
          About
        </a>
      </nav>

      <!-- Accessible Mobile Menu Toggle Button -->
      <button
        id="component-menu-toggle"
        type="button"
        class="md:hidden p-1.5 text-[#141413] hover:text-[#0038cc] focus-ring-accent transition-colors"
        aria-expanded="false"
        aria-controls="component-mobile-menu"
        aria-label="Toggle navigation menu"
      >
        <!-- Hamburger Icon -->
        <svg
          id="icon-open"
          class="w-5 h-5"
          style="display: block;"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
          aria-hidden="false"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        <!-- Close Icon -->
        <svg
          id="icon-close"
          class="w-5 h-5"
          style="display: none;"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
          aria-hidden="true"
        >
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <!-- Mobile Navigation Overlay Drawer -->
    <nav
      id="component-mobile-menu"
      class="absolute top-full left-0 w-full bg-white border-b border-[#141413] pt-4 pb-6 px-4 md:px-8 flex-col space-y-4 font-mono text-xs font-medium uppercase tracking-wider z-50"
      style="display: none;"
      aria-label="Mobile Navigation"
    >
      <a
        href="lab.html"
        class="nav-link text-[#595955] hover:text-[#0038cc] focus-ring-accent transition-colors py-1"
      >
        Lab
      </a>
      <a
        href="about.html"
        class="nav-link text-[#595955] hover:text-[#0038cc] focus-ring-accent transition-colors py-1"
      >
        About
      </a>
    </nav>
  </div>
</header>

    `;

    this.initActiveLinks();
    this.initInteractiveMenu();
  }

  initInteractiveMenu() {
    const btn = this.querySelector("#component-menu-toggle");
    const menu = this.querySelector("#component-mobile-menu");
    const openIcon = this.querySelector("#icon-open");
    const closeIcon = this.querySelector("#icon-close");

    if (!btn || !menu) return;

    const toggleMenu = (open) => {
      const shouldOpen = open !== undefined ? open : menu.style.display !== "flex";

      menu.style.display = shouldOpen ? "flex" : "none";
      openIcon.style.display = shouldOpen ? "none" : "block";
      closeIcon.style.display = shouldOpen ? "block" : "none";

      openIcon.setAttribute("aria-hidden", String(shouldOpen));
      closeIcon.setAttribute("aria-hidden", String(!shouldOpen));
      btn.setAttribute("aria-expanded", String(shouldOpen));
    };

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleMenu();
    });

    // Keyboard Accessibility: Escape key closes menu
    this.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.style.display === "flex") {
        toggleMenu(false);
        btn.focus();
      }
    });

    // Close menu when clicking anywhere outside
    document.addEventListener("click", (e) => {
      if (!this.contains(e.target) && menu.style.display === "flex") {
        toggleMenu(false);
      }
    });
  }

  initActiveLinks() {
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const links = this.querySelectorAll(".nav-link");

    links.forEach((link) => {
      const href = link.getAttribute("href");
      if (href === currentPage) {
        link.classList.remove("text-[#595955]");
        link.classList.add(
          "text-[#141413]",
          "font-semibold",
          "underline",
          "decoration-2",
          "decoration-[#0038cc]",
          "underline-offset-4"
        );
        link.setAttribute("aria-current", "page");
      }
    });
  }
}

customElements.define("main-nav", MainNav);
