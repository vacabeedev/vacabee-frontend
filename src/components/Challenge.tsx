import "../styles/components/_challenge.scss";
import "../styles/_button.scss";
import Image from "next/image";
import Link from "next/link";
import waIcon from "../public/images/share-whatsapp.png";
import saveIcon from "../public/images/save-icon.png";
import twIcon from "../public/images/share-twitter.png";
import { useEffect, useState } from "react";
//TODO: change to mrbeeAI
import { chatWithAI4k } from "@/util/mrbeeAI";
import { LoadingMrBee } from "./LoadingMrBee";
// import { chatWithAI4k } from "@/util/mrbeeAI-on-front";
import { useRouter } from "next/navigation";

export const Challenge = (objectIn: any) => {
  const data = objectIn.data; //TODO:

  const router = useRouter();

  const [location, setLocation] = useState("");
  const handleChangeLocation = (event: any) => {
    setLocation(event.target.value);
  };

  const [output, setOutput] = useState("");

  const [messages, setMessages] = useState<any[]>([]);
  const [aiResponse, setAiResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [showOutput, setShowOutput] = useState(false); // Track the visibility of the output

  const submitFunction = async (e: any) => {
    e.preventDefault();

    if (!location) {
      setOutput("Please enter desired location.");
      return;
    }

    setOutput("Loading...");

    try {
      setSubmitEnabled(false);
      setCopied(false);

      setLoading(true);
      setShowOutput(false); // Hide the output before loading new content

      const newMessages = [...messages, { role: "user", content: location }];
      setMessages(newMessages as []);

      const aiResponse1Tmp = await chatWithAI4k(newMessages);
      if(!aiResponse1Tmp || !aiResponse1Tmp.validToken){
        router.push('/sign-in');
        return;
      }
      const aiResponse1 = aiResponse1Tmp.messageContent;
      
      setAiResponse(aiResponse1 ? aiResponse1 : ""); // split the aiResponse into an array by newline
      setOutput(aiResponse1 ? aiResponse1 : ""); // split the aiResponse into an array by newline

      setLoading(false);
      setShowOutput(true); // Show the output after loading is complete

      setSubmitEnabled(true);
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setOutput(err.response?.data?.errors[0]);
      } else {
        setOutput("Unknown error occured.");
      }
      setSubmitEnabled(true);
    }
  };

  const [submitEnabled, setSubmitEnabled] = useState(true);

  useEffect(() => {
    setMessages([
      {
        role: "system",
        content:
          "You suggest a quick and fun, easy-to-do travel challenge based on the location.",
      },
    ]);
  }, []);

  const dummyAsyncTemp = async () => {
    return true;
  };

  const [copied, setCopied] = useState(false);

  async function copyToClipboardFunction(event: any) {
    event?.preventDefault?.();

    let copiedTemp = false;
    try {
      const clipboardItem = new ClipboardItem({
        "text/plain": dummyAsyncTemp().then((result) => {
          /**
           * We have to return an empty string to the clipboard if something bad happens, otherwise the
           * return type for the ClipBoardItem is incorrect.
           */
          if (!result) {
            return new Promise(async (resolve) => {
              resolve(new Blob([], { type: "text/plain" }));
            });
          }

          const copyText = `${output}`;
          return new Promise(async (resolve) => {
            resolve(new Blob([copyText], { type: "text/plain" }));
          });
        }),
      });
      // Now, we can write to the clipboard in Safari
      await navigator.clipboard.write([clipboardItem]);
      copiedTemp = true;
    } catch {
      try {
        dummyAsyncTemp().then((result) => {
          navigator.clipboard.writeText(`${output}`);
        });
        copiedTemp = true;
      } catch {}
    }

    setCopied(copiedTemp);
  }

  return (
    <div className="challenge">
      <div className="challenge-header flex justify-between">
        <div className="challenge--headerLeft">
          <p>Travel Challenge</p>
          <h1>Ready for a travel challenge?</h1>
        </div>
        <div className="challenge--headerRight justify-center items-center ">
          <p>Share your trip</p>
          <div className="challenge--headerIcons  flex flex-row justify-center items-center mx-auto">
            <Image
              className="mx-auto p-2 hover:scale-105"
              src={saveIcon}
              width={50}
              height={50}
              alt="Save Icon"
              onClick={copyToClipboardFunction}
              style={{ cursor: "pointer" }}
            />
            {copied && <p className="text-green-600">Copied!</p>}
            {/* <Link href={"/"}>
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
            </Link> */}
          </div>
        </div>
      </div>
      <form>
        <div className="challenge-content mt-6   flex flex-col justify-between ">
          <div className="challenge--contentOut overflow-auto p-10">
            {loading ? <LoadingMrBee></LoadingMrBee> : <p>{output}</p>}
          </div>
          <div className="challenge--contentIn flex flex-wrap pb-8 pt-5 content-center items-center justify-center">
            <div className="challenge--input grow text-center mr-2 ">
              <input
                type="text"
                id="challenge-location"
                name="input-location"
                onChange={handleChangeLocation}
                required
                placeholder="Enter a location here"
                className="challenge--inputLocation    border  rounded-3xl  placeholder-gray-500 "
              />
            </div>
            <div className="challenge--btn  justify-center mx-auto">
              <button
                type="submit"
                disabled={!submitEnabled}
                onClick={submitFunction}
              >
                Create a Challenge
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
