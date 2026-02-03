import React from 'react';
import { HashRouter, Route, Redirect } from 'react-router-dom';
import './App.css';

import Product from './products';
import Product1 from './product1';

function App() {
  return (
    <HashRouter>
      <div>
        {/* <Route exact path="/" component={Product} /> */}
        <Route path="/home" component={Product} />
        <Route path="/product/:id" component={Product1} />
      </div>
    </HashRouter>
  );
}



export default App;
