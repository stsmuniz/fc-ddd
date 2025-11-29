import Address from "./domain/entity/address";
import Customer from "./domain/entity/customer";
import Order from "./domain/entity/order";
import OrderItem from "./domain/entity/orderItem";
import Product from "./domain/entity/product";

const customer = new Customer("123", "Salustiano Muniz");
const address = new Address("Rua um", 2, "34567890", "São Paulo");
customer.changeAddress(address);
customer.activate();
const product1 = new Product("p1", "Product 1", 100);
const item1 = new OrderItem("0001", product1.id , "Item 1", 10, 2);
const item2 = new OrderItem("0001", product1.id , "Item 2", 15, 2);

const order = new Order("1", customer.id, [item1, item2]);