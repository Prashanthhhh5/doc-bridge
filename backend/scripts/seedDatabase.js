const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');

dotenv.config({ path: path.join(__dirname, '../.env') });

const User = require('../models/User');
const Material = require('../models/Material');
const Feedback = require('../models/Feedback');
const DownloadLog = require('../models/DownloadLog');

// ─── Dummy PDF content (minimal valid placeholder) ───────────────────────────
// We create tiny placeholder files so download links don't 404
const UPLOADS_DIR = path.join(__dirname, '../uploads');

function ensurePlaceholderFile(filename) {
  const filePath = path.join(UPLOADS_DIR, filename);
  if (!fs.existsSync(filePath)) {
    // Write a tiny placeholder text file with a .pdf extension
    fs.writeFileSync(
      filePath,
      `%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj 2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj 3 0 obj<</Type/Page/MediaBox[0 0 612 792]/Parent 2 0 R>>endobj\nxref\n0 4\n0000000000 65535 f\n0000000009 00000 n\n0000000058 00000 n\n0000000115 00000 n\ntrailer<</Size 4/Root 1 0 R>>\nstartxref\n190\n%%EOF`
    );
  }
  return filename;
}

const SEED_MATERIALS = [
  {
    title: 'Introduction to JavaScript',
    subject: 'Computer Science',
    description: 'A comprehensive guide to JavaScript fundamentals — variables, data types, functions, closures, the event loop, and DOM manipulation. Perfect for beginners starting their web dev journey.',
    uploadedBy: 'Prof. Arjun Mehta',
    file: 'seed-js-intro.pdf',
    originalFileName: 'intro-to-javascript.pdf',
    tags: ['javascript', 'web', 'beginner', 'programming'],
    downloadCount: 142,
  },
  {
    title: 'React Hooks & State Management',
    subject: 'Web Development',
    description: 'Deep dive into React hooks (useState, useEffect, useContext, useReducer), custom hooks, and patterns for scalable state management. Includes practical examples with code.',
    uploadedBy: 'Prof. Arjun Mehta',
    file: 'seed-react-hooks.pdf',
    originalFileName: 'react-hooks.pdf',
    tags: ['react', 'hooks', 'frontend', 'javascript'],
    downloadCount: 98,
  },
  {
    title: 'Calculus II — Complete Lecture Notes',
    subject: 'Mathematics',
    description: 'Full set of lecture notes covering definite and indefinite integrals, integration techniques (substitution, parts, partial fractions), sequences, series, and Taylor expansions.',
    uploadedBy: 'Dr. Priya Sharma',
    file: 'seed-calculus2.pdf',
    originalFileName: 'calculus-2-notes.pdf',
    tags: ['calculus', 'integrals', 'series', 'maths'],
    downloadCount: 213,
  },
  {
    title: 'Python for Data Science',
    subject: 'Data Science',
    description: 'Hands-on tutorial covering NumPy, Pandas, Matplotlib, and Scikit-learn. Includes data cleaning, exploratory analysis, visualization, and basic ML model building.',
    uploadedBy: 'Dr. Priya Sharma',
    file: 'seed-python-ds.pdf',
    originalFileName: 'python-data-science.pdf',
    tags: ['python', 'pandas', 'numpy', 'machine-learning'],
    downloadCount: 189,
  },
  {
    title: 'Database Design & SQL Mastery',
    subject: 'Database Systems',
    description: 'From ER diagrams to normalization (1NF–BCNF), indexing strategies, transactions, ACID properties, and advanced SQL queries (CTEs, window functions, subqueries).',
    uploadedBy: 'Fatima Al-Hassan',
    file: 'seed-database.pdf',
    originalFileName: 'database-design.pdf',
    tags: ['sql', 'database', 'normalization', 'mongodb'],
    downloadCount: 77,
  },
  {
    title: 'Web Security & Penetration Testing',
    subject: 'Cybersecurity',
    description: 'OWASP Top 10, XSS, CSRF, SQL Injection, authentication best practices, HTTPS/TLS, JWT security, and an intro to ethical hacking tools. Essential for every developer.',
    uploadedBy: 'Prof. Arjun Mehta',
    file: 'seed-security.pdf',
    originalFileName: 'web-security.pdf',
    tags: ['security', 'owasp', 'hacking', 'jwt'],
    downloadCount: 154,
  },
  {
    title: 'Operating Systems — Process & Memory',
    subject: 'Computer Science',
    description: 'Core OS concepts: processes, threads, CPU scheduling algorithms, deadlock detection & prevention, virtual memory, paging, and segmentation. Exam-ready notes.',
    uploadedBy: 'Fatima Al-Hassan',
    file: 'seed-os.pdf',
    originalFileName: 'operating-systems.pdf',
    tags: ['os', 'processes', 'memory', 'scheduling'],
    downloadCount: 62,
  },
  {
    title: 'Organic Chemistry Reaction Guide',
    subject: 'Chemistry',
    description: 'Quick-reference guide to all major organic reactions — SN1/SN2, E1/E2, aldol condensation, Grignard reagents, and aromatic substitution. With mechanisms and examples.',
    uploadedBy: 'Dr. Priya Sharma',
    file: 'seed-organic-chem.pdf',
    originalFileName: 'organic-chemistry.pdf',
    tags: ['chemistry', 'organic', 'reactions', 'mechanisms'],
    downloadCount: 101,
  },
  {
    title: 'Machine Learning Algorithms Explained',
    subject: 'Artificial Intelligence',
    description: 'Intuitive explanations of supervised and unsupervised learning: linear regression, logistic regression, decision trees, random forests, SVM, k-means, and neural nets.',
    uploadedBy: 'Prof. Arjun Mehta',
    file: 'seed-ml-algos.pdf',
    originalFileName: 'ml-algorithms.pdf',
    tags: ['ml', 'ai', 'neural-networks', 'sklearn'],
    downloadCount: 237,
  },
  {
    title: 'Linear Algebra for Engineers',
    subject: 'Mathematics',
    description: 'Vectors, matrices, determinants, eigenvalues/eigenvectors, linear transformations, and applications in computer graphics and machine learning. With solved problems.',
    uploadedBy: 'Fatima Al-Hassan',
    file: 'seed-linear-algebra.pdf',
    originalFileName: 'linear-algebra.pdf',
    tags: ['linear-algebra', 'matrices', 'eigenvalues', 'maths'],
    downloadCount: 88,
  },
  {
    title: 'Computer Networks — TCP/IP & Protocols',
    subject: 'Networking',
    description: 'OSI model, TCP/IP stack, DNS, HTTP/HTTPS, routing protocols (OSPF, BGP), subnetting, NAT, and network security fundamentals. Perfect for GATE and interviews.',
    uploadedBy: 'Dr. Priya Sharma',
    file: 'seed-networks.pdf',
    originalFileName: 'computer-networks.pdf',
    tags: ['networking', 'tcp-ip', 'protocols', 'http'],
    downloadCount: 119,
  },
  {
    title: 'Thermodynamics & Heat Transfer',
    subject: 'Physics',
    description: 'Laws of thermodynamics, entropy, heat engines, Carnot cycle, conduction, convection, and radiation. Includes problem sets with step-by-step solutions.',
    uploadedBy: 'Fatima Al-Hassan',
    file: 'seed-thermo.pdf',
    originalFileName: 'thermodynamics.pdf',
    tags: ['physics', 'thermodynamics', 'heat', 'entropy'],
    downloadCount: 45,
  },
];

const SEED_USERS = [
  { name: 'Prof. Arjun Mehta', email: 'arjun@docbridge.edu', password: 'password123', role: 'teacher', bio: 'Computer Science & Web Development Professor. 10+ years of teaching experience.', avatarColor: '#6366f1' },
  { name: 'Dr. Priya Sharma', email: 'priya@docbridge.edu', password: 'password123', role: 'teacher', bio: 'Mathematics and Data Science educator. PhD from IIT Delhi.', avatarColor: '#ec4899' },
  { name: 'Fatima Al-Hassan', email: 'fatima@docbridge.edu', password: 'password123', role: 'student', bio: 'Final-year CS student. I share everything I learn!', avatarColor: '#06b6d4' },
  { name: 'Rohan Kapoor', email: 'rohan@docbridge.edu', password: 'password123', role: 'student', bio: 'Engineering student passionate about algorithms and competitive programming.', avatarColor: '#10b981' },
];

const SAMPLE_FEEDBACK = [
  { rating: 5, comment: 'Absolutely brilliant notes! Saved me hours of studying.' },
  { rating: 4, comment: 'Very well organized. Could use a few more examples but overall great.' },
  { rating: 5, comment: 'Best resource I found for this topic. Highly recommended!' },
  { rating: 3, comment: 'Good content but a bit dense. Worth reading twice.' },
  { rating: 5, comment: 'Exactly what I needed before my exam. Thank you!' },
  { rating: 4, comment: 'Clear explanations and great diagrams.' },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB\n');

    if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });

    // Create placeholder PDF files
    SEED_MATERIALS.forEach((m) => ensurePlaceholderFile(m.file));
    console.log('📄 Placeholder files created in uploads/\n');

    // Clear existing data
    await Promise.all([
      Material.deleteMany({}),
      User.deleteMany({}),
      Feedback.deleteMany({}),
      DownloadLog.deleteMany({}),
    ]);
    console.log('🗑️  Cleared existing collections\n');

    // Hash passwords before bulk insert (bypass pre-save hook to avoid double-hash)
    const bcrypt = require('bcryptjs');
    const usersToInsert = await Promise.all(
      SEED_USERS.map(async (u) => ({
        ...u,
        password: await bcrypt.hash(u.password, 12),
      }))
    );
    const insertedUsers = await User.collection.insertMany(usersToInsert);
    const userCount = Object.keys(insertedUsers.insertedIds).length;
    SEED_USERS.forEach((u) => console.log(`   👤 Created user: ${u.name} (${u.email}) — pwd: ${u.password}`));
    console.log(`\n✅ Seeded ${userCount} users\n`);

    // Insert materials
    const insertedMaterials = await Material.insertMany(SEED_MATERIALS);
    console.log(`✅ Seeded ${insertedMaterials.length} materials\n`);

    // Add sample feedback on first 6 materials
    const feedbackDocs = [];
    const reviewers = ['Rohan Kapoor', 'Fatima Al-Hassan', 'Prof. Arjun Mehta'];
    insertedMaterials.slice(0, 6).forEach((mat, i) => {
      const fb = SAMPLE_FEEDBACK[i % SAMPLE_FEEDBACK.length];
      const reviewer = reviewers[i % reviewers.length];
      // Don't let uploader review their own material
      if (reviewer !== mat.uploadedBy) {
        feedbackDocs.push({
          materialId: mat._id,
          userName: reviewer,
          rating: fb.rating,
          comment: fb.comment,
        });
      }
    });
    if (feedbackDocs.length > 0) {
      await Feedback.insertMany(feedbackDocs);
      console.log(`✅ Seeded ${feedbackDocs.length} feedback reviews\n`);
    }

    // Add sample download logs
    const downloadLogs = insertedMaterials.slice(0, 8).map((mat, i) => ({
      materialId: mat._id,
      materialTitle: mat.title,
      materialSubject: mat.subject,
      userName: i % 2 === 0 ? 'Rohan Kapoor' : 'Fatima Al-Hassan',
    }));
    await DownloadLog.insertMany(downloadLogs);
    console.log(`✅ Seeded ${downloadLogs.length} download log entries\n`);

    // Summary
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('📊  SEED SUMMARY');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`   Users:           ${insertedUsers.length}`);
    console.log(`   Materials:       ${insertedMaterials.length}`);
    console.log(`   Feedback:        ${feedbackDocs.length}`);
    console.log(`   Download logs:   ${downloadLogs.length}`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('\n🔑  Login with any seeded account:');
    SEED_USERS.forEach((u) => console.log(`   ${u.email}  /  ${u.password}`));
    console.log('\n✅  Seeding complete! Visit http://localhost:5174/materials\n');

    await mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error('\n❌ Seed error:', err.message);
    await mongoose.connection.close().catch(() => {});
    process.exit(1);
  }
}

seed();
