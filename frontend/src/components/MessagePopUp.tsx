import { useEffect } from "react";
import './MessagePopUp.scss';
import { useMessage } from "../hooks/MessageHook";

export default function MessagePopUp() {
  const { messageData, setMessageData } = useMessage();
  const delay = 2000;

  useEffect(() => {
    setTimeout(() => {
      setMessageData((prev) => ({ ...prev, isMessage: false }));
    }, delay);
  }, []);

  return (
    <div className="message-container">
      <div className={`${ messageData.isError ? 'error' : 'message' }`}>
        <p>{ messageData.message }</p>
      </div>
    </div>
  );
}