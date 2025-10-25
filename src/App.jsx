import { useState, useEffect } from "react";
import EmployeeList from "./components/EmployeeList";
import SearchBar from "./components/SearchBar";
import Login from "./components/Login";
import Signup from "./components/Signup";
import "./App.css";
import data from "./data/employee.json";
import employeesData from './data/employee.json';

function App() {
  const [employees, setEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  useEffect(() => {
    setEmployees(data);
  }, []);

  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!authenticated) {
    return showSignup ? (
      <Signup
        onSwitch={() => setShowSignup(false)}
        onAuthenticate={() => setAuthenticated(true)}
      />
    ) : (
      <Login
        onSwitch={() => setShowSignup(true)}
        onAuthenticate={() => setAuthenticated(true)}
      />
    );
  }

  return (
    <div className="App">
      <EmployeeList employees={filteredEmployees} />
    </div>
  );
}

export default App;
