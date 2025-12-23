import CustomerAddressChangedEvent from "../customer/customerAddressChanged.event";
import CustomerCreatedEvent from "../customer/customerCreated.event";
import SendEventWhenCustomerAddressIsChangedHandler from "../customer/handler/SendEventWhenCustomeAddressIsChangedHandler";
import SendFirstEventWhenCustomerIsCreatedHandler from "../customer/handler/SendFirstEventWhenCustomerIsCreatedHandler copy";
import SendSecondEventWhenCustomerIsCreatedHandler from "../customer/handler/SendSecondEventWhenCustomerIsCreatedHandler";
import SendEmailWhenProductIsCreatedHandler from "../product/handler/SendEmailWhenProductIsCreatedHandler";
import ProductCreatedEvent from "../product/productCreated.event";
import EventDispatcher from "./eventDispatcher";

describe("Domain events tests", () => {
  it("should register event handlers", () => {
    const eventDispatcher = new EventDispatcher();
    const productEventHandler = new SendEmailWhenProductIsCreatedHandler();
    const customerFirstEventHandler = new SendFirstEventWhenCustomerIsCreatedHandler();
    const customerSecondEventHandler = new SendSecondEventWhenCustomerIsCreatedHandler();
    const customerAddressChangedEventHandler = new SendEventWhenCustomerAddressIsChangedHandler();
    
    eventDispatcher.register("ProductCreatedEvent", productEventHandler);
    eventDispatcher.register("CustomerCreatedEvent", customerFirstEventHandler);
    eventDispatcher.register("CustomerCreatedEvent", customerSecondEventHandler);
    eventDispatcher.register("CustomerAddressChangedEvent", customerAddressChangedEventHandler);
    
    expect(eventDispatcher.getEventHandlers["ProductCreatedEvent"]).toBeDefined();
    expect(eventDispatcher.getEventHandlers["ProductCreatedEvent"].length).toBe(1);
    expect(eventDispatcher.getEventHandlers["ProductCreatedEvent"][0]).toMatchObject(productEventHandler);

    expect(eventDispatcher.getEventHandlers["CustomerCreatedEvent"]).toBeDefined();
    expect(eventDispatcher.getEventHandlers["CustomerCreatedEvent"].length).toBe(2);
    expect(eventDispatcher.getEventHandlers["CustomerCreatedEvent"][0]).toMatchObject(customerFirstEventHandler);
    expect(eventDispatcher.getEventHandlers["CustomerCreatedEvent"][1]).toMatchObject(customerSecondEventHandler);

    expect(eventDispatcher.getEventHandlers["CustomerAddressChangedEvent"]).toBeDefined();
    expect(eventDispatcher.getEventHandlers["CustomerAddressChangedEvent"].length).toBe(1);
    expect(eventDispatcher.getEventHandlers["CustomerAddressChangedEvent"][0]).toMatchObject(customerAddressChangedEventHandler);
  });
  
  it("should unregister event handlers", () => {
    const eventDispatcher = new EventDispatcher();
    const productEventHandler = new SendEmailWhenProductIsCreatedHandler();
    const customerFirstEventHandler = new SendFirstEventWhenCustomerIsCreatedHandler();
    const customerSecondEventHandler = new SendSecondEventWhenCustomerIsCreatedHandler();
    const customerAddressChangedEventHandler = new SendEventWhenCustomerAddressIsChangedHandler();

    eventDispatcher.register("ProductCreatedEvent", productEventHandler);
    eventDispatcher.register("CustomerCreatedEvent", customerFirstEventHandler);
    eventDispatcher.register("CustomerCreatedEvent", customerSecondEventHandler);
    eventDispatcher.register("CustomerAddressChangedEvent", customerAddressChangedEventHandler);
    
    expect(eventDispatcher.getEventHandlers["ProductCreatedEvent"][0]).toMatchObject(productEventHandler);
    expect(eventDispatcher.getEventHandlers["CustomerCreatedEvent"][0]).toMatchObject(customerFirstEventHandler);
    expect(eventDispatcher.getEventHandlers["CustomerCreatedEvent"][1]).toMatchObject(customerSecondEventHandler);
    expect(eventDispatcher.getEventHandlers["CustomerAddressChangedEvent"][0]).toMatchObject(customerAddressChangedEventHandler);
    
    eventDispatcher.unregister("ProductCreatedEvent", productEventHandler);
    eventDispatcher.unregister("CustomerCreatedEvent", customerFirstEventHandler);
    eventDispatcher.unregister("CustomerCreatedEvent", customerSecondEventHandler);
    eventDispatcher.unregister("CustomerAddressChangedEvent", customerAddressChangedEventHandler);

    expect(eventDispatcher.getEventHandlers["ProductCreatedEvent"]).toBeDefined();
    expect(eventDispatcher.getEventHandlers["CustomerCreatedEvent"]).toBeDefined();
    expect(eventDispatcher.getEventHandlers["CustomerAddressChangedEvent"]).toBeDefined();
    expect(eventDispatcher.getEventHandlers["ProductCreatedEvent"].length).toBe(0);
    expect(eventDispatcher.getEventHandlers["CustomerCreatedEvent"].length).toBe(0);
    expect(eventDispatcher.getEventHandlers["CustomerAddressChangedEvent"].length).toBe(0);
  });
  
  it("should unregister all event handlers", () => {
    const eventDispatcher = new EventDispatcher();
    const productEventHandler = new SendEmailWhenProductIsCreatedHandler();
    const customerFirstEventHandler = new SendFirstEventWhenCustomerIsCreatedHandler();
    const customerSecondEventHandler = new SendSecondEventWhenCustomerIsCreatedHandler();
    const customerAddressChangedEventHandler = new SendEventWhenCustomerAddressIsChangedHandler();

    eventDispatcher.register("ProductCreatedEvent", productEventHandler);
    eventDispatcher.register("CustomerCreatedEvent", customerFirstEventHandler);
    eventDispatcher.register("CustomerCreatedEvent", customerSecondEventHandler);
    eventDispatcher.register("CustomerAddressChangedEvent", customerAddressChangedEventHandler);

    expect(eventDispatcher.getEventHandlers["ProductCreatedEvent"][0]).toMatchObject(productEventHandler);
    expect(eventDispatcher.getEventHandlers["CustomerCreatedEvent"][0]).toMatchObject(customerFirstEventHandler);
    expect(eventDispatcher.getEventHandlers["CustomerCreatedEvent"][1]).toMatchObject(customerSecondEventHandler);
    expect(eventDispatcher.getEventHandlers["CustomerAddressChangedEvent"][0]).toMatchObject(customerAddressChangedEventHandler);

    eventDispatcher.unregisterAll();
    expect(eventDispatcher.getEventHandlers["ProductCreatedEvent"]).toBeUndefined();
    expect(eventDispatcher.getEventHandlers["CustomerCreatedEvent"]).toBeUndefined();
    expect(eventDispatcher.getEventHandlers["CustomerAddressChangedEvent"]).toBeUndefined();
  });
  
  it("should notify all event handlers", () => {
    const eventDispatcher = new EventDispatcher();
    const productEventHandler = new SendEmailWhenProductIsCreatedHandler();
    const spyProductEventHandler = jest.spyOn(productEventHandler, "handle");
    const spyCustomerFirstEventHandler = jest.spyOn(SendFirstEventWhenCustomerIsCreatedHandler.prototype, "handle");
    const spyCustomerSecondEventHandler = jest.spyOn(SendSecondEventWhenCustomerIsCreatedHandler.prototype, "handle");
    const spyCustomerAddressChangedEventHandler = jest.spyOn(SendEventWhenCustomerAddressIsChangedHandler.prototype, "handle");

    eventDispatcher.register("CustomerCreatedEvent", new SendFirstEventWhenCustomerIsCreatedHandler());
    eventDispatcher.register("CustomerCreatedEvent", new SendSecondEventWhenCustomerIsCreatedHandler());
    eventDispatcher.register("CustomerAddressChangedEvent", new SendEventWhenCustomerAddressIsChangedHandler());
    
    eventDispatcher.register("ProductCreatedEvent", productEventHandler);
    expect(eventDispatcher.getEventHandlers["ProductCreatedEvent"][0]).toMatchObject(productEventHandler);
    expect(eventDispatcher.getEventHandlers["CustomerCreatedEvent"].length).toBe(2);
    expect(eventDispatcher.getEventHandlers["CustomerAddressChangedEvent"].length).toBe(1);
    
    const productCreatedEvent = new ProductCreatedEvent({
      name: "Product 1",
      description: "Product 1 description",
      price: 10.0
    });

    const customerCreatedEvent = new CustomerCreatedEvent({
      id: "123",
      name: "Customer 1",
      email: "email@example.com",
    });

    const customerAddressChangedEvent = new CustomerAddressChangedEvent({
      id: "123",
      name: "Customer 1",
      address: "New Address 123",
    });

    eventDispatcher.notify(productCreatedEvent);
    eventDispatcher.notify(customerCreatedEvent);
    eventDispatcher.notify(customerAddressChangedEvent);

    expect(spyCustomerFirstEventHandler).toHaveBeenCalled();
    expect(spyCustomerSecondEventHandler).toHaveBeenCalled();
    expect(spyCustomerAddressChangedEventHandler).toHaveBeenCalled();
    
    expect(spyProductEventHandler).toHaveBeenCalled();
  });
});