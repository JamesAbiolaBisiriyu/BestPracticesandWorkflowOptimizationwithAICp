/**
 * Unit tests for PricingCard component
 * Run these tests to validate component functionality
 */

// Simple test framework
const TestRunner = {
    tests: [],
    passed: 0,
    failed: 0,

    test: function(name, testFn) {
        this.tests.push({ name, testFn });
    },

    run: function() {
        console.log('Running PricingCard Tests...\n');

        this.tests.forEach(test => {
            try {
                test.testFn();
                console.log(`✓ ${test.name}`);
                this.passed++;
            } catch (error) {
                console.log(`✗ ${test.name}: ${error.message}`);
                this.failed++;
            }
        });

        console.log(`\nResults: ${this.passed} passed, ${this.failed} failed`);
    }
};

// Test cases
TestRunner.test('PricingCard instantiation', function() {
    const card = new PricingCard();
    if (!(card instanceof PricingCard)) {
        throw new Error('Failed to create PricingCard instance');
    }
});

TestRunner.test('PricingCard default properties', function() {
    const card = new PricingCard();
    if (card.title !== 'Basic Plan') {
        throw new Error('Default title not set correctly');
    }
    if (card.price !== '$9.99 /month') {
        throw new Error('Default price not set correctly');
    }
    if (!Array.isArray(card.features) || card.features.length !== 3) {
        throw new Error('Default features not set correctly');
    }
});

TestRunner.test('PricingCard custom properties', function() {
    const card = new PricingCard({
        title: 'Custom Title',
        price: '$29.99',
        features: ['Feature A', 'Feature B']
    });
    if (card.title !== 'Custom Title') {
        throw new Error('Custom title not set correctly');
    }
    if (card.price !== '$29.99') {
        throw new Error('Custom price not set correctly');
    }
    if (card.features.length !== 2) {
        throw new Error('Custom features not set correctly');
    }
});

TestRunner.test('PricingCard create method', function() {
    const card = new PricingCard();
    const element = card.create();
    if (!element) {
        throw new Error('Create method did not return an element');
    }
    if (!element.classList.contains('pricing-card')) {
        throw new Error('Created element does not have correct class');
    }
    if (!element.querySelector('.pricing-title')) {
        throw new Error('Title element not found');
    }
    if (!element.querySelector('.pricing-price')) {
        throw new Error('Price element not found');
    }
    if (!element.querySelector('.pricing-features')) {
        throw new Error('Features list not found');
    }
    if (!element.querySelector('.pricing-btn')) {
        throw new Error('Button element not found');
    }
});

TestRunner.test('PricingCard update method', function() {
    const card = new PricingCard();
    card.create();

    card.update({
        title: 'Updated Title',
        price: '$39.99'
    });

    const titleElement = card.element.querySelector('.pricing-title');
    const priceElement = card.element.querySelector('.pricing-price');

    if (titleElement.textContent !== 'Updated Title') {
        throw new Error('Title not updated correctly');
    }
    if (priceElement.textContent !== '$39.99') {
        throw new Error('Price not updated correctly');
    }
});

// Run tests when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Only run tests if we're in a test environment
    if (window.location.href.includes('test.html')) {
        TestRunner.run();
    }
});