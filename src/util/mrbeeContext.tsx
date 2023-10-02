"use client";
import {
  createContext,
  Dispatch,
  FC,
  ReactNode,
  SetStateAction,
  useContext,
  useState,
} from "react";

export interface IUserPreferencesContext {
  userPreferences: string;
  setUserPreferences: Dispatch<SetStateAction<string>>;
}

const UserPreferencesContext = createContext<IUserPreferencesContext | null>(
  null
);

type Props = {
  children: ReactNode;
};

export const UserPreferencesContextProvider: FC<Props> = ({ children }) => {
  const [userPreferences, setUserPreferences] = useState(
    `[extrovert: 5, traditional: 5, adventure: 5, cultural: 5, interests: "", autonomy: 5, relaxation: 5, management: 5, hard_likes: "", hard_dislikes: "", soft_likes: "", soft_dislikes: ""]`
  );
  return (
    <UserPreferencesContext.Provider
      value={{ userPreferences, setUserPreferences }}
    >
      {children}
    </UserPreferencesContext.Provider>
  );
};

export default UserPreferencesContextProvider;

export const useUserPreferencesContext = () =>
  useContext(UserPreferencesContext);
