interface UserHeaderProps {
  name: string
}

export default function UserHeader({ name }: UserHeaderProps) {
  const initials = name.slice(0, 1)
  const date = new Date().toLocaleDateString('ru-RU', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })

  return (
    <div className="flex items-center justify-between px-5 pt-5 pb-4">
      <div>
        <p className="text-xs text-gray-400 dark:text-[#6B6880] capitalize">{date}</p>
        <h1 className="text-xl font-bold text-[#26215C] dark:text-[#E8E6FF] mt-0.5 font-jakarta">
          Привет, {name}! 👋
        </h1>
      </div>
      <div
        className="w-10 h-10 rounded-full bg-[#4A3FA0] flex items-center justify-center"
        style={{ boxShadow: '0 4px 12px rgba(74,63,160,0.35)' }}
      >
        <span className="text-white font-semibold text-sm">{initials}</span>
      </div>
    </div>
  )
}