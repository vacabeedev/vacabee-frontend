import "../styles/components/_chat.scss";
import "../styles/_button.scss";
import Image from "next/image";
import Link from "next/link";
import waIcon from "../public/images/share-whatsapp.png";
import saveIcon from "../public/images/save-icon.png";
import twIcon from "../public/images/share-twitter.png";
import chatBotIcon from "../public/images/chat-icon-face.png";
import sendIcon from "../public/images/send-message-icon.png";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  IUserPreferencesContext,
  useUserPreferencesContext,
} from "@/util/mrbeeContext";
//TODO: change to mrbeeAI
import { chatWithBee } from "@/util/mrbeeAI";
// import { chatWithBee } from '@/util/mrbeeAI-on-front'
import { setUserPreferencesBackend } from "@/util/mrbeeHelpers";
import Head from "next/head";
import { useRouter } from "next/navigation";

export const Chat = (objectIn: any) => {
  const data = objectIn.data; //TODO:

  const router = useRouter();

  const [messages, setMessages] = useState<any[]>([]);
  const messagesEndRef =
    useRef<HTMLDivElement | null>() as React.MutableRefObject<HTMLInputElement>;
  const textInput =
    useRef<HTMLDivElement>() as React.MutableRefObject<HTMLInputElement>;

  useEffect(() => {
    // messagesEndRef?.current?.scrollIntoView({ behavior: "smooth" });
    messagesEndRef?.current?.scrollIntoView();
    textInput.current?.focus();
  }, [messages]);

  const [input, setInput] = useState("");
  const handleSetInput = (event: any) => {
    setInput(event.target.value);
  };
  const [loading, setLoading] = useState(false);
  const { userPreferences, setUserPreferences } =
    useUserPreferencesContext() as IUserPreferencesContext;
  const [travelerString, setTravelerString] = useState("");

  const getMessageTime = (inDate: any) => {
    const tmpDate = new Date();
    if (tmpDate.getTime() - 15000 < inDate.getTime()) {
      return `now`;
    }
    const displayMinutes = Math.round(
      (tmpDate.getTime() - inDate.getTime() + 30000) / 60000
    );
    return `${displayMinutes} minute${displayMinutes > 1 ? "s" : ""} ago`;
  };

  const submitFunction = async (e?: any) => {
    if (e) {
      e.preventDefault();
    }

    if (!input || input.trim() === "") {
      return;
    }

    try {
      setSubmitEnabled(false);

      setLoading(true);

      const travelerMessage = {
        role: "traveler",
        content: input,
        time: new Date(),
      };

      const updatedMessages = [...messages, travelerMessage];
      setMessages(updatedMessages);
      setInput("");

      const newStringMain =
        travelerString + `\n Traveler:\n${travelerMessage.content}`;
      setTravelerString(newStringMain);

      const responseTmp = await chatWithBee(userPreferences, newStringMain);
      if(!responseTmp || !responseTmp.validToken){
        router.push('/sign-in');
        return;
      }
      const response = responseTmp.messageContent;

      const cleanedResponse = response?.replace(/\\n/g, "");

      //console.log(cleanedResponse);

      const responseObj = JSON.parse(cleanedResponse ? cleanedResponse : "");

      //console.log(responseObj);

      if (responseObj.action === "respond_to_traveller") {
        const assistantMessage = {
          role: "assistant",
          content: responseObj.action_content.replace(/\\"/g, '"'),
          time: new Date(),
        };
        const newString =
          travelerString +
          `\n MrBee:\n${responseObj.action_content.replace(/\\"/g, '"')}`;
        setTravelerString(newString);

        const updatedMessages2 = [...updatedMessages, assistantMessage];
        setMessages(updatedMessages2);
      } else if (responseObj.action === "update_preferences") {
        //console.log(responseObj);

        try {
          setUserPreferences(responseObj.action_content);
          await setUserPreferencesBackend(
            JSON.stringify(responseObj.action_content)
          );
        } catch (error2: any) {
          console.log(error2);
        }

        const systemMessage = `IMPORTANT: Assistant already updated preferences. We need a response to the traveler now from MrBee.`;
        const newSystemString = newStringMain + `\n SYSTEM:\n${systemMessage}`;
        //setTravelerString(newSystemString);

        const response2Tmp = await chatWithBee(userPreferences, newSystemString);
        if(!response2Tmp || !response2Tmp.validToken){
          router.push('/sign-in');
          return;
        }
        const response2 = response2Tmp.messageContent;
        const cleanedResponse2 = response2?.replace(/\\n/g, "");
        const responseObj2 = JSON.parse(
          cleanedResponse2 ? cleanedResponse2 : ""
        );

        const assistantMessage2 = {
          role: "assistant",
          content: responseObj2.action_content.replace(/\\"/g, '"'),
          time: new Date(),
        };

        const newString2 =
          travelerString +
          `\n MrBee:\n${responseObj2.action_content.replace(/\\"/g, '"')}`;
        setTravelerString(newString2);

        const updatedMessages2 = [...updatedMessages, assistantMessage2];
        setMessages(updatedMessages2);
      } else {
        //console.log(responseObj);
      }

      setLoading(false);
      setSubmitEnabled(true);

      // console.log(messages);
    } catch (err: any) {
      if (err.response?.data?.errors) {
        //setOutput(err.response?.data?.errors[0]);
      } else {
        //setOutput("Unknown error occured.");
      }
      console.log(err);
      setLoading(false);
      setSubmitEnabled(true);
    }
  };

  const [submitEnabled, setSubmitEnabled] = useState(true);

  useEffect(() => {
    setMessages([
      {
        role: "system",
        content:
          "The assistant should generate a travel itinerary for the given location. The itinerary should include suggestions for attractions, restaurants, hotels, and experiences. The assistant should direct users to find hotels at Vacabee.com and should not suggest other websites.",
      },
    ]);
  }, []);

  return (
    <>
      <div className="chat">
        <div className="chat-header flex justify-between">
          <div className="chat--headerLeft">
            <p>Travel Chat</p>
            <h1>Talk to Mr.Bee and find out anything about travel</h1>
          </div>
          {/* <div className="chat--headerRight justify-center items-center ">
            <p>Share your chat</p>
            <div className="chat--headerIcons  flex flex-row justify-center mx-auto">
              <Link href={"#"}>
                <Image
                  className="mx-auto p-2 hover:scale-105"
                  src={saveIcon}
                  width={50}
                  height={50}
                  alt="Save Icon"
                />
              </Link>
              <Link href={"/"}>
                <Image
                  className="mx-auto p-2"
                  src={waIcon}
                  width={50}
                  height={50}
                  alt="Share whatsapp"
                />
              </Link>
              <Link href={"/"}>
                <Image
                  className="mx-auto p-2"
                  src={twIcon}
                  width={50}
                  height={50}
                  alt="Share Twitter"
                />
              </Link> 
            </div>
          </div>*/}
        </div>

        <div className="chat-contentBox flex flex-col flex-grow w-full  overflow-hidden">
          <div className="chat-content flex flex-col flex-grow h-0 p-4 overflow-auto ">
            <div className="chat--outMessage flex w-full mt-2 space-x-3">
              <div>
                <div className="chat--firstMessage  p-4">
                  <h1 className="text-sm">Hello fellow traveler!</h1>
                  <p className="text-sm text-white italic">
                    What is on your mind?
                  </p>
                </div>
                {/* <span className="text-xs text-gray-500 leading-none">2 min ago</span> */}
              </div>
            </div>
            {messages && messages.length > 1
              ? messages.map((message, index) =>
                  message.role === "assistant" ? (
                    <div
                      key={index}
                      className="chat--outMessage flex w-full mt-2 space-x-3"
                    >
                      <div>
                        <div className="chat--firstMessage  p-4">
                          <p className="text-sm text-white ">
                            {message.content}
                          </p>
                        </div>
                        <span className="text-xs text-gray-500 leading-none">
                          {getMessageTime(message.time)}
                        </span>
                      </div>
                    </div>
                  ) : message.role === "traveler" ? (
                    <div
                      key={index}
                      className="chat--inMessage flex w-full mt-2 space-x-3 max-w-xs ml-auto justify-end"
                    >
                      <div>
                        <div className="chat--userMessage  p-4 ">
                          <p className="text-sm">{message.content}</p>
                        </div>
                        <span className="text-xs text-gray-500 leading-none">
                          {getMessageTime(message.time)}
                        </span>
                      </div>
                    </div>
                  ) : null
                )
              : null}
            {loading ? (
              <div className="chat--outMessage flex w-full mt-2 space-x-3">
                <div className="flex-shrink-0 mt-2 rounded-full">
                  <Image
                    src={chatBotIcon}
                    width={45}
                    height={45}
                    alt="MrBee Bot Icon"
                  />
                </div>
                <div>
                  <div className="chat--typingMessage justify-center  p-4 rounded-r-xl rounded-tl-xl">
                    <div className="chat--typing ">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                  <span className="text-xs text-gray-500 leading-none">
                    typing
                  </span>
                </div>
              </div>
            ) : null}
            <div ref={messagesEndRef} />
          </div>

          <form>
            <div className="chat--action  flex   p-4">
              {/* <input className="chat--input basis-11/12 mr-4 items-center px-3 text-sm" type="text" placeholder="Ask me something..."/> */}
              <input
                id="message"
                value={input}
                autoFocus
                ref={textInput}
                onChange={handleSetInput}
                disabled={!submitEnabled}
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    submitFunction();
                  }
                }}
                className="chat--input block  align-middle basis-11/12  items-center mx-4 p-2.5 text-sm"
                placeholder="Ask me something...."
              />

              <button
                type="submit"
                onClick={submitFunction}
                disabled={!submitEnabled}
                className="chat--sendBtn text-center inline-flex items-center pr-2"
              >
                <svg
                  className="pl-1"
                  enableBackground="new 0 0 32 32"
                  height="24"
                  viewBox="0 0 32 32"
                  width="24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g id="Layer_13">
                    <g>
                      <g>
                        <path d="m2.001 21.223c-.23 0-.46-.088-.636-.264-.352-.351-.352-.921 0-1.272l2.862-2.862c.352-.352.921-.352 1.272 0 .352.351.352.921 0 1.272l-2.862 2.862c-.175.176-.405.264-.636.264z" />
                      </g>
                      <g>
                        <path d="m4.318 28.583c-.23 0-.46-.088-.636-.264-.352-.351-.352-.921 0-1.272l5.384-5.384c.352-.352.921-.352 1.272 0 .352.351.352.921 0 1.272l-5.384 5.385c-.176.176-.406.263-.636.263z" />
                      </g>
                      <g>
                        <path d="m11.678 30.9c-.23 0-.46-.088-.636-.264-.352-.351-.352-.921 0-1.272l2.862-2.862c.352-.352.921-.352 1.272 0 .352.351.352.921 0 1.272l-2.862 2.862c-.175.176-.405.264-.636.264z" />
                      </g>
                    </g>
                    <path d="m27.473 2.084-23.504 7.01c-1.775.529-1.899 2.995-.187 3.7l10.092 4.159c.044-.107.108-.207.195-.293l5.161-5.161c.352-.352.921-.352 1.272 0 .352.351.352.921 0 1.272l-5.161 5.161c-.087.087-.187.152-.294.196l4.161 10.097c.704 1.709 3.166 1.585 3.694-.187l7.012-23.513c.446-1.494-.946-2.886-2.441-2.441z" />
                  </g>
                </svg>
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};
