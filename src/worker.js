// Worker for processing tasks
class Worker {
  constructor(name) {
    this.name = name;
    this.status = 'idle';
    this.processed = 0;
  }

  // Start worker
  start(config = {}) {
    this.status = 'running';
    this.config = config;
    console.log(`Worker ${this.name} started`);
  }

  // Stop worker
  stop(force = false) {
    if (force) {
      this.status = 'stopped';
    } else {
      this.status = 'stopping';
    }
    console.log(`Worker ${this.name} stopping`);
  }

  // Get worker statistics
  getStats() {
    return {
      name: this.name,
      status: this.status,
      processed: this.processed,
      config: this.config || {}
    };
  }

  // Process a task
  process(task) {
    if (this.status !== 'running') {
      throw new Error('Worker not running');
    }
    
    this.status = 'processing';
    this.processed++;
    
    // Simulate task processing
    return new Promise((resolve) => {
      setTimeout(() => {
        this.status = 'running';
        resolve(`Task processed by ${this.name}`);
      }, 100);
    });
  }
}

module.exports = Worker;