import axios from "axios";

export const createGhlContact = async (email: string, fullname: string, utm1: string, utm2: string, utm3: string, utm4: string, utm5: string) => {
  const bodyGHL = {
    "email": email,
    "name": fullname,
    "customField":[
      {
        "id": "7wX3z6bw57YafycxC1qL",
        "value": utm1
      },
      {
        "id": "SbX4ToCP4cs8QINGMMpD",
        "value": utm2
      },
      {
        "id": "2HRcstTJAEsoqnzrEui8",
        "value": utm3
      },
      {
        "id": "aOVZbrg0wiBSEPbEvuNE",
        "value": utm4
      },
      {
        "id": "P7RR4ySB4Yf37D7zh9Kx",
        "value": utm5
      }
    ],
  };

  return await axios.post(
    `https://rest.gohighlevel.com/v1/contacts/`,
    bodyGHL,
    { 
      headers: {
        'Authorization': `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJsb2NhdGlvbl9pZCI6IlVoSlRweUU0VG14amF1Vlpadkl6IiwiY29tcGFueV9pZCI6ImhESjdSQ05qcDBrWVREQ2hiZzA4IiwidmVyc2lvbiI6MSwiaWF0IjoxNjk1MjQ1OTgxMzM1LCJzdWIiOiJ1c2VyX2lkIn0.p-gYnljBf8Vd_YEfVkTClCu42JDlDcXXlo8ZZlcaQeA`
        //'Authorization': `Bearer ${process.env.NEXT_PUBLIC_GHL_BEARER}`,
      },
      timeout: 5000
    }
  );
};

export const openGhlOpportunity = async (responseGHLid:string, title:string) => {
  return await axios.post(
    `https://rest.gohighlevel.com/v1/pipelines/Jp67ptqFVjAzWX1DHxrS/opportunities/`,
    {
      title: title,
      status: 'open',
      contactId: responseGHLid,
      stageId: 'e2e27372-016a-4bf2-96ea-b4c2a3fb3d19'
    },
    { 
      headers: {
        'Authorization': `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJsb2NhdGlvbl9pZCI6IlVoSlRweUU0VG14amF1Vlpadkl6IiwiY29tcGFueV9pZCI6ImhESjdSQ05qcDBrWVREQ2hiZzA4IiwidmVyc2lvbiI6MSwiaWF0IjoxNjk1MjQ1OTgxMzM1LCJzdWIiOiJ1c2VyX2lkIn0.p-gYnljBf8Vd_YEfVkTClCu42JDlDcXXlo8ZZlcaQeA`
        //'Authorization': `Bearer ${process.env.NEXT_PUBLIC_GHL_BEARER}`,
      },
      timeout: 5000
    }
  );
};

export const priceGhlOpportunity = async (oppGhl:string, price:number, email:string) => {
  return await axios.put(
    `https://rest.gohighlevel.com/v1/pipelines/Jp67ptqFVjAzWX1DHxrS/opportunities/${oppGhl}`,
    {
      title: `${email} - Checkout`,
      status: 'open',
      monetaryValue: price
    },
    { 
      headers: {
        'Authorization': `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJsb2NhdGlvbl9pZCI6IlVoSlRweUU0VG14amF1Vlpadkl6IiwiY29tcGFueV9pZCI6ImhESjdSQ05qcDBrWVREQ2hiZzA4IiwidmVyc2lvbiI6MSwiaWF0IjoxNjk1MjQ1OTgxMzM1LCJzdWIiOiJ1c2VyX2lkIn0.p-gYnljBf8Vd_YEfVkTClCu42JDlDcXXlo8ZZlcaQeA`
        //'Authorization': `Bearer ${process.env.NEXT_PUBLIC_GHL_BEARER}`,
      },
      timeout: 5000
    }
  );
};

export const wonGhlOpportunity = async (oppGhl:string, email:string) => {
  return await axios.put(
    `https://rest.gohighlevel.com/v1/pipelines/Jp67ptqFVjAzWX1DHxrS/opportunities/${oppGhl}`,
    {
      title: `${email} - Bought`,
      status: 'won'
    },
    { 
      headers: {
        'Authorization': `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJsb2NhdGlvbl9pZCI6IlVoSlRweUU0VG14amF1Vlpadkl6IiwiY29tcGFueV9pZCI6ImhESjdSQ05qcDBrWVREQ2hiZzA4IiwidmVyc2lvbiI6MSwiaWF0IjoxNjk1MjQ1OTgxMzM1LCJzdWIiOiJ1c2VyX2lkIn0.p-gYnljBf8Vd_YEfVkTClCu42JDlDcXXlo8ZZlcaQeA`
        //'Authorization': `Bearer ${process.env.NEXT_PUBLIC_GHL_BEARER}`,
      },
      timeout: 5000
    }
  );
};
