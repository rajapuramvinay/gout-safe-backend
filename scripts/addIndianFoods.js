const mongoose = require('mongoose');
const Food = require('../src/models/Food');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function addIndianFoods() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');
    
    // Read current food count
    const currentCount = await Food.countDocuments();
    console.log(`📊 Current database has ${currentCount} foods`);
    
    // Load Indian foods
    const indianFoodsPath = path.join(__dirname, '../indian-foods-database.json');
    const indianData = JSON.parse(fs.readFileSync(indianFoodsPath, 'utf8'));
    
    console.log(`🇮🇳 Adding ${indianData.foods.length} Indian foods...`);
    
    // Insert only new foods (check for duplicates by name)
    let addedCount = 0;
    let skippedCount = 0;
    
    for (const food of indianData.foods) {
      const exists = await Food.findOne({ name: food.name });
      if (!exists) {
        await Food.create(food);
        addedCount++;
        console.log(`  ✅ Added: ${food.name}`);
      } else {
        skippedCount++;
        console.log(`  ⏭️  Skipped (already exists): ${food.name}`);
      }
    }
    
    const finalCount = await Food.countDocuments();
    console.log(`\n📈 Database Update Summary:`);
    console.log(`   Previous count: ${currentCount}`);
    console.log(`   Foods added: ${addedCount}`);
    console.log(`   Foods skipped: ${skippedCount}`);
    console.log(`   Final count: ${finalCount}`);
    console.log('\n🎉 Indian foods added successfully!');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error adding Indian foods:', error);
    process.exit(1);
  }
}

addIndianFoods();