import "./EmployeeCard.css"

export const EmployeeCard = ({employee}: any) => {
    return (
        <div className="employee-card">
            <div className="employee-img">
                <img src={employee.img} alt="foto"/>
            </div>
            <div className="employee-info">
                <p>{employee.role}</p>
                <p>{employee.title}</p>
                <p>{employee.description}</p>
            </div>
        </div>
    )
}