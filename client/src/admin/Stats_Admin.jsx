import { AssignmentTurnedIn } from "@mui/icons-material"
import { DollarSign, CheckCircle, XCircle, Star } from "lucide-react"


export default function AdminMetrices({finance,loading}) {
  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
    }).format(value)
  }
  // Calculate completion rate
  const completionRate =
    finance?.completedAppointments + finance?.canceledAppointments > 0 ? ((finance?.completedAppointments / (finance?.completedAppointments + finance?.canceledAppointments)) * 100).toFixed(1) : "0.0"

  return (
    <div className="w-full mx-auto">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md">
        <div className="p-6 pb-2">
          {/* <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Performance Dashboard</h2> */}
          <p className="text-2xl font-bold text-gray-900 dark:text-white">Your current metrics and statistics</p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Earnings Card */}
            <MetricCard
              icon={<DollarSign className="h-5 w-5 text-emerald-500" />}
              title="Total Earnings"
              value={loading ? "....":formatCurrency(finance?.totalEarned)}
              description="Revenue generated"
              color="bg-emerald-50 dark:bg-emerald-950/30"
              textColor="text-emerald-700 dark:text-emerald-400"
            />

            {/* Completed Applications Card */}
            <MetricCard
              icon={<CheckCircle className="h-5 w-5 text-blue-500" />}
              title="Completed"
              value={loading ? "....":finance?.completedAppointments}
              description={`${completionRate}% completion rate`}
              color="bg-blue-50 dark:bg-blue-950/30"
              textColor="text-blue-700 dark:text-blue-400"
            />

            {/* Canceled Applications Card */}
            <MetricCard
              icon={<XCircle className="h-5 w-5 text-rose-500" />}
              title="Canceled"
              value={loading ? "....":finance?.canceledAppointments}
              description="Total cancellations"
              color="bg-rose-50 dark:bg-rose-950/30"
              textColor="text-rose-700 dark:text-rose-400"
            />

            {/* Rating Card */}
            <MetricCard
              icon={<AssignmentTurnedIn className="h-5 w-5 text-purple-400" />}
              title="Appointments"
              value={loading ? "....":finance?.totalAppointments}
              description={"Total Appointments"}
              color="bg-purple-100 dark:bg-amber-950/30"
              textColor="text-purple-700 dark:text-amber-400"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

function MetricCard({ icon, title, value, description, color, textColor }) {
  return (
    <div className={`rounded-xl p-6 shadow-sm transition-all hover:shadow-md ${color}`}>
      <div className="flex items-center justify-between">
        <h3 className="font-medium text-sm text-gray-500 dark:text-gray-400">{title}</h3>
        <div className="rounded-full bg-white dark:bg-gray-800 p-2 shadow-sm">{icon}</div>
      </div>
      <p className={`mt-3 text-3xl font-bold ${textColor}`}>{value}</p>
      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{description}</p>
    </div>
  )
}

// function StarRating({ rating }) {
//   const fullStars = Math.floor(rating)
//   const hasHalfStar = rating % 1 >= 0.5
//   const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0)

//   return (
//     <div className="flex items-center">
//       {[...Array(fullStars)].map((_, i) => (
//         <Star key={`full-${i}`} className="h-3 w-3 fill-amber-500 text-amber-500" />
//       ))}

//       {hasHalfStar && (
//         <div className="relative">
//           <Star className="h-3 w-3 text-amber-500" />
//           <div className="absolute inset-0 overflow-hidden w-[50%]">
//             <Star className="h-3 w-3 fill-amber-500 text-amber-500" />
//           </div>
//         </div>
//       )}

//       {[...Array(emptyStars)].map((_, i) => (
//         <Star key={`empty-${i}`} className="h-3 w-3 text-amber-500" />
//       ))}
//     </div>
//   )
// }

