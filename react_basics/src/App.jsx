import React from "react";
import { useAuth0 } from "@auth0/auth0-react";

const App = () => {
  const {loginWithRedirect,logout,user,isAuthenticated,isLoading}= useAuth0();
  if(isLoading){
    return <h2>Loading.........</h2>
  }
  return <div style={{textAlign:"center",marginTop:"50px"}}>
    {!isAuthenticated?(
      <button onClick={()=>loginWithRedirect()}>Login</button>)
      :(
        <>
        <h2>Welcome {use.name}</h2>
        <p>{user.email}</p>
        <img src={user.picture} alt="profile" width="100"/>
        <br/><br/>
        <button onClick={()=>logout({returnTo:window.location.origin})}>Logout</button>
        </>
      )
}
    </div>
}
export default App;