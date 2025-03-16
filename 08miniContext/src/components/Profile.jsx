import React, {useContext} from 'react'
import UserContext from '../Context/UserContext'

function Profile() {
    const {user} = useContext(UserContext)
  //Conditional return.
  if(!user) return <div>Please signUp</div>

  return <div>Welcome {user.username}</div>
}

export default Profile