require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const { execSync } = require('child_process');
const path = require('path');

console.log('🚀 Running all seed scripts...\n');

try {
  execSync(`node "${path.join(__dirname, 'seedSettings.js')}"`, { stdio: 'inherit' });
  execSync(`node "${path.join(__dirname, 'seedTests.js')}"`, { stdio: 'inherit' });
  execSync(`node "${path.join(__dirname, 'seedPackages.js')}"`, { stdio: 'inherit' });
  console.log('\n✅ All seeds completed successfully!');
} catch (err) {
  console.error('❌ Seed failed:', err.message);
  process.exit(1);
}

