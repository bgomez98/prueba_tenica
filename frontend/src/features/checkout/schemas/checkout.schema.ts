import { z } from 'zod';

export const checkoutSchema = z.object({});

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;