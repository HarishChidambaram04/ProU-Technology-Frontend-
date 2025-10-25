import React, { useState } from "react";
import EmployeeCard from "./EmployeeCard";
import SearchBar from "./SearchBar";
import "./EmployeeList.css";

const EmployeeList = ({ employees }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [employeeList, setEmployeeList] = useState(employees);

  const filtered = employeeList.filter((emp) =>
    emp.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (employeeId) => {
    setEmployeeList(employeeList.filter(emp => emp.id !== employeeId));
  };

  return (
    <>
      <div className="search-bar-container">
        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      </div>
      <div className="employee-list layout-grid">
        {filtered.map(emp => (
          <EmployeeCard 
            key={emp.id} 
            employee={emp} 
            hideName={true}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </>
  );
};

export default EmployeeList;
