const parent = React.createElement("div", { id: "parent" }, [
        React.createElement("div", { id: "child1" }, [
          React.createElement("h1", {style:{color:"gold"}}, "I'm h1 Tag"),
          React.createElement("h2", {style:{color:"red"}}, "I'm h2 Tag"),
        ]),
        React.createElement("div", { id: "child2" }, [
          React.createElement("h1", {style:{color:"gold"}}, "I'm h1 Tag"),
          React.createElement("h2", {style:{color:"red"}}, "I'm h2 Tag"),
        ]),
      ]);
      const root = ReactDOM.createRoot(document.getElementById("root"));
      root.render(parent);
 

