import { useEffect, useRef } from "react";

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
      aria-labelledby="dialog-title"
      aria-describedby="dialog-desc"
      onCancel={(e) => { e.preventDefault(); onCancel?.(); }}
    >
      <p id="dialog-title">Delete note?</p>
      <p id="dialog-desc">This action cannot be undone.</p>

      <button type="button" onClick={onConfirm}>
        confirm
      </button>

      <button type="button" onClick={onCancel}>
        cancel
      </button>

    </dialog>
  )
}

export default DeleteDialog;
