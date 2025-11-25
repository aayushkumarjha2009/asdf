import React from 'react'
import { ArrData, Update } from '../App';
import { AddDrawer } from '../Editor';

const AddElement = ({ refs, no, nos, onClose }) => {
  const [windowSize, setWindowSize] = React.useState(getWindowSize());
  function getWindowSize() {
    const { innerWidth, innerHeight } = window;
    return { innerWidth, innerHeight };
  }

  React.useEffect(() => {
    function handleWindowResize() {
      setWindowSize(getWindowSize());
    }

    window.addEventListener('resize', handleWindowResize);

    return () => {
      window.removeEventListener('resize', handleWindowResize);
    };
  }, []);

  const datas = [
    {
      name: "Text",
      svg: <path d="M18.5,4L19.66,8.35L18.7,8.61C18.25,7.74 17.79,6.87 17.26,6.43C16.73,6 16.11,6 15.5,6H13V16.5C13,17 13,17.5 13.33,17.75C13.67,18 14.33,18 15,18V19H9V18C9.67,18 10.33,18 10.67,17.75C11,17.5 11,17 11,16.5V6H8.5C7.89,6 7.27,6 6.74,6.43C6.21,6.87 5.75,7.74 5.3,8.61L4.34,8.35L5.5,4H18.5Z"></path>,
      template: {
        type: "heading",
        data: ''
      }
    },
    {
      name: "Paragraph",
      svg: <path d="M21,6V8H3V6H21M3,18H12V16H3V18M3,13H21V11H3V13Z"></path>,
      template: {
        type: "html",
        data: ""
      }
    },
    {
      name: "Image",
      svg: <path d="M21,3H3C2,3 1,4 1,5V19A2,2 0 0,0 3,21H21C22,21 23,20 23,19V5C23,4 22,3 21,3M5,17L8.5,12.5L11,15.5L14.5,11L19,17H5Z"></path>,
      template: {
        type: "image",
        src: "",
      },
    },
    {
      name: "Lists",
      svg: <path d="M4 10.5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5 1.5-.67 1.5-1.5-.67-1.5-1.5-1.5zm0-6c-.83 0-1.5.67-1.5 1.5S3.17 7.5 4 7.5 5.5 6.83 5.5 6 4.83 4.5 4 4.5zm0 12c-.83 0-1.5.68-1.5 1.5s.68 1.5 1.5 1.5 1.5-.68 1.5-1.5-.67-1.5-1.5-1.5zM7 19h14v-2H7v2zm0-6h14v-2H7v2zm0-8v2h14V5H7z"></path>,
      template: {
        type: "list",
        data: [
        ]
      },
    },
    {
      name: "Table",
      svg: <path d="M21 8H3V4h18v4zm0 2H3v4h18v-4zm0 6H3v4h18v-4z"></path>,
      template: {
        type: "table",
        data: []
      }
    },
  ]
  const { setUpdate, update } = React.useContext(Update)

  const { setData, data } = React.useContext(ArrData)
  const { drawerSplice } = React.useContext(AddDrawer)

  const addElement = (c) => {
    let nData = data
    if (drawerSplice === "true" || data[drawerSplice] === undefined) {
      nData.push(c)
    }
    else {
      nData.splice(drawerSplice, 0, c)
    }
    if (onClose) {
      onClose()
    }
    if (drawerSplice === "true" || data[drawerSplice] === undefined) {
      refs.current.scrollIntoView({ behavior: "smooth", block: "end" });
      const scroll = () => {
        refs.current.scrollIntoView({ behavior: "smooth", block: "end" });
      }
      setTimeout(() => {
        scroll()
      }, 200);
    }
    setData(nData)
    setUpdate(update === "true" ? "sfsf" : "true")
  }
  return (
    <div style={{ padding: "10px 0", maxHeight: `${no === true ? windowSize.innerHeight - nos : windowSize.innerHeight - 150}px`, overflowY: "auto" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {datas.map((val) => {
          return (
            <div onClick={() => {
              addElement(val.template)
            }} className='add-element no-select'>
              <p style={{ fontSize: "11px", padding: "5px 10px", textAlign: "center" }}>
                <div style={{ display: 'flex', justifyContent: "center", alignItems: "center" }}>
                  <svg viewBox="0 0 24 24" width={"100%"} fill="#969696">
                    {val.svg}
                  </svg>
                </div>
                {val.name}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default AddElement