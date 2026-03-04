'use client'

interface TextInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'className'> {
  label?: string
  className?: string
}

const inputClass =
  'input-text min-h-[45px] w-full rounded-[8px] border border-[#BDBDBD] bg-white px-4 py-3 text-[#212121] placeholder:text-[#868686] focus:border-[#BDBDBD] focus:outline-none focus:ring-1 focus:ring-[#BDBDBD]'

export default function TextInput({
  label,
  className = '',
  id,
  ...props
}: TextInputProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-')
  return (
    <div className="mb-6">
      {label && (
        <label htmlFor={inputId} className="label-input mb-2 block">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={className ? `${inputClass} ${className}` : inputClass}
        {...props}
      />
    </div>
  )
}
