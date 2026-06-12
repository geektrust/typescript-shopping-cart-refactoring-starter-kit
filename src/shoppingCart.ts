export function Handle(input: string): void {
    const parts: string[] = input.split(' ');

    const customer: string = parts[0];

    let discount: number = 0;

    if (customer === 'Regular') {
        discount = 0;
    } else if (customer === 'Member') {
        discount = 10;
    } else if (customer === 'VIP') {
        discount = 20;
    } else {
        console.log('INVALID CUSTOMER TYPE');
        return;
    }

    let subtotal: number = 0;
    let shipping: number = 0;

    for (let i = 1; i < parts.length; i++) {
        const item: string[] = parts[i].split(':');

        const category: string = item[0];
        const price: number = parseInt(item[1], 10);
        const quantity: number = parseInt(item[2], 10);

        subtotal += price * quantity;

        if (category === 'Electronics') {
            shipping += 10 * quantity;
        } else if (category === 'Books') {
            shipping += 0;
        } else if (category === 'Clothing') {
            shipping += 5 * quantity;
        } else {
            console.log('INVALID CATEGORY');
            return;
        }
    }

    let total: number = subtotal - (subtotal * discount) / 100;

    if (customer !== 'VIP') {
        total += shipping;
    }

    console.log(`Order Total: ${total.toFixed(2)}`);
}
