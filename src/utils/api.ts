/**
 * User API utilities.
 * BUG: N+1 query — a database call is made inside a loop.
 */

import { db } from '../config/database';

interface Order {
  id: string;
  userId: string;
  total: number;
}

interface User {
  id: string;
  name: string;
}

export async function getOrdersWithUsers(orders: Order[]): Promise<Array<{ order: Order; user: User | null }>> {
  const result = [];

  // BUG (N+1): one DB call per order inside the loop.
  for (const order of orders) {
    const user = await db.findById<User>('users', order.userId);
    result.push({ order, user });
  }

  return result;
}
