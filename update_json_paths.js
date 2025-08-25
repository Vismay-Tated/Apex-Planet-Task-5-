// update_json_paths.js
const fs = require('fs');
const path = require('path');
const products = require('./data/products.json');

// This function must be IDENTICAL to the one in download_images.js
// to ensure the filenames match perfectly.
const generateFilename = (name) => {
    return name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') + '.png';
};

console.log("Updating product image paths...");

// Create a new array with updated image paths
const updatedProducts = products.map(product => {
    const newFilename = generateFilename(product.name);
    return {
        ...product, // Copy all original product data
        image: `images/${newFilename}` // Overwrite the image property with the new local path
    };
});

// Define the path for the new JSON file
const newFilePath = path.join(__dirname, 'data', 'products_local.json');

// Write the updated array to the new file
// The 'null, 2' argument makes the JSON file nicely formatted and easy to read
fs.writeFileSync(newFilePath, JSON.stringify(updatedProducts, null, 2));

console.log('✅ Success! A new file has been created at data/products_local.json with the correct local image paths.');
console.log('Please rename it to products.json to use it on your website.');