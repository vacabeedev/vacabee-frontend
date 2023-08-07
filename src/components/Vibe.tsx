"use client";
import "../styles/components/_vibe.scss";
import "../styles/_button.scss";
import Image from "next/image";
import Link from "next/link";
import smile1 from "../public/images/smile-1.png";
import smile2 from "../public/images/smile-2.png";
import smile3 from "../public/images/smile-3.png";
import smile4 from "../public/images/smile-4.png";
import smile5 from "../public/images/smile-5.png";
import smile6 from "../public/images/smile-6.png";
import smile7 from "../public/images/smile-7.png";
import smile8 from "../public/images/smile-8.png";
import { useEffect, useRef, useState } from "react";
// import { chatWithAI } from "@/util/mrbeeAI-on-front";
import { chatWithAI } from "@/util/mrbeeAI";
import { LoadingMrBee } from "./LoadingMrBee";

export const Vibe = (objectIn: any) => {
  const data = objectIn.data;

  const smileys = [
    smile1,
    smile2,
    smile3,
    smile4,
    smile5,
    smile6,
    smile7,
    smile8,
  ];

  const [emotionValue, setEmotionValue] = useState("");
  const [locationValue, setLocationValue] = useState("");
  const [aiResponse, setAiResponse] = useState<string | undefined>("");

  const [messages, setMessages] = useState<any[]>([]);

  const [emotionIndex, setEmotionIndex] = useState(-1);

  const [loading, setLoading] = useState(false);

  const submitFunction = async (e?: any) => {
    if (e) {
      e.preventDefault();
    }

    if (!locationValue || locationValue.trim() === "") {
      return;
    }

    try {
      setSubmitEnabled(false);
      setLoading(true);

      const newMessages = [
        {
          role: "system",
          content:
            "You are a travel coach and you answer only travel questions with a quirky voice like a bee. The user will input an emotion and a location. You need to suggest an activity in the given location that resonates with the given emotion.",
        },
        {
          role: "user",
          content: `emotion: ${emotionValue}, location: ${locationValue}`,
        },
      ];

      setEmotionIndex(-1);
      setMessages(newMessages);
      setEmotionValue("");
      setLocationValue("");

      const aiResponse = await chatWithAI(newMessages);
      setAiResponse(aiResponse);
      console.log(aiResponse);

      setLoading(false);
      setSubmitEnabled(true);
    } catch (err: any) {
      if (err.response?.data?.errors) {
        //setOutput(err.response?.data?.errors[0]);
      } else {
        //setOutput("Unknown error occured.");
      }
      setLoading(false);
      setSubmitEnabled(true);
    }
  };

  const handleEmotionClick = (emotion: any, index: any) => {
    setEmotionIndex(index);
    setEmotionValue(emotion);
  };

  const handleLocationChange = (event: any) => {
    setLocationValue(event.target.value);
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
    <div className="vibe">
      <div className="vibe-header ">
        <p>Vibe Suggestions</p>
        <h1>Choose a trip based on how you`re feeling</h1>
      </div>

      <form>
        <div className="vibe-content mt-6   flex flex-col justify-between">
          <div className="vibe--contentOut p-10  overflow-auto">
            {loading ? (
              <LoadingMrBee></LoadingMrBee>
            ) : aiResponse === "" ? (
              <>
                <h1 className="text-sm">Choose how you feel</h1>
                <p className="text-sm text-white italic">
                  and then enter a location to get a suggestion
                </p>{" "}
              </>
            ) : (
              <p>{aiResponse}</p>
            )}
          </div>
          <div className="vibe--action  flex flex-col   ">
            <div className="vibe--feel flex gap-x-6 justify-center pb-4">
              {[
                "Joyful",
                "Optimistic",
                "Inspired",
                "Peaceful",
                "Adventurous",
                "Relaxed",
                "Energetic",
                "Curious",
              ].map((emotion, index) => (
                <div
                  className="group relative  flex justify-center"
                  key={emotion}
                >
                  {emotionIndex === index ? (
                    <span className="absolute bottom-12 scale-100 rounded bg-gray-800 p-2 text-xs text-white group-hover:scale-100">
                      {emotion}
                    </span>
                  ) : (
                    <span className="absolute bottom-12 scale-0 rounded bg-gray-800 p-2 text-xs text-white group-hover:scale-100">
                      {emotion}
                    </span>
                  )}

                  <div
                    style={{ cursor: "pointer" }}
                    onClick={() => handleEmotionClick(emotion, index)}
                  >
                    <Image
                      className="mx-auto "
                      src={smileys[index]}
                      width={50}
                      height={50}
                      alt={emotion}
                    />
                  </div>
                </div>
                // <button key={emotion} onClick={() => handleEmotionClick(emotion)}>{emotion}</button>
              ))}
            </div>
            <div className="vibe--location flex">
              <input
                id="message"
                onChange={handleLocationChange}
                value={locationValue}
                className="vibe--input block  align-middle basis-11/12  items-center mx-4 p-2.5 text-sm"
                placeholder="Enter a location here...."
              />

              <button
                type="submit"
                disabled={!submitEnabled}
                className="vibe--sendBtn text-center inline-flex items-center pr-2"
                onClick={submitFunction}
              >
                <svg
                  className="pl-1"
                  enable-background="new 0 0 32 32"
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
          </div>
        </div>
      </form>
    </div>
  );
};
