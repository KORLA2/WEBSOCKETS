import type { RequestHandler } from "express";
import { pool } from "../db/connect";
import { uploadToCloudinary } from "../helpers/UploadToCloudinary";
import { onlineUsers, presenceRooms } from "../src/types/OnlineUsers";

export const GetAllUsers:RequestHandler=async(req,res)=>{
try{
 const {rows}= await pool.query("select id , email, name,image, created_at,updated_at from users limit 10");
 
return  res.status(200).json({
    "users":rows
 })

}
catch(err){
    return res.status(401).json({
        message:"Not able to fetch the Users",
        error:err
    })
}

}
export const UpdateUserProfile:RequestHandler=async(req,res)=>{
try{
    if(!req.user){
    return res.status(401).json({
        message:"Unauthorized You are not logged in"
    })
}
   const{userId}=req.user;
  const {name}=req.body;
  let imageUrl:string|undefined;

if(req.file){
   const uploaded=await uploadToCloudinary(req.file) ;
  imageUrl=uploaded.secure_url;

}
const {rowCount, rows}= await pool.query(`update users set name=coalesce($1, name),image=coalesce($2, image),updated_at=now() where id=$3  RETURNING id, name, image, updated_at`,[name,imageUrl,userId])
if(!rowCount){
    return res.status(404).json({
        message:"User not found"
    })
}
return res.status(200).json({
    message:"Profile updated successfully",
    user:rows[0]
})


}
catch(err){
    console.log(err)
    return res.status(500).json({
        message:"Not able to update the profile",
        error:err
    })
}
}

export const GetAvailableMembers:RequestHandler=async(req,res)=>{
try{
    const {cid}=req.body??{};
    console.log("Getting Available", cid);
  if(!req.user){
    return res.status(401).json({
        message:"Unauthorized You are not logged in"
    })
}
let members;
    const {userId}=req.user;
       
           const {rowCount,rows}=  await pool.query(`select id from users`);
           members=rows;
           if(!rowCount){
            return res.status(403).json({
                 message:"No User  "
            })
        }
    

    const availableMembers = members?.filter(member => onlineUsers.has(member.id)).map(member => member.id);
        return res.status(200).json({
            availableMembers
        })

}
catch(err){
    console.log(err)
return res.status(400).json({
    messge:"Bad Request"
})
}

}


export const notifyPresenceChange=async(userId:string,online:boolean)=>{
try{
   console.log("Calling >>>>>>>")
    const {rows,rowCount}=await pool.query(`select distinct(cm2.uid)  from conversationmembers cm1 join conversationmembers cm2 on cm1.conversationid=cm2.conversationid where cm1.uid=$1`,[userId])
  if(!rowCount){
    console.log("No members found for userId:",userId)
    throw new Error("No members found for userId:"+userId);
  }

  const availableMembers=rows.filter(row=>onlineUsers.has(row.uid)).map(row=>row.uid);
  console.log("Available Members for userId:",userId,availableMembers);
  for(const mid of availableMembers){
    const sockets= onlineUsers.get(mid);
    if(!sockets) continue;
    console.log("Notifying presence change to memberId:",mid.uid,"Online:",online);
    for(const socket of sockets){
        if(socket.readyState===WebSocket.OPEN){
            socket.send(JSON.stringify({
                event:'presence_change',
                userId,
                online
            }))
        }
    }

}
}
catch(err){
 throw err;
}

}