import { Route, Switch } from 'wouter';
import Home from './pages/Home.jsx';
import Compare from './pages/Compare.jsx';

function App() {
  return (
    <div className="App">
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/compare" component={Compare} />
      </Switch>
    </div>
  );
}

export default App;
