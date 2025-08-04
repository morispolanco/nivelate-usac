// scripts/create-env.js
const fs = require('fs');
const path = require('path');

// Path to the env.js file in the project's root directory
const envFilePath = path.join(__dirname, '..', 'env.js');

// The content to be written to the file
// It reads from Vercel's environment variables (process.env)
const envFileContent = `
// This file is auto-generated during the Vercel build process.
// Do not edit it manually. Your local changes will be overwritten.
// Set your environment variables in the Vercel project settings dashboard.

window.process = window.process || {};
window.process.env = {
  REACT_APP_SUPABASE_URL: "${process.env.REACT_APP_SUPABASE_URL}",
  REACT_APP_SUPABASE_ANON_KEY: "${process.env.REACT_APP_SUPABASE_ANON_KEY}",
  API_KEY: "${process.env.API_KEY}",
  REACT_APP_STRIPE_PUBLISHABLE_KEY: "${process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY}",
  REACT_APP_STRIPE_LIFETIME_PRICE_ID: "${process.env.REACT_APP_STRIPE_LIFETIME_PRICE_ID}",
};
`;

try {
  // Write the content to env.js
  fs.writeFileSync(envFilePath, envFileContent.trim());
  console.log('Successfully created env.js for Vercel deployment.');
} catch (error) {
  console.error('Failed to create env.js:', error);
  process.exit(1); // Exit with an error code to fail the build
}
