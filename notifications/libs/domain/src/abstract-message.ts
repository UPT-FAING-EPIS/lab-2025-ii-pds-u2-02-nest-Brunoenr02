import { IMessageSender } from "./imessage-sender.interface";

/**
 * Abstract base for different message types (short/long).
 * Concrete implementations must provide the SendMessage behaviour.
 */
export abstract class AbstractMessage {
    /**
     * The underlying message sender strategy used to actually deliver the message.
     */
    protected _messageSender: IMessageSender;

    /**
     * Sends the specified message using the configured message sender.
     * @param Message The text message to send.
     * @returns A string confirmation produced by the message sender implementation.
     */
    public abstract SendMessage(Message: string): string;
}