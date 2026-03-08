# Pricing Card Component

A reusable, customizable pricing card component built with vanilla JavaScript and CSS.

## Features

- **Fully Customizable**: Configure title, price, features, and button text
- **Responsive Design**: Adapts to different screen sizes
- **Interactive**: Hover effects and smooth transitions
- **Event Handling**: Customizable button click handlers
- **Dynamic Updates**: Update content without recreating the component
- **Clean API**: Simple, intuitive interface

## Quick Start

### HTML
```html
<!DOCTYPE html>
<html>
<head>
    <link rel="stylesheet" href="assets/css/styles.css">
</head>
<body>
    <div id="pricing-container"></div>

    <script src="assets/js/pricingCard.js"></script>
    <script>
        const card = new PricingCard({
            title: 'Pro Plan',
            price: '$19.99 /month',
            features: ['10 GB Storage', 'Priority Support', 'Advanced Features'],
            buttonText: 'Get Started',
            onButtonClick: () => console.log('Button clicked!')
        });

        card.render('#pricing-container');
    </script>
</body>
</html>
```

## API Reference

### Constructor Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `title` | string | 'Basic Plan' | The card title |
| `price` | string | '$9.99 /month' | The pricing text |
| `features` | array | ['Feature 1', 'Feature 2', 'Feature 3'] | List of features |
| `buttonText` | string | 'Start Trial' | Button text |
| `onButtonClick` | function | `() => console.log('Button clicked')` | Button click handler |

### Methods

#### `create()`
Creates and returns the DOM element for the pricing card.

**Returns:** `HTMLElement`

#### `render(container)`
Renders the card to a specified container.

**Parameters:**
- `container` (string|HTMLElement): CSS selector or DOM element

#### `update(options)`
Updates the card content with new options.

**Parameters:**
- `options` (object): Same options as constructor

#### `destroy()`
Removes the card from the DOM and cleans up.

## Examples

### Basic Usage
```javascript
const basicCard = new PricingCard({
    title: 'Basic Plan',
    price: '$9.99 /month',
    features: ['1 GB Storage', 'Basic Support']
});

basicCard.render('#container');
```

### Advanced Usage with Dynamic Updates
```javascript
const card = new PricingCard();

// Update content later
card.update({
    title: 'Premium Plan',
    price: '$29.99 /month',
    features: ['10 GB Storage', 'Priority Support', 'Custom Features']
});
```

### Multiple Cards
```javascript
const plans = [
    { title: 'Basic', price: '$9.99', features: ['1 GB', 'Basic Support'] },
    { title: 'Pro', price: '$19.99', features: ['10 GB', 'Priority Support'] },
    { title: 'Enterprise', price: '$49.99', features: ['Unlimited', '24/7 Support'] }
];

plans.forEach(plan => {
    const card = new PricingCard(plan);
    card.render('#pricing-container');
});
```

## Styling

The component uses CSS custom properties for easy theming:

```css
.pricing-card {
    --card-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    --card-radius: 12px;
    --primary-color: #007bff;
    --hover-color: #0056b3;
}
```

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Demo Structure

The demo is organized into modular components for maintainability:

- **`demo-config.js`**: Contains pricing plan configurations and demo settings
- **`demo.js`**: Handles demo initialization, event binding, and interactive features
- **`test.html`**: Clean HTML structure that loads the modular scripts

This separation allows for easy customization and extension of the demo without modifying the core component.

## Testing

Run the test suite by opening `test.html` in your browser. The tests will automatically execute and display results in the console.

You can also interact with the demo:
- Click "Update First Card" to modify the Basic Plan
- Click "Add New Card" to add a Custom Plan
- All cards are fully interactive with click handlers

## File Structure

```
project/
├── assets/
│   ├── css/
│   │   └── styles.css          # Component styles
│   └── js/
│       ├── pricingCard.js      # Main component
│       ├── demo-config.js      # Demo configuration
│       ├── demo.js             # Demo logic and interactions
│       └── test.js             # Unit tests
├── test.html                   # Modular demo and test page
├── index.html                  # Main integration page
├── README.md                   # This file
└── SUBMISSION.md               # Project submission documentation
```

## Migration from Original Code

The original inline HTML/CSS has been refactored into a reusable component with the following improvements:

1. **Fixed Bugs**: Corrected `box-shdow` → `box-shadow` and missing `</h2>` tag
2. **Enhanced Styling**: Added hover effects, transitions, and responsive design
3. **Component Architecture**: Converted to a JavaScript class for reusability
4. **Dynamic Content**: Can update content without recreating elements
5. **Event Handling**: Proper button click handling
6. **Accessibility**: Better focus states and semantic HTML

## License

MIT License - feel free to use in your projects!