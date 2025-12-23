import EventHandlerInterface from "../../@shared/eventHandler.interface";
import CustomerAddressChangedEvent from "../customerAddressChanged.event";

export default class SendEventWhenCustomerAddressIsChangedHandler implements EventHandlerInterface<CustomerAddressChangedEvent>
{
    handle(event: CustomerAddressChangedEvent): void {
        console.log(`Endereço do cliente: ${event.eventData.id}, ${event.eventData.name} alterado para: ${event.eventData.address}`);
    }
}
