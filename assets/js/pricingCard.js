/**
 * Reusable Pricing Card Component
 * Creates and manages pricing card elements with customizable content
 */
class PricingCard {
    constructor(options = {}) {
        this.title = options.title || 'Basic Plan';
        this.price = options.price || '$9.99 /month';
        this.features = options.features || ['Feature 1', 'Feature 2', 'Feature 3'];
        this.buttonText = options.buttonText || 'Start Trial';
        this.onButtonClick = options.onButtonClick || (() => console.log('Button clicked'));
        this.element = null;
    }

    /**
     * Creates the pricing card HTML element
     * @returns {HTMLElement} The pricing card element
     */
    create() {
        // Create main container
        const card = document.createElement('div');
        card.className = 'pricing-card';

        // Create title
        const title = document.createElement('h2');
        title.className = 'pricing-title';
        title.textContent = this.title;

        // Create price
        const price = document.createElement('p');
        price.className = 'pricing-price';
        price.textContent = this.price;

        // Create features list
        const featuresList = document.createElement('ul');
        featuresList.className = 'pricing-features';

        this.features.forEach(feature => {
            const li = document.createElement('li');
            li.textContent = feature;
            featuresList.appendChild(li);
        });

        // Create button
        const button = document.createElement('button');
        button.className = 'pricing-btn';
        button.textContent = this.buttonText;
        button.addEventListener('click', this.onButtonClick);

        // Assemble the card
        card.appendChild(title);
        card.appendChild(price);
        card.appendChild(featuresList);
        card.appendChild(button);

        this.element = card;
        return card;
    }

    /**
     * Renders the card to a specified container
     * @param {string|HTMLElement} container - CSS selector or DOM element
     */
    render(container) {
        const target = typeof container === 'string'
            ? document.querySelector(container)
            : container;

        if (!target) {
            throw new Error('Container not found');
        }

        if (!this.element) {
            this.create();
        }

        target.appendChild(this.element);
    }

    /**
     * Updates the card content
     * @param {Object} options - New options to update
     */
    update(options = {}) {
        if (options.title) {
            this.title = options.title;
            if (this.element) {
                this.element.querySelector('.pricing-title').textContent = this.title;
            }
        }

        if (options.price) {
            this.price = options.price;
            if (this.element) {
                this.element.querySelector('.pricing-price').textContent = this.price;
            }
        }

        if (options.features) {
            this.features = options.features;
            if (this.element) {
                const featuresList = this.element.querySelector('.pricing-features');
                featuresList.innerHTML = '';
                this.features.forEach(feature => {
                    const li = document.createElement('li');
                    li.textContent = feature;
                    featuresList.appendChild(li);
                });
            }
        }

        if (options.buttonText) {
            this.buttonText = options.buttonText;
            if (this.element) {
                this.element.querySelector('.pricing-btn').textContent = this.buttonText;
            }
        }
    }

    /**
     * Removes the card from the DOM
     */
    destroy() {
        if (this.element && this.element.parentNode) {
            this.element.parentNode.removeChild(this.element);
        }
        this.element = null;
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PricingCard;
}