import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { apiPrivate } from "../api/api";

  
  const fetchConversation=async(id:string | undefined,cursor:{createdAt?: string; id?: string})=>{
    const res=await apiPrivate.get(`/conversations/${id}/messages`,{
      params:{
        createdAt:cursor?.createdAt,
        id:cursor?.id
      }
    });
    return res.data;
  }
export const useMessages=(id)=>{


 return  useInfiniteQuery({
    queryKey:["messages",id],
    queryFn:({pageParam})=>fetchConversation(id,pageParam),
    initialPageParam:null,
    getNextPageParam:(lastPage)=>lastPage?.nextCursor??null,

  });

}