    import React from 'react'
    import { useClickOutside, Substring } from '../Import'
    import { TrayTop, TrayBottom } from '../tools/Tray'
    import { buttonStyle } from '../tools/Tray'
    import {Tooltip} from '../tools/aayush-ui.jsx'

    import { Button, Checkbox, Dialog, DialogActions, DialogContent, DialogTitle } from '../tools/aayush-ui';
    import { useTheme } from '../tools/aayush-ui.jsx';
    import { useMediaQuery } from '../tools/useMediaQuery'
    import { styled } from '../tools/aayush-ui.jsx';
    import {MuiAccordion} from '../tools/aayush-ui.jsx';
    import {MuiAccordionSummary} from '../tools/aayush-ui.jsx';
    import {MuiAccordionDetails} from '../tools/aayush-ui.jsx';
    import { ArrData, Links, Update } from '../App';


    const Accordion = styled((props) => (
    <MuiAccordion disableGutters elevation={0} square {...props} />
    ))(({ theme }) => ({
    border: `1px solid ${theme.palette.divider}`,
    '&:not(:last-child)': {
    borderBottom: 0,
    },
    '&:before': {
    display: 'none',
    },
    }));

    const AccordionSummary = styled((props) => (
    <MuiAccordionSummary
    {...props}
    />
    ))(({ theme }) => ({
    wordBreak: 'break-word',
    backgroundColor:
    theme.palette.mode === 'dark'
      ? 'rgba(255, 255, 255, .05)'
      : 'rgba(0, 0, 0, .01)',
    flexDirection: 'row-reverse',
    '& .MuiAccordionSummary-expandIconWrapper.Mui-expanded': {
    transform: 'rotate(90deg)',
    },
    '& .MuiAccordionSummary-content': {
    marginLeft: theme.spacing(1),
    },
    }));

    const AccordionDetails = styled(MuiAccordionDetails)(({ theme }) => ({
    padding: "10px",
    borderTop: '1px solid rgba(0, 0, 0, .125)',
    }));


    const NexInp = ({ de, index, changeLink, changeValue, ind, val, styles, deleteValue }) => {

    let Lin = React.useContext(Links)

    const [checked, setChecked] = React.useState(de.href ? de.href.link === true ? true : false : false);

    let ref = React.useRef()
    if (Lin.length === 0) {
    Lin = []
    }
    const [show, setShow] = React.useState(false)
    let refRef = useClickOutside(() => {
    setShow(false);
    });
    const [input, setInput] = React.useState(de.href ? de.href.href ? de.href.href : "" : "")
    let grey = "#efefef"

    // eslint-disable-next-line
    var items = []
    // eslint-disable-next-line
    if (val.items) { items = val.items }

    return (<><Accordion>
    <AccordionSummary>
      <p style={{ fontSize: "14px" }}>{Substring(de.name)}</p>
    </AccordionSummary>
    <AccordionDetails>
      <div style={{ padding: "10px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 40px", marginTop: "10px" }}>
          <div>
            <input spellCheck={false} ref={ref} defaultValue={de.name} style={{
              outline: 'none',
              border: "1px solid #e2e2e2",
              padding: "10px 15px",
              width: "100%",
              ...styles
            }} />
          </div>
          <div>
            <div onClick={() => {
              changeValue(index, ind, ref.current.value)
            }} style={{ ...buttonStyle, border: "1px solid #e2e2e2", width: "100%", height: "100%" }} className='no-select edit-btn'>
              <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                <svg width={20} height={20} viewBox="0 0 24 24" data-testid="DoneIcon" aria-label="fontSize large"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z"></path></svg>
              </div>
            </div>
          </div>
        </div>
        <div style={{ marginTop: "10px", }}>
          <small className="text-topic">Is this a link?</small>
          <div style={{ marginTop: "5px", display: "flex", flexDirection: "row" }}>
            <Checkbox
              checked={checked}
              onChange={(e) => {
                setChecked(e.target.checked);
                changeLink(index, ind, refRef.current.value, e.target.checked)
              }}
            />
            <div ref={refRef} style={{ width: "100%", backgroundColor: checked === true ? "#fff" : grey }}>
              <div style={{
                border: "1px solid #e2e2e2",
                padding: "10px 15px",
                display: "grid",
                gridTemplateColumns: "1fr 40px"
              }}>
                <input value={input} onChange={(e) => {
                  setInput(e.target.value)
                  changeLink(index, ind, refRef.current.value, e.target.checked)

                }} onClick={() => { setShow(false) }} disabled={checked === true ? false : true} spellCheck={false} defaultValue={val.name} style={{
                  outline: 'none',
                  border: 'none',
                  width: "100%",
                  backgroundColor: checked === true ? "#fff" : grey
                }} />
                <div onClick={() => {
                  setShow(show === true ? false : true)
                }} style={{ width: "40px", display: "flex", justifyContent: "center", alignItems: 'center' }}>
                  <svg
                    width="20"
                    height="20"
                    focusable="false"
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    data-testid="ExpandMoreIcon"
                  >
                    <path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path>
                  </svg>

                </div>
              </div>
              <div
                id="more-lang"
                style={{ overflowY: "auto", maxHeight: "70vh", width: "calc(100% - 50px)", right: "0" }}
                className={`dropdown-content-hide ${show === true ? "show-hide" : ""}`}
              >
                {Lin[0].map((vals, key) => {
                  return (<div key={key}
                    className="normal"
                    to="/profile"
                    style={{ display: "flex", alignItems: "center" }}
                    onClick={() => {
                      setInput(vals.link)
                      changeLink(index, ind, vals.link, checked)
                    }}
                  >
                    {vals.link}
                  </div>)
                })}
              </div>
            </div>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 50px" }}>
          <div></div>
          <div style={{ marginTop: "20px" }}>
            <div>
              <div onClick={() => {
                deleteValue(index, ind)
              }} style={{ ...buttonStyle, width: "100%", height: "100%" }} className='no-select edit-btn'>
                <div style={{ display: "flex", padding: "10px", justifyContent: "center", alignItems: "center" }}>
                  <svg viewBox="0 0 24 24" height={20} width={20}>
                    <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"></path>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AccordionDetails>
    </Accordion></>)
    }


    const Inputs = ({ data, setData, val, index, styles }) => {
    let Lin = React.useContext(Links)
    if (Lin.length === 0) {
    Lin = []
    }
    let items = []
    if (val.items) { items = val.items }

    const changeValue = (i, ind, value) => {
    let nd = []
    // eslint-disable-next-line
    data.data.map((vals, is) => {
      if (is === i) {
        // eslint-disable-next-line
        vals.items.map((valse, inds) => {
          if (inds === ind) {
            valse.name = value
          }
        })
      }
      nd.push(vals)
    })
    setData({ ...data, data: nd })
    }


    const changeLink = (i, ind, value, check) => {
    let nd = []
    // eslint-disable-next-line
    data.data.map((vals, is) => {
      if (is === i) {
        // eslint-disable-next-line
        vals.items.map((valse, inds) => {
          if (inds === ind) {
            let href = { ...valse.href, href: value, link: check }
            valse.href = href
          }
        })
      }
      nd.push(vals)
    })
    setData({ ...data, data: nd })
    }

    const deleteValue = (i, ind, value, check) => {
    let nd = []
    // eslint-disable-next-line
    data.data.map((vals, is) => {
      if (is === i) {
        let items = []
        // eslint-disable-next-line
        vals.items.map((valse, inds) => {
          if (inds === ind) {
            valse.name = value
          }
          else {
            items.push(valse)
          }
        })
        vals.items = items
      }
      nd.push(vals)
    })
    setData({ ...data, data: nd })
    }
    return (<div style={{ display: "flex", flexDirection: "column" }}>{items.map((de, ind) => {

    return (
      <NexInp deleteValue={(i, ind, value) => {
        deleteValue(i, ind, value)
      }} changeValue={(i, ind, value) => {
        changeValue(i, ind, value)
      }} changeLink={(i, ind, value, check) => {
        changeLink(i, ind, value, check)
      }} styles={styles} index={index} val={val} de={de} ind={ind} />
    )
    })}</div>)
    }


    const InCorrect = ({ keys, e, closeDialog, Save }) => {
    const buttons = { ...buttonStyle, paddingTop: "8px", paddingBottom: "8px" }
    const [expanded, setExpanded] = React.useState();
    const [data, setData] = React.useState(e)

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
      </DialogTitle>
      <DialogContent>
        <div style={{ marginTop: "20px" }}>
          {data.data ? data.data.map((val, index) => {
            const style = {
              fontWeight: val.styles ? val.styles.bold === true ? "bold" : "normal" : "normal",
              fontStyle: val.styles ? val.styles.italic === true ? "italic" : "normal" : "normal",
              textDecoration: val.styles ? val.styles.underline === true ? "underline" : "auto" : "auto",
            }
            let numb = (index === 0 ? "st" : index === 1 ? "nd" : index === 2 ? "rd" : "th")
            return (
              <Accordion expanded={expanded === index} onChange={handleChange(index)}>
                <AccordionSummary>
                  {/* <div style={{ width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr" }}>
                    {val.items ? val.items.map((vals) => {
                      return (<p>{Substring(vals.name)}</p>)
                    }) : ""}
                  </div> */}
                  <p>{index + 1}<sup>{numb}</sup> row</p>
                </AccordionSummary>
                <AccordionDetails>
                  <Inputs data={data} setData={setData} keys={keys} styles={style} changeElement={(inde, data, bool) => {
                    changeElement(inde, data, bool)
                  }} val={val} index={index} />
                  <div style={{ display: "flex", width: "100%", justifyContent: "end", alignItems: "center", marginTop: "10px" }}>
                    <div style={{
                      position: "relative",
                      backgroundColor: "#fff",
                      gap: "5px",
                      right: 0,
                      maxHeight: "max-content",
                      display: "flex",
                      color: "#000",
                      padding: "7px 10px",
                      borderRadius: "5px",
                      // boxShadow: "#d8d8d8 1px 2px 5px",
                      width: "fit-content"
                    }} className={``}>
                      <div style={{
                        display: "flex", gap: "5px", position: "sticky", top: "0", flexDirection: "row"
                      }}>
                        <Tooltip title="Add Item">
                          <div className='edit-btn' onClick={() => {
                            let nData = [];
                            if (data.data) {
                              // eslint-disable-next-line
                              data.data.map((val, ind) => {
                                if (ind === index) {
                                  let items = []
                                  if (val.items) { items = val.items }
                                  items.push({})
                                  val = { ...val, items: items }
                                }
                                nData.push(val)
                              })
                            }

                            setData({ ...data, data: nData })
                          }}
                            style={buttons}
                          >
                            <div style={{ display: 'flex', justifyContent: "center", alignItems: "center" }}>
                              +
                            </div>
                          </div>
                        </Tooltip>
                        <Tooltip title="Move to Top">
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
                        <Tooltip title="Move to Bottom">
                          <div className='edit-btn' onClick={() => {
                            changeIndexPlus(index)
                          }}
                            style={buttons}
                          >
                            <div style={{ display: 'flex', justifyContent: "center", alignItems: "center" }}>
                              <svg viewBox="0 0 24 24" height={20} width={20}><path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"></path></svg>
                            </div>
                          </div>
                        </Tooltip>
                        <Tooltip title="Delete Element">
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
                        </Tooltip>
                      </div>
                    </div>

                  </div>
                </AccordionDetails>
              </Accordion>
            )
          }) : ""}
          {data.data ? data.data.length === 0 ? "No Lists" : "" : ""}
        </div>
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
            nData.push({ items: [] })
            setData({ ...data, data: nData })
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






    const Table = ({ keys, selection, e }) => {
    let arr = e.data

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
    const closeDialog = () => {
    const confirm = window.confirm("Sure to Discard")
    if (confirm === true) {
      handleClose()
    }
    }

    const handleClose = () => {
    setOpen(false);
    };


    const { setUpdate, update } = React.useContext(Update)
    const { setData, data } = React.useContext(ArrData)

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
    return (
    <div>
      <div ref={ref} className={`${state === true ? "element-select" : "element-hover"} no-select`} onDoubleClick={() => { handleClickOpen(); setState(false) }} onClick={() => {
        setState(true)
      }}>
        {state === true ? <TrayTop EditElement={() => {
          setOpen(true)
        }} index={keys} /> : ""}
        <div style={{ pointerEvents: state === true ? "" : "none" }}>
          <table style={{ width: "100%", minHeight: arr.length > 0 ? "" : "100px", border: "1px solid #e2e2e2", borderRadius: "10px" }}>
            {arr.length > 0 ? "" : <div style={{ padding: "20px", color: "#979797" }}>Table</div>}
            <tbody>
              {arr.map((val, index) => {
                let items = []
                if (val.items) { items = val.items }

                let hi = items.map(() => { return '1fr' })
                return <tr key={index} style={{ borderTopLeftRadius: index === 0 ? "10px" : "", borderTopRightRadius: index === 0 ? "10px" : "", display: "grid", gridTemplateColumns: items.length === 0 ? "1fr" : hi.join(" "), borderBottomLeftRadius: index === (arr.length - 1) ? "10px" : "", borderBottomRightRadius: index === (arr.length - 1) ? "10px" : "" }} className={`${val.type === "header" ? "tr-header-hover" : "tr-hover"}`}>
                  {items.length === 0 ? <><td style={{ padding: "10px 30px", borderBottom: index === (arr.length - 1) ? "none" : "1px solid #e2e2e2", color: val.type === "header" ? "white" : "#4d4d4d", }}><p style={{ color: "#979797" }}>{"Add Columns here..."}</p></td></> : items.map((vals) => {
                    const TD = ({ link }) => <td className='word-break' style={{ padding: "10px 30px", borderBottom: index === (arr.length - 1) ? "none" : "1px solid #e2e2e2", color: vals.name !== undefined && vals.name.replace(/ /g, "").length > 0 ? val.type === "header" ? "white" : "#4d4d4d" : "#979797", }}>
                      {link === true ? <a className="table-link" target='_blank' rel="noreferrer" href={vals.href.href}>{vals.name !==undefined && vals.name.replace(/ /g, "").length > 0 ? vals.name : "Type..."}</a> : <>{vals.name !==undefined && vals.name.replace(/ /g, "").length > 0 ? vals.name : "Type..."}</>}
                    </td>
                    if (vals.href) {
                      if (vals.href.link === true) {
                        return (<TD link={true} />)
                      }
                      else {
                        return (<TD />)
                      }
                    }
                    else return (<TD />)
                  })}
                </tr>
              })}
            </tbody>
          </table>
        </div>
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
          }} keys={keys} handleClose={handleClose} e={e} />
        </Dialog> : ""}

      </div>
    </div>
    )
    }

    export default Table

