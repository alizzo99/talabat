import { type User, type InsertUser, type Order, type InsertOrder, type Expense, type InsertExpense } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getOrders(): Promise<Order[]>;
  getOrder(id: string): Promise<Order | undefined>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrder(id: string, order: Partial<InsertOrder>): Promise<Order | undefined>;
  deleteOrder(id: string): Promise<boolean>;
  
  getExpenses(): Promise<Expense[]>;
  getExpense(id: string): Promise<Expense | undefined>;
  createExpense(expense: InsertExpense): Promise<Expense>;
  updateExpense(id: string, expense: Partial<InsertExpense>): Promise<Expense | undefined>;
  deleteExpense(id: string): Promise<boolean>;
  
  getStats(): Promise<{
    todayOrders: number;
    monthSales: number;
    monthExpenses: number;
    netProfit: number;
  }>;
  
  getSalesChartData(days: number): Promise<Array<{ day: string; sales: number }>>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private orders: Map<string, Order>;
  private expenses: Map<string, Expense>;

  constructor() {
    this.users = new Map();
    this.orders = new Map();
    this.expenses = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  private calculateOrderTotals(order: InsertOrder): { totalPrice: string; totalCost: string; profit: string } {
    const unitPrice = typeof order.unitPrice === 'string' ? parseFloat(order.unitPrice) : order.unitPrice;
    const unitCost = typeof order.unitCost === 'string' ? parseFloat(order.unitCost) : order.unitCost;
    const totalPrice = order.quantity * unitPrice;
    const totalCost = order.quantity * unitCost;
    const profit = totalPrice - totalCost;
    
    return {
      totalPrice: totalPrice.toFixed(2),
      totalCost: totalCost.toFixed(2),
      profit: profit.toFixed(2),
    };
  }

  async getOrders(): Promise<Order[]> {
    return Array.from(this.orders.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const totals = this.calculateOrderTotals(insertOrder);
    const orderDate = insertOrder.orderDate 
      ? (typeof insertOrder.orderDate === 'string' 
        ? insertOrder.orderDate 
        : insertOrder.orderDate instanceof Date 
          ? insertOrder.orderDate.toISOString().split('T')[0]
          : new Date().toISOString().split('T')[0]) 
      : new Date().toISOString().split('T')[0];
    const order: Order = {
      id,
      createdAt: new Date(),
      orderDate,
      customerName: insertOrder.customerName,
      customerPhone: insertOrder.customerPhone || null,
      productName: insertOrder.productName,
      quantity: insertOrder.quantity,
      unitPrice: typeof insertOrder.unitPrice === 'string' ? insertOrder.unitPrice : insertOrder.unitPrice.toString(),
      unitCost: typeof insertOrder.unitCost === 'string' ? insertOrder.unitCost : insertOrder.unitCost.toString(),
      totalPrice: totals.totalPrice,
      totalCost: totals.totalCost,
      profit: totals.profit,
      status: insertOrder.status || 'جديد',
      paymentMethod: insertOrder.paymentMethod || null,
      notes: insertOrder.notes || null,
    };
    this.orders.set(id, order);
    return order;
  }

  async updateOrder(id: string, updateData: Partial<InsertOrder>): Promise<Order | undefined> {
    const existing = this.orders.get(id);
    if (!existing) return undefined;

    const merged = { ...existing, ...updateData };
    if (updateData.quantity !== undefined || updateData.unitPrice !== undefined || updateData.unitCost !== undefined) {
      const totals = this.calculateOrderTotals({
        quantity: merged.quantity,
        unitPrice: merged.unitPrice,
        unitCost: merged.unitCost,
        customerName: merged.customerName,
        productName: merged.productName,
      });
      merged.totalPrice = totals.totalPrice;
      merged.totalCost = totals.totalCost;
      merged.profit = totals.profit;
    }

    this.orders.set(id, merged as Order);
    return merged as Order;
  }

  async deleteOrder(id: string): Promise<boolean> {
    return this.orders.delete(id);
  }

  async getExpenses(): Promise<Expense[]> {
    return Array.from(this.expenses.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async getExpense(id: string): Promise<Expense | undefined> {
    return this.expenses.get(id);
  }

  async createExpense(insertExpense: InsertExpense): Promise<Expense> {
    const id = randomUUID();
    const expenseDate = insertExpense.expenseDate 
      ? (typeof insertExpense.expenseDate === 'string' 
        ? insertExpense.expenseDate 
        : insertExpense.expenseDate instanceof Date 
          ? insertExpense.expenseDate.toISOString().split('T')[0]
          : new Date().toISOString().split('T')[0]) 
      : new Date().toISOString().split('T')[0];
    const expense: Expense = {
      id,
      createdAt: new Date(),
      expenseDate,
      category: insertExpense.category,
      amount: typeof insertExpense.amount === 'string' ? insertExpense.amount : insertExpense.amount.toString(),
      description: insertExpense.description || null,
      notes: insertExpense.notes || null,
    };
    this.expenses.set(id, expense);
    return expense;
  }

  async updateExpense(id: string, updateData: Partial<InsertExpense>): Promise<Expense | undefined> {
    const existing = this.expenses.get(id);
    if (!existing) return undefined;

    const updated = { ...existing, ...updateData } as Expense;
    this.expenses.set(id, updated);
    return updated;
  }

  async deleteExpense(id: string): Promise<boolean> {
    return this.expenses.delete(id);
  }

  async getStats(): Promise<{ todayOrders: number; monthSales: number; monthExpenses: number; netProfit: number }> {
    const today = new Date().toISOString().split('T')[0];
    const currentMonth = new Date().toISOString().substring(0, 7);

    const orders = await this.getOrders();
    const expenses = await this.getExpenses();

    const todayOrders = orders.filter(o => 
      o.orderDate && new Date(o.orderDate).toISOString().split('T')[0] === today
    ).length;

    const monthOrders = orders.filter(o => 
      o.orderDate && new Date(o.orderDate).toISOString().substring(0, 7) === currentMonth
    );

    const monthSales = monthOrders.reduce((sum, o) => sum + parseFloat(o.totalPrice || '0'), 0);
    const monthCosts = monthOrders.reduce((sum, o) => sum + parseFloat(o.totalCost || '0'), 0);

    const monthExpensesList = expenses.filter(e => 
      e.expenseDate && new Date(e.expenseDate).toISOString().substring(0, 7) === currentMonth
    );

    const monthExpenses = monthExpensesList.reduce((sum, e) => sum + parseFloat(e.amount || '0'), 0);

    const netProfit = monthSales - monthCosts - monthExpenses;

    return {
      todayOrders,
      monthSales,
      monthExpenses,
      netProfit,
    };
  }

  async getSalesChartData(days: number): Promise<Array<{ day: string; sales: number }>> {
    const orders = await this.getOrders();
    const result: Array<{ day: string; sales: number }> = [];
    const dayNames = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      const daySales = orders
        .filter(o => o.orderDate && new Date(o.orderDate).toISOString().split('T')[0] === dateStr)
        .reduce((sum, o) => sum + parseFloat(o.totalPrice || '0'), 0);

      result.push({
        day: dayNames[date.getDay()],
        sales: daySales,
      });
    }

    return result;
  }
}

export const storage = new MemStorage();
