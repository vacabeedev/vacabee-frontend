import axios from 'axios';
import { getToken } from './auth';

export const chatWithAI = async (messages:any) => {
  try{
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/mrbee/chatWithAI`,
        {
          messages: messages
        },
        {
            timeout: 30000,
            headers:{"x-access-token": getToken()}
        }
      );

      if(response.status == 200){
        return response.data.messageContent;
      }
  }
  catch(error:any){
    //throw new Error(error);
  }
  return null;
};


export const chatWithBee = async (userPreferences:any, existingMessages:any) => {
  try{
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/mrbee/chatWithBee`,
        {
          userPreferencesFront: userPreferences,
          existingMessages: existingMessages
        },
        {
            timeout: 30000,
            headers:{"x-access-token": getToken()}
        }
      );

      if(response.status == 200){
        return response.data.messageContent;
      }
  }
  catch(error:any){
    //throw new Error(error);
  }
  return null;
};




export const chatWithAI4k = async (messages:any) => {
  try{
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/mrbee/chatWithAI4k`,
        {
          messages: messages
        },
        {
            timeout: 30000,
            headers:{"x-access-token": getToken()}
        }
      );

      // console.log(response);
      if(response.status == 200){
        return response.data.messageContent;
      }
  }
  catch(error:any){
    //throw new Error(error);
  }
  return null;
};



export const newChatAI = async (messages:any) => {
  try{
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/mrbee/newChatAI`,
        {
          messages: messages
        },
        {
            timeout: 30000,
            headers:{"x-access-token": getToken()}
        }
      );

      if(response.status == 200){
        return response.data.messageContent;
      }
  }
  catch(error:any){
    //throw new Error(error);
  }
  return null;
};

export const userListener = async (usermessage:any, preferencesJsonLText:any) => { 
  try{
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/mrbee/newChatAI`,
        {
          usermessage: usermessage,
          preferencesJsonLText: preferencesJsonLText
        },
        {
            timeout: 30000,
            headers:{"x-access-token": getToken()}
        }
      );

      if(response.status == 200){
        return response.data.messageContent;
      }
  }
  catch(error:any){
    //throw new Error(error);
  }
  return null;
};
