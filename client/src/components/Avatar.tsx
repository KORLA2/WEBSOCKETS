import React from 'react'
import { BiMagnet } from 'react-icons/bi';
import { IoCloseCircleOutline, IoCloseCircleSharp } from 'react-icons/io5';
import { MdEventAvailable } from 'react-icons/md';
import { RiBlurOffLine } from 'react-icons/ri';
import { TiTick } from 'react-icons/ti';

const Avatar = ({image,className,Status}:{image?:string|null,className?:string}) => {
    const classes= className||"w-9 h-9  md:w-11 md:h-11"
  return (
    <div className={`relative cursor-pointer overflow-hidden ${classes}`}>
           <img src={image||`/images/placeholder.png`} className=" w-full rounded-full  h-full object-cover"/>
           {Status!==-1&&<div className={`absolute  top-0  right-0 h-3 w-3  `}>
               {Status?<TiTick className="text-white h-full w-full rounded-full bg-green-600  "/>:<IoCloseCircleSharp  className="w-full  h-full rounded-full bg-black text-white ring-1 ring-inset ring-black "/>}
            </div>
            }
        </div>
  )
}

export default Avatar