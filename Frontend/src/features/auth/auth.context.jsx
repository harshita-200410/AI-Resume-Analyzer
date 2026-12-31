// remembers user info so that other pages can also use 

import { createContext } from "react";



export const AuthContext = createContext();

// AuthProvider -> through authcontext, it will provide values of user and lopading to other component 
 