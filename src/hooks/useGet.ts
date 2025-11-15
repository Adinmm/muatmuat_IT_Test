import { axiosInstance } from "@/lib/axiosInstance";
import type { dataById } from "@/lib/types";
import { useQuery } from "@tanstack/react-query";

type Ability = {
  name: string;
  url: string;
};
const fetchApi = async () => {
  const response = await axiosInstance.get(`/v2/ability`, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return response.data.results;
};

export const useFetchApi = () => {
  const { data, isLoading } = useQuery<Ability[]>({
    queryKey: ["fetch-api"],
    queryFn: fetchApi,
  });

  return {
    data,
    isLoading,
  };
};
const fetchApiById = async (detail: string) => {
  const response = await axiosInstance.get(`/v2/ability/${detail}`, {
    headers: {
      "Content-Type": "application/json",
    },
  });
  return response.data.effect_entries;
};

export const useFetchApiById = (detail: string) => {
  const { data, isLoading, isError } = useQuery<dataById[]>({
    queryKey: ["fetch-detail-api", detail],
    queryFn: () => fetchApiById(detail),
  });

  return {
    data,
    isLoading,
    isError
  };
};
