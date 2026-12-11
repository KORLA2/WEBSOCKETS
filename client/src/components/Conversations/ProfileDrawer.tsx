import React, { useState } from 'react'
import { MdClose, MdDelete } from 'react-icons/md';
import Avatar from '../Avatar';
import { RiDeleteBin5Fill } from "react-icons/ri";
import { boolean } from 'zod';
import type { ConversationListItem } from '../../types/Conversation';
import type { User } from '../../types/User';
import { useSelector } from 'react-redux';
import type { RootState } from '../../../store/store';
import GroupAvatar from './GroupAvatar';
import { useCurrentConversation } from '../../helpers/contexts/CurrentConversationContext';
import { useGetMe } from '../../hooks/useGetMe';
import { useAvailable } from '../../hooks/useAvailable';
type  ProfileDrawerProps={
   setDelete:React.Dispatch<React.SetStateAction<boolean>>,
   setIsOpen:React.Dispatch<React.SetStateAction<boolean>>
}

const ProfileDrawer = ({setIsOpen,setDelete,setAddMembers,slicedFriends,membersWithMe}:ProfileDrawerProps) => {
const {currentConversation}=useCurrentConversation();
// const {members,groupimage,isgroup,title,updatedAt,id}=currentConversation??{};
const{conversation:{title,members,image:groupimage,isgroup,conversationid:id,createdAt}}=currentConversation??{};
const {data:available}=useAvailable(id);
const availableMembers:string[]=available?.availableMembers;
const Status=members&&availableMembers?.includes(members[0].id);
console.log("Iam Called")
if(!members?.length) return; 
  return (
    <div className="sm:w-sm max-sm:w-screen flex flex-col flex-1 min-h-0">
        <div className="cursor-pointer px-3 py-5 flex justify-end" onClick={()=>{setIsOpen((prev)=>!prev);setDelete(false)}}>
        <MdClose size={32} />
        </div>
      <div className="flex flex-col gap-4 items-center">
        {isgroup?(!groupimage?<GroupAvatar slicedFriends={slicedFriends} />:<Avatar  image={groupimage}/>):<Avatar Status={Status} image={members[0].image}/>}
        <div className="text-center pointer-events-none">
        <p className="font-medium text-xl">{title}</p>
       {!isgroup?<p className="text-gray-700"> {Status?'Online':'Offline'}</p>:
       <p>{membersWithMe?.length} members</p>
       }
        </div>
        <div className="flex  flex-col items-center">

        <div onClick={()=>{setDelete(true);setIsOpen(false)}} className="cursor-pointer hover:bg-red-700/30 p-3 rounded-full">
        <RiDeleteBin5Fill size={22}/>
        </div>
       <p className="text-xl text-gray-700 pointer-events-none">Delete Chat</p>
        </div>
        <div className="p-2 w-full">
       <div className="border border-red-700/70 w-full "/>
        </div>
      </div>
        <div className="px-3 py-5 space-y-3 flex flex-col flex-1 min-h-0">
          { !isgroup?<> 
            <div className="flex gap-2 max-sm:flex-col">
                <p className="text-xl text-neutral-700">Email:</p>
                <p className="text-xl max-sm:text-sm text-neutral-900  wrap-break-word">{members[0]?.email}</p>
            </div>
            <div className="flex  gap-2 max-sm:flex-col">
                <p className="text-xl text-neutral-700">Joined On:</p>
                <p className="text-xl max-sm:text-sm text-neutral-900">{
                createdAt ? new Date(createdAt).toLocaleDateString("en-US",{
                        month:'short',
                        day:'numeric',
                        year:'numeric'
                    }
                )
              : 'N/A'}</p>
            </div>
            </>:
           <div className=" flex flex-col flex-1 min-h-0 gap-2 ">
              <p className="bg-green-600  px-4 py-2 text-center rounded-lg cursor-pointer hover:bg-green-700 transition shrink-0" onClick={()=>{setAddMembers();setIsOpen(false)}}>Add Members</p>
                <p className=" bg-gray-300 shrink-0"> Group Members:</p>
                <div className= "flex-1 min-h-0 overflow-y-auto custom-scrollbar ">
              {
               membersWithMe?.map((member)=> 
                  <div className="flex  gap-2 p-3 items-center">
                  <Avatar Status={-1} image={member.image}/>
                  <p className="text-2xl">{member.isMe?"You": member.name}</p>
                </div>
                )
                
              }
             
              </div>
           </div>
}
        </div> 
      
    </div>
  )
}

export default ProfileDrawer