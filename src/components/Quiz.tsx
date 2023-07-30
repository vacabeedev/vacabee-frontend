"use client";
import "../styles/components/_quiz.scss";
import "../styles/_button.scss";
import Image from "next/image";
import Link from "next/link";

export const Quiz = (objectIn: any) => {
  const data = objectIn.data;

  return (
    <div className="quiz">
      <div className="quiz-header ">
        <p>Travel Quiz</p>
        <h1>Fill out our quiz and have fun finding out ... </h1>
      </div>
      <div className="quiz-content mt-6   flex flex-col justify-center">
        <div className="quiz--contentOut p-10  overflow-auto flex flex-col  items-center text-center">
          <div className="quiz--question">
            <h1>Question 1:</h1>
            <p className=" text-white italic">
              What is your favorite travel destination?
            </p>
          </div>
          <div className="quiz--answers flex gap-x-8   justify-center">
            <div className="quiz--answerBox">
              <button className="quiz--answerBtn">Beach</button>
            </div>
            <div className="quiz--answerBox">
              <button className="quiz--answerBtn">Mountain</button>
            </div>
            <div className="quiz--answerBox">
              <button className="quiz--answerBtn">City</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
