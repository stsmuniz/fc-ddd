import { Sequelize } from "sequelize-typescript";
import CustomerModel from "../db/sequelize/model/customer.model";
import Customer from "../../domain/entity/customer";
import CustomerRepository from "./customerRepository";
import Address from "../../domain/entity/address";

describe("Customer Repository Unit Tests", () => {
    let sequelize: Sequelize;
    
    beforeEach(async () => {
        sequelize = new Sequelize({
            dialect: "sqlite",
            storage: ":memory:",
            logging: false,
            sync: { force: true },
        });

        sequelize.addModels([CustomerModel]);
        await sequelize.sync();
    });

    afterEach(async () => {
        await sequelize.close();
    });

    it("should create a customer", async () => {
        const customerRepository = new CustomerRepository();
        const customer = new Customer("c1", "Customer 1");
        const address = new Address("Street 1", 123, "12345-678", "City 1");
        customer.changeAddress(address);
        customer.activate();
        customer.addRewardPoints(10);
        await customerRepository.create(customer);

        const customerModel = await CustomerModel.findOne({ where: { id: "c1" } });
        expect(customerModel.toJSON()).toStrictEqual({
            id: "c1",
            name: customer.name,
            active: customer.isActive(),
            rewardPoints: customer.rewardPoints,
            street: address.street,
            number: address.number,
            zipcode: address.zipcode,
            city: address.city,
        });
    });

    it("should update a customer", async () => {
        const customerRepository = new CustomerRepository();
        const customer = new Customer("c1", "Customer 1");
        const address = new Address("Street 1", 123, "12345-678", "City 1");
        customer.changeAddress(address);
        customer.activate();
        await customerRepository.create(customer);

        customer.changeName("Customer 2");
        const newAddress = new Address("Street 2", 456, "98765-432", "City 2");
        customer.changeAddress(newAddress);
        customer.addRewardPoints(20);
        await customerRepository.update(customer);

        const customerModel = await CustomerModel.findOne({ where: { id: "c1" } });
        expect(customerModel.toJSON()).toStrictEqual({
            id: "c1",
            name: customer.name,
            active: customer.isActive(),
            rewardPoints: customer.rewardPoints,
            street: newAddress.street,
            number: newAddress.number,
            zipcode: newAddress.zipcode,
            city: newAddress.city,
        });
    });

    it("should find a customer", async () => {
        const customerRepository = new CustomerRepository();
        const customer = new Customer("c1", "Customer 1");
        const address = new Address("Street 1", 123, "12345-678", "City 1");
        customer.changeAddress(address);

        await customerRepository.create(customer);

        const customerResult = await customerRepository.find(customer.id);

        expect(customerResult).toEqual(customer);
    });

    it("should throw an error when customer is not found", async () => {
        const customerRepository = new CustomerRepository();

        await expect(async () => {
            await customerRepository.find("non-existing-id");
        }).rejects.toThrow("Customer not found");
    });

    it("should find all customers", async () => {
        const customerRepository = new CustomerRepository();

        const customer1 = new Customer("c1", "Customer 1");
        const address1 = new Address("Street 1", 123, "12345-678", "City 1");
        customer1.changeAddress(address1);
        customer1.addRewardPoints(10);

        const customer2 = new Customer("c2", "Customer 2");
        const address2 = new Address("Street 2", 456, "98765-432", "City 2");
        customer2.changeAddress(address2);
        customer2.addRewardPoints(20);

        await customerRepository.create(customer1);
        await customerRepository.create(customer2);

        const customers = await customerRepository.findAll();

        expect(customers).toHaveLength(2);
        expect(customers).toContainEqual(customer1);
        expect(customers).toContainEqual(customer2);
    });
});