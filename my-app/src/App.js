import logo from './logo.svg';
import './App.css';
import React from "react";

class FirstComponent extends React.Component {
  render() {
    return (
      <div className="App">
        <div className="bdy">
          <nav className="navbar navbar-expand-lg bg-body-tertiary p-3">
            <div class="container-fluid">
              <a class="navbar-brand" href="#">Rapido</a>
              <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
              </button>
              <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
                <div className="navbar-nav">
                  <a class="nav-link active" aria-current="page" href="#">About Us</a>
                  <a class="nav-link active" aria-current="page" href="#">Rapido Ads</a>
                  <a class="nav-link active" aria-current="page" href="#">Safety</a>
                  <a class="nav-link active" aria-current="page" href="#">Blog</a>
                  <a class="nav-link active" aria-current="page" href="#">Contact Us</a>

                </div>
              </div>
            </div>
          </nav>
          <p className='abc'>Bharat Moves On Rapido!</p>
          <div className="input-group">
            <span class="input-group-text" id="visible-addon"><img className='pic' src='location.png'></img>  </span>
            <input type="text" class="form-control p-4" placeholder="Enter Pickup Location" aria-label="Enter Pickup Location" aria-describedby="visible-addon"></input>
            <input type="text" class="form-control d-none" placeholder="Hidden input" aria-label="Hidden input" aria-describedby="visible-addon"></input>
          </div>
          <div className='def'></div>
          <div className="input-group">
            <span class="input-group-text" id="visible-addon"><span class="material-symbols-outlined">
              trip_origin
            </span></span>
            <input type="text" class="form-control p-4" placeholder="Enter Drop Location" aria-label="Enter Drop Location" aria-describedby="visible-addon"></input>
            <input type="text" class="form-control d-none" placeholder="Hidden input" aria-label="Hidden input" aria-describedby="visible-addon"></input>
          </div>
          <div className="d-grid gap-2 col-6 mx-auto">
            <button class="btn btn-warning p-3" type="button"><h2>Book Ride</h2></button>
          </div>
        </div>
        <div>
        <p className='hi'>Our Services</p>
        <div className='eee'>
<div className='lin'></div>
        </div> 
        </div>
        <div className='col'>
      <img className='dee' src='https://content-cus.rapido.bike/image/bike%20new.webp'></img>
      <p><b>Bike</b></p>
        </div>
        <div className='row'>
        <div className='col'>
          <img className='dee' src='https://content-cus.rapido.bike/image/auto%20new.webp'></img>
          <p><b>Auto</b></p>
        </div>
        <div className='col'>
          <img className='dee' src='	https://content-cus.rapido.bike/image/auto%20share%20new.webp'></img>
          <p><b>AutoShare</b></p>
        </div>
        <div className='col'>
          <img className='dee' src='	https://content-cus.rapido.bike/image/parcel%20new.webp'></img>
          <p><b>Parcel</b></p>
        </div>
        </div>
      </div>
    );
  }
}
class SecondComponent extends React.Component {
  render() {
    return (
      <div className='AppSec'>
        <h1></h1>
         
      </div>


    );
  }
}
class ThirdComponent extends React.Component {
  render() {
    return (
      <div className="App">
        <h1> This is my Third Component </h1>
      </div>
    );
  }
}
function App() {
  return (
    <div className="App">
      <FirstComponent></FirstComponent>
      <SecondComponent></SecondComponent>
    </div>
  );
}

export default App;
