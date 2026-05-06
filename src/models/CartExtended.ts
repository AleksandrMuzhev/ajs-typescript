interface CartItem {
    id: number;
    price: number;
    quantity: number;
}

export default class CartExtended {
    private items: Map<number, CartItem> = new Map();

    add(item: { id: number; price: number }, quantity: number = 1): void {
        const existing = this.items.get(item.id);
        if (existing) {
            existing.quantity += quantity;
        } else {
            this.items.set(item.id, { id: item.id, price: item.price, quantity });
        }
    }

    remove(id: number): void {
        this.items.delete(id);
    }

    decreaseQuantity(id: number): void {
        const item = this.items.get(id);
        if (item) {
            if (item.quantity <= 1) {
                this.items.delete(id);
            } else {
                item.quantity -= 1;
            }
        }
    }

    increaseQuantity(id: number): void {
        const item = this.items.get(id);
        if (item) {
            item.quantity += 1;
        }
    }

    getQuantity(id: number): number {
        return this.items.get(id)?.quantity || 0;
    }

    getAll(): CartItem[] {
        return Array.from(this.items.values());
    }

    getTotalPrice(): number {
        return Array.from(this.items.values()).reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );
    }

    getTotalPriceWithDiscount(discount: number): number {
        const total = this.getTotalPrice();
        return total - (total * discount) / 100;
    }
}