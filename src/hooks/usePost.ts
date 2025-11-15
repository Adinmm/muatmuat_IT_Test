import { ProductSchema, type ProductShemaType } from "@/schemas/product.schema";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
export const useTambahProduct = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProductShemaType>({
    resolver: zodResolver(ProductSchema),
  });

  const onSubmit = (data: ProductShemaType) => {
    console.log(data);
  };

  return {
    register,
    handleSubmit,
    errors,
    onSubmit
  };
};
