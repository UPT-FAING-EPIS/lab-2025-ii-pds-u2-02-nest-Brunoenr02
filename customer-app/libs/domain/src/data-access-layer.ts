import { Customer } from "./customer";

/**
 * Capa de acceso a datos simulada en memoria para almacenar clientes.
 * En un escenario real esto se conectaría a una base de datos.
 */
export class DataAccessLayer {
    /** Lista en memoria de clientes guardados. */
    public Customers: Array<Customer>;

    constructor() {
        this.Customers = [];
    }

    /**
     * Guarda un cliente en la lista en memoria.
     * @param customer El cliente a guardar.
     * @returns True si la operación fue exitosa.
     */
    public SaveCustomer(customer: Customer): boolean
    {
        this.Customers.push(customer);
        return true;
    }           
}