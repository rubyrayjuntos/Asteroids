#!/usr/bin/env node

/**
 * Asteroids Screenshot Generator Launcher
 * Automatically opens the screenshot generator in your default browser
 */

const { exec } = require('child_process');
const path = require('path');
const fs = require('fs');

console.log('🎮 Asteroids Screenshot Generator');
console.log('=====================================');

// Check if screenshot generator exists
const screenshotPath = path.join(__dirname, 'screenshot-generator.html');
if (!fs.existsSync(screenshotPath)) {
    console.error('❌ Screenshot generator not found!');
    console.error('Make sure screenshot-generator.html exists in the current directory.');
    process.exit(1);
}

// Get the full path
const fullPath = path.resolve(screenshotPath);
const fileUrl = `file://${fullPath}`;

console.log('📸 Opening screenshot generator...');
console.log('📁 File location:', fullPath);
console.log('');

// Platform-specific browser opening
const platform = process.platform;
let command;

if (platform === 'win32') {
    command = `start "${fileUrl}"`;
} else if (platform === 'darwin') {
    command = `open "${fileUrl}"`;
} else {
    command = `xdg-open "${fileUrl}"`;
}

exec(command, (error) => {
    if (error) {
        console.error('❌ Failed to open browser automatically');
        console.error('Please manually open:', fileUrl);
        console.error('Or copy and paste this URL into your browser:');
        console.error(fileUrl);
    } else {
        console.log('✅ Screenshot generator opened successfully!');
        console.log('');
        console.log('📋 Instructions:');
        console.log('1. Select the scenarios you want to generate');
        console.log('2. Click "Generate All Screenshots"');
        console.log('3. Download individual screenshots or all at once');
        console.log('');
        console.log('🎯 Available Scenarios:');
        console.log('• 🚀 Start Screen - Game title and controls');
        console.log('• 🎯 Active Gameplay - Ship fighting asteroids');
        console.log('• 🏆 High Score - Intense action with high score');
        console.log('• 💥 Explosion Scene - Dramatic explosion effects');
        console.log('• 📱 Mobile View - Touch controls and mobile layout');
        console.log('• 💀 Game Over - Game over screen with final score');
        console.log('');
        console.log('💡 Tips:');
        console.log('• Screenshots are generated at 800x600 resolution');
        console.log('• Mobile view generates at 375x667 (iPhone portrait)');
        console.log('• All images are saved as PNG files');
        console.log('• Perfect for portfolio galleries and documentation');
    }
});

// Keep the process alive for a moment to show instructions
setTimeout(() => {
    console.log('🎉 Happy screenshot generation!');
}, 2000); 