// import React from 'react';
// import Editor from './Editor'

// export const ArrData = React.createContext()
// export const Update = React.createContext()
// export const Selection = React.createContext()
// export const Links = React.createContext()

// export const reducer = (state, action) => {
//   return (action)
// }

// const links = [
//   {
//     link: "/"
//   },
//   {
//     link: "/homve"
//   },
// ]

// const App = () => {
//   const [data, setData] = React.useReducer(reducer, [])
//   const [update, setUpdate] = React.useReducer(reducer, "init")
//   const [select, setSelect] = React.useState()

//   React.useEffect(() => {
//     if (localStorage.getItem("data")) {
//       setData(JSON.parse(localStorage.getItem("data")))
//     }
//     else {
//       setData([{ type: "html", data: "sfdkjlsfdsdf" }])
//     }
//   }, [])

//   const [html, setHTML] = React.useState(<></>)
//   React.useEffect(() => {
//     setHTML(<>
//       <Update.Provider value={{ update, setUpdate }}>
//         <ArrData.Provider value={{ data, setData }}>
//           <Selection.Provider value={{ select, setSelect }}>
//             <Links.Provider value={[links]}>
//               <Editor />
//             </Links.Provider>
//           </Selection.Provider>
//         </ArrData.Provider>
//       </Update.Provider>
//     </>)
//     // eslint-disable-next-line
//   }, [data, update])
//   return (
//     html
//   )
// }

// export default App




export const Substring = (str, len) => {
  let length;
  if (len) {
    length = len
  }
  else {
    length = 12
  }
  if (str) {
    if (str.length >= length) {
      return (str.substring(0, length) + "..")
    }
    else {
      return str
    }
  }
}