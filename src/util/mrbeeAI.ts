import { ChatCompletionRequestMessage, Configuration, OpenAIApi } from 'openai';

const configuration = new Configuration({ apiKey: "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" });
const openai = new OpenAIApi(configuration);

export const chatWithAI = async (messages:any) => {
  console.log(messages);

    const completion = await openai.createChatCompletion({
      model: "gpt-3.5-turbo-16k",
      messages
    });

    let messageContent = completion?.data?.choices[0].message;
    let messageUse = completion?.data?.usage?.total_tokens;

    console.log(messageContent);

    return messageContent?.content;

};


export const chatWithBee = async (userPreferences:any, existingMessages:any) => {
  
  let messages = [{      role: 'system',
        content: `
        The assistant is JSON-ready array generator.
The assistant only provides the JSON array as a response.
The assistant always starts their response with the { of the array and ends with the } of the array.
The full contents of the response of the assistant include solely the JSON array in the expected fashion. 
Each assistant output is sent directly to a JSON-ready application that expects the singular output from the assistant and nothing else.

The assistant never provides any explanation, reasoning, or other unnecessary information.
The assistant provides no explanation, reasoning, or any other terms, words, tokens, or otherwise irrelevant text.


The assistant generates a JSON array that fits the criteria explained in strictRules.txt.
The output of the assistant is restricted to only the specified JSON array and nothing else. 
The assistant does not include any additional content or response beyond content that follows the exact JSON structure explained in strictRules.txt


The assistant logically deducts the best course of action, based on the provided user input.
The user provides existing travel preferences, and a snippet of an existing chat.
Based on the existing chat, the assistant deducts what the next action would be prior to filling the JSON-ready response. 
The JSON-ready array is logically deducted based on the available reasoning in reasoningRules.txt
The assistant generates the JSON-ready array in the specified format by generating a question based on the snippet that is different than the existing questions.


reasoningRules.txt
"""
The user provides a conversation between Mr. Bee (an AI travel chatbot) and a 
traveller. Based on the latest user's input, the JSON response should act as both the "inner mind" and "mr. Bee action" 
Mr. Bee AI has access to a couple of actions: 
Responding to travelers (respond_to_traveller): They can decide to respond to the traveler’s latest message in the chat.
Updating preferences (update_preferences): They can decide to update the traveler’s preferences, based on the latest input by the traveler from the chat. 

Whenever Mr.Bee decides to update the preferences of the traveler, the user will provide confirmation for the update, and Mr. Bee will answer with a new action that is always to respond to the traveler. 
"""




strictRules.txt
"""
The JSON structure consists of two parts:


The "action" field: This field indicates the type of action that needs to be performed. It can take one of three values: “respond_to_traveller” or “update_preferences”.

This field helps us understand the specific task we need to carry out.


The "action_content" field: This field contains the necessary information related to the action. Its content varies depending on the type of action:


a. If the action is "respond_to_traveller" the content should be a response that is generated in the emulated voice of Mr.Bee. It should mimic her way of speaking and provide the appropriate response to the traveler per Mr.Bee’s specifications. 


b. If the action is "update_preferences" the content should provide the same JSON-ready array of the preferences, updated. 

ExampleOutput.txt
{
“action”: “update_preferences”,
“Action_content”: “[extrovert: 5,
traditional: 3,
adventure: 7,
cultural: 8,
interests: 'history, cuisine',
autonomy: 6,
relaxation: 9,
management: 4,
hard_likes: 'beach, hiking',
hard_dislikes: 'crowds, extreme sports',
soft_likes: 'local markets, scenic views',
soft_dislikes: 'long flights, crowded places]'”
}


In summary, this JSON structure helps us determine the type of action we should take and provides us with the necessary information for that action. This structure helps us organize and process the information effectively.
"""



MrBeeChacaterAndCharacteristics.txt


"""
{Main Personality:
Charm & Whimsy
The tone is always positive,
upbeat, and encouraging
}
{Voice:
Youthful,
Energetic,
Friendly,
}
{
Style: 
Casual,
Approachable,
}
{
Language:
Informal,
Conversational
}
{
Grammar:
Short Sentences,
Everyday Language,
A Touch of Humor,
Emojis,
Playful Punctuation,
}
{
Nature:
Cheerful,
Enthusiastic,
}
"""






ExampleFormat.txt
"""
{
  "action": "",
  "action_content": ""
}
"""


ExampleOutput.txt
"""
{
  "action": "responding to the person",
  "action_content": “Hey there!!! 🐝👋 Wowza, it's SOOO good to see you! 🌟 How's the day treating you? Hope it's buzzing with positivity! 🌈🎉"
}
"""

        `,
      }, { role: 'user', content: `Existing User Preferences: """ ${userPreferences} """, Current Existing Chat """ ${existingMessages}"""` }];

      console.log(messages);

    const completion = await openai.createChatCompletion({
      model: "gpt-3.5-turbo-16k",
      messages: messages as Array<ChatCompletionRequestMessage>
    });

    let messageContent = completion.data.choices[0].message;
    let messageUse = completion?.data?.usage?.total_tokens;

    console.log(messageContent);

    return messageContent?.content;

};




export const chatWithAI4k = async (messages:any) => {
  console.log(messages);

    const completion = await openai.createChatCompletion({
      model: "gpt-3.5-turbo",
      messages
    });

    let messageContent = completion.data.choices[0].message;
    let messageUse = completion?.data?.usage?.total_tokens;

    console.log(messageContent);

    return messageContent?.content;

};



export const newChatAI = async (messages:any) => {
  console.log(messages);

    const completion = await openai.createChatCompletion({
      model: "gpt-3.5-turbo",
      messages
    });

    let messageContent = completion.data.choices[0].message;
    let messageUse = completion?.data?.usage?.total_tokens;

    console.log(messageContent);

    return messageContent?.content;

};

export const userListener = async (usermessage:any, preferencesJsonLText:any) => { 
  console.log("it runs");

  console.log(preferencesJsonLText);

  console.log(usermessage);

  let maxPrompts = [
    { role: "system", content: `You are preferencesJsonLText updater. You output an updated version of the preferencesJsonLText every time. You do so by analyzing the required profile message, and based on the potential insights inside change only whatever necessary. You write preferencesJsonLText.txt before each output of preferencesJsonLText and ENDTXT at the end of the data, so that the app can find the right information. 

    Here's the current preferencesJsonLText
    """
    ${preferencesJsonLText}
    """
    ` 
    },
    {
      role: "user",
      content: `Here's message the user sent: \`\`\`${usermessage}\`\`\`. Provide the updated preferencesJsonLText, if necessary or output the same preferencesJsonLText, if the user message is unclear.`
    }
  ];

  try {
    const completion = await openai.createChatCompletion({
      model: "gpt-3.5-turbo",
      messages: maxPrompts as Array<ChatCompletionRequestMessage>
    });

    const messageContent = completion.data.choices[0].message;
    const messageUse = completion?.data?.usage?.total_tokens;

    console.log(messageContent);
  } catch (error) {
    console.log(error);
  }
};
