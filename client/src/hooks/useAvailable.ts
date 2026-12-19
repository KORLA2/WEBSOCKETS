import { useQuery } from "@tanstack/react-query";
import { apiPrivate } from "../api/api";

export const useAvailable=()=>{

 const fetchAvailableMembers=async()=>{
  const res= await apiPrivate.get(`/users/available`);
  console.log("Available Members from API:",res.data);
  return res.data;
}

return useQuery({queryKey:["available"],
  queryFn:()=>fetchAvailableMembers(),
  staleTime:0,
  refetchOnMount:"always"
})

}