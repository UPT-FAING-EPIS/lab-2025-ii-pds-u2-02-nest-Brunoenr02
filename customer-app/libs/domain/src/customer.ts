/**
 * Representa un cliente del sistema con los datos básicos necesarios para el registro.
 */
export class Customer {
    /** Nombre completo del cliente. */
    public Name: string;
    /** Correo electrónico del cliente. */
    public Email: string;
    /** Número de teléfono móvil del cliente. */
    public MobileNumber: string;
    /** Dirección postal del cliente. */
    public Address: string;
    /** Contraseña del cliente (almacenamiento sólo a modo de ejemplo). */
    public Password: string;

    /**
     * Crea una nueva instancia de `Customer` inicializada con los valores proporcionados.
     * @param name Nombre completo.
     * @param email Correo electrónico.
     * @param mobileNumber Teléfono móvil.
     * @param address Dirección postal.
     * @param password Contraseña.
     * @returns Una instancia de `Customer`.
     */
    public static Create(name: string, email: string, mobileNumber: string, address: string, password: string): Customer
    {
        const c = new Customer();
        c.Name = name;
        c.Email = email; 
        c.MobileNumber = mobileNumber; 
        c.Address = address; 
        c.Password = password;
        return c;
    }
}