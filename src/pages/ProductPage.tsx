import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
} from "@/components/ui/select";
import type { Product } from "@/data/products";

import { Pencil, Trash, X } from "lucide-react";
import { useEffect, useState } from "react";

const ProductPage = () => {
  const [products, setproducts] = useState([
    {
      id: 1,
      nama: "Iphone 16",
      harga: 100000,
      stock: 1,
    },
    {
      id: 2,
      nama: "Mesin Air",
      harga: 200000,
      stock: 2,
    },
    {
      id: 3,
      nama: "Cas HP",
      harga: 300000,
      stock: 3,
    },
    {
      id: 4,
      nama: "Gelas",
      harga: 500000,
      stock: 4,
    },
  ]);
  const [dataFiltered, setDataFiltered] = useState<Product[]>([]);
  const [sortType, setSortType] = useState<string>("harga-naik");
  const [inputQuery, setInputQuery] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [openForm, setOpenForm] = useState<boolean>(false);
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [idProduct, setIdproduct] = useState<number | null>(null);
  const [dataById, setDataById] = useState({} as Product);

  const sortedProducts = [...products].sort((a, b) => {
    if (sortType === "harga-turun") {
      return a.harga - b.harga;
    }
    if (sortType === "harga-naik") {
      return b.harga - a.harga;
    }
    if (sortType === "stok-turun") {
      return a.stock - b.stock;
    }
    if (sortType === "stok-naik") {
      return b.stock - a.stock;
    }
  });

  const [formData, setForm] = useState({
    id: products.length + 1,
    nama: "",
    harga: 0,
    stock: 0,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAdd = () => {
    if (formData.nama === "" || formData.harga === 0 || formData.stock === 0) {
      alert("Semua field harus diisi");
      return;
    }
    setproducts([...products, formData]);
    setForm({
      id: products.length + 1,
      nama: "",
      harga: 0,
      stock: 0,
    });
    console.log(formData);
  };



  const handleDelete = (id: number) => {
    const dataDelete = products.filter((item) => item.id !== id);
    setproducts(dataDelete);
  };

  useEffect(() => {
    if (inputQuery === "") {
      setSearchQuery("");
    }
    if (searchQuery !== "") {
      const filtered = sortedProducts.filter((item) => {
        return item.nama.toLowerCase().includes(searchQuery.toLowerCase());
      });
      setDataFiltered(filtered);
    } else {
      setDataFiltered(sortedProducts);
    }

    if (isEdit) {
      const data = products.find((item) => {
        return item.id === idProduct;
      });
      setDataById(data || ({} as Product));
      console.log(dataById);
    }
  }, [sortType, inputQuery, searchQuery, isEdit, dataById, products]);

  return (
    <div className="p-5 relative">
      <div className="mb-5">
        <div className="flex justify-center items-center ">
          {openForm && (
            <div className="fixed p-5 inset-0 z-50 flex items-center justify-center w-full h-full bg-opacity-50">
              <Card className="p-5 relative">
                <div className="absolute top-0 right-0 p-1">
                  <div className="border p-1 rounded-full hover:bg-red-100 cursor-pointer">
                    <X
                      onClick={() => {
                        setOpenForm(false);
                        setIsEdit(false);
                      }}
                      className="hover:text-red-500"
                      size={16}
                    />
                  </div>
                </div>
                <CardTitle>
                  {isEdit ? " Edit Produk" : "Tambah Product"}
                </CardTitle>

                <div className="pb-3">
                  <label className="pb-1">Nama Product</label>
                  <Input
                    name="nama"
                    value={dataById.nama}
                    onChange={handleChange}
                    type="text"
                    placeholder="Nama Product"
                  />
                </div>
                <div className="pb-3">
                  <label className="pb-1">Harga</label>
                  <Input
                    value={dataById.harga}
                    name="harga"
                    onChange={handleChange}
                    type="number"
                    placeholder="Nama Product"
                  />
                </div>
                <div className="">
                  <label className="pb-1">Stock</label>
                  <Input
                    value={dataById.stock}
                    name="stock"
                    onChange={handleChange}
                    type="number"
                    placeholder="Nama Product"
                  />
                </div>
                <div className="w-full mt-3 flex justify-center items-center">
                  <Button
                    onClick={() => {
                      handleAdd();
                    }}
                    className=""
                  >
                    submit
                  </Button>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
      <h1 className="text-center font-bold text-2xl mb-5">Product Page</h1>
      <div className="w-full flex justify-between items-center p-5 sm: flex-wrap">
        <Button
          onClick={() => {
            setOpenForm(true);
            setIsEdit(false);
          }}
        >
          Tambah Product
        </Button>
        <div className="flex items-center gap-3">
          <Select onValueChange={(value) => setSortType(value)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Urut" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Urut</SelectLabel>
                <SelectItem value="stok-naik">Stok Naik</SelectItem>
                <SelectItem value="stok-turun">Stok Turun</SelectItem>
                <SelectItem value="harga-naik">Harga Naik</SelectItem>
                <SelectItem value="harga-turun">Harga Turun</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <div className="flex items-center gap-2">
            <Input
              onChange={(e) => {
                setInputQuery(e.target.value);
              }}
              type="text"
              placeholder="search"
            />
            <Button
              onClick={() => {
                setSearchQuery(inputQuery);
              }}
            >
              Search
            </Button>
          </div>
        </div>
      </div>
      <div className="w-full p-5">
        <div className="grid grid-cols-1 gap-3  md:grid-cols-2 lg:grid-cols-4">
          {dataFiltered?.map((item) => {
            return (
              <div>
                {products.length === 0 ? (
                  <div>Data Kosong</div>
                ) : (
                  <Card className="relative" key={item.id}>
                    <div className="absolute top-0 right-0 p-1">
                      <div className="flex items-center gap-1">
                        <div
                          onClick={() => {
                            setOpenForm(true);
                            setIsEdit(true);
                            setIdproduct(item.id);
                          }}
                          className="border p-1 rounded-full hover:bg-blue-100 cursor-pointer"
                        >
                          <Pencil className="hover:text-blue-500 " size={16} />
                        </div>
                        <AlertDialog>
                          <AlertDialogTrigger>
                            <div className="border p-1 rounded-full hover:bg-red-100 cursor-pointer">
                              <Trash className="hover:text-red-500" size={16} />
                            </div>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>
                                Apakah Anda yakin ?
                              </AlertDialogTitle>
                              <AlertDialogDescription>
                                Aksi ini akan menghapus data secara permanen.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleDelete(item.id)}
                              >
                                Continue
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </div>
                    <CardHeader>
                      <CardTitle> Nama Produk : {item.nama}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p> Harga Produk : {item.harga}</p>
                    </CardContent>
                    <CardFooter>
                      <p>Stok Produk : {item.stock}</p>
                    </CardFooter>
                  </Card>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
