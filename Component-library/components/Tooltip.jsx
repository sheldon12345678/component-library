import { HiOutlineInbox, HiX } from "react-icons/hi"


export default function Tooltip({
    color = "black",
    variant = "bold",
    icon = <HiOutlineInbox />,
    title,
    children,
    onClose
}) {
    return (
        <div
            className={`tooltip tooltip-${variant}-${color}`}
            role="tooltip"
        >
            <span className="tooltip-icon">{icon}</span>
            <div className="tooltip-content">
                {title && <h4 className="tooltip-title">{title}</h4>}
                {children && <p className="tooltip-text">{children}</p>}
            </div>
            <button
                className="tooltip-close"
                onClick={onClose}
                aria-label="Close tooltip"
            >
                <HiX />
            </button>
        </div>
    )
}