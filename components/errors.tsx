export default function Errors({
  errors,
  className = "",
}: {
  errors?: string[]
  className?: string
}) {
  if (!errors) {
    return null
  }

  return (
    <>
      {errors.map((error, index) => (
        <div key={index} className={`mt-0.5 text-xs text-red-500 ${className}`}>
          {error}
        </div>
      ))}
    </>
  )
}
