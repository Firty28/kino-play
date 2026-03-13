import { createPortal } from "react-dom";
import style from "./modal.module.css" 
import { useModalStore } from "@/shared/store/useModalStore";



export const Modal = () => {

    const isOpen = useModalStore(state => state.isOpen)
    const content = useModalStore((state) => state.content);
    const onClose = useModalStore((state) => state.closeModal);


    if (!isOpen) return null
    return createPortal(
        <div className={style.modalWrapper}>
            <div className={style.modal}>
                <div className={style.content} onClick={e => e.stopPropagation()}>
                    <div className={style.close} onClick={onClose}>&times;</div>
                    {content}
                </div>
            </div>
        </div>,
    document.body
    );
}
