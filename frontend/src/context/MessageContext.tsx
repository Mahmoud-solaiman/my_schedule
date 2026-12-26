import { createContext, useState, type ReactNode } from "react";
import type { MessageContextType, MessageDataType } from "../types/types";

export const MessageContext = createContext<MessageContextType | undefined>(undefined);

export function MessageProvider({ children }: {children: ReactNode}) {
  const [ messageData, setMessageData ] = useState<MessageDataType>({
    message: '',
    isMessage: false,
    isError: false
  });

  return (
    <MessageContext value={{ messageData, setMessageData }}>
      { children }
    </MessageContext>
  );
}