// const heading = React.createElement(
//   "h1",
//   { id: "heading" },
//   "hello world from react",
// );      //obj

const parent = React.createElement(
  "div",
  { id: "parent" },
  React.createElement("child", {}, [
    React.createElement("h1", {}, "h1Tag"),
    React.createElement("h2", {}, "h2Tag"),
  ]),
);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
