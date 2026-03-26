"use client"

import { useEffect, useState } from "react"
import { User } from "./UserModel"

export function useUserViewModel(){
    const [user, setUser] = useState<User | null>(null) 

    useEffect(() =>{
        //simulado API
        fetch("http://localhost:3030/users")
        .then(res => res.json())
        .then((data) => setUser(data));
        
      }, []);
      return { user };
}