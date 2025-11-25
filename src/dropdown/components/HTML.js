import React from 'react'
import { useMediaQuery } from '../tools/useMediaQuery'
import {Tooltip} from '../tools/aayush-ui.jsx'
import { useClickOutside, Substring } from '../Import'
import { TrayTop, TrayBottom, buttonStyle } from '../tools/Tray'
import { Links } from '../App'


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


const HTML = ({ e, onChangeData, keys, any, selection }) => {
  const buttons = buttonStyle
  const match = useMediaQuery("(min-width:850px)");
  const [tooltip, setTooltip] = React.useState("bottom")
  React.useEffect(() => {
    if(!match){
      setTooltip("right-end")
    }
    else{
      setTooltip("bottom")
    }
  }, [match])
  
  const resTray = useMediaQuery("(min-width:850px)");
  let index = keys
  const refRef = React.useRef()
  const [state, setState] = React.useState(selection)
  const [edit, setEdit] = React.useState(false)

  let ref = useClickOutside(() => {
    setState(false);
    setEdit(false)
    let nData = e
    nData.data = refRef.current.innerHTML
    onChangeData(index, nData)
  });

  const [link, setLink] = React.useState(false)

  let sizeRef = useClickOutside(() => {
    setLink(false)
  });
  let Lin = React.useContext(Links)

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
      }} ref={ref} className={`html-div ${state === true ? "element-select" : "element-hover"} no-select`}>
        {state === true && edit !== true ?
          <TrayTop index={keys} EditElement={() => {
            setEdit(true);
            any(true);
          }} /> : ""}
        {edit === true ?
          <div style={{ position: "sticky", top: resTray ? "55px" : "20px_blank" }}>
            <div style={{
              position: "absolute",
              left: match ? 0 : "-80px",
              top: match ? "-70px" : "",
              backgroundColor: "#fff",
              gap: "5px",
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
                    document.execCommand('bold');
                  }}
                    style={buttons}
                  ><b>B</b></div>
                </Tooltip>
                <Tooltip placement={tooltip} title="Italic">
                  <div className='edit-btn' onClick={() => {
                    document.execCommand('italic');
                  }}
                    style={buttons}><i>I</i></div>
                </Tooltip>
                <Tooltip placement={tooltip} title="Underline">
                  <div className='edit-btn' onClick={() => {
                    document.execCommand('underline');
                  }}
                    style={buttons}><u>U</u></div>
                </Tooltip>
                <Tooltip placement={tooltip} title="Strike">
                  <div className='edit-btn' onClick={() => {
                    document.execCommand('strikeThrough');
                  }}
                    style={buttons}><s>Z</s></div>
                </Tooltip>
                <Tooltip placement={tooltip} title="Subscript">
                  <div className='edit-btn' onClick={() => {
                    document.execCommand('subscript');
                  }} style={buttons}><div>S<sub>s</sub></div></div>
                </Tooltip>
                <Tooltip placement={tooltip} title="Superscript">
                  <div className='edit-btn' onClick={() => {
                    document.execCommand('superscript');
                  }} style={buttons}><div>S<sup>s</sup></div></div>
                </Tooltip>
                <div ref={sizeRef}>
                  <Tooltip placement={tooltip} title="Create Link" >
                    <div className='edit-btn' onClick={() => {
                      setLink(link === true ? false : true)
                    }}
                      style={{ ...buttons, height: "100%" }}
                    >
                      <div style={{ display: 'flex', justifyContent: "center", alignItems: "center" }}>
                        <svg width={20} height={20} viewBox="0 0 24 24">
                          <path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"></path>
                        </svg>
                      </div>
                    </div>
                  </Tooltip>

                  <div
                    style={{ overflowY: "auto", maxHeight: "70vh", display: link === true ? "block" : "none", width: "max-content", minWidth: '220px' }}
                    className="dropdown-content-hide"
                  >
                    {Lin[0].map((val) => {
                      return (<Tooltip placement="right-start" title={val.link}><div style={{ textAlign: "start" }}  onClick={() => {
                        document.execCommand('createLink', false, val.link);
                        setLink(false)
                      }} >{Substring(val.link, 25)}</div></Tooltip>)
                    })}
                    <hr style={{ margin: "10px 0", border: "none", borderTop: "0.5px solid #e2e2e2" }} />
                    <Tooltip placement={tooltip} title="Type...">
                      <div onClick={() => {
                        const hi = window.prompt("Enter Link")
                        document.execCommand('createLink', false, hi);
                        setLink(false)
                      }} style={{ textAlign: "start" }}>Type...</div>
                    </Tooltip>
                  </div>
                </div>
                <Tooltip placement={tooltip} title="Unlink">
                  <div className='edit-btn' onClick={() => {
                    document.execCommand('unlink');
                  }} style={buttons}><div style={{ display: 'flex', justifyContent: "center", alignItems: "center" }}>
                      <svg width={20} height={20} viewBox="0 0 24 24">
                        <path d="M17 7h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1 0 1.43-.98 2.63-2.31 2.98l1.46 1.46C20.88 15.61 22 13.95 22 12c0-2.76-2.24-5-5-5zm-1 4h-2.19l2 2H16zM2 4.27l3.11 3.11C3.29 8.12 2 9.91 2 12c0 2.76 2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1 0-1.59 1.21-2.9 2.76-3.07L8.73 11H8v2h2.73L13 15.27V17h1.73l4.01 4L20 19.74 3.27 3 2 4.27z"></path>
                      </svg>
                    </div></div>
                </Tooltip>
                <Tooltip placement={tooltip} title="Justify Left">
                  <div className='edit-btn' onClick={() => {
                    document.execCommand('justifyLeft');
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
                    document.execCommand('justifyCenter');
                  }} style={buttons}><div style={{ display: 'flex', justifyContent: "center", alignItems: "center" }}>
                      <svg width={20} height={20} viewBox="0 0 24 24">
                        <path d="M7 15v2h10v-2H7zm-4 6h18v-2H3v2zm0-8h18v-2H3v2zm4-6v2h10V7H7zM3 3v2h18V3H3z"></path>
                      </svg>
                    </div>
                  </div>
                </Tooltip>
                <Tooltip placement={tooltip} title="Justify Right">
                  <div className='edit-btn' onClick={() => {
                    document.execCommand('justifyRight');
                  }} style={buttons}><div style={{ display: 'flex', justifyContent: "center", alignItems: "center" }}>
                      <svg width={20} height={20} viewBox="0 0 24 24">
                        <path d="M3 21h18v-2H3v2zm6-4h12v-2H9v2zm-6-4h18v-2H3v2zm6-4h12V7H9v2zM3 3v2h18V3H3z"></path>
                      </svg>
                    </div>
                  </div>
                </Tooltip>
                <Tooltip placement={tooltip} title="Justify Full">
                  <div className='edit-btn' onClick={() => {
                    document.execCommand('justifyFull');
                  }} style={buttons}><div style={{ display: 'flex', justifyContent: "center", alignItems: "center" }}>
                      <svg width={20} height={20} viewBox="0 0 24 24">
                        <path d="M3 21h18v-2H3v2zm0-4h18v-2H3v2zm0-4h18v-2H3v2zm0-4h18V7H3v2zm0-6v2h18V3H3z"></path>
                      </svg>
                    </div>
                  </div>
                </Tooltip>
              </div>
            </div></div> : ""}
        <div ref={refRef} placeholder="laborum, nima voluptatibus eaque eos amet" className={e.data === "" && edit !== true ? 'editable-s' : ""} spellCheck={false} contentEditable={edit} onDoubleClick={() => { setEdit(true); setCaretAtEnd(refRef.current); any(true); }} style={{ width: "100%", whiteSpace: "pre-line", wordWrap: "break-all", outline: "none", lineBreak: "anywhere" }} dangerouslySetInnerHTML={{ __html: e.data ? e.data.trim().replaceAll("/n", '<br/>') : "" }}>
        </div>
        {state === true && edit !== true ? <TrayBottom index={keys} /> : ""}
      </div >
    </>
  )
}

export default HTML