import { IMessageSender } from "./imessage-sender.interface";

/**
 * IMessageSender implementation that simulates sending a message via SMS.
 */
export class SmsMessageSender implements IMessageSender {
    /**
     * Sends the message via SMS transport (simulated).
     * @param Message The message payload to send.
     * @returns A confirmation string identifying SMS as the transport.
     */
    SendMessage(Message: string): string {
        return "'" + Message + "' : This Message has been sent using SMS";
    }
}