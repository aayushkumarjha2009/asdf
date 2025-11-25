import React from 'react'

export let useClickOutside = (handler) => {
  let domNode = React.useRef();
  React.useEffect(() => {
    let maybeHandler = (event) => {
      if (domNode.current) {
        if (!domNode.current.contains(event.target)) {
          handler();
        }
      }
    };
    document.addEventListener("mousedown", maybeHandler);
    return () => {
      document.removeEventListener("mousedown", maybeHandler);
    };
  });
  return domNode;
};