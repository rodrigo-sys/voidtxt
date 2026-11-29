import { Search } from "lucide-react";
import "../styles/SearchInput.css";

type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
}

export function SearchInput({ value, onChange }: SearchInputProps) {
  return (
    <div className="search-input-wrapper">
      <Search className="search-input-icon" aria-hidden="true" />
      <input
        className="search-input"
        type="search"
        aria-label="Search notes"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
