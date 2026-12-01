import { runMigrationsAndSeed } from './init.js';

runMigrationsAndSeed()
  .then(() => {
    console.log('Seeding script finished.');
    process.exit(0);
  })
  .catch((err) => {
    console.error('Seeding failed:', err);
    process.exit(1);
  });
