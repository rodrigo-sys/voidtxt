import { BotMessageSquare, Calendar, CircleQuestionMark, ListIcon,  Plus,  SquareChevronRight, Trash2 } from "lucide-react";

function Bar() {
  return (
    <div>
      <button aria-label="List"><ListIcon /></button>
      <button aria-label="Delete"><Trash2 /></button>
      <button aria-label="New"><Plus /></button>
      <button aria-label="Calendar"><Calendar /></button>
      <button aria-label="Chat"><BotMessageSquare /></button>
      <button aria-label="Next"><SquareChevronRight /></button>
      <button aria-label="Help"><CircleQuestionMark /></button>
    </div>
  )
}

export default Bar;
