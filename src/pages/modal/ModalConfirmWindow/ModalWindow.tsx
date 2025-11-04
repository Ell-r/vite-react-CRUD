import "./ModalWindow.css";
import * as React from "react";

type PropsTypes = {
    isOpen: boolean;
    onCloseDecline: () => void;
    onCloseAccept: () => void;
}

const ModalWindow: React.FC<PropsTypes> = ({isOpen, onCloseDecline, onCloseAccept}) =>{
    if (!isOpen) return null;

    return(
        <div className={`modal-window ${isOpen ? "active" : ""}`}>
            <div className="modal-window-content">
                <h5>Підтвердіть видалення</h5>
                <div className={"d-flex flex-row justify-content-around mt-5"}>
                    <button onClick={onCloseAccept} className={"btn btn-success"}>Видалити</button>
                    <button onClick = {onCloseDecline} className={"btn btn-danger"}>Відмінити</button>
                </div>
            </div>
        </div>
    );
}

export default ModalWindow;