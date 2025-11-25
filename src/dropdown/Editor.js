import React from 'react'
import { HTML, Heading, Image, List, Table, AddElement } from './Import'
import {Fab} from './tools/aayush-ui';
import { useMediaQuery } from './tools/useMediaQuery'

import { Drawer, Box, IconButton, DialogContent, Alert, Snackbar } from './tools/aayush-ui';
import { Link } from 'react-router-dom';

import { AppBar, Toolbar, Slide } from './tools/aayush-ui';
import { Dialog, Typography } from './tools/aayush-ui'
import { ArrData, Selection, Update } from './App';
// import { Substring } from './components/Substring';


const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const AddIcon = () => {
  return (<svg fill="#fff" width="25" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"></path></svg>)
}

export const AddDrawer = React.createContext()

const fabStyle = {
  position: 'absolute',
  bottom: 16,
  right: 16,
};



const DrawerBox = ({ close, refs }) => {
  const match = useMediaQuery("(min-width:400px)");
  return <Box
  >
    <div style={{ backgroundColor: "white", borderBottom: "0.5px solid #f2f2f2", top: 0, position: "sticky", zIndex: 1000 }}>
      <div style={{ display: "flex", alignItems: "center" }}>
        <div style={{ padding: "15px 20px", flex: "0 0 80%" }}>
          Add Element
        </div>
        <div style={{ display: "flex", paddingRight: match ? "10px" : "15px", justifyContent: "end", width: "100%" }}>
          <IconButton onClick={() => { close() }}>
            <svg width="20"
              height="20"
              viewBox="0 0 24 24">
              <path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path>
            </svg>
          </IconButton>
        </div>
      </div>
    </div>
    <div>
      <div style={{ display: "flex", padding: "0 20px", justifyContent: "center", maxWidth: match ? "350px" : "100%" }}>
        <AddElement onClose={() => { close() }} refs={refs} no={true} nos={match ? 60 : 200} />
      </div>
    </div>
  </Box >
}


function Editor({ name, onSave, onClose }) {
  const [drawerSplice, setDrawerSplice] = React.useState("true")
  const { data } = React.useContext(ArrData)
  const { update } = React.useContext(Update)
  const { select } = React.useContext(Selection)
  let matches = useMediaQuery("(min-width:600px)");

  const min = useMediaQuery("(max-width:1279px)");
  const max = useMediaQuery("(min-width:700px)");

  const [save, setSave] = React.useState(false)

  const onChangeData = (ind, ev) => {
    let nData = []
    // eslint-disable-next-line
    data.map((val, index) => {
      if (index === ind) {
        val = ev
      }
      nData.push(val)
    })
  }

  React.useEffect(() => {
    const close = (event) => {
      event.preventDefault()
      event.returnValue = ''
    }
    if (save === true) {
      window.addEventListener('beforeunload', close)
      return () => {
        window.removeEventListener('beforeunload', close)
      }
    }
  }, [save, update])
  const match = useMediaQuery("(min-width:400px)");


  const any = () => {
    setSave(true)
  }

  const [drawer, setDrawer] = React.useState(false);

  const [html, setHTML] = React.useState(<></>)
  const ref = React.useRef()
  React.useEffect(() => {
    if (update !== "init") {
      setSave(true)
    }
  }, [update])
  const seven = useMediaQuery("(min-width:701px)");
  const [open, setOpen] = React.useState(false);

  const handleClose = (event, reason) => {
    setOpen(false);
  };
  React.useEffect(() => {
    setHTML(<>

      <Dialog
        fullScreen
        open={true}
        // onClose={() => { history.push("/courses/batches") }}
        TransitionComponent={Transition}
      >
        <Snackbar anchorOrigin={{ vertical: "bottom", horizontal: "center" }} open={open} autoHideDuration={6000} onClose={handleClose}>
          <Alert onClose={handleClose} variant='filled' severity="success" sx={{ width: '100%' }}>
            You need to save manually by clicking on back
          </Alert>
        </Snackbar>
        <AppBar color="default" sx={{ userSelect: "none",backgroundColor: "white", position: 'sticky' }}>
          <div className='edit-container' style={{ width: "100%" }}>
            <div style={{ display: "flex" }}>
              <div style={{ flex: "0 0 70%" }}>
                <Toolbar>
                  <div onClick={() => {
                    if (save === true) {
                      window.alert("You have unsaved task")
                    }
                    else {
                      onClose(data)
                    }
                  }}>
                    <IconButton
                      edge="start"
                      color="inherit"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" data-testid="ArrowBackIosNewIcon"><path d="M17.77 3.77 16 2 6 12l10 10 1.77-1.77L9.54 12z"></path></svg>
                    </IconButton>
                  </div>
                  <Typography sx={{ ml: 2, flex: 1 }} variant="h6" component="div">
                    <div title={"Substring(name, 18)"}>
                      {name}
                    </div>
                  </Typography>
                </Toolbar>
              </div>
              <div style={{ flex: "0 0 30%", paddingRight: "30px", display: "flex", justifyContent: "end", alignItems: "center" }}>
                <div onClick={() => {
                  // localStorage.setItem("data", JSON.stringify(data));
                  setSave(false)
                  setOpen(true)
                  onSave(data)
                }} className={`save-btn${save === true ? "" : "-disable"}`}>
                  Save Draft
                </div>
              </div>
            </div>
          </div>
        </AppBar>
        <DialogContent style={{ backgroundColor: "#f5f5f5" }}>
          <div className='edit-container'>
            <div style={!max ? { display: "grid", gridTemplateColumns: "30px 1fr", gridGap: "10px" } : matches ? { display: "grid", gridTemplateColumns: min && max ? "2fr 12fr" : "2fr 7fr", gridGap: "10px" } : { paddingLeft: "20px" }}>
              {seven ? <div>
                <Box
                  style={{
                    display: match ? "flex" : "",
                    flexDirection: match ? "column" : "",
                    height: match ? "100%" : "",
                  }}
                  role="presentation"
                >
                  <div style={{ backgroundColor: "white", padding: match ? "20px" : "", borderBottom: "0.5px solid #f2f2f2", top: 0, position: "sticky" }}>
                    <AddElement refs={ref} />
                  </div>
                </Box >
              </div> : <div>
                <div style={{ height: "100vh" }}>
                  <Fab onClick={() => { setDrawer(true); setDrawerSplice("true") }} sx={fabStyle} color="primary">
                    <AddIcon />
                  </Fab>
                </div>
              </div>}
              <div ref={ref} style={{ height: "max-content", backgroundColor: "#fff", padding: matches ? "50px" : "20px" }}>

                {// eslint-disable-next-line
                  data.map((val, index) => {
                    const props = {
                      keys: index,
                      any: () => { any() },
                      onChangeData: (ind, e) => { onChangeData(ind, e) },
                      e: val,
                      selection: select === index ? true : false
                    }
                    if (val === undefined) {
                      val = {}
                    }
                    if (val.type === "html") {
                      return (<div style={{ marginBottom: "10px" }} key={index}>
                        <HTML {...props} /></div>)
                    }
                    else if (val.type === "list") {
                      return (<div style={{ marginBottom: "10px" }} key={index}>
                        <List {...props} />
                      </div>)
                    }
                    else if (val.type === "table") {
                      return (<div style={{ marginBottom: "10px" }} key={index}>
                        <Table {...props} />
                      </div>)
                    }
                    else if (val.type === "image") {
                      return (<div style={{ marginBottom: "10px" }} key={index}>
                        <Image {...props} />
                      </div>)
                    }
                    else if (val.type === "heading") {
                      return (<div style={{ marginBottom: "10px" }} key={index}>
                        <Heading {...props} />
                      </div>)
                    }
                  })}
              </div>
            </div>
          </div>

        </DialogContent>
      </Dialog></>)
    // eslint-disable-next-line  
  }, [data, update, open, save, select, matches, seven, min, max])


  return (
    <AddDrawer.Provider value={{ drawerSplice, setDrawerSplice, addElementDrawer: drawer, setAddElementDrawer: setDrawer }}>
      <div>
        <Drawer
          anchor={match ? "right" : "bottom"}
          open={drawer}
          sx={{ zIndex: 4500, width: "10000px" }}
          onClose={() => setDrawer(false)}
        >
          <DrawerBox close={() => {
            setDrawer(false)
          }} sx={{ sx: 1500 }} refs={ref} />
        </Drawer>
        {html}
      </div>
    </AddDrawer.Provider>
  );
}

export default Editor;
