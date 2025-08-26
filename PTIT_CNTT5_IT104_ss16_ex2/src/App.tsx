import LogginStatus from "./component/LogginStatus";
function App() {
  return (
    <div
      style={{
        backgroundColor: "black",
        display: "flex",
        justifyContent: "center",
        height: "200px",
        padding: "20px",
      }}
    >
      <LogginStatus></LogginStatus>
    </div>
  );
}

export default App;
