import React from 'react'
import { useClickOutside, Substring } from '../Import'
import { TrayTop, TrayBottom } from '../tools/Tray'
import { buttonStyle } from '../tools/Tray'
import { useMediaQuery } from '../tools/useMediaQuery'
import {Tab} from '../tools/aayush-ui';
import { Button, Tabs, Checkbox, Dialog, DialogActions, DialogContent, DialogTitle } from '../tools/aayush-ui';
import { useTheme } from '../tools/aayush-ui';
import { tabsClasses } from '../tools/aayush-ui';
import { styled } from '../tools/aayush-ui';
import {Tooltip} from '../tools/aayush-ui.jsx'
import { ArrData, Links, Update } from '../App';

const Inputs = ({ val, index, changeElement, styles, DeleteElement }) => {
  let Lin = React.useContext(Links)

  const changeStyle = (e) => {
    let styles = {}
    if (val.styles) {
      styles = val.styles
    }
    styles = { ...styles }
    styles[e] = (styles[e] === true ? false : true)
    changeElement(index, { ...val, styles }, true)
  }

  const [checked, setChecked] = React.useState(val.href ? val.href.link === true ? true : false : false);

  const buttons = buttonStyle
  let ref = React.useRef()
  if (Lin.length === 0) {
    Lin = []
  }
  const [show, setShow] = React.useState(false)
  let refRef = useClickOutside(() => {
    setShow(false);
  });
  const [input, setInput] = React.useState(val.href ? val.href.href ? val.href.href : "" : "")
  let grey = "#efefef"
  return (<>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 40px", marginTop: "10px" }}>
        <input onChange={() => {
          changeElement(index, { ...val, name: ref.current ? ref.current.value : "" }, true)
        }} spellCheck={false} ref={ref} defaultValue={val.name} style={{
          outline: 'none',
          border: "1px solid #e2e2e2",
          padding: "10px 15px",
          width: "100%",
          ...styles
        }} />
                          <div className='edit-btn' onClick={() => {
                            DeleteElement(index)
                          }}
                            style={buttons}
                          >
                            <div style={{ display: 'flex', justifyContent: "center", alignItems: "center" }}>
                              <svg viewBox="0 0 24 24" height={20} width={20}>
                                <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"></path>
                              </svg>
                            </div>
                          </div>
      </div>

  </>)
}


const InCorrect = ({ e, closeDialog, Save }) => {
  const buttons = { ...buttonStyle, paddingTop: "8px", paddingBottom: "8px" }
  const [expanded, setExpanded] = React.useState();
  const [data, setData] = React.useState(e)
  const [tab, setTab] = React.useState(0)

  const handleChange = (panel) => (event, newExpanded) => {
    setExpanded(newExpanded ? panel : false);
  };

  const DeleteElement = (inde) => {
    let nData = []
    if (data.data) {
      // eslint-disable-next-line
      data.data.map((val, index) => {
        if (index !== inde) {
          nData.push(val)
        }
      })
    }
    setExpanded()
    setData({ ...data, data: nData })
  }

  const changeElement = (inde, datas, bool) => {
    let nData = []
    if (data.data) {
      // eslint-disable-next-line
      data.data.map((val, index) => {
        if (index !== inde) {
          nData.push(val)
        }
        else {
          if (bool === true) {
            if (datas) {
              nData.push(datas)
            }
          }
        }
      })
    }
    // setExpanded()
    setData({ ...data, data: nData })
  }


  const changeIndexMinus = (index) => {
    let e = index
    const arr = data.data
    if (e > 0 && e < arr.length) {
      const arr1 = arr[e]
      arr[e] = arr[e - 1]
      arr[e - 1] = arr1
      setData({ ...data, data: arr })
      setExpanded(e - 1)
    }
  }


  const changeIndexPlus = (index) => {
    let e = index
    const arr = data.data
    if (e >= 0 && e < arr.length) {
      const arr1 = arr[e]
      arr[e] = arr[e + 1]
      arr[e + 1] = arr1
      setData({ ...data, data: arr })
      setExpanded(e + 1)
    }
  }


  return (<>
    <>
      <DialogTitle id="responsive-dialog-title" style={{ borderBottom: "1px solid #e2e2e2" }}>
        {"All Lists"}
        <Tabs style={{ marginTop: "10px" }} value={tab} sx={{
          [`& .${tabsClasses.scrollButtons}`]: {
            '&.Mui-disabled': { opacity: 0.3 },
          },
        }}
          variant="scrollable"
          allowScrollButtonsMobile>
          {["Lists", "Styles"].map((val, index) => {
            return (
              <Tab
                label={val}
                key={index}
                onClick={() => {
                  setTab(index)
                }}
                sx={{
                  borderRadius: "0",
                  background: "#fff",
                  padding: "10px 20px",
                }}
              />
            );
          })}
        </Tabs>
      </DialogTitle>
      <DialogContent>
        {tab === 0 ? <div style={{ marginTop: "20px" }}>
          {data.data ? data.data.map((val, index) => {
            const style = {
              fontWeight: val.styles ? val.styles.bold === true ? "bold" : "normal" : "normal",
              fontStyle: val.styles ? val.styles.italic === true ? "italic" : "normal" : "normal",
              textDecoration: val.styles ? val.styles.underline === true ? "underline" : "auto" : "auto",
            }
            return (
                  <Inputs styles={style} DeleteElement={(e) => {DeleteElement(e)}} changeElement={(inde, data, bool) => {
                    changeElement(inde, data, bool)
                  }} val={val} index={index} />
            )
          }) : ""}
          {data.data ? data.data.length === 0 ? "No Lists" : "" : ""}
        </div> : <>
          <div style={{ marginTop: "20px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
            <div style={{ display: "flex", justifyContent: "start", alignItems: "center" }}>
              Type
            </div>
            <div style={{ display: "flex", justifyContent: "end", alignItems: "center" }}>
              <select defaultValue={data.style ? data.style.listType ? data.style.listType : "" : ""} onChange={(e) => {
                setData({ ...data, style: {...data.style, listType: e.target.value} })
              }} name="" id="" style={{ padding: "10px", border: "none", outline: "none", backgroundColor: "#fff" }}>
                <option value="disc">Bolt</option>
                <option value="number">Numbers</option>
              </select>
            </div>
          </div>
        </>}
      </DialogContent>
      <DialogActions style={{ borderTop: "1px solid #e2e2e2", padding: "15px 30px" }}>
        <div style={{ display: "flex", flexDirection: "row", width: "100%", justifyContent: "center", alignItems: "center", gap: "10px" }}>
          <div onClick={() => {
            let nData = [];
            if (data.data) {
              // eslint-disable-next-line
              data.data.map((val) => {
                nData.push(val)
              })
            }
            nData.push({ name: "" })
            setData({ ...data, data: nData })
            setTab(0)
          }}>
            <div style={{ ...buttonStyle, border: "1px solid #e2e2e2", width: "40px", height: "40px" }} className='no-select edit-btn'>+</div>
          </div>
          <div style={{ display: "flex", width: "100%", justifyContent: "end", gap: "10px" }}>
            <Button onClick={() => {
              closeDialog()
            }} variant="outlined">
              Discard
            </Button>
            <Button variant={"contained"} onClick={() => {
              Save(data)
            }}>
              Save
            </Button>
          </div>
        </div>
      </DialogActions>
    </>
  </>)
}

const List = ({ e, keys, selection }) => {
  const { setUpdate, update } = React.useContext(Update)
  const { setData, data } = React.useContext(ArrData)
  const [state, setState] = React.useState(selection)

  let ref = useClickOutside(() => {
    setState(false);
  });

  const [open, setOpen] = React.useState(false);
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const Save = (e) => {
    let nData = []
    // eslint-disable-next-line
    data.map((val, index) => {
      if (index === keys) {
        val = e
      }
      nData.push(val)
    })
    setData(nData)
    setUpdate(update === "true" ? "sfsf" : "true")
    handleClose()
  }


  const closeDialog = () => {
    const confirm = window.confirm("Sure to Discard")
    if (confirm === true) {
      handleClose()
    }
  }
  if(e.data){}
  else{
    e.data = []
  }
  return (
    <div>
      <div style={{ minHeight: "50px" }} placeholder="Add lists to here by clicking on pencil button by selecting this element." ref={ref} onDoubleClick={() => { handleClickOpen(); setState(false) }} className={`${state === true ? "element-select" : "element-hover"} no-select ${e.data.length <= 0 && open !== true ? 'editable-s' : ""}`} onClick={() => {
        setState(true)
      }}>
        {state === true ? <TrayTop EditElement={handleClickOpen} index={keys} /> : ""}
        <ol style={{ listStylePosition: "inside", listStyleType: e.style ? e.style.listType ? e.style.listType : "disc" : "disc", pointerEvents: "all" }}>
          {e ? e.data ? e.data.map((val, index) => {
            const style = {
              fontWeight: val.styles ? val.styles.bold === true ? "bold" : "normal" : "normal",
              fontStyle: val.styles ? val.styles.italic === true ? "italic" : "normal" : "normal",
              textDecoration: val.styles ? val.styles.underline === true ? "underline" : "auto" : "auto",
            }
            let isLink = false
            if (val.href) {
              if (val.href.link === true) {
                isLink = true
              }
            }
            if (isLink === true) {
              return (<li key={index} style={{ fontSize: "large", ...style }}>

                <a className='li-link' href={val.href.href ? val.href.href : ""}>{val.name}</a></li>)
            }
            else {
              return (<li key={index} style={{ fontSize: "large", ...style }}>{val.name}</li>)
            }
          }) : "" : ""}
        </ol>
        {state === true ? <TrayBottom index={keys} /> : ""}
      </div>
      <div>
        {open ? <Dialog
          fullScreen={fullScreen}
          fullWidth={true}
          onClose={closeDialog}
          open={open}
        >
          <InCorrect closeDialog={closeDialog} Save={(e) => {
            Save(e)
          }} handleClose={handleClose} e={e} />
        </Dialog> : ""}

      </div>
    </div>
  )
}

export default List

