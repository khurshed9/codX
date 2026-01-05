import "./Button.css"

interface ButtonProps {
    title: string;
    variant: "primary" | "secondary" | "about" | "outline";
    onClick?: () => void;
}

export const Button = ({title,variant, onClick}: ButtonProps) => {
    return (
        <>
            <button className={`uni-button ${variant}`} onClick={onClick}>{title}</button>
        </>
    )
}