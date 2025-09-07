import React, { Component } from 'react'

class ErrorBoundaryInClass extends Component {

    constructor(props){
        super(props)

        this.state = {hasError : false};
    }

    static getDerivedStateFromError(error) {
        console.log("ErrorBoundaryInClass", error);
      // Update state so the next render will show the fallback UI.
      return { hasError: true };
    }

    componentDidCatch(error, info) {
        console.log("ErrorBoundaryInClass", error);
        console.log("ErrorBoundaryInClass", info);
    };

  render() {
    if(this.state.hasError){
        return <h1>Where did the joker came from ?</h1>
    }
    return this.props.children  //refers to the children prop. here the child is ErrorHandler. jsx
  }
}

export default ErrorBoundaryInClass