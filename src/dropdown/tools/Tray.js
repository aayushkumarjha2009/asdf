import { useMediaQuery } from './useMediaQuery'
import React from 'react'
import { ArrData, Selection, Update } from '../App'
import { AddDrawer } from '../Editor'
import {Tooltip} from '../tools/aayush-ui.jsx'


export const buttonStyle = {
  cursor: "pointer",
  paddingRight: "20px",
  paddingLeft: "20px",
  paddingTop: "5px",
  paddingBottom: "5px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  width: "30px",
  textAlign: "center",
  userSelect: "none"
}

export const TrayTop = ({ top, index, EditElement }) => {
  const { setSelect } = React.useContext(Selection)
  const { setUpdate, update } = React.useContext(Update)
  const { setData, data } = React.useContext(ArrData)
  const match = useMediaQuery("(min-width:700px)");
  const buttons = buttonStyle



  const toolMatch = useMediaQuery("(max-width:600px)");
  const [tooltip, setTooltip] = React.useState("bottom")
  React.useEffect(() => {
    if(!toolMatch){
      setTooltip("right-end")
    }
    else{
      setTooltip("bottom")
    }
  }, [toolMatch])

  const changeIndexMinus = () => {
    let e = index
    const arr = data
    if (e > 0 && e < arr.length) {
      const arr1 = arr[e]
      arr[e] = arr[e - 1]
      arr[e - 1] = arr1
      setData(arr)
      setSelect(e - 1)
      setUpdate(update === "true" ? "sfsf" : "true")
    }
  }
  const changeIndexPlus = () => {
    let e = index
    const arr = data
    if (e >= 0 && e < (arr.length - 1)) {
      const arr1 = arr[e]
      arr[e] = arr[e + 1]
      arr[e + 1] = arr1
      setData(arr)
      setSelect(e + 1)
      setUpdate(update === "true" ? "sfsf" : "true")
    }
  }
  const DeleteItem = () => {
    let e = index
    let arr = []
    // eslint-disable-next-line
    data.map((val, index) => {
      if (index !== e) {
        arr.push(val)
      }
    })
    setUpdate(update === "true" ? "sfsf" : "true")
    setData(arr)
  }
  const { setAddElementDrawer, setDrawerSplice } = React.useContext(AddDrawer)
  return (<>
    <div style={{ // position: "sticky", top: "55px"
    }}>
      <div style={{
        position: "absolute",
        // left: match ? 0 : "-1 0 0px",
        left: match ? "" : "-80px",
        backgroundColor: "#fff",
        gap: "5px",
        right: match ? 0 : "",
        top: match ? top === "small" ? "-60px" : "-70px" : "",
        maxHeight: "max-content",
        display: "flex",
        // width: "min-content",
        color: "#000",
        padding: "7px 10px",
        borderRadius: "5px",
        boxShadow: "#d8d8d8 1px 2px 5px"
      }} className={``}>
        <div style={{
          display: "flex", gap: "5px", position: "sticky", top: "0", flexDirection: match ? "row" : "column"
        }}>
          <Tooltip placement={tooltip} title="Move to Top">
            <div className='edit-btn' onClick={() => {
              changeIndexMinus(index)
            }}
              style={buttons}
            >
              <div style={{ display: 'flex', justifyContent: "center", alignItems: "center" }}>
                <svg viewBox="0 0 24 24" height={20} width={20}><path d="M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6z"></path></svg>
              </div>
            </div>
          </Tooltip>
          <Tooltip placement={tooltip} title="Move to Bottom">
            <div className='edit-btn' onClick={() => {
              changeIndexPlus()
            }}
              style={buttons}
            >
              <div style={{ display: 'flex', justifyContent: "center", alignItems: "center" }}>
                <svg viewBox="0 0 24 24" height={20} width={20}><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"></path></svg>
              </div>
            </div>
          </Tooltip>
          <Tooltip placement={tooltip} title="Edit Element">
            <div className='edit-btn' onClick={() => {
              if (EditElement) {
                EditElement()
              }
            }}
              style={buttons}
            >
              <div style={{ display: 'flex', justifyContent: "center", alignItems: "center" }}>
                <svg viewBox="0 0 24 24" height={20} width={20}>
                  <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34a.9959.9959 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"></path>
                </svg>
              </div>
            </div>
          </Tooltip>
          <Tooltip placement={tooltip} title="Delete Element">
            <div className='edit-btn' onClick={() => {
              DeleteItem()
            }}
              style={buttons}
            >
              <div style={{ display: 'flex', justifyContent: "center", alignItems: "center" }}>
                <svg viewBox="0 0 24 24" height={20} width={20}>
                  <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"></path>
                </svg>
              </div>
            </div>
          </Tooltip>
          <Tooltip placement={tooltip} title="Add element above">
            <div className='edit-btn' onClick={() => {
              setAddElementDrawer(true);
              setDrawerSplice(index)
            }}
              style={buttons}>+</div>
          </Tooltip>
        </div>
      </div>

    </div>
  </>)
}


export const TrayBottom = ({ index }) => {
  index = index + 1
  const match = useMediaQuery("(min-width:700px)");

  const toolMatch = useMediaQuery("(min-width:850px)");
  const [tooltip, setTooltip] = React.useState("bottom")
  React.useEffect(() => {
    if(!toolMatch){
      setTooltip("right-end")
    }
    else{
      setTooltip("bottom")
    }
  }, [toolMatch])


  const buttons = buttonStyle
  const { setAddElementDrawer, setDrawerSplice } = React.useContext(AddDrawer)
  return (<>
    <div style={{ // position: "sticky", top: "55px"
    }}>
      <div style={{
        position: "absolute",
        backgroundColor: "#fff",
        gap: "5px",
        right: 0,
        bottom: "-60px",
        maxHeight: "max-content",
        display: "flex",
        color: "#000",
        // padding: "7px 10px",
        borderRadius: "5px",
        boxShadow: "#d8d8d8 1px 2px 5px"
      }}>
        <div style={{
          display: "flex", gap: "5px", position: "sticky", top: "0", flexDirection: match ? "row" : "column"
        }}>
          <Tooltip placement={tooltip} title="Add Element to Bottom">
            <div className='edit-btn' onClick={() => {
              setDrawerSplice(index)
              setAddElementDrawer(true)
            }}
              style={{ ...buttons, width: "50px", height: "40px", }}
            >
              <div>+</div>
            </div>
          </Tooltip>
        </div>
      </div>

    </div>
  </>)
}


