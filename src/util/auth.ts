import axios from 'axios'

export const saveToken = (token:string) => {
    localStorage.setItem("user", token);
};

export const validateToken = async () => {    
    if(localStorage && localStorage.getItem('user')){
        let tmpUser = localStorage.getItem('user');
        let currentUserTmp = tmpUser ? JSON.parse(tmpUser) : null;
        if(currentUserTmp && (await validateTokenOnBackend())){
            return true;
        }
        return false;
    }

    return false;
};

export const getToken = () => {
    if(localStorage && localStorage.getItem('user')){
        let tmpUser = localStorage.getItem('user');
        let currentUserTmp = tmpUser ? JSON.parse(tmpUser) : null;
        return currentUserTmp ? currentUserTmp.jwt : null;
    }

    return null;
};

export const removeToken = () => {
    localStorage.removeItem('user');
};

const validateTokenOnBackend = async () => {
    try{
        if(getToken())
        {
            const response = await axios.get(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/check-token`,
            {
                timeout: 5000,
                headers:{"x-access-token":getToken()}
            }
            );
    
            if(response.status == 200){
                return true;
            }
        }
        return false;
    }
    catch{
    }
    
    removeToken();
    return false;
};


export const getTokenEmailOnBackend = async () => {
    try{
        if(getToken())
        {
            const response = await axios.get(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/user/check-token`,
            {
                timeout: 5000,
                headers:{"x-access-token":getToken()}
            }
            );
    
            if(response.status == 200){
                return response.data.email;
            }
        }
        return null;
    }
    catch{
    }
    
    removeToken();
    return null;
};
