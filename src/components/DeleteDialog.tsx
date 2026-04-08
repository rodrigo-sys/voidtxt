import { useEffect, useRef } from "react";
import '../styles/DeleteDialog.css'

type DeleteDialogProps = {
  showDialog?: boolean;
  onConfirm?: () => void;
  onCancel?: () => void;
}

function DeleteDialog({ showDialog = false, onConfirm, onCancel }: DeleteDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (!dialogRef.current) return;
    if (showDialog) {
      dialogRef.current.showModal();
    } else {
      dialogRef.current.close();
    }
  }, [showDialog])

  useEffect(() => {
    return () => { dialogRef?.current?.close(); }
  }, [])

  return (
    <dialog ref={dialogRef}
      className="delete-dialog"
      aria-labelledby="dialog-title"
      aria-describedby="dialog-desc"
      onCancel={(e) => { e.preventDefault(); onCancel?.(); }}
    >
      <p id="dialog-title" className="delete-dialog-title">Delete note?</p>
      <p id="dialog-desc" className="delete-dialog-desc">This action cannot be undone.</p>

      <div className="delete-dialog-actions">
        <button type="button" className="delete-dialog-button delete-dialog-confirm" onClick={onConfirm}>
          Delete
        </button>
        <button type="button" className="delete-dialog-button delete-dialog-cancel" onClick={onCancel}>
          Cancel
        </button>
      </div>

    </dialog>
  )
}

export default DeleteDialog;
