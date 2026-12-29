import { createContext, useState } from "react";
import type { ModalContextType } from "../types/types";

export const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [ isModal, setIsModal ] = useState<boolean>(false);

  return (
    <ModalContext value={{ isModal, setIsModal }}>
      { children }
    </ModalContext>
  );
}