import Image from 'next/image'

export default function DashboardHero() {
    return (
        <div className="relative h-75 w-full overflow-hidden rounded-xl border border-border shadow-md">
            <Image
                src="/images/hero-meals.jpg"
                alt="Meal Planner Hero"
                fill
                className="object-cover transition-transform duration-500 hover:scale-105"
                priority
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent flex items-end p-8">
                <div className="text-white space-y-2">
                    <h2 className="text-4xl font-bold">Plan Your Perfect Menu</h2>
                    <p className="text-lg opacity-90 text-white/90">Healthy, delicious, and customized just for you.</p>
                </div>
            </div>
        </div>
    )
}
