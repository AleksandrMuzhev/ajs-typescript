import CartExtended from '../models/CartExtended';
import Movie from '../models/Movie';

describe('CartExtended', () => {
    let cart: CartExtended;
    let movie1: Movie;

    beforeEach(() => {
        cart = new CartExtended();
        movie1 = new Movie(
            1,
            'Мстители',
            'The Avengers',
            2012,
            'США',
            'Собраться вместе',
            ['фантастика', 'боевик'],
            137,
            500
        );
    });

    describe('add with quantity', () => {
        test('should add item with quantity', () => {
            cart.add(movie1, 3);
            expect(cart.getQuantity(1)).toBe(3);
            expect(cart.getTotalPrice()).toBe(1500);
        });

        test('should increase quantity when adding existing item', () => {
            cart.add(movie1, 2);
            cart.add(movie1, 3);
            expect(cart.getQuantity(1)).toBe(5);
        });
    });

    describe('decreaseQuantity', () => {
        test('should decrease quantity', () => {
            cart.add(movie1, 5);
            cart.decreaseQuantity(1);
            expect(cart.getQuantity(1)).toBe(4);
        });

        test('should remove item when quantity becomes 0', () => {
            cart.add(movie1, 1);
            cart.decreaseQuantity(1);
            expect(cart.getQuantity(1)).toBe(0);
            expect(cart.getAll()).toHaveLength(0);
        });
    });

    describe('increaseQuantity', () => {
        test('should increase quantity', () => {
            cart.add(movie1, 2);
            cart.increaseQuantity(1);
            expect(cart.getQuantity(1)).toBe(3);
        });
    });

    describe('remove', () => {
        test('should remove item completely', () => {
            cart.add(movie1, 5);
            cart.remove(1);
            expect(cart.getQuantity(1)).toBe(0);
            expect(cart.getAll()).toHaveLength(0);
        });
    });

    describe('getAll', () => {
        test('should return all items with quantities', () => {
            cart.add(movie1, 3);
            const items = cart.getAll();
            expect(items[0]).toEqual({ id: 1, price: 500, quantity: 3 });
        });
    });

    describe('getTotalPrice', () => {
        test('should calculate total price with quantities', () => {
            cart.add(movie1, 2);
            expect(cart.getTotalPrice()).toBe(1000);
        });
    });

    describe('getTotalPriceWithDiscount', () => {
        test('should calculate total with discount', () => {
            cart.add(movie1, 2);
            expect(cart.getTotalPriceWithDiscount(10)).toBe(900);
            expect(cart.getTotalPriceWithDiscount(20)).toBe(800);
        });
    });

    describe('Edge cases for CartExtended', () => {
        let cart: CartExtended;
        let movie1: Movie;

        beforeEach(() => {
            cart = new CartExtended();
            movie1 = new Movie(
                1,
                'Мстители',
                'The Avengers',
                2012,
                'США',
                'Собраться вместе',
                ['фантастика', 'боевик'],
                137,
                500
            );
        });

        describe('decreaseQuantity edge cases', () => {
            test('should do nothing when decreasing quantity of non-existent item', () => {
                cart.decreaseQuantity(999);
                expect(cart.getQuantity(999)).toBe(0);
                expect(cart.getAll()).toHaveLength(0);
            });
        });

        describe('increaseQuantity edge cases', () => {
            test('should do nothing when increasing quantity of non-existent item', () => {
                cart.increaseQuantity(999);
                expect(cart.getQuantity(999)).toBe(0);
                expect(cart.getAll()).toHaveLength(0);
            });
        });

        describe('remove edge cases', () => {
            test('should do nothing when removing non-existent item', () => {
                cart.add(movie1, 2);
                cart.remove(999);
                expect(cart.getQuantity(1)).toBe(2);
                expect(cart.getAll()).toHaveLength(1);
            });
        });

        describe('getQuantity edge cases', () => {
            test('should return 0 for non-existent item', () => {
                expect(cart.getQuantity(999)).toBe(0);
            });
        });

        describe('add with quantity zero or negative', () => {
            test('should handle adding with quantity 1 by default', () => {
                cart.add(movie1);
                expect(cart.getQuantity(1)).toBe(1);
            });

            test('should handle adding negative quantity', () => {
                cart.add(movie1, -5);
                expect(cart.getQuantity(1)).toBe(-5);
            });
        });
    });
});