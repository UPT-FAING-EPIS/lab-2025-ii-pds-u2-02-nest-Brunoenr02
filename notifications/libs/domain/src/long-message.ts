import { AbstractMessage } from "./abstract-message";
import { IMessageSender } from "./imessage-sender.interface";

/**
 * Message implementation for long messages. No length restriction applied.
 */
export class LongMessage extends AbstractMessage {
    /**
     * Creates a new LongMessage using the provided message sender strategy.
     * @param messageSender The strategy used to actually deliver the message.
     */
    constructor(messageSender: IMessageSender) {
        super();
        this._messageSender = messageSender;
    }

    /**
     * Sends the provided message using the configured message sender.
     * @param Message The text message to send.
     * @returns The underlying message sender confirmation string.
     */
    public SendMessage(Message: string): string {
        return this._messageSender.SendMessage(Message);
    }
}