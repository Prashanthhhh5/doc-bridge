# MongoDB Setup Guide for DocBridge

## Database Configuration

**Database Name:** `docbridge`  
**Connection String:** `mongodb://127.0.0.1:27017/docbridge`

## Collections Overview

### 1. **Users Collection**
Stores user information and roles.

**Schema:**
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, unique),
  role: String (enum: ['student', 'teacher', 'admin']),
  bio: String,
  createdAt: Date,
  updatedAt: Date
}
```

**Sample Document:**
```json
{
  "_id": ObjectId("..."),
  "name": "John Teacher",
  "email": "john@example.com",
  "role": "teacher",
  "bio": "Computer Science Teacher",
  "createdAt": "2024-05-05T...",
  "updatedAt": "2024-05-05T..."
}
```

---

### 2. **Materials Collection**
Stores uploaded educational materials (PDFs, docs, presentations).

**Schema:**
```javascript
{
  _id: ObjectId,
  title: String (required),
  subject: String (required),
  description: String (required),
  uploadedBy: String (required),
  file: String (required, file path),
  originalFileName: String,
  createdAt: Date,
  updatedAt: Date
}
```

**Sample Document:**
```json
{
  "_id": ObjectId("..."),
  "title": "Introduction to JavaScript",
  "subject": "Programming",
  "description": "Comprehensive guide to JavaScript basics...",
  "uploadedBy": "John Teacher",
  "file": "file-1714896000000.pdf",
  "originalFileName": "intro-to-javascript.pdf",
  "createdAt": "2024-05-05T...",
  "updatedAt": "2024-05-05T..."
}
```

---

## Setup Instructions

### Step 1: Install MongoDB
- **Windows:** Download from [mongodb.com](https://www.mongodb.com/try/download/community)
- **Mac:** `brew install mongodb-community`
- **Linux:** Follow [official guide](https://docs.mongodb.com/manual/installation/)

### Step 2: Start MongoDB
```bash
# Windows (if using MongoDB Community)
mongod

# Mac
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### Step 3: Seed Sample Data
Run the provided seed script to populate the database with sample users and materials:

```bash
cd backend
node scripts/seedDatabase.js
```

**Output:**
```
✓ Connected to MongoDB
✓ Cleared existing collections
✓ Seeded 4 users
✓ Seeded 6 materials

📊 Database Seeding Summary:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Database: docbridge
Users: 4
Materials: 6
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✓ Database seeding completed successfully!
```

---

## Verify Database Setup

### Using MongoDB CLI
```bash
# Connect to MongoDB
mongosh

# Inside mongosh:
use docbridge
db.users.find()
db.materials.find()
```

### Using MongoDB Compass (GUI)
1. Download [MongoDB Compass](https://www.mongodb.com/products/tools/compass)
2. Connect to `mongodb://127.0.0.1:27017`
3. Browse the `docbridge` database
4. View collections: `users` and `materials`

---

## API Endpoints Available

### Materials
- `GET /api/materials` - List all materials
- `GET /api/materials/:id` - Get material details
- `POST /api/materials` - Upload new material
- `DELETE /api/materials/:id` - Delete material
- `GET /api/materials/:id/download` - Download material

### Health Check
- `GET /health` - Server health status
- `GET /` - API info

---

## Sample Users for Testing

| Name | Email | Role |
|------|-------|------|
| John Teacher | john@example.com | teacher |
| Jane Smith | jane@example.com | teacher |
| Student One | student1@example.com | student |
| Admin User | admin@example.com | admin |

---

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB service is running: `mongod` or `mongo --version`
- Check MONGO_URI in `.env` matches your setup
- Verify port 27017 is accessible

### Port Already in Use
```bash
# Find process using port 27017
lsof -i :27017  # Mac/Linux
netstat -ano | findstr :27017  # Windows
```

### Data Not Showing
- Run seed script: `node scripts/seedDatabase.js`
- Check database connection in server logs
- Verify .env MONGO_URI is correct
