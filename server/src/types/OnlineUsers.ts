import WebSocket from "ws"
export const onlineUsers=new Map<string,Set<WebSocket>>();
export const presenceRooms= new Map<string,Set<WebSocket>>();