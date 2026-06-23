import { z } from "zod";

export const checkoutSchema = z.object({
  name: z.string().min(2, "Escribe el nombre del cliente."),
  email: z.string().email("Escribe un correo valido."),
  phone: z.string().min(8, "Escribe un telefono valido."),
  address: z.string().min(8, "Escribe una direccion o referencia."),
  deliveryMethod: z.enum(["local_delivery", "store_pickup"]),
  paymentMethod: z.enum(["simulated_card", "cash_on_delivery"]),
  notes: z.string().max(240, "Usa maximo 240 caracteres.").optional(),
});

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;
