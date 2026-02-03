const mongoose = require('mongoose');
const Food = require('../src/models/Food');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function seedDatabase() {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');
    
    await Food.deleteMany({});
    console.log('🗑️  Cleared existing foods');
    
    const foodDataPath = path.join(__dirname, '../../shared/food-database.json');
    const foodData = JSON.parse(fs.readFileSync(foodDataPath, 'utf8'));
    
    const foods = await Food.insertMany(foodData.foods);
    console.log(`✅ Inserted ${foods.length} foods`);
    
    console.log('\n🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();