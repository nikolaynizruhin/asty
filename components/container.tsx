export default function Container({
  children,
  className = "",
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      className={`mx-auto max-w-137.5 px-4 md:max-w-116 md:px-0 xl:max-w-213.5 ${className}`}
    >
      {children}
    </div>
  )
}
