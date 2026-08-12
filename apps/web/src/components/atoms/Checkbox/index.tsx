interface CheckboxProps {
  label: string
  checked?: boolean
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  id: string
}

export function Checkbox({ label, checked, onChange, id }: CheckboxProps) {
  return (
    <div className="flex items-center gap-2">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="w-4 h-4 rounded border-gray-600 bg-cinza-escuro accent-verde-destaque cursor-pointer"
      />
      <label htmlFor={id} className="text-sm text-offwhite cursor-pointer">
        {label}
      </label>
    </div>
  )
}
