/**
 * Strategy interface for sending messages. Implementations may send via SMS, Email, etc.
 */
export interface IMessageSender {
  /**
   * Sends the provided message and returns a textual confirmation.
   * @param Message The message payload to send.
   */
  SendMessage(Message: string): string
}