import Sidebar from "./components/Sidebar";
import Page from "./components/Page";
import "./static/css/styles.css";
import "./app/portfolio.css";

function App() {
  return (
    <div className="App">
      <a className="portfolio-skip-link" href="#main-content">Skip to main content</a>
      <Sidebar></Sidebar>
      <Page></Page>
    </div>
  );
}

export default App;
