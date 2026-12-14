import { Users, Calendar, Award, Clock } from "lucide-react"
import { useInView } from "react-intersection-observer"
import CountUp from "react-countup"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { FinanceData } from "../redux/action/extraAction"
import Loader from "../Loader"

export default function StatsSection() {
  const {finance,financeloading} = useSelector((state)=>state.Extra)
  const dispatch = useDispatch();
  const stats = [
    {
      id: 1,
      title: "Patients Registered",
      value: finance?.numOfPatients,
      suffix: "+",
      icon: Users,
      color: "bg-blue-100 text-blue-600",
    },
    {
      id: 2,
      title: "Appointments Booked",
      value: finance?.totalAppointments,
      suffix: "+",
      icon: Calendar,
      color: "bg-green-100 text-green-600"
    },
    {
      id: 3,
      title: "Certified Doctors",
      value: finance?.numOfDoctors,
      suffix: "+",
      icon: Award,
      color: "bg-purple-100 text-purple-600",
    },
    {
      id: 4,
      title: "High Rated Doctors",
      value: finance?.numOfFeaturedDoctors,
      suffix: "",
      icon: Clock,
      color: "bg-yellow-100 text-yellow-600",
    }
  ]

  const [ref, inView] = useInView({ triggerOnce: true })
  const [startCounting, setStartCounting] = useState(false)

  useEffect(() => {
    if (inView) setStartCounting(true)
  }, [inView])
useEffect(()=>{
  dispatch(FinanceData())
},[dispatch])

  return (
    <section className="py-12 mx-2" ref={ref}>
      {financeloading ? (<Loader/>):(
        <div className="container max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className="flex items-center hover:-translate-y-2 duration-300 transition-all p-6 bg-white rounded-xl shadow-sm border border-gray-100 group"
            >
              <div className={`${stat.color} p-4 rounded-full mr-4`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-gray-500 text-sm">{stat.title}</p>
                <h3 className="text-2xl font-bold text-gray-800">
                  {startCounting ? (
                    <CountUp
                      start={0}
                      end={stat.value}
                      duration={2}
                      separator=","
                      suffix={stat.value>100 ? stat.suffix : ""}
                    />
                  ) : (
                    `0${stat.suffix}`
                  )}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
      )}
    </section>
  )
}
