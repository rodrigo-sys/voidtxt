import '../styles/Bar.css'
import { ListIcon, Plus, Trash2 } from "lucide-react";

type BarProps = {
  onList: () => void;
  onDelete: () => void;
  onNew: () => void;
  deleteDisabled: boolean;
}

function Bar({ onList, onDelete, onNew, deleteDisabled }: BarProps) {
  return (
    <div className="bar">
      <button className="button-bar" onClick={onList} aria-label="List"><ListIcon /></button>
      <button className="button-bar" onClick={onDelete} aria-label="Delete" disabled={deleteDisabled}><Trash2 /></button>
      <button className="button-bar" onClick={onNew} aria-label="New"><Plus /></button>
    </div>
  )
}

export default Bar;
