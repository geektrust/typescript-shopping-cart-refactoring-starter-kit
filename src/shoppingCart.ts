const DISCOUNTS: Record<string, number> = {
    Regular: 0,
    Member: 10,
    VIP: 20,
};

const SHIPPING_COSTS: Record<string, number> = {
    Electronics: 10,
    Books: 0,
    Clothing: 5,
};

export function Handle(input: string): void {
    const parts: string[] = input.split(' ');

    const customer: string = parts[0];

    if (!(customer in DISCOUNTS)) {
        console.log('INVALID CUSTOMER TYPE');
        return;
    }

    const discount: number = DISCOUNTS[customer];

    let subtotal: number = 0;
    let shipping: number = 0;

    for (let i = 1; i < parts.length; i++) {
        const item: string[] = parts[i].split(':');

        const category: string = item[0];
        const price: number = parseInt(item[1], 10);
        const quantity: number = parseInt(item[2], 10);

        if (!(category in SHIPPING_COSTS)) {
            console.log('INVALID CATEGORY');
            return;
        }

        subtotal += price * quantity;
        shipping += SHIPPING_COSTS[category] * quantity;
    }

    let total: number = subtotal - (subtotal * discount) / 100;

    if (customer !== 'VIP') {
        total += shipping;
    }

    console.log(`Order Total: ${total.toFixed(2)}`);
}
