import React from "react"
import {
    HiOutlineCheckCircle,
    HiOutlineExclamationCircle,
    HiOutlineInformationCircle,
    HiOutlineXCircle,
    HiX
} from "react-icons/hi"

const toastIcons = {
    success: <HiOutlineCheckCircle />,
    warning: <HiOutlineExclamationCircle />,
    information: <HiOutlineInformationCircle />,
    error: <HiOutlineXCircle />
}

export default function Toast({
    variant = "information",
    title,
    children,
    onClose
}) {
    return (
        <div className={`toast toast-${variant}`} role="status">
            <span className="toast-icon">{toastIcons[variant]}</span>
            <div className="toast-content">
                {title && <h4 className="toast-title">{title}</h4>}
                {children && <p className="toast-text">{children}</p>}
            </div>
            {onClose && (
                <button
                    className="toast-close"
                    onClick={onClose}
                    aria-label="Close notification"
                >
                    <HiX />
                </button>
            )}
        </div>
    )
}