
import React, { useEffect } from "react";


/**
 * CustomTooltip Component
 * Uses Tailwind CSS classes for hover effects and absolute positioning.
 * * @param {string} title - The text to display inside the tooltip.
 * @param {React.ReactNode} children - The element that triggers the tooltip.
 * @param {string} placement - The position relative to the children ('bottom' or 'right-end').
 */
export const Tooltip = ({ title, children, placement = 'bottom' }) => {
  // Map placement strings to Tailwind classes for positioning
  const placementClasses = {
    // Default: centered below the element
    bottom: 'top-full mt-2 left-1/2 -translate-x-1/2', 
    // Example: aligned with the element's bottom edge, appearing to the right
    'right-end': 'top-full mt-2 left-1/2 -translate-x-1/2', 
    // Add more placements here if needed (e.g., 'top', 'left')
  };

  return (
    // The 'group' class is essential for the hover effect on the child element
    <div className="relative inline-block group" style={{padding:5}}> 
      {children}
      
      {/* The Tooltip Content */}
      <div style={{padding:3}}
        className={`
          absolute z-50 bg-gray-800 text-white text-xs rounded pointer-events-none 
          whitespace-nowrap 
          opacity-0 group-hover:opacity-100 transition duration-150 ease-in-out
          
          py-1 px-2 
          
          ${placementClasses[placement] || placementClasses.bottom}
        `}
      >
        {title}
      </div>
    </div>
  );
};






/* ------------------ BOX ------------------ */
export function Box({ children, className = "", ...props }) {
  return <div className={`min-h-screen ${className}`} {...props}>{children}</div>;
}

/* ------------------ ICON BUTTON ------------------ */
export function IconButton({ children, onClick, className = "" }) {
  return (
    <button
      onClick={onClick}
      className={`p-2 rounded-full hover:bg-gray-200 transition ${className}`}
    >
      {children}
    </button>
  );
}

/* ------------------ DRAWER ------------------ */
export function Drawer({ open, onClose, anchor = "right", children }) {
  console.log("open", open)
  const position = {
    right: "right-0 top-0 h-full w-[350px]",
    left: "left-0 top-0 h-full w-[350px]",
    bottom: "bottom-0 left-0 w-full h-[70%] rounded-t-lg",
    top: "top-0 left-0 w-full h-[70%]",
  };

  const translate = {
    right: open ? "translate-x-0" : "translate-x-full",
    left: open ? "translate-x-0" : "-translate-x-full",
    bottom: open ? "translate-y-0" : "translate-y-full",
    top: open ? "translate-y-0" : "-translate-y-full",
  };

  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-15
        ${open ? "opacity-100 visible" : "opacity-0 invisible"}`}
      />

      <div
        className={`fixed bg-white z-[16] shadow-xl transition-transform duration-300
        ${position[anchor]} ${translate[anchor]}`}
      >
        {children}
      </div>
    </>
  );
}

/* ------------------ DIALOG ------------------ */
/* ------------------ DIALOG (Scrollable like MUI) ------------------ */
export function Dialog({ open, fullScreen, children }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[10] bg-black/40 flex justify-center items-center">
      
      {/* Dialog Container */}
      <div
        className={`
          bg-white shadow-lg 
          flex flex-col
          ${fullScreen ? "w-full h-full" : "w-[95%] max-w-3xl max-h-[90vh] rounded-lg"}
        `}
      >
        {children}
      </div>
    </div>
  );
}


/* ------------------ DIALOG CONTENT (Scrollable Area) ------------------ */
export function DialogContent({ children, style }) {
  return (
    <div
      style={style}
      className="
        flex-1
        overflow-y-auto
        px-5 py-4 
        bg-white
      "
    >
      {children}
    </div>
  );
}

/* ------------------ APPBAR ------------------ */
export function AppBar({ children, sx }) {
  return (
    <div
      style={sx}
      className="
        sticky top-0 w-full z-[1]
        bg-white/80 backdrop-blur-md
        border-b border-gray-200
        shadow-sm
        transition-all duration-300
      "
    >
      <div className="mx-auto max-w-[1600px] px-4">
        {children}
      </div>
    </div>
  );
}


/* ------------------ TOOLBAR ------------------ */
export function Toolbar({ children }) {
  return (
    <div className="min-h-[64px] flex items-center px-4">
      {children}
    </div>
  );
}

/* ------------------ SLIDE (DUMMY) ------------------ */
export const Slide = React.forwardRef((props, ref) => {
  return <div ref={ref}>{props.children}</div>;
});

/* ------------------ TYPOGRAPHY ------------------ */
export function Typography({ children }) {
  return (
    <div className="text-base font-semibold">
      {children}
    </div>
  );
}

/* ------------------ ALERT ------------------ */
export function Alert({ children, severity = "info" }) {

  const styles = {
    success: "bg-green-100 text-green-700",
    error: "bg-red-100 text-red-700",
    warning: "bg-yellow-100 text-yellow-800",
    info: "bg-blue-100 text-blue-700"
  };

  return (
    <div className={`p-3 rounded shadow text-sm ${styles[severity]}`}>
      {children}
    </div>
  );
}

/* ------------------ SNACKBAR ------------------ */
export function Snackbar({
  open,
  autoHideDuration = 3000,
  onClose,
  children
}) {

  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => {
        onClose?.();
      }, autoHideDuration);
      return () => clearTimeout(timer);
    }
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 zl-[2000]">
      {children}
    </div>
  );
}

/* ------------------ FAB ------------------ */
export function Fab({ color = "primary", children, onClick, style, className = "" }) {

  const colorThemes = {
    primary: "from-purple-500 to-indigo-600",
    secondary: "from-pink-500 to-rose-600",
    success: "from-green-500 to-emerald-600",
    default: "from-gray-400 to-gray-600",
  };

  return (
    <div className="hehe cursor-pointer fixed bottom-8 right-8 flex items-end justify-end">
    <button
      onClick={onClick}
      style={style}
      className={`
        relative w-16 h-16 rounded-full
        bg-gradient-to-br ${colorThemes[color] || colorThemes.primary}
        text-white
        shadow-[0_15px_40px_rgba(0,0,0,0.3)]
        flex items-center justify-center
        backdrop-blur-md
        transition-all duration-300 ease-in-out
        hover:scale-110 hover:rotate-[90deg] active:scale-95
        ${className}
      `}
    >
      <div className="flex items-center justify-center w-full h-full">
        {children}
      </div>

      {/* Glow Ring */}
      <span className="absolute inset-0 rounded-full border border-white/20 pointer-events-none"></span>
    </button>
  </div>
  );
}










export const useTheme = () => ({
  palette: {
    mode: "light",
    divider: "#e2e2e2",
  },
  spacing: (val) => `${val * 8}px`,
  breakpoints: {
    down: (size) => {
      const map = { md: 900 };
      return `(max-width:${map[size]}px)`;
    },
  },
});

/* ------------------------------------------------- */
/* styled() (fake but compatible)                    */
/* ------------------------------------------------- */
export const styled = (Component) => (styleFn) => {
  return (props) => {
    const theme = useTheme();
    return <Component {...props} data-style={styleFn({ theme })} />;
  };
};

/* ------------------------------------------------- */
/* Tabs API                                          */
/* ------------------------------------------------- */
export const tabsClasses = {
  scrollButtons: "mui-scroll-buttons",
};

export function Tabs({ children, value }) {
  return (
    <div className="flex gap-2 overflow-x-auto border-b border-gray-300">
      {React.Children.map(children, (child, index) =>
        React.cloneElement(child, { selected: index === value })
      )}
    </div>
  );
}

export function Tab({ label, onClick, selected }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 text-sm transition
        ${selected ? "border-b-2 border-blue-600 font-semibold text-blue-600"
                   : "text-gray-600 hover:text-black"}`}
    >
      {label}
    </button>
  );
}

/* ------------------------------------------------- */
/* Dialog API                                        */
/* ------------------------------------------------- */
// export function Dialog({ open, fullScreen, children }) {
//   if (!open) return null;

//   return (
//     <div className="fixed inset-0 zl-[2000] bg-black/40 flex justify-center items-center">
//       <div
//         className={`bg-white shadow-lg
//         ${fullScreen ? "w-full h-full" : "w-[95%] max-w-2xl rounded-lg"}`}
//       >
//         {children}
//       </div>
//     </div>
//   );
// }

export function DialogTitle({ children }) {
  return (
    <div className="border-b border-gray-300 px-5 py-3 font-semibold text-base">
      {children}
    </div>
  );
}

// export function DialogContent({ children }) {
//   return (
//     <div className="px-5 py-4 text-sm">
//       {children}
//     </div>
//   );
// }

export function DialogActions({ children }) {
  return (
    <div className="border-t border-gray-300 px-5 py-3 flex justify-end gap-2">
      {children}
    </div>
  );
}

/* ------------------------------------------------- */
/* Button                                            */
/* ------------------------------------------------- */
export function Button({ children, variant = "contained", onClick }) {
  const styles = {
    contained: "bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700",
    outlined: "border border-gray-300 px-4 py-2 rounded text-gray-700 hover:bg-gray-100"
  };

  return (
    <button onClick={onClick} className={styles[variant]}>
      {children}
    </button>
  );
}

/* ------------------------------------------------- */
/* Checkbox                                          */
/* ------------------------------------------------- */
export function Checkbox({ checked, onChange }) {
  return (
    <input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      className="w-4 h-4 accent-blue-600 cursor-pointer"
    />
  );
}

/* ------------------------------------------------- */
/* Tooltip                                           */
/* ------------------------------------------------- */
// export function Tooltip({ title, children }) {
//   return (
//     <div className="group relative inline-block">
//       {children}
//       <span className="absolute z-50 hidden group-hover:block bottom-full mb-1 left-1/2 -translate-x-1/2 
//         bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap">
//         {title}
//       </span>
//     </div>
//   );
// }

/* ------------------------------------------------- */
/* Accordion (MUI compatible)                       */
/* ------------------------------------------------- */
export function MuiAccordion({ children }) {
  return <div className="border border-gray-200 rounded mb-2">{children}</div>;
}

export function MuiAccordionSummary({ children, expandIcon }) {
  return (
    <div className="p-3 flex justify-between items-center bg-gray-50 cursor-pointer">
      {children}
      {expandIcon}
    </div>
  );
}

export function MuiAccordionDetails({ children }) {
  return <div className="p-3 bg-white border-gray-300 border-t">{children}</div>;
}