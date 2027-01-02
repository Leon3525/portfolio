class MainFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <footer class="mt-12 md:mt-16 pt-6 pb-4 border-t border-[#141413] font-mono text-xs text-[#595955] flex flex-wrap justify-between items-center gap-4">
        <p>&copy; 2027 Leon Hayes. All rights reserved.</p>
        <a
          href="#"
          class="border border-[#141413] px-3 py-1.5 font-mono text-xs font-medium uppercase tracking-wider text-[#141413] hover:bg-[#0038cc] hover:border-[#0038cc] hover:text-white transition-colors focus-ring-accent"
        >
          Back to Top &uarr;
        </a>
      </footer>
    `;
  }
}

customElements.define("main-footer", MainFooter);
