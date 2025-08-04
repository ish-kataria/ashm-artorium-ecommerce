const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🔧 Post-build processing for static export...');

const outDir = path.join(__dirname, '..', 'out');
const deployDir = path.join(__dirname, '..', 'deploy');

// Ensure deploy directory exists
if (!fs.existsSync(deployDir)) {
  fs.mkdirSync(deployDir, { recursive: true });
}

// Copy static files to deploy directory
if (fs.existsSync(outDir)) {
  console.log('📦 Copying static files...');

  // Copy out directory contents to deploy directory
  execSync(`cp -r ${outDir}/* ${deployDir}/`, { stdio: 'inherit' });

  console.log('✅ Static files copied successfully');

  // Create ZIP file for deployment
  console.log('🗂️ Creating deployment ZIP...');

  process.chdir(deployDir);
  execSync('zip -r ../static-deployment.zip .', { stdio: 'inherit' });

  console.log('✅ Deployment ZIP created: static-deployment.zip');
  console.log('📁 Static files are ready in the "deploy" directory');
  console.log('📦 ZIP file ready for upload: static-deployment.zip');
} else {
  console.error('❌ Static export directory not found');
  process.exit(1);
}
