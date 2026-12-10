import "./select.css";

type Props = {
  label: string;
  placeholder: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
};

export default function Select({
  label,
  placeholder,
  value,
  options,
  onChange,
}: Props) {
  return (
    <div className={value ? "select active" : "select"}>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label={label}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <span className="select-arrow"></span>
    </div>
  );
}
