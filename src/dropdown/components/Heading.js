import React from 'react'
import { useMediaQuery } from '../tools/useMediaQuery'

import { useClickOutside } from '../Import'
import { TrayTop, buttonStyle, TrayBottom } from '../tools/Tray'
import {Tooltip} from '../tools/aayush-ui.jsx'


function setCaretAtEnd(element) {
  if (!element) {
    console.error("Element not found to set caret.");
    return;
  }
  
  element.focus(); // Ensure the element is focused

  // Modern browsers use Selection and Range objects for complex caret manipulation
  const selection = window.getSelection();
  const range = document.createRange();

  // Set the range to select the content of the element
  // The element.childNodes check is important because an empty div might have no children
  if (element.childNodes.length > 0) {
    // Select the position after the last child node (which places the caret at the end)
    const lastChild = element.childNodes[element.childNodes.length - 1];
    range.setStartAfter(lastChild);
    range.collapse(true); // Collapse the range to a single point (the cursor position)
  } else {
    // If the element is completely empty, set the range start/end to the element itself
    range.selectNodeContents(element);
    range.collapse(false); // The 'false' parameter collapses the range to the end point
  }

  // Remove existing selections and add the new range
  selection.removeAllRanges();
  selection.addRange(range);
}

function WebTechList(e, ev) {
  if (ev === false) {
    if (!document.getElementById(e).classList.contains("show-hide")) { }
    else {
      document.getElementById(e).classList.toggle("show-hide");
    }
  }
  else if (ev !== true) {
    document.getElementById(e).classList.toggle("show-hide");
  }
  else {
    if (!document.getElementById(e).classList.contains("show-hide")) {
      document.getElementById(e).classList.toggle("show-hide");
    }
  }
}



const Heading = ({ e, keys, any, selection }) => {

  const match = useMediaQuery("(min-width:800px)");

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

  const refRef = React.useRef()
  const [state, setState] = React.useState(selection)
  const [edit, setEdit] = React.useState(false)

  let ref = useClickOutside(() => {
    setState(false);
    setEdit(false);
    let nData = e
    nData.data = refRef.current.innerHTML
    nData.styles = styles
  });


  let sizeRef = useClickOutside(() => {
    WebTechList("more-lang", false)
  });

  const [styles, setStyles] = React.useState({})
  React.useEffect(() => {
    if (e.styles) {
      setStyles(e.styles)
    }
    // eslint-disable-next-line
  }, [])

  const buttons = buttonStyle

  let underline = {}
  if (styles.bolt === true) {
    underline = {
      listStyleType: "disc",
      display: "list-item",
      listStylePosition: "inside"
    }
  }
  let pStyle = {
    fontSize: styles.size ? styles.size : "30px",
    fontWeight: styles.bold === true ? "500" : "300",
    fontStyle: styles.italic === true ? "italic" : "normal",
    textDecoration: `${styles.underline === true ? "underline" : ""} ${styles.strike === true ? "line-through" : ""}`,
    textAlign: styles.align === "null" ? "" : styles.align,
    ...underline
  }

  const [font, setFont] = React.useState(styles.size ? styles.size : "30")

React.useEffect(() => {
    if (edit) {
      // This function is called only when isEditing becomes true
      setCaretAtEnd(refRef.current);
    }
  }, [edit]);
  return (
    <>
      <div onClick={() => {
        setState(true);
      }} ref={ref} className={`${state === true ? "element-select" : "element-hover"} no-select`}>
        {state === true && edit !== true ? <TrayTop EditElement={() => {
          setEdit(true);
          any(true);
        }} index={keys} /> : ""}
        {edit === true ?
          <div style={{ position: "sticky", top: "55px" }}>
            <div style={{
              position: "absolute",
              left: match ? 0 : "-80px",
              backgroundColor: "#fff",
              gap: "5px",
              top: match ? "-70px" : "",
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
                <Tooltip placement={tooltip} title="Bold">
                  <div className='edit-btn' onClick={() => {
                    setStyles({ ...styles, bold: styles.bold === true ? false : true })
                  }}
                    style={buttons}
                  ><b>B</b></div>
                </Tooltip>
                <Tooltip placement={tooltip} title="Italic">
                  <div className='edit-btn' onClick={() => {
                    setStyles({ ...styles, italic: styles.italic === true ? false : true })
                  }}
                    style={buttons}><i>I</i></div>
                </Tooltip>
                <Tooltip placement={tooltip} title="Underline">
                  <div className='edit-btn' onClick={() => {
                    setStyles({ ...styles, underline: styles.underline === true ? false : true })
                  }}
                    style={buttons}><u>U</u></div>
                </Tooltip>
                <Tooltip placement={tooltip} title="Strike">
                  <div className='edit-btn' onClick={() => {
                    setStyles({ ...styles, strike: styles.strike === true ? false : true })
                  }}
                    style={buttons}><s>Z</s></div>
                </Tooltip>
                <Tooltip placement={tooltip} title="Bolt">
                  <div className='edit-btn' onClick={() => {
                    setStyles({ ...styles, bolt: styles.bolt === true ? false : true })
                  }}
                    style={{ ...buttons, padding: "10px 10px", minWidth: "40px" }}>
                    <div style={{ width: "10px", height: "10px", backgroundColor: "#000", borderRadius: "50%" }}></div>
                  </div>
                </Tooltip>
                <div ref={sizeRef}>
                  <Tooltip placement={tooltip} title="Font">
                    <div className='edit-btn' onClick={() => {
                      WebTechList("more-lang")
                    }}
                      style={{ ...buttons, width: "min-content", padding: "5px 10px" }}
                    >
                      <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                        <input value={font} onChange={(e) => {
                          setStyles({ ...styles, size: `${e.target.value}px` })
                          setFont(e.target.value.replace(/[a-z]/gi, ''))
                        }} onClick={() => {
                          WebTechList("more-lang", true)
                        }} style={{ maxWidth: match ? "30px" : "20px", fontSize: match ? "13px" : "10px", height: match ? "inherit" : "20px", outline: "none", border: "none", backgroundColor: "inherit", textAlign: "center" }} maxLength={3} />
                        <div>
                          {match ? <small style={{ marginLeft: "2px" }}>px</small> : ""}
                        </div>
                      </div>
                    </div>
                  </Tooltip>

                  <div
                    id="more-lang"
                    style={{ overflowY: "auto", maxHeight: "70vh" }}
                    className="dropdown-content-hide"
                  >
                    {[12, 24, 30].map((val, key) => {
                      return (<div key={key}
                        className="normal"
                        to="/profile"
                        style={{ display: "flex", alignItems: "center" }}
                        onClick={() => {
                          setStyles({ ...styles, size: `${val}px` })
                          setFont(val)
                        }}
                      >
                        {val}
                      </div>)
                    })}
                  </div>
                </div>
                <Tooltip placement={tooltip} title="Justify Left">
                  <div className='edit-btn' onClick={() => {
                    setStyles({ ...styles, align: styles.align !== "left" ? "left" : "null" })
                  }} style={buttons}><div style={{ display: 'flex', justifyContent: "center", alignItems: "center" }}>
                      <svg width={20} height={20} viewBox="0 0 24 24">
                        <path d="M15 15H3v2h12v-2zm0-8H3v2h12V7zM3 13h18v-2H3v2zm0 8h18v-2H3v2zM3 3v2h18V3H3z">
                        </path>
                      </svg>
                    </div>
                  </div>
                </Tooltip>
                <Tooltip placement={tooltip} title="Justify Center">
                  <div className='edit-btn' onClick={() => {
                    setStyles({ ...styles, align: styles.align !== "center" ? "center" : "null" })
                  }} style={buttons}><div style={{ display: 'flex', justifyContent: "center", alignItems: "center" }}>
                      <svg width={20} height={20} viewBox="0 0 24 24">
                        <path d="M7 15v2h10v-2H7zm-4 6h18v-2H3v2zm0-8h18v-2H3v2zm4-6v2h10V7H7zM3 3v2h18V3H3z"></path>
                      </svg>
                    </div>
                  </div>
                </Tooltip>
                <Tooltip placement={tooltip} title="Justify Right">
                  <div className='edit-btn' onClick={() => {
                    setStyles({ ...styles, align: styles.align !== "right" ? "right" : "null" })
                  }} style={buttons}><div style={{ display: 'flex', justifyContent: "center", alignItems: "center" }}>
                      <svg width={20} height={20} viewBox="0 0 24 24">
                        <path d="M3 21h18v-2H3v2zm6-4h12v-2H9v2zm-6-4h18v-2H3v2zm6-4h12V7H9v2zM3 3v2h18V3H3z"></path>
                      </svg>
                    </div>
                  </div>
                </Tooltip>
                <Tooltip placement={tooltip} title="Justify Full">
                  <div className='edit-btn' onClick={() => {
                    setStyles({ ...styles, align: styles.align !== "justify" ? "justify" : "null" })
                  }} style={buttons}><div style={{ display: 'flex', justifyContent: "center", alignItems: "center" }}>
                      <svg width={20} height={20} viewBox="0 0 24 24">
                        <path d="M3 21h18v-2H3v2zm0-4h18v-2H3v2zm0-4h18v-2H3v2zm0-4h18V7H3v2zm0-6v2h18V3H3z"></path>
                      </svg>
                    </div>
                  </div>
                </Tooltip>
              </div>
            </div></div> : ""}
        <p placeholder="Type heading.." className={e.data === "" && edit !== true ? 'editable' : ""} ref={refRef} spellCheck={false} contentEditable={edit} onDoubleClick={() => { setEdit(true); any(true); }} style={{ width: "100%", wordWrap: "break-word", outline: "none", lineBreak: "anywhere", minHeight: "100%", ...pStyle }}>
          {e.data}
        </p>
        {state === true && edit !== true ? <TrayBottom index={keys} /> : ""}
      </div >
    </>
  )
}

export default Heading