import React, { useState } from "react";
import "./Collapsible.css";

const Collapsible = ({ title, children, defaultOpen = true }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={`collapsible${open ? " open" : ""}`}>
      <button className="collapsible__header" onClick={() => setOpen((v) => !v)}>
        <span>{title}</span>
        <span className="collapsible__icon">{open ? "▲" : "▼"}</span>
      </button>
      {open && <div className="collapsible__content">{children}</div>}
    </div>
  );
};

export default Collapsible;
