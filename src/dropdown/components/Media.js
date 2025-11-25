import React, { useState, useMemo, useEffect, useCallback } from "react";
import { TrayTop, TrayBottom } from "../tools/Tray";
import { useClickOutside } from "../Import";
import {
  Dialog,
  Tab,
  Tabs,
  DialogTitle,
  DialogActions,
  DialogContent,
} from "../tools/aayush-ui";
import { tabsClasses } from "../tools/aayush-ui";
import { useTheme } from "../tools/aayush-ui";
import { ArrData, Update } from "../App";
import { useMediaQuery } from "../tools/useMediaQuery";

/* ============================= */
/* DialogEdit */
/* ============================= */

// A simple button with more minimalist styling (less shadow, simpler colors)
const Button = ({ children, onClick, variant = "primary", className = "" }) => {
  // Increased elegance: rounded-lg instead of rounded-xl, subtle shadow
  // COMPACTNESS: Reduced vertical/horizontal padding - remains for primary/secondary
  let variantStyle = "";

  if (variant === "primary") {
    // Clean primary color with a simple shadow
    variantStyle =
      "bg-indigo-600 hover:bg-indigo-700 text-white shadow-md focus:ring-indigo-500";
  } else if (variant === "secondary") {
    // Clean outline/ghost button
    variantStyle =
      "bg-white text-gray-500 hover:bg-gray-100 border border-gray-300 shadow-sm focus:ring-gray-300";
  } else if (variant === "danger") {
    // Applying the user's specific, high-contrast, non-minimalist style exactly here.
    // This style includes custom padding, rounding, and hover effects that override baseStyle.
    variantStyle =
      "px-5 py-2 rounded-xl bg-gradient-to-r from-red-500 to-pink-500 text-white font-semibold shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-200";
  }

  return (
    <button
      onClick={onClick}
      className={`${variantStyle} px-5 py-2 rounded-xl cursor-pointer font-semibold shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-200 ${className}`}
    >
      {children}
    </button>
  );
};

// Simplified Tab component for navigation
const TabButton = ({ label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 font-semibold text-sm transition-colors duration-200 rounded-md ${
      isActive
        ? "text-indigo-600 border-b-2 border-indigo-600"
        : "text-gray-500 hover:text-indigo-500"
    }`}
  >
    {label}
  </button>
);

// --- Main Component ---

const DialogEdit = ({ open, type, setOpen, Save, e, name }) => {
  // State for the element data
  const [data, setData] = useState(e);
  // State for the current tab (0: Edit, 1: Styles)
  const [tab, setTab] = useState(0);
  // State for the primary editing fields (Title, Alt, Src)
  const [title, setTitle] = useState({
    src: e.src || "",
    alt: "", // Extracted Alt Title
    desc: "", // Extracted Alt Description
  });
  // New state for the custom discard confirmation
  const [showConfirmDiscard, setShowConfirmDiscard] = useState(false);

  // Constant for splitting alt text
  const ALT_KEY = " :: ";

  // Effect 1: Extract alt + desc once on mount/data change
  useEffect(() => {
    const fullAlt = e.alt || "";
    const parts = fullAlt.split(ALT_KEY);

    const altTitle = parts[0] || "";
    const desc = parts.slice(1).join(ALT_KEY);

    setTitle({
      src: e.src || "",
      alt: altTitle,
      desc: desc,
    });

    // Also ensure internal data state is synced initially
    setData(e);
  }, [e]);

  // Effect 2: Sync back title fields to data state whenever title changes
  useEffect(() => {
    setData((prev) => ({
      ...prev,
      src: title.src,
      alt: `${title.desc}`,
    }));
  }, [title, ALT_KEY]);

  // Function to handle save action
  const handleSave = useCallback(() => {
    // Call the parent Save function with the finalized data
    Save(data, title);
    setOpen(false);
  }, [data, title, Save, setOpen]);

  // Function to handle closing the dialog (triggers confirmation prompt)
  const handleClose = useCallback(() => {
    // Check if data has actually changed before asking for confirmation
    const currentAlt = `${title.alt}${ALT_KEY}${title.desc}`;
    const isDirty =
      data.src !== e.src ||
      currentAlt !== e.alt ||
      JSON.stringify(data.style) !== JSON.stringify(e.style);

    if (isDirty) {
      setShowConfirmDiscard(true);
    } else {
      setOpen(false);
    }
  }, [data, e, title.desc, setOpen]);

  // Function to confirm and close the dialog, discarding changes
  const confirmDiscardAndClose = useCallback(() => {
    setShowConfirmDiscard(false);
    setOpen(false);
  }, [setOpen]);

  // Renders the Edit (Lists) tab content
  const EditTabContent = () => (
    <div className="w-full mt-3 space-y-4">
      {" "}
      {/* Reduced space-y-6 to space-y-4 */}
      {/* Title / Alt Fields */}
      {/* Simplified field container styling */}
      <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
        {" "}
        {/* Reduced p-4 to p-3 */}
        <div className="">
          {" "}
          {/* Reduced gap-4 to gap-3 */}
          {/* Alt Description */}
          <div>
            <label
              htmlFor="alt-desc"
              className="block text-xs font-medium text-gray-500 mb-0.5"
            >
              Detailed Description
            </label>{" "}
            {/* Reduced margin */}
            <input
              id="alt-desc"
              // COMPACTNESS: Reduced input padding
              className="w-full border border-gray-300 py-2 px-3 rounded-md focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition shadow-sm text-sm"
              defaultValue={title.desc}
              onBlur={(e) =>
                setTitle((prev) => ({ ...prev, desc: e.target.value }))
              }
              placeholder="e.g., Blue and white stylized 'A' logo"
            />
          </div>
        </div>
      </div>
      {/* Source */}
      <div className="p-3 bg-white rounded-lg border border-gray-200 shadow-sm">
        {" "}
        {/* Reduced p-4 to p-3 */}
        <label
          htmlFor="source-url"
          className="block text-sm font-semibold text-gray-700 mb-1"
        >
          Source URL
        </label>{" "}
        {/* Reduced margin */}
        <input
          id="source-url"
          // COMPACTNESS: Reduced input padding
          className="border border-gray-300 py-2 px-3 rounded-md w-full outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition shadow-sm text-sm"
          defaultValue={title.src}
          onBlur={(e) => setTitle((prev) => ({ ...prev, src: e.target.value }))}
          placeholder="Image or Video source link (URL)"
        />
      </div>
    </div>
  );

  // Renders the Styles tab content
  const StylesTabContent = useMemo(() => {
    if (type !== "video") return null;

    return (
      <div className="mt-4 space-y-4">
        {" "}
        {/* Reduced margin/space-y */}
        <div className="grid grid-cols-2 gap-3 items-center p-3 bg-white rounded-lg border border-gray-200 shadow-sm">
          {" "}
          {/* Reduced padding/gap */}
          <label className="text-sm font-medium text-gray-700">
            Video Type
          </label>
          <select
            // COMPACTNESS: Reduced select padding
            className="border border-gray-300 py-2 px-3 rounded-md outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition shadow-sm text-sm"
            defaultValue={data.style?.srcType || "default"}
            onBlur={(e) =>
              setData((prev) => ({
                ...prev,
                style: { ...prev.style, srcType: e.target.value },
              }))
            }
          >
            <option value="default">Default HTML Video</option>
            <option value="youtube">YouTube Embed</option>
            {/* Add more types if needed */}
          </select>
        </div>
      </div>
    );
  }, [type, data.style]);

  // Check if the dialog should be rendered
  if (!open) return null;

  // --- Custom Discard Confirmation Modal ---
  const DiscardConfirmation = () => (
    // Softer backdrop
    <div className="absolute inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center p-4 z-50 rounded-xl">
      {/* Clean white modal with subtle shadow/border */}
      <div className="bg-white rounded-xl shadow-xl p-5 max-w-sm w-full border border-gray-200">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Confirm Discard
        </h3>
        <p className="text-sm text-gray-600 mb-5">
          {" "}
          {/* Reduced mb-6 to mb-5 */}
          Are you sure you want to discard your unsaved changes? This action
          cannot be undone.
        </p>
        <div className="flex justify-end space-x-3">
          {/* Cancel button uses the clean secondary variant */}
          <Button
            variant="secondary"
            onClick={() => setShowConfirmDiscard(false)}
            className="shadow-sm"
          >
            Cancel
          </Button>
          {/* Discard button now uses the vibrant danger variant */}
          <Button variant="danger" onClick={confirmDiscardAndClose}>
            Discard
          </Button>
        </div>
      </div>
    </div>
  );
  // ------------------------------------------

  return (
    // Backdrop and container (fixed inset-0 replaces Dialog component)
    <div
      // Softer backdrop
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm transition-opacity duration-300"
      onClick={handleClose} // Clicking backdrop attempts to close
    >
      {/* Modal Card (Minimalist Styling) */}
      <div
        // COMPACTNESS: Reduced main padding p-6 to p-5, and max-w-2xl to max-w-xl
        className="bg-white p-5 rounded-xl shadow-xl max-w-xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the dialog
      >
        {/* Header (DialogTitle) */}
        <div className="pb-3 border-b border-gray-200">
          {" "}
          {/* Reduced pb-4 to pb-3 */}
          <h2 className="text-xl font-bold text-gray-900 mb-1">{name}</h2>{" "}
          {/* Reduced mb-2 to mb-1 */}
          {/* Tabs (Replaces MUI Tabs) */}
          <div className="flex border-b border-gray-200 -mb-3 pt-2">
            {" "}
            {/* Adjusted margin/padding */}
            {["Content", "Styles"].map((val, index) => {
              // Only show Styles tab for video
              if (val === "Styles" && type !== "video") return null;

              return (
                <TabButton
                  key={index}
                  label={val}
                  isActive={tab === index}
                  onClick={() => setTab(index)}
                />
              );
            })}
          </div>
        </div>

        {/* Content (DialogContent) */}
        <div className="py-4 min-h-[150px]">
          {" "}
          {/* Reduced py-6 to py-4, reduced min-height */}
          {tab === 0 && <EditTabContent />}
          {tab === 1 && StylesTabContent}
        </div>

        {/* Actions (DialogActions) */}
        <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
          <Button variant="secondary" onClick={handleClose}>
            Discard Changes
          </Button>
          <Button variant="primary" onClick={handleSave}>
            Save Changes
          </Button>
        </div>

        {/* Render the internal confirmation modal if needed */}
        {showConfirmDiscard && <DiscardConfirmation />}
      </div>
    </div>
  );
};
/* ============================= */
/* Image Component */
/* ============================= */
const Image = ({ e, keys, selection }) => {
  const { setData, data } = React.useContext(ArrData)
  const { setUpdate, update } = React.useContext(Update)
  const [open, setOpen] = React.useState(false);
  const [state, setState] = React.useState(selection)


  const [title, setTitle] = React.useState({ src: e.src ? e.src : "", alt: "", desc: "" })
  let alt = e.alt

  const Save = (e, t) => {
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
    setOpen(false)
    setTitle(t)
  }

  React.useEffect(() => {
    if (alt) {
      let als;
      let key = " :: "
      als = alt.split(key)
      let titles = ""
      if (als.length > 1) {
        titles = als[0]
      }
      let desc = "";
      // eslint-disable-next-line
      als.map((val, index) => {
        if (als.length === 1) { desc = `${val}` }
        else if (index !== 0) {
          if (index === 1) {
            desc = `${val}`
          }
          else {
            desc = `${desc}${key}${val}`
          }
        }
      })
      setTitle({ ...title, alt: titles, desc })
    }
    // eslint-disable-next-line
  }, [])

  let ref = useClickOutside(() => {
    setState(false);
  });

  return (
    <>    <div style={{ width: "100%", display: "flex", justifyContent: "center", alignItems: "center" }}>
      <div class="media-img-res" onDoubleClick={() => { setOpen(true); setState(false) }} style={{ paddingBottom: "20px" }}>
        <div ref={ref} className={`${state === true ? "element-select" : "element-hover"} no-select`} onClick={() => {
          setState(true)
        }}>
          {state === true ? <TrayTop EditElement={() => { setOpen(true) }} index={keys} /> : ""}
          <div style={{ padding: "10px", display: "flex", justifyContent: "center", alignItems: 'center', border: "1px solid #e2e2e2", borderRadius: e.alt ? ((`${title.alt}${title.desc}`).length > 0) ? "10px 10px 0 0" : "10px" : "10px", minHeight: "100px" }}>
            {/* width: "400px" */}
            <img alt={title.desc} src={e.src} style={{ width: "100%" }} />
          </div>
          {e.alt ? ((`${title.alt}${title.desc}`).length > 0) ? <div style={{ padding: "5px 20px", borderRadius: "0 0 10px 10px", textAlign: "center", background: "#e2e2e2", color: "#2b", wordWrap: "break-word", fontSize: "small", width: "fit-content", wordBreak: "break-all" }}>
            <i>{title.alt}</i> {title.alt === "" ? "" : ":"} {title.desc}
          </div> : "" : ""}
          {state === true ? <TrayBottom index={keys} /> : ""}
        </div>
        {open ? <DialogEdit name={'Image'} open={open} setOpen={setOpen} Save={(e, t) => {
          Save(e, t)
        }} e={e} />
          : ""}
      </div>
    </div></>
  )
}

export { Image };
