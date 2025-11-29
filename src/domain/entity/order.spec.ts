import Order from "./order";
import OrderItem from "./orderItem";
import Product from "./product";

describe("Order unit tests", () => {
    it("should throw error when ID is empty", () => {
        expect(() => {
            const order = new Order("", "123", []);
        }).toThrowError("Id is required");
    });

    it("should throw error when customerId is empty", () => {
        expect(() => {
            const order = new Order("123", "", []);
        }).toThrowError("customerId is required");
    });

    it("should throw error when orderItem is empty", () => {
        expect(() => {
            const order = new Order("123", "123", []);
        }).toThrowError("item quantity must be greater than zero");
    });

    it("should calculate total", () => {
        const product1 = new Product("p1", "Product 1", 100);
        const product2 = new Product("p2", "Product 2", 200);
        
        const item = new OrderItem("i1", product1.id, "Item 1", 100, 2);
        const item2 = new OrderItem("i2", product2.id, "Item 2", 200, 2);

        const order = new Order("o1", "c1", [item]);
        expect(order.total()).toBe(200);

        const order2 = new Order("o1", "c1", [item, item2]);
        expect(order2.total()).toBe(600);
    });

    it("should throw error if the item quantity is less than or equals zero", () => {        
        expect(() => {
            const product1 = new Product("p1", "Product 1", 100);
            const item = new OrderItem("i1", product1.id, "Item 1", 100, 0);
            const order = new Order("o1", "c1", [item]);
        }).toThrowError("Quantity must be greater than zero");
    });
});