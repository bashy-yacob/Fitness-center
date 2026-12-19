// server/services/adminService.js
import * as User from './userService.js';
import * as Payment from './paymentService.js';
import classService from './classService.js';

const adminService = {
  getUserCounts: async () => {
    return await User.countUsers();
  },
  getMonthlyRevenue: async () => {
    return await Payment.getMonthlyRevenue();
  },
  getActiveClassesCount: async () => {
    return await classService.countActiveClasses();
  }
};

export default adminService;
