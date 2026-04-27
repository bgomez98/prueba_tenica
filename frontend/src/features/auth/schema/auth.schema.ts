import { z } from 'zod';

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'El email es requerido'),
  password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres'),
});

export const registerSchema = z
  .object({
    name: z.string().min(1, 'El nombre es requerido'),
    lastname: z.string().min(1, 'El apellido es requerido'),
    email: z
      .string()
      .min(1, 'El email es requerido'),
    address: z.string().min(1, 'La dirección es requerida'),
    birthdate: z.string().min(1, 'La fecha de nacimiento es requerida'),
    phone: z.string().min(1, 'El teléfono es requerido'),
    password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres'),
    confirmPassword: z.string().min(8, 'La confirmación de contraseña debe tener al menos 8 caracteres'),
  }).refine((data) => data.password === data.confirmPassword, {
    message: 'Las contraseñas no coinciden',
    path: ['confirmPassword'],
  });

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;