import { Customer } from "./customer";
//import { MailerService } from '@nestjs-modules/mailer';

/**
 * Servicio responsable de enviar notificaciones por correo al cliente.
 * Actualmente simulado: no envía correos reales.
 */
export class EmailService {
    //constructor(private readonly mailService: MailerService) {}

    /**
     * Envía (simula) un correo de registro al cliente.
     * @param customer Cliente al que se enviará la notificación.
     * @returns True si la operación fue (simulada) exitosa.
     */
    public SendRegistrationEmail(customer: Customer): boolean
    {
        // this.mailService.sendMail({
        //     from: 'Kingsley Okure <kingsleyokgeorge@gmail.com>',
        //     to: customer.Email,
        //     subject: "Test mail",
        //     text: "<h1>Hello</h1>",
        //   });        
        return true;
    }         
}