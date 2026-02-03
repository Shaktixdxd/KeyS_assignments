
import React from "react";


class RouteInfo extends React.Component {
  render() {
    const { source, destination } = this.props;
    return (
      <div>
        <h3>Route Info</h3>
        <p>Source: {source}</p>
        <p>Destination: {destination}</p>
      </div>
    );
  }
}


class PriceInfo extends React.Component {
  render() {
    const { price } = this.props;
    return (
      <div>
        <h3>Price Info</h3>
        <p>Ticket Price: ₹{price}</p>
      </div>
    );
  }
}


class FlightInfo extends React.Component {
  render() {
    const { airlineName, airlineCode, seats, source, destination, price } = this.props;
    return (
      <div>
        <h2>Flight Info</h2>
        <p>Airline: {airlineName}</p>
        <p>Airline Code: {airlineCode}</p>
        <p>Seats: {seats}</p>

       
        <RouteInfo source={source} destination={destination} />

        
        <PriceInfo price={price} />
      </div>
    );
  }
}


class Flight extends React.Component {
  
  render() {
    
    return (
      <div style={{ fontFamily: "sans-serif", padding: 16 }}>
        <h1>Single Flight Details</h1>
        <FlightInfo
          airlineName="indigo"
          airlineCode="6e-186"
          seats="64"
          source="bangalore"
          destination="delhi"
          price="5000"
        />
      </div>
    );
  }
}

export default Flight;

