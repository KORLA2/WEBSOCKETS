import { useQuery } from "@tanstack/react-query";
import { apiPrivate } from "../api/api";

export const useAvailable=(conversationId?:string)=>{

 const fetchAvailableMembers=async()=>{
  const res= await apiPrivate.get(`/users/available`,{
    data:{
      cid:conversationId
    }
  });
  return res.data;
}

return useQuery({queryKey:["available",conversationId],queryFn:()=>fetchAvailableMembers()})

}