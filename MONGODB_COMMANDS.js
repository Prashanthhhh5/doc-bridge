// MongoDB Setup Commands for DocBridge
// Run these commands in MongoDB Shell (mongosh)

// ============================================
// 1. CONNECT TO DATABASE
// ============================================
use docbridge

// ============================================
// 2. CREATE COLLECTIONS WITH SCHEMA VALIDATION
// ============================================

// Create Users Collection
db.createCollection("users", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["name", "email", "role"],
      properties: {
        _id: { bsonType: "objectId" },
        name: { 
          bsonType: "string",
          description: "User's full name"
        },
        email: { 
          bsonType: "string",
          description: "User's email address"
        },
        role: { 
          enum: ["student", "teacher", "admin"],
          description: "User's role"
        },
        bio: { 
          bsonType: "string",
          description: "User's biography"
        },
        createdAt: { bsonType: "date" },
        updatedAt: { bsonType: "date" }
      }
    }
  }
})

// Create Materials Collection
db.createCollection("materials", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["title", "subject", "description", "uploadedBy", "file"],
      properties: {
        _id: { bsonType: "objectId" },
        title: { 
          bsonType: "string",
          description: "Material title"
        },
        subject: { 
          bsonType: "string",
          description: "Subject area"
        },
        description: { 
          bsonType: "string",
          description: "Material description"
        },
        uploadedBy: { 
          bsonType: "string",
          description: "Uploader's name"
        },
        file: { 
          bsonType: "string",
          description: "File path"
        },
        originalFileName: { 
          bsonType: "string",
          description: "Original file name"
        },
        createdAt: { bsonType: "date" },
        updatedAt: { bsonType: "date" }
      }
    }
  }
})

// ============================================
// 3. CREATE INDEXES
// ============================================

// Users indexes
db.users.createIndex({ email: 1 }, { unique: true })
db.users.createIndex({ role: 1 })
db.users.createIndex({ createdAt: -1 })

// Materials indexes
db.materials.createIndex({ title: "text", description: "text", subject: "text" })
db.materials.createIndex({ subject: 1 })
db.materials.createIndex({ uploadedBy: 1 })
db.materials.createIndex({ createdAt: -1 })

// ============================================
// 4. INSERT SAMPLE DATA
// ============================================

// Insert Users
db.users.insertMany([
  {
    name: "John Teacher",
    email: "john@example.com",
    role: "teacher",
    bio: "Computer Science Teacher",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Jane Smith",
    email: "jane@example.com",
    role: "teacher",
    bio: "Mathematics Teacher",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Student One",
    email: "student1@example.com",
    role: "student",
    bio: "CS Student",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: "Admin User",
    email: "admin@example.com",
    role: "admin",
    bio: "System Administrator",
    createdAt: new Date(),
    updatedAt: new Date()
  }
])

// Insert Materials
db.materials.insertMany([
  {
    title: "Introduction to JavaScript",
    subject: "Programming",
    description: "Comprehensive guide to JavaScript basics including variables, functions, and DOM manipulation",
    uploadedBy: "John Teacher",
    file: "file-1714896000000.pdf",
    originalFileName: "intro-to-javascript.pdf",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    title: "React Fundamentals",
    subject: "Web Development",
    description: "Learn React components, hooks, state management, and best practices for modern web development",
    uploadedBy: "John Teacher",
    file: "file-1714896001000.pdf",
    originalFileName: "react-fundamentals.pdf",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    title: "Calculus II Lecture Notes",
    subject: "Mathematics",
    description: "Detailed notes on integrals, derivatives, and applications of calculus",
    uploadedBy: "Jane Smith",
    file: "file-1714896002000.pdf",
    originalFileName: "calculus-notes.pdf",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    title: "Python Data Science Tutorial",
    subject: "Data Science",
    description: "Introduction to data analysis with Python, NumPy, Pandas, and Matplotlib",
    uploadedBy: "John Teacher",
    file: "file-1714896003000.pdf",
    originalFileName: "python-data-science.pdf",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    title: "Database Design Principles",
    subject: "Database",
    description: "SQL, normalization, indexing, and best practices for database design",
    uploadedBy: "Jane Smith",
    file: "file-1714896004000.pdf",
    originalFileName: "database-design.pdf",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    title: "Web Security Guide",
    subject: "Cybersecurity",
    description: "Common web vulnerabilities, HTTPS, authentication, and security best practices",
    uploadedBy: "John Teacher",
    file: "file-1714896005000.pdf",
    originalFileName: "web-security.pdf",
    createdAt: new Date(),
    updatedAt: new Date()
  }
])

// ============================================
// 5. VERIFY SETUP
// ============================================

// Show all collections
show collections

// Count documents
db.users.countDocuments()
db.materials.countDocuments()

// View all users
db.users.find().pretty()

// View all materials
db.materials.find().pretty()

// Show indexes
db.users.getIndexes()
db.materials.getIndexes()
