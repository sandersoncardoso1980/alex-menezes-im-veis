import { z } from 'zod';
export const propertySchema = z.object({
 title:z.string().trim().min(3).max(160), property_type:z.enum(['Apartamento','Casa','Cobertura']), purpose:z.enum(['Venda','Aluguel']), price:z.number().nonnegative(), city:z.string().trim().min(2).max(120), neighborhood:z.string().trim().min(2).max(120), address:z.string().trim().min(3).max(300), area:z.number().positive(), bedrooms:z.number().int().nonnegative(), bathrooms:z.number().int().nonnegative(), parking:z.number().int().nonnegative(), description:z.string().max(6000), images:z.array(z.string().max(500)).max(20), published:z.boolean(), featured:z.boolean(), is_demo:z.boolean(),
});
export type PropertyInput=z.infer<typeof propertySchema>;
