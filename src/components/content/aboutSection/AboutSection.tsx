import "./AboutSection.css"
import {EmployeeFilter} from "../../ui/employee/employeeFilter/EmployeeFilter.tsx";

export const AboutSection = () => {
    return (
        <div className="about-section">
            <div className="container">
                <div className="about-header">
                    <p>Hey there, we are</p>
                    <p>Suspendisse sem neque, auctor a elementum ut, varius vel leo. Donec diam arcu, porta et magna at</p>
                </div>

                <div className="employees">
                    <EmployeeFilter />
                </div>
            </div>
        </div>
    )
}