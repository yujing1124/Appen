const taskHelpers = {
  formatDate: (date) => {
    return date.toISOString();
  },
  
  validateTask: (task) => {
    return typeof task === 'function';
  },
  
  generateReport: (data) => {
    return JSON.stringify(data, null, 2);
  }
};

module.exports = taskHelpers;