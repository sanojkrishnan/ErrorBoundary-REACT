import React from 'react'
import ErrorHandler from './component/ErrorHandler'
import ErrorBoundaryInClass from './component/ErrorBounderyInClass'

function App() {
  return (
    <div>
        <ErrorBoundaryInClass>
        <ErrorHandler  heroName={"Bat Man"}/>
        </ErrorBoundaryInClass>
        <ErrorBoundaryInClass>
        <ErrorHandler  heroName={"Super Man"}/>
        </ErrorBoundaryInClass>
        <ErrorBoundaryInClass>
        <ErrorHandler  heroName={"Joker"}/>
        </ErrorBoundaryInClass>
    </div>
  )
}

export default App
