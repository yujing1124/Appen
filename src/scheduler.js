// Task scheduler
class Scheduler {
  constructor(options = {}) {
    this.options = options;
    this.tasks = new Map();
    this.running = false;
  }

  // Schedule a new task
  scheduleTask(name, task, priority = 0) {
    if (!name || !task) {
      throw new Error('Name and task are required');
    }
    
    const taskId = this.generateId();
    this.tasks.set(taskId, {
      id: taskId,
      name,
      task,
      priority,
      status: 'pending'
    });
    
    return taskId;
  }

  // Cancel a task
  cancelTask(id) {
    if (!this.tasks.has(id)) {
      return false;
    }
    
    this.tasks.delete(id);
    return true;
  }

  // Get task status
  getTaskStatus(id) {
    const task = this.tasks.get(id);
    return task ? task.status : 'not_found';
  }

  // Generate unique ID
  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  // Start the scheduler
  start() {
    this.running = true;
    console.log('Scheduler started');
  }

  // Stop the scheduler
  stop() {
    this.running = false;
    console.log('Scheduler stopped');
  }
}

module.exports = Scheduler;