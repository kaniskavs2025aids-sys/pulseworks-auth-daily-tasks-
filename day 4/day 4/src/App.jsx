
import { createContext } from "react";
import Profile from ".Profile";

export const UserContext = createContext();

function App() {
  const user = {
    name: "Venkat",
    age: 20,
  };

  return (
    <UserContext.Provider value={user}>
      <Profile />
    </UserContext.Provider>
  );
}

export default App;