import { IMessageSender } from "./imessage-sender.interface";

/**
 * IMessageSender implementation that simulates sending a message via Email.
 */
export class EmailMessageSender implements IMessageSender {
    /**
     * Sends the message via Email transport (simulated).
     * @param Message The message payload to send.
     * @returns A confirmation string identifying Email as the transport.
     */
    SendMessage(Message: string): string {
        return "'" + Message + "'   : This Message has been sent using Email";
    }
}