import React from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
// import ReactDOM from "react-dom";
const parent = React.createElement("div", { id: "parent" }, [
        React.createElement("div", { key:"child-div" }, [
          React.createElement("h1", {key:"h1", style:{color:"gold"}}, "I'm h1 Tag"),
          React.createElement("h2", {key:"h3", style:{color:"red"}}, "I'm h2 Tag"),
        ]),
        React.createElement("div", { key:"child-div" }, [
          React.createElement("h1", {key:"h2",style:{color:"gold"}}, "I'm h1 Tag"),
          React.createElement("h2", {key:"h4", style:{color:"red"}}, "I'm h2 Tag"),
        ]),
      ]);
     const root = createRoot(document.getElementById("root"));

root.render(parent);


