export interface Buyable {
    readonly id: number;
    readonly price: number;
}

export default class Cart {
    private items: Buyable[] = [];

    add(item: Buyable): void {
        this.items.push(item);
    }

    getAll(): Buyable[] {
        return [...this.items];
    }

    getTotalPrice(): number {
        return this.items.reduce((sum, item) => sum + item.price, 0);
    }

    getTotalPriceWithDiscount(discount: number): number {
        const total = this.getTotalPrice();
        return total - (total * discount) / 100;
    }

    removeById(id: number): void {
        const index = this.items.findIndex(item => item.id === id);
        if (index !== -1) {
            this.items.splice(index, 1);
        }
    }
}