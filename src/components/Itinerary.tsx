"use client";
import "../styles/components/_itinerary.scss";
import "../styles/_button.scss";
import Image from "next/image";
import Link from "next/link";
import waIcon from "../public/images/share-whatsapp.png";
import saveIcon from "../public/images/save-icon.png";
import twIcon from "../public/images/share-twitter.png";
import { useEffect, useState } from "react";
//TODO: change to mrbeeAI
import { chatWithAI } from "@/util/mrbeeAI";
import { LoadingMrBee } from "./LoadingMrBee";
// import { chatWithAI } from '@/util/mrbeeAI-on-front'
import { useRouter } from "next/navigation";

export const Itinerary = (objectIn: any) => {
  const data = objectIn.data; //TODO:

  const router = useRouter();

  const [location, setLocation] = useState("");
  const handleChangeLocation = (event: any) => {
    setLocation(event.target.value);
  };

  const [output, setOutput] = useState("");

  const [messages, setMessages] = useState<any[]>([]);
  const [aiResponse, setAiResponse] = useState<any[]>([]);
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

      setAiResponse([]);
      const aiResponseTmp = await chatWithAI(newMessages);
      if(!aiResponseTmp || !aiResponseTmp.validToken){
        router.push('/sign-in');
        return;
      }
      const aiResponse = aiResponseTmp?.messageContent;
      setAiResponse(aiResponse ? aiResponse.split("\n") : []); // split the aiResponse into an array by newline
      setOutput(aiResponse ? aiResponse : ""); // split the aiResponse into an array by newline

      setLoading(false);
      setShowOutput(true); // Show the output after loading is complete

      setSubmitEnabled(true);
    } catch (err: any) {
      if (err.response?.data?.errors) {
        setOutput(err.response?.data?.errors[0]);
      } else {
        setOutput("Unknown error occured. Please try again.");
      }
      setSubmitEnabled(true);
      setLoading(false);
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
    <div className="itinerary">
      <div className="itinerary-header flex justify-between">
        <div className="itinerary--headerLeft">
          <p>Travel Itinerary</p>
          <h1>Create a perfect itinerary for your next adventure!</h1>
          <button
            type="button"
            className="text-white bg-[#767676] hover:bg-[#f3a719]/90 focus:ring-4 focus:outline-none focus:ring-[#3b5998]/50 font-medium rounded-xl text-xs px-2 py-2 text-center inline-flex items-center dark:focus:ring-[#3b5998]/55 mr-4 mb-2"
          >
            <svg
              width="20"
              height="13"
              viewBox="0 0 20 13"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="pr-1"
            >
              <path
                d="M1.63379 7.33459V0.816915C1.63379 0.365743 1.26805 0 0.816915 0C0.365743 0 0 0.365743 0 0.816915V11.4886C0 11.9398 0.365743 12.3055 0.816915 12.3055C1.26805 12.3055 1.63379 11.9398 1.63379 11.4886V9.95816L18.3662 9.91882V11.4492C18.3662 11.9004 18.732 12.2662 19.1831 12.2662C19.6343 12.2662 20 11.9004 20 11.4492V9.91882V7.78197V7.29526L1.63379 7.33459Z"
                fill="white"
              />
              <path
                d="M20 6.63514H7.58154V3.55878C7.58154 2.66607 8.30523 1.94238 9.19794 1.94238H16.7368C18.539 1.94238 20 3.40335 20 5.20558V6.63514Z"
                fill="white"
              />
              <path
                d="M4.67498 6.28307C5.77641 6.28307 6.6693 5.39018 6.6693 4.28875C6.6693 3.18732 5.77641 2.29443 4.67498 2.29443C3.57355 2.29443 2.68066 3.18732 2.68066 4.28875C2.68066 5.39018 3.57355 6.28307 4.67498 6.28307Z"
                fill="white"
              />
            </svg>
            Find me a hotel
          </button>
          <button
            type="button"
            className="text-white bg-[#767676] hover:bg-[#f3a719]/90 focus:ring-4 focus:outline-none focus:ring-[#3b5998]/50 font-medium rounded-xl text-xs px-2 py-2 text-center inline-flex items-center dark:focus:ring-[#3b5998]/55 mr-4 mb-2"
          >
            <svg
              width="20"
              height="13"
              viewBox="0 0 17 10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="pr-1"
            >
              <path
                d="M1.42383 7.34973C1.71282 7.86126 2.16161 8.14789 2.6342 8.14789C2.7498 8.14789 2.87219 8.13026 2.98779 8.09498C4.17776 7.72015 6.39451 7.00576 8.54326 6.23405L7.51308 9.38704C7.46549 9.52374 7.47908 9.67809 7.54028 9.80156C7.60488 9.92503 7.71028 10 7.82588 10C8.67926 10 9.48844 9.51052 10.0358 8.65502C10.7226 7.59226 11.5862 6.10617 11.9534 4.91553C12.171 4.81852 12.3784 4.72591 12.5722 4.63772C14.6699 3.65875 15.9347 3.0061 16.6147 2.35345C16.9343 2.04036 17.0703 1.52 16.9649 1.02611C16.8561 0.532216 16.5297 0.183843 16.1353 0.139746L15.0133 0.0118627C14.6087 -0.0322351 14.1973 0.0471402 13.8233 0.24117L9.59383 2.42401C8.42766 1.95216 6.52031 1.63907 5.46293 1.49355C4.81355 1.40094 4.18116 1.70081 3.72897 2.30935C3.64738 2.41519 3.61338 2.56953 3.64058 2.71505C3.66778 2.86058 3.74937 2.97964 3.85817 3.03256L6.28571 4.135L3.52158 5.55936L1.44423 3.89687C1.35923 3.82632 1.25383 3.81309 1.15864 3.85719L0.230458 4.26288C0.12846 4.30698 0.0468622 4.41282 0.016263 4.54952C-0.0177362 4.68181 0.00266316 4.82734 0.0672616 4.94199L1.42383 7.34973Z"
                fill="white"
              />
            </svg>
            Find me a flight
          </button>
          <button
            type="button"
            className="text-white bg-[#767676] hover:bg-[#f3a719]/90 focus:ring-4 focus:outline-none focus:ring-[#3b5998]/50 font-medium rounded-xl text-xs px-2 py-2 text-center inline-flex items-center dark:focus:ring-[#3b5998]/55 mr-4 mb-2"
          >
            <svg
              width="20"
              height="13"
              viewBox="0 0 20 15"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="pr-1"
            >
              <path
                d="M19.8851 4.37978C19.7873 4.26047 19.6413 4.19082 19.4882 4.19082H17.5418C17.0614 2.92391 16.4356 1.6826 15.7243 1.21404C13.2637 -0.40468 6.73715 -0.40468 4.27656 1.21404C3.56475 1.68311 2.94154 2.92596 2.45864 4.19082H0.512179C0.357527 4.19082 0.212093 4.26047 0.115308 4.37978C0.0180111 4.49859 -0.0209078 4.6558 0.0108418 4.80687L0.299149 6.20385C0.34831 6.44197 0.558267 6.61199 0.800486 6.61199H1.3771C0.820457 7.25415 0.550585 8.06274 0.547001 8.87184C0.543416 9.87144 0.922875 10.7748 1.61676 11.4139C1.62444 11.4205 1.63212 11.4251 1.63929 11.4318V13.3864C1.63929 13.8099 1.98342 14.1546 2.40743 14.1546H4.20282C4.62683 14.1546 4.97095 13.8099 4.97095 13.3864V12.6009H15.0289V13.3864C15.0289 13.8099 15.373 14.1546 15.7971 14.1546H17.5925C18.0154 14.1546 18.3606 13.8099 18.3606 13.3864V11.4702C19.097 10.7958 19.4488 9.86786 19.4534 8.94149C19.4565 8.10473 19.1743 7.26644 18.5849 6.61096H19.1999C19.4431 6.61096 19.6531 6.44095 19.7012 6.20231L19.9901 4.80584C20.0198 4.6558 19.9824 4.49961 19.8851 4.37978ZM5.11997 2.49683C7.08128 1.20585 12.9186 1.20585 14.8789 2.49683C15.2599 2.74673 15.7499 3.75708 16.1991 4.99429H3.80082C4.2489 3.75759 4.73898 2.74775 5.11997 2.49683ZM2.82273 9.06439C2.82273 8.22968 3.49972 7.55372 4.33391 7.55372C5.16913 7.55372 5.84509 8.22968 5.84509 9.06439C5.84509 9.8991 5.16913 10.5756 4.33391 10.5756C3.49972 10.5756 2.82273 9.8991 2.82273 9.06439ZM15.6859 10.5756C14.8517 10.5756 14.1748 9.8991 14.1748 9.06439C14.1748 8.22968 14.8517 7.55372 15.6859 7.55372C16.5212 7.55372 17.1971 8.22968 17.1971 9.06439C17.1971 9.8991 16.5201 10.5756 15.6859 10.5756Z"
                fill="white"
              />
            </svg>
            Find me a car
          </button>
        </div>
        <div className="itinerary--headerRight justify-center items-center ">
          <p>Share your trip</p>
          <div className="itinerary--headerIcons  flex flex-row justify-center items-center mx-auto">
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
        <div className="itinerary-content mt-6  flex flex-col justify-between">
          <div className="itinerary--contentOut p-10  overflow-auto">
            {loading ? (
              <LoadingMrBee></LoadingMrBee>
            ) : (
              <p>
                {aiResponse && aiResponse.length > 0 ? (
                  <>
                    {/* <h3>Your Itinerary for {location}</h3> */}
                    {aiResponse.map((response, index) => (
                      <p key={index}>{response}</p>
                    ))}
                  </>
                ) : (
                  output
                )}
              </p>
            )}
          </div>
          <div className="itinerary--contentIn flex flex-wrap pb-8 pt-2 content-center items-center justify-center">
            <div className="itinerary--input grow text-center mr-2">
              <input
                type="text"
                id="itinerary-location"
                name="input-location"
                onChange={handleChangeLocation}
                required
                placeholder="Enter a location here"
                className="itinerary--inputLocation  border  rounded-3xl  placeholder-gray-500 "
              />
            </div>
            <div className="itinerary--btn content-center items-center justify-center mx-auto">
              <button
                type="submit"
                disabled={!submitEnabled}
                onClick={submitFunction}
                className="btn"
              >
                Create an Itinerary
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
