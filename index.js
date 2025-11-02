// Pricing data
const pricingData = {
    1: { price: 10.00, units: 1, discount: '10% Off', originalPrice: '$11.11', hasExpand: true },
    2: { price: 18.00, units: 2, discount: '20% Off', originalPrice: '$22.50', hasExpand: true, mostPopular: true },
    3: { price: 24.00, units: 3, discount: '30% Off', originalPrice: '$34.29', hasExpand: true }
};

const totalPriceElement = document.getElementById('totalPrice');
const addToCartBtn = document.getElementById('addToCartBtn');
const pricingOptionsContainer = document.getElementById('pricingOptions');

let selectedOption = '2';

// Function to create option element
function createOptionElement(optionId, data) {
    const optionBox = document.createElement('div');
    optionBox.className = 'option-box' + (data.mostPopular ? ' most-popular' : '');
    optionBox.setAttribute('data-option', optionId);
    
    let html = '';
    
    // Add most popular badge if needed
    if (data.mostPopular) {
        html += '<div class="popular-badge">MOST POPULAR</div>';
    }
    
    html += `
        <input type="radio" name="pricing" id="option${optionId}" value="${optionId}" class="option-radio" ${optionId === '2' ? 'checked' : ''}>
        <label for="option${optionId}" class="option-content">
            <div class="option-main">
                <div class="option-left">
                    <div class="option-title">
                        <span class="unit-text">${data.units} Unit</span>
                        <span class="discount-badge">${data.discount}</span>
                    </div>
                    ${!data.hasExpand ? '<div class="standard-price">Standard Price</div>' : ''}
                </div>
                <div class="option-right">
                    <div class="price">$${data.price.toFixed(2)} USD</div>
                    <div class="original-price">${data.originalPrice} USD</div>
                </div>
            </div>`;
    
    // Add expandable content for all options
    if (data.hasExpand) {
        html += `
            <div class="expandable-content">
                <div class="size-color-header">
                    <div class="header-item">Size</div>
                    <div class="header-item">Colour</div>
                </div>`;
        
        // Generate rows based on units
        for (let i = 1; i <= data.units; i++) {
            html += `
                <div class="size-color-row">
                    <div class="row-left">
                        <span class="row-number">#${i}</span>
                        <select class="size-select" id="size${optionId}_${i}">
                            <option value="S">S</option>
                            <option value="M">M</option>
                            <option value="L">L</option>
                            <option value="XL">XL</option>
                        </select>
                    </div>
                    <div class="row-right">
                        <select class="color-select" id="color${optionId}_${i}">
                            <option value="Black">Black</option>
                            <option value="Colour">Colour</option>
                            <option value="White">White</option>
                            <option value="Blue">Blue</option>
                        </select>
                    </div>
                </div>`;
        }
        
        html += '</div>';
    }
    
    html += '</label>';
    
    optionBox.innerHTML = html;
    return optionBox;
}

// Function to render all options
function renderOptions() {
    pricingOptionsContainer.innerHTML = '';
    Object.keys(pricingData).forEach(optionId => {
        const optionElement = createOptionElement(optionId, pricingData[optionId]);
        pricingOptionsContainer.appendChild(optionElement);
    });
    
    // Attach event listeners after rendering
    attachEventListeners();
}

// Function to update visual selection and collapse others
function updateSelection(option) {
    const optionBoxes = document.querySelectorAll('.option-box');
    
    optionBoxes.forEach(box => {
        const boxOption = box.getAttribute('data-option');
        
        if (boxOption === option) {
            box.classList.add('selected');
            box.classList.add('expanded');
        } else {
            box.classList.remove('selected');
            box.classList.remove('expanded');
        }
    });
}

// Function to update total price
function updateTotal(option) {
    const data = pricingData[option];
    if (data) {
        totalPriceElement.textContent = `$${data.price.toFixed(2)}`;
    }
}

// Attach event listeners
function attachEventListeners() {
    const radioButtons = document.querySelectorAll('.option-radio');
    const optionBoxes = document.querySelectorAll('.option-box');
    
    radioButtons.forEach(radio => {
        radio.addEventListener('change', function() {
            selectedOption = this.value;
            updateSelection(selectedOption);
            updateTotal(selectedOption);
        });
    });
    
    optionBoxes.forEach(box => {
        box.addEventListener('click', function() {
            const radio = this.querySelector('.option-radio');
            if (radio) {
                radio.checked = true;
                selectedOption = radio.value;
                updateSelection(selectedOption);
                updateTotal(selectedOption);
            }
        });
    });
}

// Add to Cart button functionality
addToCartBtn.addEventListener('click', function() {
    const data = pricingData[selectedOption];
    
    let selections = {
        option: selectedOption,
        units: data.units,
        price: data.price
    };
    
    // Get size and color selections for the chosen option
    const selectedBox = document.querySelector(`.option-box[data-option="${selectedOption}"]`);
    if (selectedBox) {
        const units = pricingData[selectedOption].units;
        const items = [];
        
        for (let i = 1; i <= units; i++) {
            const size = selectedBox.querySelector(`#size${selectedOption}_${i}`);
            const color = selectedBox.querySelector(`#color${selectedOption}_${i}`);
            if (size && color) {
                items.push({
                    size: size.value,
                    color: color.value
                });
            }
        }
        
        if (items.length > 0) {
            selections.items = items;
        }
    }
    
    let message = `Added to Cart!\n\n`;
    message += `${data.units} Unit(s)\n`;
    message += `Total: $${data.price.toFixed(2)} USD\n`;
    
    if (selections.items) {
        message += `\nItem Details:\n`;
        selections.items.forEach((item, index) => {
            message += `#${index + 1}: Size ${item.size}, Color ${item.color}\n`;
        });
    }
    
    alert(message);
    console.log('Cart Selection:', selections);
});

// Initialize app
renderOptions();
updateSelection(selectedOption);
updateTotal(selectedOption);