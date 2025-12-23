import EventHandlerInterface from "../../@shared/eventHandler.interface";
import CustomerCreatedEvent from "../customerCreated.event";

export default class SendSecondEventWhenCustomerIsCreatedHandler implements EventHandlerInterface<CustomerCreatedEvent>
{
    handle(event: CustomerCreatedEvent): void {
        console.log(`Este é o segundo console.log do evento: ${event.eventData.name}`);
    }
}
