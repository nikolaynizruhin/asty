interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: string
  className?: string
  isDark?: boolean
}

export default function Button({
  children,
  className = "",
  isDark = false,
  type = "button",
  ...props
}: ButtonProps) {
  const classes = `${
    isDark
      ? "border-white text-white hover:text-black hover:bg-white"
      : "border-black text-black hover:text-white hover:bg-black"
  } w-50 border py-3 text-center text-xs font-semibold tracking-wider outline-hidden xl:w-65 xl:py-4 ${className}`

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}
