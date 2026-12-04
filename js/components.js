const currentPage = document.body.dataset.page || "home";
const currentPageLabel = { home: "Home", services: "Services", about: "About", why: "Why TimsyPay", contact: "Contact" }[currentPage];
const homeLink = anchor => currentPage === "home" ? anchor : `index.html${anchor}`;
const navItems = [
  ["Home", "/"], ["Services", "services.html"],
  ["About", "about.html"], ["Why TimsyPay", "why-timsypay.html"], ["Contact", "contact.html"]
];
const serviceItems = [
  ["POS Solutions", "pos-solutions"], ["Web Development", "web-development"],
  ["Social Media Marketing &amp; Management", "social-media-marketing"]
];

const brand = (logo = "logo-header.webp", width = 680, height = 176) => `
  <a class="brand" href="/" aria-label="TimsyPay home">
    <img class="brand-logo" src="assets/images/${logo}" alt="TimsyPay" width="${width}" height="${height}" decoding="async">
  </a>`;

export class SiteHeader extends HTMLElement {
  connectedCallback() {
    if (this.dataset.rendered === "true") return;
    this.dataset.rendered = "true";
    const links = navItems.map(([label, href]) => `<a href="${href}"${label === currentPageLabel ? ' aria-current="page"' : ""}>${label}</a>`).join("");
    this.innerHTML = `
      <header class="site-header">
        <nav class="nav container" aria-label="Main navigation">
          ${brand()}
          <div class="nav-links">${links}</div>
          <a class="button button-primary button-small nav-cta" href="contact.html#inquiry">Let's Talk</a>
          <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu"><span></span><span></span></button>
        </nav>
      </header>
      <div class="mobile-panel" id="mobile-menu" aria-hidden="true">${links}<a class="button button-primary" href="contact.html#inquiry">Let's Talk</a></div>`;
  }
}

export class SiteFooter extends HTMLElement {
  connectedCallback() {
    if (this.dataset.rendered === "true") return;
    this.dataset.rendered = "true";
    this.innerHTML = `
      <footer class="site-footer">
        <div class="container footer-top">
          <div class="footer-brand">${brand("logo-footer.webp", 680, 182)}<p>Business growth,<br>powered by technology.</p></div>
          <div class="footer-columns">
            <div class="footer-column"><h3>Company</h3><a href="${homeLink("#home")}">Home</a><a href="about.html">About</a><a href="why-timsypay.html">Why TimsyPay</a><a href="contact.html">Contact</a></div>
            <div class="footer-column"><h3>Services</h3>${serviceItems.map(([label, id]) => `<a href="services.html#${id}">${label}</a>`).join("")}</div>
            <div class="footer-column" id="footer-contact">
              <h3>Contact</h3>
              <div class="footer-contact-item">
                <a href="mailto:info@timsypay.com">info@timsypay.com</a>
              </div>
              <div class="footer-contact-item">
                <a href="tel:+12893051049">289-305-1049</a>
              </div>
              <div class="footer-contact-item">
                <span>Mississauga, Ontario</span>
              </div>
            </div>
          </div>
        </div>
        <div class="container footer-bottom"><div class="footer-copyright"><span>© 2026 <!-- TODO: confirm legal entity -->TimsyPay</span><span class="footer-credit"><span class="footer-credit-separator" aria-hidden="true">·</span>Powered by <a class="footer-agency" href="https://www.auroveon.com" target="_blank" rel="noopener noreferrer">Auroveon</a></span></div><div class="footer-legal"><a href="privacy.html">Privacy</a><a href="terms.html">Terms</a></div></div>
      </footer>`;
  }
}

if (!customElements.get("site-header")) customElements.define("site-header", SiteHeader);
if (!customElements.get("site-footer")) customElements.define("site-footer", SiteFooter);
