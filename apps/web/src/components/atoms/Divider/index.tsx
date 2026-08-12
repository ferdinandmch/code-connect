interface DividerProps {
  text: string
}

export function Divider({ text }: DividerProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-px bg-gray-600" />
      <span className="text-sm text-offwhite whitespace-nowrap">{text}</span>
      <div className="flex-1 h-px bg-gray-600" />
    </div>
  )
}
