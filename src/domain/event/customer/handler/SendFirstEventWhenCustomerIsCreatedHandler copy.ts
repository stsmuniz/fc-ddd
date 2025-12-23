import EventHandlerInterface from "../../@shared/eventHandler.interface";
import CustomerCreatedEvent from "../customerCreated.event";

export default class SendFirstEventWhenCustomerIsCreatedHandler implements EventHandlerInterface<CustomerCreatedEvent>
{
    handle(event: CustomerCreatedEvent): void {
        console.log(`Este é o primeiro console.log do evento: ${event.eventData.name}`);
    }
}
