import React, { Component } from 'react'
import Person from './component/Profiile'
import { Button } from 'react-bootstrap'

export default class App extends Component {
constructor(props) {
    super(props);
    this.state = {
      show: true,
    };
  }
toggleShow = () => {
  this.setState({show: !this.state.show})
}
  render() {
    //  console.log(this.state.show)
    return (
      <>
        { this.state.show && <Person /> }
        <div className="d-flex justify-content-center mt-3">
        
          <Button
          onClick={() => this.toggleShow()}
          variant="success">
            {this.state.show ? 'hide' : 'show'} 
          </Button>
        </div>
      </>
    );
  }
}

