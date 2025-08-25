// download_images.js
const fs = require('fs');
const path = require('path');
const axios = require('axios');
const products = require('./data/products.json');

const imagesDir = path.join(__dirname, 'images');

// Create the /images directory if it doesn't exist
if (!fs.existsSync(imagesDir)) {
    fs.mkdirSync(imagesDir);
}

// Function to generate a clean filename from the product name
const generateFilename = (name) => {
    return name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') + '.png';
};

// Function to download a single image
const downloadImage = async (url, filepath) => {
    try {
        const response = await axios({
            url,
            method: 'GET',
            responseType: 'stream'
        });
        return new Promise((resolve, reject) => {
            response.data.pipe(fs.createWriteStream(filepath))
                .on('finish', () => resolve())
                .on('error', e => reject(e));
        });
    } catch (error) {
        console.error(`Failed to download ${url}: ${error.message}`);
    }
};

// Main function to download all product images
const downloadAllImages = async () => {
    console.log(`Starting download of ${products.length} product images...`);
    for (const product of products) {
        const filename = generateFilename(product.name);
        const filepath = path.join(imagesDir, filename);
        console.log(`Downloading "${product.name}" to ${filename}...`);
        await downloadImage(product.image, filepath);
    }
    console.log('✅ All images have been downloaded successfully to the /images folder!');
};

downloadAllImages();