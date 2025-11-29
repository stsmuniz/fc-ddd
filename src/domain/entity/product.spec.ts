import Product from "./product";

describe("Product unit tests", () => {
    it("should throw error when ID is empty", () => {
        expect(() => {
            const product = new Product("", "Product 1", 100);
        }).toThrowError("Id is required");
    });

    it("should throw error when name is empty", () => {
        expect(() => {
            const product = new Product("123", "", 100);
        }).toThrowError("Name is required");
    });

    it("should throw error when Price is less than or equal to zero", () => {
        expect(() => {
            const product = new Product("123", "Product 1", -100);
        }).toThrowError("Price is less than or equal to zero");
    });

    it("should change name", () => {
        const product = new Product("123", "Product 1", 100);
        product.changeName("New Name");
        expect(product.name).toBe("New Name");
    });

    it("should change price", () => {
        const product = new Product("123", "Product 1", 100);
        product.changePrice(200);
        expect(product.price).toBe(200);
    });
});