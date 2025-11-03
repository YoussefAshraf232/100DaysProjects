import React from 'react'
import UserCard from './UserCard'

const page = async () => {
    const res = await fetch("https://randomuser.me/api/?results=5")
    const data = await res.json();
    const user = data.results[1];
    return (
        <div className='w-screen h-screen bg-amber-200 flex justify-center items-center'>
            <UserCard name={user.name.first} id={user.location.postcode}/>    
        </div>  
    )
}

export default page