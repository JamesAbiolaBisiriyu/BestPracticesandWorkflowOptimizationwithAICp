/**
 * Demo configuration for Pricing Card Component
 * Contains predefined pricing plans and demo settings
 */

const DEMO_CONFIG = {
  // Pricing plans configuration
  pricingPlans: [
    {
      title: 'Basic Plan',
      price: '$9.99 /month',
      features: ['1 GB Storage', 'Basic Support', 'All Core Features'],
      buttonText: 'Start Trial',
      onButtonClick: () => alert('Basic Plan selected!')
    },
    {
      title: 'Pro Plan',
      price: '$19.99 /month',
      features: ['10 GB Storage', 'Priority Support', 'Advanced Features', 'API Access'],
      buttonText: 'Go Pro',
      onButtonClick: () => alert('Pro Plan selected!')
    },
    {
      title: 'Enterprise',
      price: '$49.99 /month',
      features: ['Unlimited Storage', '24/7 Support', 'Custom Features', 'Dedicated Account Manager'],
      buttonText: 'Contact Sales',
      onButtonClick: () => alert('Enterprise Plan - Contacting sales...')
    }
  ],

  // Update configuration for the update button
  updateConfig: {
    title: 'Basic Plan (Updated)',
    price: '$12.99 /month',
    features: ['2 GB Storage', 'Basic Support', 'All Core Features', 'Bonus Feature!']
  },

  // New card configuration for the add button
  newCardConfig: {
    title: 'Custom Plan',
    price: '$29.99 /month',
    features: ['5 GB Storage', 'Premium Support', 'Custom Branding'],
    buttonText: 'Get Started',
    onButtonClick: () => alert('Custom Plan selected!')
  },

  // DOM element IDs
  containerId: 'pricing-container',
  updateButtonId: 'update-btn',
  addButtonId: 'add-card-btn'
};