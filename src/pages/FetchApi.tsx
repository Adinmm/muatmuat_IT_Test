import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useFetchApi, useFetchApiById } from "@/hooks/useGet";
import { useEffect, useState } from "react";

const FetchApi = () => {
  const [searchQuary, setSearchQuery] = useState<string>("");
  const [inputQuery, setInputQuery] = useState<string>("");
  const { data, isLoading } = useFetchApi();
  const { data: dataDetail, isError } = useFetchApiById(searchQuary);

  useEffect(() => {
    if (inputQuery === "") {
      setSearchQuery("");
    }
    console.log(dataDetail);
  }, [inputQuery, searchQuary, dataDetail]);
  return (
    <div>
      <div className="p-5">
        {isLoading ? (
          <div>Loading...</div>
        ) : (
          <Card>
            <Table>
              <TableCaption>A list of your recent invoices.</TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[100px]">Name</TableHead>
                  <TableHead>Url</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data?.map((item, index) => {
                  return (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell>{item.url}</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </Card>
        )}
        <div className="mt-1">
          <label>Search Detail</label>
          <div className="flex gap-3">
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
        {isError ? (
          <div className="text-red-500 mt-3">Data not found</div>
        ) : (
          <div className="mt-5">
            <Card>
              <Table>
                <TableCaption>A list of your recent invoices.</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[100px]">Name</TableHead>
                    <TableHead>Lenguage</TableHead>
                    <TableHead>Url</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {dataDetail?.map((item, index) => {
                    return (
                      <TableRow key={index}>
                        <TableCell className="font-medium">
                          {item.effect}
                        </TableCell>
                        <TableCell>{item.language?.name}</TableCell>
                        <TableCell>{item.language?.url}</TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default FetchApi;
