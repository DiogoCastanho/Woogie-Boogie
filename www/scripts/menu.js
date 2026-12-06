/**
 * @file Mobile navigation menu (open / close the side panel).
 * Phase 1 — the only JavaScript behaviour in the static part of the website.
 * @author Diogo Castanho
 * @author Afonso Costa
 */

"use strict";

/**
 * Controls the navigation panel shown on small screens.
 */
class MobileMenu {
  /**
   * @param {HTMLButtonElement} openButton - "Hamburger" button in the navigation bar.
   * @param {HTMLElement} panel - Panel holding the menu links.
   */
  constructor(openButton, panel) {
    /** @type {HTMLButtonElement} */
    this.openButton = openButton;
    /** @type {HTMLElement} */
    this.panel = panel;
    /** @type {HTMLButtonElement|null} */
    this.closeButton = panel.querySelector(".menu-mobile-close");

    this.handleKey = this.handleKey.bind(this);
    this.bindEvents();
  }

  /**
   * Attaches click events to the buttons and to the panel links.
   * @returns {void}
   */
  bindEvents() {
    this.openButton.addEventListener("click", () => this.open());
    if (this.closeButton) {
      this.closeButton.addEventListener("click", () => this.close());
    }
    // When a link is chosen, the panel closes before navigating.
    this.panel.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => this.close());
    });
  }

  /**
   * Shows the panel, locks page scrolling and moves focus to the close button.
   * @returns {void}
   */
  open() {
    this.panel.classList.add("open");
    this.panel.setAttribute("aria-hidden", "false");
    this.openButton.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", this.handleKey);
    if (this.closeButton) {
      this.closeButton.focus();
    }
  }

  /**
   * Hides the panel and returns focus to the button that opened it.
   * @returns {void}
   */
  close() {
    this.panel.classList.remove("open");
    this.panel.setAttribute("aria-hidden", "true");
    this.openButton.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    document.removeEventListener("keydown", this.handleKey);
    this.openButton.focus();
  }

  /**
   * Closes the panel when the user presses Escape.
   * @param {KeyboardEvent} event
   * @returns {void}
   */
  handleKey(event) {
    if (event.key === "Escape") {
      this.close();
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const button = document.querySelector(".nav-menu-button");
  const panel = document.getElementById("menu-mobile");
  if (button && panel) {
    new MobileMenu(button, panel);
  }
});
