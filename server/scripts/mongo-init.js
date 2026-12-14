// MongoDB initialization script
db = db.getSiblingDB('farmer-tools');

// Create collections
db.createCollection('tools');
db.createCollection('stories');
db.createCollection('testimonials');
db.createCollection('inquiries');
db.createCollection('admins');

// Create indexes
db.tools.createIndex({ "name": "text", "description": "text", "category": "text" });
db.tools.createIndex({ "category": 1 });
db.tools.createIndex({ "featured": 1 });
db.tools.createIndex({ "inStock": 1 });

db.stories.createIndex({ "chapterOrder": 1 }, { unique: true });
db.stories.createIndex({ "published": 1 });

db.testimonials.createIndex({ "approved": 1 });
db.testimonials.createIndex({ "featured": 1 });
db.testimonials.createIndex({ "createdAt": -1 });

db.inquiries.createIndex({ "status": 1 });
db.inquiries.createIndex({ "priority": 1 });
db.inquiries.createIndex({ "createdAt": -1 });

db.admins.createIndex({ "username": 1 }, { unique: true });
db.admins.createIndex({ "email": 1 }, { unique: true });

print('Database initialized successfully!');