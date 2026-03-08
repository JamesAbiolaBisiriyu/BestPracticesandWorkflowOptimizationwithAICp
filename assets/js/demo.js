/**
 * Demo logic for Pricing Card Component
 * Handles initialization, event binding, and interactive features
 */

class PricingCardDemo {
  constructor(config) {
    this.config = config;
    this.cards = [];
    this.container = null;
    this.updateButton = null;
    this.addButton = null;
  }

  /**
   * Initialize the demo
   */
  init() {
    this.container = document.getElementById(this.config.containerId);
    this.updateButton = document.getElementById(this.config.updateButtonId);
    this.addButton = document.getElementById(this.config.addButtonId);

    if (!this.container) {
      console.error(`Container element with id "${this.config.containerId}" not found`);
      return;
    }

    this.createInitialCards();
    this.bindEvents();
  }

  /**
   * Create and render the initial pricing cards
   */
  createInitialCards() {
    this.config.pricingPlans.forEach(plan => {
      const card = new PricingCard(plan);
      card.render(this.container);
      this.cards.push(card);
    });
  }

  /**
   * Bind event handlers to interactive elements
   */
  bindEvents() {
    if (this.updateButton) {
      this.updateButton.addEventListener('click', () => this.handleUpdate());
    }

    if (this.addButton) {
      this.addButton.addEventListener('click', () => this.handleAddCard());
    }
  }

  /**
   * Handle the update button click
   */
  handleUpdate() {
    if (this.cards.length > 0) {
      this.cards[0].update(this.config.updateConfig);
      console.log('First card updated successfully');
    }
  }

  /**
   * Handle the add card button click
   */
  handleAddCard() {
    const newCard = new PricingCard(this.config.newCardConfig);
    newCard.render(this.container);
    this.cards.push(newCard);
    console.log('New card added successfully');
  }

  /**
   * Get the current number of cards
   */
  getCardCount() {
    return this.cards.length;
  }

  /**
   * Remove all cards from the demo
   */
  clearCards() {
    this.cards.forEach(card => card.destroy());
    this.cards = [];
  }
}

// Initialize demo when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  const demo = new PricingCardDemo(DEMO_CONFIG);
  demo.init();

  // Make demo available globally for debugging
  window.pricingCardDemo = demo;
});