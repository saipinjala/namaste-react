/* <div id="parent">
    <div id="child">
        <h1>I'm h1 Tag form parent</h1>
    </div>
</div> */
// react Element(object) ==> HTML (Browser understands)

const parent = React.createElement("div",{id:"parent"},
React.createElement("div", {id:"child1"}, [
    React.createElement("h1", {}, "Im h2 an h1 tag"),
    React.createElement("h2", {}, "Im h1 an h2 tag"),
 ]),
 React.createElement("div", {id:"child2"}, [
    React.createElement("h1", {}, "Im h2 an h1 tag"),
    React.createElement("h2", {}, "Im h1 an h2 tag"),
 ]),
);


console.log(parent); //object
const root = ReactDOM.createRoot(document.getElementById("root"))
root.render(parent);
