const { MongoMemoryServer } = require('mongodb-memory-server');
const { spawn } = require('child_process');
const path = require('path');

async function main() {
  console.log('--- Starting MongoDB Memory Server ---');
  // Create an in-memory MongoDB instance
  const mongod = await MongoMemoryServer.create({
    instance: {
      dbName: 'jobhub',
    }
  });

  const uri = mongod.getUri();
  console.log(`MongoDB Memory Server started successfully.`);
  console.log(`Connection URI: ${uri}`);

  // Set the MONGO_URI environment variable so Mongoose connects to it
  process.env.MONGO_URI = uri;

  // Run the seed.js script to populate initial users and jobs
  console.log('\n--- Seeding Database ---');
  const seedProcess = spawn('node', ['seed.js'], {
    cwd: __dirname,
    env: { ...process.env },
    stdio: 'inherit'
  });

  seedProcess.on('close', (code) => {
    if (code !== 0) {
      console.error(`Database seeding failed with exit code ${code}`);
      mongod.stop();
      process.exit(code);
    }
    console.log('Database seeded successfully.\n');

    // Start the Node/Express backend server
    console.log('--- Starting Express Server ---');
    const serverProcess = spawn('node', ['server.js'], {
      cwd: __dirname,
      env: { ...process.env },
      stdio: 'inherit'
    });

    serverProcess.on('close', (code) => {
      console.log(`Backend server closed with code ${code}`);
      mongod.stop();
    });
    
    // Handle process termination to clean up the mongo memory server
    process.on('SIGINT', () => {
      console.log('\nShutting down dev environment...');
      serverProcess.kill('SIGINT');
      mongod.stop().then(() => {
        console.log('MongoDB Memory Server stopped.');
        process.exit(0);
      });
    });

    process.on('SIGTERM', () => {
      console.log('\nShutting down dev environment...');
      serverProcess.kill('SIGTERM');
      mongod.stop().then(() => {
        console.log('MongoDB Memory Server stopped.');
        process.exit(0);
      });
    });
  });
}

main().catch(err => {
  console.error('Failed to start dev environment:', err);
});
