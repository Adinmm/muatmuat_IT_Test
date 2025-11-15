import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useTambahProduct } from "@/hooks/usePost";
import type { ProductShemaType } from "@/schemas/product.schema";

const TambahProduct = () => {
  const { register, handleSubmit, errors, onSubmit } = useTambahProduct();
  const handleFormSubmit = (data: ProductShemaType) => {
    onSubmit(data);
  };
  return (
    <div className="flex justify-center items-center h-screen">
      <Card className="p-5">
        <CardTitle>Tambah Product</CardTitle>

        <form onSubmit={handleSubmit(handleFormSubmit)}>
          <div className="pb-3">
            <label className="pb-1">Nama Product</label>
            <Input
              {...register("nama")}
              type="text"
              placeholder="Nama Product"
            />
            {errors.nama && (
              <p className="text-red-500 mt-1 text-sm">{errors.nama.message}</p>
            )}
          </div>
          <div className="pb-3">
            <label className="pb-1">Harga</label>
            <Input
              {...register("harga")}
              type="number"
              placeholder="Nama Product"
            />
             {errors.harga && (
              <p className="text-red-500 mt-1 text-sm">{errors.harga.message}</p>
            )}
          </div>
          <div className="">
            <label className="pb-1">Stock</label>
            <Input
              {...register("stok")}
              type="number"
              placeholder="Nama Product"
            />
             {errors.stok && (
              <p className="text-red-500 mt-1 text-sm">{errors.stok.message}</p>
            )}
          </div>
          <div className="w-full mt-3 flex justify-center items-center">
            <Button className="">submit</Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default TambahProduct;
