import React from 'react'

export default function UserCard({name,id}:{name: string,id:number}) {
  return (
    <div className='w-20 h-20 bg-amber-400'>User name:{name}
    <div className='w-20 h-40 bg-amber-700'>
          <p>userID:{id}</p>
    </div>
    </div>
  )
}
