import React from 'react';

let CostContext = React.createContext(4000);
let OfferContext = React.createContext(30);

function CostComponent() {
  return (
    <div>
      <div>
        <CostContext.Provider value={4000}>
          <h1>Price: {4000}</h1>
        </CostContext.Provider>
      </div>

      <div>
        <OfferContext.Provider value={30}>
          <h1>Discount: {30} %</h1>
        </OfferContext.Provider>
      </div>

      <CostContext.Provider value={4000}>
        <OfferContext.Provider value={30}>
          <MainComponent />
        </OfferContext.Provider>
      </CostContext.Provider>
    </div>
  );
}

function MainComponent() {
  return (
    <div>
      <CostContext.Consumer>
        {(cost) => (
          <OfferContext.Consumer>
            {(offer) => {
              const finalCost = cost - (cost * offer) / 100;
              return (
                <>
                  <h2>Actual Price is : {cost}</h2>
                  <h2>Discount is : {offer} %</h2>
                  <h2>Discounted Price : {finalCost}</h2>
                </>
              );
            }}
          </OfferContext.Consumer>
        )}
      </CostContext.Consumer>
    </div>
  );
}

export default CostComponent;
