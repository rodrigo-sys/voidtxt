import '../styles/Bar.css'
import { ListIcon, Plus, Trash2 } from "lucide-react";

function Bar({ onList }) {
  return (
    <div className="bar">
      <button className="button-bar" onClick={onList} aria-label="List"><ListIcon /></button>
      <button className="button-bar" aria-label="Delete"><Trash2 /></button>
      <button className="button-bar" aria-label="New"><Plus /></button>
    </div>
  )
}

export default Bar;
