import React from 'react';
import Editor from './Editor'
import './index.css';

export const ArrData = React.createContext()
export const Update = React.createContext()
export const Selection = React.createContext()
export const Links = React.createContext()

export const reducer = (state, action) => {
  return (action)
}

const links = [
  {
    link: "/"
  },
  {
    link: "/homve"
  },
]

const App = (props) => {
  const [data, setData] = React.useReducer(reducer, [])
  const [update, setUpdate] = React.useReducer(reducer, "init")
  const [select, setSelect] = React.useState()

  React.useEffect(() => {
    const getArr = async () => {
      try{
        if(typeof props.data === "object"){
          setData(props.data)
        }
        else{
          setData([])
        }
      }
      catch{
      }
    }
    getArr()
  }, [])

  let name = props.name
  if(name === "" || name === undefined){
    name = "I stand with you"
  }
  const [html, setHTML] = React.useState(<></>)
  React.useEffect(() => {
    setHTML(<>
      <Update.Provider value={{ update, setUpdate }}>
        <ArrData.Provider value={{ data, setData }}>
          <Selection.Provider value={{ select, setSelect }}>
            <Links.Provider value={[links]}>
              <Editor onSave={(e) => {props.onSave(e)}} onClose={(e) => {props.onClose(e)}} name={name} back={"/"}/>
            </Links.Provider>
          </Selection.Provider>
        </ArrData.Provider>
      </Update.Provider>
    </>)
    // eslint-disable-next-line
  }, [data, update])
  localStorage.setItem("data", JSON.stringify(data))
  return (
    html
  )
}

export {App}