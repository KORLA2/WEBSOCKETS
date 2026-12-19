import { useQuery } from "@tanstack/react-query";
import { apiPrivate } from "../api/api";

const fetchConversationById=async(id:string | undefined)=>{
    const res=await apiPrivate.get(`/conversations/${id}`);
    return res.data;
}

export const useConvById=(id:string | undefined)=>{
    return useQuery({
        queryKey:["conversation",id],
        queryFn:()=>fetchConversationById(id),
       enabled:!!id,

    }
    )
}