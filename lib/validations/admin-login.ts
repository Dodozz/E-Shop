import { z } from "zod";

export const adminLoginSchema = z.object({
  email: z.string().email("Escribe un correo valido."),
  password: z.string().min(6, "La contrasena debe tener al menos 6 caracteres."),
});

export type AdminLoginFormValues = z.infer<typeof adminLoginSchema>;
