import { useContext } from "react";
import { MessageContext } from "../context/MessageContext";

export function useMessage() {
  const context = useContext(MessageContext);

  if (context === undefined) throw new Error('useMessage be used within a MessageProvider');

  return context;
}