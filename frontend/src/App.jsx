import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import ApplicationForm from './components/ApplicationForm';
import Visualization from './components/Visualization';
import StatsPanel from './components/StatsPanel';
import './styles/main.css';

const App = () => {
    return (
        <Router>
            <div className="App">
                <Switch>
                    <Route path="/" exact component={ApplicationForm} />
                    <Route path="/visualization" component={Visualization} />
                    <Route path="/stats" component={StatsPanel} />
                </Switch>
            </div>
        </Router>
    );
};

export default App;