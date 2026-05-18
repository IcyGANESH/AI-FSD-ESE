import { createServer } from 'vite';

async function run() {
  try {
    const server = await createServer({
      configFile: false, 
      root: process.cwd(),
    });
    console.log("Vite loaded fine without config!");
    process.exit(0);
  } catch (err) {
    console.error("ERROR CAUGHT:");
    console.error(err.stack || err);
    process.exit(1);
  }
}

run();
