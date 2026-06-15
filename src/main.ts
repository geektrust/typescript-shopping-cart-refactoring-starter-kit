/*
 ***********************************************
 * This is the driver code. Don't change it!!!
 ***********************************************
 */

import { Handle } from "./shoppingCart";

const orders: string[] = [
    'Regular Electronics:100:2 Books:20:1',
    'Member Clothing:50:4',
    'VIP Electronics:100:1 Clothing:50:2',
    'Gold Books:20:1',
    'Regular Toys:30:2',
];

const args: string[] = process.argv.slice(2);

  if (args.length === 0) {
    throw new Error("No command line arguments passed");
  }

const input: string = args[0];

for (const order of orders) {
    if (order === input) {
        Handle(order);
        process.exit(0);
    }
}
