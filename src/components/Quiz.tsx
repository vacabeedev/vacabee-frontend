"use client";
import "../styles/components/_quiz.scss";
import "../styles/_button.scss";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getQuestions } from "@/util/mrbeeHelpers";
import { getToken } from "@/util/auth";
import axios from "axios";
import { useRouter } from "next/navigation";

export const Quiz = (objectIn: any) => {
  const data = objectIn.data;

  const router = useRouter();
  
  const [questions, setQuestions] = useState<Array<any>>();

  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0); // Track the visibility of the output

  const [submitEnabled, setSubmitEnabled] = useState(true);

  // useEffect(() => {
  //   const getQuestionsTemp = async () => {
  //     const tmpQuestions = await getQuestions();
  //     setQuestions(tmpQuestions);

  //     console.log(tmpQuestions);

  //     if (!(tmpQuestions && tmpQuestions.length > 0)) {
  //       setDone(true);
  //     }
  //   };
  //   getQuestionsTemp();
  // }, []);

  const handleAnswerClick = async (questionId: any, answer: any) => {
    setSubmitEnabled(false);

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/mrbee/postAnswer`,
        { questionId: questionId, answer: answer },
        {
          timeout: 5000,
          headers: { "x-access-token": getToken() },
        }
      );

      if (questions && questionIndex < questions.length - 1) {
        setQuestionIndex(questionIndex + 1);
        setSubmitEnabled(true);
      } else {
        setDone(true);
      }
    } catch (error: any) {
      //throw new Error(error);
      console.log(error);
      setSubmitEnabled(true);
    }
  };

  return (
    <div className="quiz">
      <div className="quiz-header ">
        <p>Travel Quiz</p>
        <h1>Fill out our quiz and have fun finding out ... </h1>
      </div>
      <div className="quiz-content mt-6   flex flex-col justify-center">
        <h1>Coming soon! :) </h1>
      </div>
      {/* {done ? 
        <div className="quiz-content mt-6   flex flex-col justify-center">
            <h1>You have successfully answered on all questions! :) </h1>
        </div>
      :
        <div className="quiz-content mt-6   flex flex-col justify-center">
          {questions?.map((question, index) => (
              (index == questionIndex) ?
              <div key={question.id} className="quiz--contentOut p-10  overflow-auto flex flex-col  items-center text-center">
                  <div className="quiz--question">
                    <h1>Question {index+1}:</h1>
                    <p className=" text-white italic">
                      {question.question}
                    </p>
                  </div>
                  <div className="quiz--answers flex gap-x-8   justify-center">
                  {question.answers?.map((answer:any) => (
                    <div key={answer} className="quiz--answerBox">
                      <button className="quiz--answerBtn" disabled={!submitEnabled} onClick={() => handleAnswerClick(question.id,answer)}>{answer}</button>
                    </div>
                  ))}
                  </div>
                </div>      
              : null
          ))}           
        </div>
      } */}
    </div>
  );
};
