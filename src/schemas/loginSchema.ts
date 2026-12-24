import { z } from "zod";

export const loginSchema = z.object({
  usuario: z.string().trim().min(1, "Ingresa tu usuario."),
  contrasena: z.string().min(1, "Ingresa tu contraseña."),
});

export type LoginValues = z.infer<typeof loginSchema>;
