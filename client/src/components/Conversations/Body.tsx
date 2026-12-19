import React, { useEffect, useLayoutEffect, useRef } from 'react'
import EmptyState from '../Users/EmptyState';
import type { Message } from '../../types/Message';
import MessageBox from './MessageBox';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiPrivate } from '../../api/api';
import useConversation from '../../hooks/useConversation';
import axios from 'axios';
import { useCurrentConversation } from '../../helpers/contexts/CurrentConversationContext';
import { useMessages } from '../../hooks/useMessages';
import { useNavigate } from 'react-router-dom';
type ConversationProps={
  conversation:(Message&{
    sendername: string,
    seenby: string[]
  })[]
}

const Body = ({id}:{id:string}) => {

 const {conversationId}=useConversation();
 const bottomRef=useRef<HTMLDivElement>(null);
 const {currentConversation}=useCurrentConversation();
 const chatContainerRef=useRef<HTMLDivElement>(null);
 const previousScrollRef = useRef<{
  height: number;
  top: number;
} | null>(null);
 const {messages,readStates,conversation:{isgroup},fetchNextPage,hasNextPage,isFetchingNextPage}=currentConversation??{};
 console.log(messages,readStates)
const seenMsgId=messages?.findLast(message=>message.isMine)?.id
 const lastMsgRef = useRef(null);
 const mutation= useMutation({mutationFn:async()=>{
    const res= await apiPrivate.patch(`/conversations/seen/`,{ 
      cid:conversationId
    });
    return res.data;
  },
  onSuccess:(data)=>{

    
  },
  onError:(err)=>{
    if(axios.isAxiosError(err))
  console.log(err.response?.data,"Failed Insertign")

  }

})


useLayoutEffect(() => {
  const previous = previousScrollRef.current;
  const container = chatContainerRef.current;

  if (!previous || !container || isFetchingNextPage) {
    return;
  }

  container.scrollTop =
    previous.top +
    (container.scrollHeight - previous.height);

  previousScrollRef.current = null;

}, [messages, isFetchingNextPage]);

useEffect(()=>{

  if(!conversationId|| messages.length==0) return ;

  const lastMessage=messages.at(-1);
  if(!lastMessage) return;

  const lastMsgId = lastMsgRef.current;
  // Only scroll when number of messages increased
  if (lastMsgId!== lastMessage.id) {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }

  lastMsgRef.current = lastMessage.id;

  if(lastMsgId!== lastMessage.id && !lastMessage.isMine)
  mutation.mutate();
},[conversationId,messages?.length])

  if(messages?.length==0)
  return (
  <div className="flex-1">
    <EmptyState message="Dont Feel Shy‼️ Chat No Problem 😉"/>
  </div>
  )
 const handleScroll=(e:React.UIEvent<HTMLDivElement, UIEvent>)=>{
  const container=e.currentTarget;
  if(container.scrollTop<100&&hasNextPage&&!isFetchingNextPage){

    previousScrollRef.current = {
      height: container.scrollHeight,
      top: container.scrollTop
    };

    fetchNextPage();
  }
 }

  return (
    <div onScroll={handleScroll}   ref={chatContainerRef} className="h-full overflow-y-auto  custom-scrollbar-1 custom-scrollbar px-6 relative flex-1  ">
      {
        isFetchingNextPage&&(
            <div className="  flex justify-center items-center py-2">
              <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          )
      }
      {
        messages?.map((message,i)=>(
          <MessageBox key={message.id} readStates={readStates} isgroup={isgroup} showSeen={seenMsgId==message.id} message={message}/>
        ))
      } 
      <div ref={bottomRef} className="pt-2"/>
    </div>
  )
}

export default Body
