import { AbstractMessage } from "./abstract-message";
import { IMessageSender } from "./imessage-sender.interface";

/**
 * Message implementation for short messages. Enforces a length limit.
 */
export class ShortMessage extends AbstractMessage {
    /**
     * Error message thrown when attempting to send a message longer than allowed.
     */
    public LARGE_ERROR_MESSAGE: string = "Unable to send the message as length > 25 characters";

    /**
     * Creates a new ShortMessage using the provided message sender strategy.
     * @param messageSender The strategy used to actually deliver the message.
     */
    constructor(messageSender: IMessageSender) {
        super();
        this._messageSender = messageSender;
    }

    /**
     * Sends the message if it does not exceed the configured maximum length.
     * @param Message The text message to send.
     * @returns The underlying message sender confirmation string.
     * @throws Error when the message length is greater than 25 characters.
     */
    public SendMessage(Message: string): string {
        if (Message.length <= 25)
            return this._messageSender.SendMessage(Message);
        else
            throw new Error(this.LARGE_ERROR_MESSAGE);
    }
}