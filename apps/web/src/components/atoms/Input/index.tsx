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
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-lg text-offwhite">
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="px-4 py-2 rounded bg-cinza-medio text-cinza-escuro placeholder-cinza-escuro/60 text-sm focus:outline-none focus:ring-2 focus:ring-verde-destaque transition-colors w-full"
      />
    </div>
  )
}
