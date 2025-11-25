import React from 'react'
import { BrowserRouter, Route, Switch, useLocation } from 'react-router-dom'
import {App as Dropdown} from './dropdown/App'
import Dropd from './Dropd'
const App = () => {
  return (<>
    
                  <BrowserRouter>
                <Switch>
                  <Route exact path={"/dropdown"}><Dropdown onSave={() => {console.log("save")}} name={"Editor"} data={'[{type: "html", data: ""}]'} /></Route>
                  <Route exact path={"/dropdown-d"}><Dropd /></Route>
                </Switch>
              </BrowserRouter>
  </>)
}

export default App