import React, { useRef, useState } from 'react'
import { useUsers } from '../../hooks/useUsers';
import { CgClose } from 'react-icons/cg';
import Avatar from '../Avatar';
import { timeoutManager, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { apiPrivate } from '../../api/api';
import { useCurrentConversation } from '../../helpers/contexts/CurrentConversationContext';
type AllMembersType={
  close:()=>void,
  membersWithMe:{
    id:string,
    isMe:boolean
  }[]
}

const AllMembers = ({close,membersWithMe}:AllMembersType) => {

  const  {data:users=[],isLoading,isError}=useUsers();
const ExistingConvMemberIds=membersWithMe?.map(member=>member.id)
console.log(ExistingConvMemberIds,membersWithMe);
const {currentConversation}=useCurrentConversation();
const{id:cid}=currentConversation??{};
const [value,setValue]=useState<string>();
const timeOut=useRef<ReturnType<typeof setTimeout>|null>(null);
const {register,handleSubmit}=useForm();

const handleChange=(e)=>{

if(timeOut.current)
clearTimeout(timeOut.current);

timeOut.current=setTimeout(()=>{
  setValue(e.target.value)
  
},200)

}
const queryClient=useQueryClient();
const mutation=useMutation({
  mutationFn:async(members)=>{
     const res= await  apiPrivate.post('/conversations/editgroup',{
      members,
      cid
     }) ;
     return res.data;
  },
  onSuccess:(data)=>{
   queryClient.invalidateQueries({queryKey:['conv']})
  },
  onError:()=>{}

})
const OnSubmit=(data)=>{
mutation.mutate(data.members)

}


  return (
    <div className="">


      <div className="flex sticky top-0 bg-white  justify-between gap-3  items-center">
      <p className="text-lg ">Add Members To your Group</p>
      <button className="cursor-pointer" onClick={()=>close()}>
        <CgClose size={30}/>
      </button>
      </div>
      <form onSubmit={handleSubmit(OnSubmit)}>
      <div className="pt-5 px-3 ">
        <input  placeholder="Add Member to Your Group...." onChange={(e)=>handleChange(e)} className="rounded-lg outline-none mb-3 ring-blue-700 ring-2 w-full px-3 py-2 "/>

      <div className="overflow-auto scroll-smooth h-70 w-full custom-scrollbar  flex flex-col">

     {
       users?.map((user)=>(
         
        (!value|| user.name.toLowerCase().includes(value.toLowerCase())) &&
         <label key={user.id} className="flex gap-10 max-sm:gap-5  hover:bg-gray-100 rounded-xl px-6 mr-3  py-2 items-center cursor-pointer">
          <input {...register('members')} value={user.id} type="checkbox" defaultChecked={ExistingConvMemberIds?.includes(user.id)} disabled={ExistingConvMemberIds?.includes(user.id)} className=" w-5 h-5 accent-rose-600" />
          <Avatar className="w-8 h-8" Status={-1} image={user.image}/>
          <p className="text-lg max-sm:text-sm whitespace-nowrap ">{user.name}</p>

          </label>
        ))

         
      }
      </div>
      <button type='submit' className=" cursor-pointer  m-3 w-full flex justify-end"><p className="bg-red-600 p-3 rounded-lg">
        
        {!mutation.isPending? 'Add Members':'Loading...'}
        </p></button >
      </div>
      </form>
       </div>
  )
}

export default AllMembers