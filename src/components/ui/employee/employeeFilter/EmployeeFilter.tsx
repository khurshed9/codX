import {employees} from "../../../../shared/constance/Employees.ts";
import {useState} from "react";
import {EmployeeCard} from "../employeeCard/EmployeeCard.tsx";
import "./EmployeeFilter.css"

export const EmployeeFilter = () => {

    const [activeEmployee, setActiveEmployee] = useState("Jack");

    return (
        <div className="employee-filter">
            <div className="employee-name">
                {employees.map((e) => (
                    <button
                        key={e.name}
                        onClick={() => setActiveEmployee(e.name)}
                        className={`employee-btn ${activeEmployee === e.name ? "active" : ""}`}
                    >
                        {e.name}
                    </button>
                ))}
            </div>


            <div className="employee-list">
                {employees
                    .filter((e) => activeEmployee === e.name)
                    .map((e) => (
                        <EmployeeCard
                            key={e.name}
                            employee={e}
                        />
                    ))}
            </div>

        </div>
    )
}


