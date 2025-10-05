import { Customer } from "./customer";
import { DataAccessLayer } from "./data-access-layer";
import { EmailService } from "./email-service";
import { Validator } from "./validator";

/**
 * Orquesta el flujo de registro de un cliente: validación, almacenamiento y notificación.
 */
export class CustomerRegistration {
    /**
     * Realiza el registro completo de un cliente.
     * 1) Valida el cliente.
     * 2) Guarda el cliente en la capa de datos.
     * 3) Envía un correo de registro.
     * @param customer Cliente a registrar.
     * @returns True si el proceso se ejecutó correctamente.
     */
    public RegisterCustomer(customer: Customer): boolean
    {
        //Step1: Validate the Customer
        const validator = new Validator();
        validator.ValidateCustomer(customer);
        //Step1: Save the Customer Object into the database
        const customerDataAccessLayer = new DataAccessLayer();
        customerDataAccessLayer.SaveCustomer(customer);
        //Step3: Send the Registration Email to the Customer
        const email = new EmailService();
        email.SendRegistrationEmail(customer);
        return true;
    }    
}
