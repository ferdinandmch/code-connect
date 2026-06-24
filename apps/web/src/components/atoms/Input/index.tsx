interface InputProps {
  label: string
  type?: 'text' | 'password' | 'email'
  placeholder?: string
  id: string
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export function Input({ label, type = 'text', placeholder, id, value, onChange }: InputProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm text-gray-200 font-medium">
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="px-3 py-2 rounded-lg bg-[#2A3444] border border-gray-600 text-gray-100 placeholder-gray-500 text-sm focus:outline-none focus:border-emerald-400 transition-colors"
      />
    </div>
  )
}
