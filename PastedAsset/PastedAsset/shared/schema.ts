import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, numeric, timestamp, date } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const orders = pgTable("orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  orderDate: date("order_date").defaultNow().notNull(),
  customerName: text("customer_name").notNull(),
  customerPhone: text("customer_phone"),
  productName: text("product_name").notNull(),
  quantity: integer("quantity").notNull(),
  unitPrice: numeric("unit_price", { precision: 10, scale: 2 }).notNull(),
  unitCost: numeric("unit_cost", { precision: 10, scale: 2 }).notNull(),
  totalPrice: numeric("total_price", { precision: 10, scale: 2 }),
  totalCost: numeric("total_cost", { precision: 10, scale: 2 }),
  profit: numeric("profit", { precision: 10, scale: 2 }),
  status: text("status").notNull().default('جديد'),
  paymentMethod: text("payment_method"),
  notes: text("notes"),
});

export const insertOrderSchema = createInsertSchema(orders).omit({
  id: true,
  createdAt: true,
  totalPrice: true,
  totalCost: true,
  profit: true,
}).extend({
  quantity: z.number().min(1),
  unitPrice: z.string().or(z.number()),
  unitCost: z.string().or(z.number()),
  status: z.enum(['جديد', 'قيد التجهيز', 'تم التوصيل', 'ملغى']).optional(),
  paymentMethod: z.enum(['نقدي', 'تحويل بنكي', 'بطاقة', 'آجل']).optional(),
});

export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type Order = typeof orders.$inferSelect;

export const expenses = pgTable("expenses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  expenseDate: date("expense_date").defaultNow().notNull(),
  category: text("category").notNull(),
  amount: numeric("amount", { precision: 10, scale: 2 }).notNull(),
  description: text("description"),
  notes: text("notes"),
});

export const insertExpenseSchema = createInsertSchema(expenses).omit({
  id: true,
  createdAt: true,
}).extend({
  amount: z.string().or(z.number()),
  category: z.enum(['توصيل', 'تغليف', 'مواد خام', 'إيجار', 'رواتب', 'تسويق', 'أخرى']),
});

export type InsertExpense = z.infer<typeof insertExpenseSchema>;
export type Expense = typeof expenses.$inferSelect;
