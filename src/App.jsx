import "./App.css";
import { Button } from "./components/Button";
import { Alert } from "./components/Alert";

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        <Button color="primary">Large</Button>
        <Button color="secondary">Large</Button>
      </div>
      <hr />
      <div className="alert-components-section">
        <Alert severity="error">This is error alert box</Alert>
        <Alert severity="warning">This is warning alert box</Alert>
        <Alert severity="info">This is info alert box</Alert>
        <Alert severity="success">This is success alert box</Alert>
      </div>
    </div>
  );
}

export default App;
