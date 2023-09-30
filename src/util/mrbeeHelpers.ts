import axios from "axios";
import { getToken } from "./auth";

export async function getUserPreferencesBackend() {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/mrbee/getProfileData`,
      {
        timeout: 5000,
        headers: { "x-access-token": getToken() },
      }
    );

    if (response.status == 200) {
      return response.data;
    }
  } catch (error: any) {
    //throw new Error(error);
  }
  return [];
}

export async function setUserPreferencesBackend(preferences?: any) {
  try {
    let pref = preferences;
    if (!pref) {
      pref =
        '{extrovert: 5, traditional: 5, adventure: 5, cultural: 5, interests: "", autonomy: 5, relaxation: 5, management: 5, hard_likes: "", hard_dislikes: "", soft_likes: "", soft_dislikes: ""}';
    }

    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/mrbee/postProfileData`,
      { preferences: pref },
      {
        timeout: 5000,
        headers: { "x-access-token": getToken() },
      }
    );

    return JSON.parse(pref);
  } catch (error: any) {
    //throw new Error(error);
  }
  return [];
}

export const getQuestions = async () => {
  try {
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/mrbee/getQuestions`,
      {
        timeout: 5000,
        headers: { "x-access-token": getToken() },
      }
    );

    return response.data;
  } catch (error: any) {
    console.log(error);
    //throw new Error(error);
  }
  return [];
};

export const postQuestion = async (
  question: any,
  questionType: any,
  questionValue: any,
  questionSys: any,
  questionOptions: any,
  questionAnswers: any
) => {
  const response = await axios.post(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/mrbee/postQuestion`,
    {
      question: question,
      questionType: questionType,
      questionValue: questionValue,
      questionSys: questionSys,
      questionOptions: questionOptions,
      questionAnswers: questionAnswers,
    },
    {
      timeout: 5000,
      headers: { "x-access-token": getToken() },
    }
  );

  return response.status;
};
