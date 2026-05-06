import Cart from '../models/Cart';
import Movie from '../models/Movie';

describe('Cart', () => {
    let cart: Cart;
    let movie1: Movie;
    let movie2: Movie;

    beforeEach(() => {
        cart = new Cart();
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
        movie2 = new Movie(
            2,
            'Интерстеллар',
            'Interstellar',
            2014,
            'США',
            'За пределы галактики',
            ['фантастика', 'драма'],
            169,
            600
        );
    });

    describe('add', () => {
        test('should add item to cart', () => {
            cart.add(movie1);
            expect(cart.getAll()).toContain(movie1);
        });
    });

    describe('getAll', () => {
        test('should return all items', () => {
            cart.add(movie1);
            cart.add(movie2);
            expect(cart.getAll()).toEqual([movie1, movie2]);
        });
    });

    describe('getTotalPrice', () => {
        test('should calculate total price without discount', () => {
            cart.add(movie1);
            cart.add(movie2);
            expect(cart.getTotalPrice()).toBe(1100);
        });
    });

    describe('getTotalPriceWithDiscount', () => {
        test('should calculate total price with discount', () => {
            cart.add(movie1);
            cart.add(movie2);
            expect(cart.getTotalPriceWithDiscount(10)).toBe(990);
            expect(cart.getTotalPriceWithDiscount(20)).toBe(880);
        });
    });

    describe('removeById', () => {
        test('should remove item by id', () => {
            cart.add(movie1);
            cart.add(movie2);
            cart.removeById(1);
            expect(cart.getAll()).toEqual([movie2]);
        });

        test('should do nothing if id not found', () => {
            cart.add(movie1);
            cart.removeById(999);
            expect(cart.getAll()).toEqual([movie1]);
        });
    });
});