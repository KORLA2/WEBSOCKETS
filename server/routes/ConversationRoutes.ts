
import Router from "express";
import { getConversationById,getConversationMessagesById ,EditConversation,getAllMyConversations,DeleteConversationById, createConversation, createDirectConversation, ConversationSeen} from "../controllers/ConversationController"
import { ProtectRoute } from "../middleware/ProtectRoute";
export const ConversationRouter=Router();
ConversationRouter.get("/getall",ProtectRoute,getAllMyConversations);
ConversationRouter.post("/creategroup",ProtectRoute,createConversation);
ConversationRouter.post("/editgroup",ProtectRoute,EditConversation);
ConversationRouter.get("/:id/messages",ProtectRoute,getConversationMessagesById);
ConversationRouter.get("/:id",ProtectRoute,getConversationById);
ConversationRouter.post("/direct",ProtectRoute,createDirectConversation)
ConversationRouter.delete("/delete/:id",ProtectRoute,DeleteConversationById);
ConversationRouter.patch("/seen",ProtectRoute,ConversationSeen);


