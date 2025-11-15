import { z } from "zod";

export const ProductSchema = z.object({
  nama: z.string().min(1, "Nama harus memiliki minimal 1 karakter"),
  harga: z.string().min(1, "harga harus memiliki minimal 1 karakter"),
  stok: z.string().min(1, "stok harus memiliki minimal 1 karakter"),
});

export type ProductShemaType = z.infer<typeof ProductSchema>;
