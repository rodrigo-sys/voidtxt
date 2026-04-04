import '../styles/Bar.css'
import { ListIcon, Plus, Trash2 } from "lucide-react";

type BarProps = {
  onList: () => void;
  onDelete: () => void;
  onNew: () => void;
}

function Bar({ onList, onDelete, onNew }: BarProps) {
  return (
    <div className="bar">
      <button className="button-bar" onClick={onList}   aria-label="List"><ListIcon /></button>
      <button className="button-bar" onClick={onDelete} aria-label="Delete"><Trash2 /></button>
      <button className="button-bar" onClick={onNew}    aria-label="New"><Plus /></button>
    </div>
  )
}

export default Bar;
