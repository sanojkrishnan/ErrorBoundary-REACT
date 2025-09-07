import React from 'react'

function ErrorHandler({heroName}) {
    if(heroName === "Joker"){
        throw new Error("not a hero");
        
    }
  return (
    <div>{heroName}</div>
  )
}

export default ErrorHandler