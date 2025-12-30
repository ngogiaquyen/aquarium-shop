type FormInputProps = {
  label?: string;
  placeholder?: string;
  value: string | number;
  onChange: (value: string) => void;
  type?: 'text' | 'number' | 'email' | 'password';
  readOnly?: boolean;
  className?: string;
};

export default function FormInput({
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
  readOnly = false,
  className = '',
}: FormInputProps) {
  const baseClasses = 'w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900/50';
  const readOnlyClasses = readOnly ? 'bg-slate-100 text-slate-600 cursor-not-allowed' : '';
  
  return (
    <div>
      {label && (
        <label className="mb-1 block text-xs font-medium text-slate-500">
          {label}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        readOnly={readOnly}
        className={`${baseClasses} ${readOnlyClasses} ${className}`}
      />
    </div>
  );
}

