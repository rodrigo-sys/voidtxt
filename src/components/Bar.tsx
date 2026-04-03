import '../styles/Bar.css'
import { BotMessageSquare, Calendar, CircleQuestionMark, ListIcon, Plus, SquareChevronRight, Trash2 } from "lucide-react";

function Bar({ onList }) {
  return (
    <div className="bar">
      <button className="button-bar" onClick={onList} aria-label="List"><ListIcon /></button>
      <button className="button-bar" aria-label="Delete"><Trash2 /></button>
      <button className="button-bar" aria-label="New"><Plus /></button>
      {/* <button className="button-bar" aria-label="Calendar"><Calendar /></button> */}
      {/* <button className="button-bar" aria-label="Chat"><BotMessageSquare /></button> */}
      {/* <button className="button-bar" aria-label="Next"><SquareChevronRight /></button> */}
      {/* <button className="button-bar" aria-label="Help"><CircleQuestionMark /></button> */}
    </div>
  )
}

export default Bar;
