import { useQuery } from "@tanstack/react-query";
import { apiPrivate } from "../api/api";

export const useAvailable=()=>{

 const fetchAvailableMembers=async()=>{
  const res= await apiPrivate.get(`/users/available`);
  return res.data;
}

return useQuery({queryKey:["available"],queryFn:()=>fetchAvailableMembers()})

}