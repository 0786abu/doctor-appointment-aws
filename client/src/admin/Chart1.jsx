/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import ReactApexChart from "react-apexcharts";
import { useDispatch, useSelector } from "react-redux";
import { Fetch_Featured_Doctors } from "../components/redux/action/doctorAction";
import { ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { Fetch_AppStats, fetch_Categories } from "../components/redux/action/extraAction";
import Loader from "../components/Loader";


const Chart1 = ({stats,months,detail,name,loading}) => {
    const {featureddoctors} = useSelector((state)=>state.Doctor);
    const {categories,appointmentstats,apploading} = useSelector((state)=>state.Extra);
    const dispatch = useDispatch();
    useEffect(()=>{
        dispatch(Fetch_Featured_Doctors())
        dispatch(Fetch_AppStats())
    },[dispatch])
    const appointments = {
          
        series: [{
          name: 'Appointments',
          data: appointmentstats?.map((item)=>item.numOfApp)
        }],
        options: {
          annotations: {
            points: [{
              x: 'Bananas',
              seriesIndex: 0,
              label: {
                borderColor: '#775DD0',
                offsetY: 0,
                style: {
                  color: '#fff',
                  background: '#775DD0',
                },
                text: 'good',
              }
            }]
          },
          chart: {
            height: 350,
            type: 'bar',
          },
          plotOptions: {
            bar: {
              borderRadius: 10,
              columnWidth: '50%',
            }
          },
          dataLabels: {
            enabled: false
          },
          stroke: {
            width: 0
          },
          grid: {
            row: {
              colors: ['#fff', '#f2f2f2']
            }
          },
          xaxis: {
            labels: {
              rotate: -45
            },
            categories: appointmentstats?.map((item)=>item.month),
            tickPlacement: 'on'
          },
          yaxis: {
            title: {
              text: 'Appointment Booking Monthly Stats',
            },
          },
          fill: {
            type: 'gradient',
            gradient: {
              shade: 'light',
              type: "horizontal",
              shadeIntensity: 0.25,
              gradientToColors: undefined,
              inverseColors: true,
              opacityFrom: 0.85,
              opacityTo: 0.85,
              stops: [50, 0, 100]
            },
          }
        },
      
      
    };
    const users = {
          
        series: [{
          name: 'Users',
          data: stats,
          style:{
            colors:["green"]
          }
        }],
        options: {
          annotations: {
            points: [{
              x: 'Bananas',
              seriesIndex: 0,
              label: {
                borderColor: '#775DD0',
                offsetY: 0,
                style: {
                  color: '#fff',
                  background: '#775DD0',
                },
                text: 'Bananas are good',
              }
            }]
          },
          colors:['#16a34a','#166534'],
          chart: {
            height: 350,
            type: 'bar',
          },
          plotOptions: {
            bar: {
              borderRadius: 10,
              columnWidth: '50%',
            }
          },
          dataLabels: {
            enabled: false
          },
          stroke: {
            width: 0
          },
          grid: {
            row: {
              colors: ['#fff', '#f2f2f2']
            }
          },
          xaxis: {
            labels: {
              rotate: -45
            },
            categories: months,
            tickPlacement: 'on'
          },
          yaxis: {
            title: {
              text: detail,
            },
          },
          fill: {
            type: 'gradient',
            gradient: {
              shade: 'light',
              type: "horizontal",
              shadeIntensity: 0.25,
              gradientToColors: undefined,
              inverseColors: true,
              opacityFrom: 0.85,
              opacityTo: 0.85,
              stops: [50, 0, 100]
            },
          }  
        },
      
      
    };

    const category ={
          
        series: categories?.map((item)=>item.numOfDoctors),
        options: {
          chart: {
            width: 500,
            type: 'pie',
          },
          labels: categories?.map((item)=>item.name),
          responsive: [{
            breakpoint: 500,
            options: {
              chart: {
                width: 350
              },
              legend: {
                position: 'bottom'
              }
            }
          }]
        },
      
      
    };

    useEffect(()=>{
        dispatch(fetch_Categories())
    },[dispatch])

  return (
    <div className=" overflow-hidden">
      <div className="wrapper my-20 space-y-4 w-full">
      {apploading ? (<Loader vh={40}/>):(
        <div className="shadow-lg rounded-lg w-full border border-gray-200">
        <h2 className=" text-xl font-sans font-extrabold text-center my-2">Appointment Stats</h2>
            <div id="chart" className="">
                <ReactApexChart options={appointments.options} series={appointments.series} type="bar" height={350} />
              </div>
            <div id="html-dist"></div>
          </div>
      )}
         {loading ? (<Loader/>):(
           <div className="shadow-lg rounded-lg w-full border border-gray-200">
           <h2 className=" text-xl font-sans font-extrabold text-center my-2">Users Stats</h2>
               <div id="chart" className="">
                   <ReactApexChart options={users.options} series={users.series} type="bar" height={350} />
                 </div>
               <div id="html-dist"></div>
             </div>
         )}
      </div>
      <div className="wrapper2 my-10">
        <div className=" w-full">
            <h2 className="text-xl text-center mb-4 md:text-2xl font-sans font-extrabold">Featured Doctors</h2>
       <div className="overflow-x-auto shadow-lg rounded-lg overflow-hidden border border-gray-200">
  <table className="min-w-full divide-y divide-gray-200">
    <thead className="bg-gray-100 whitespace-nowrap">
      <tr>
        <th className="px-4 py-4 text-left text-xs font-semibold text-slate-900 uppercase tracking-wider">
          Profile
        </th>
        <th className="px-4 py-4 text-left text-xs font-semibold text-slate-900 uppercase tracking-wider">
          Type
        </th>
        <th className="px-4 py-4 text-left text-xs font-semibold text-slate-900 uppercase tracking-wider">
          Experience
        </th>
        <th className="px-4 py-4 text-left text-xs font-semibold text-slate-900 uppercase tracking-wider">
          Fee
        </th>
        <th className="px-4 py-4 text-left text-xs font-semibold text-slate-900 uppercase tracking-wider">
          Detail
        </th>
      </tr>
    </thead>
    <tbody className="bg-white divide-y divide-gray-200 whitespace-nowrap">
     {featureddoctors?.map((doctor,index)=>{
        return(
            <tr key={index}>
            <td className="px-4 py-4 flex items-center gap-2 text-sm text-slate-900 font-medium">
              <img src={doctor.profile} className="w-10 h-10 rounded-full object-cover" alt="" />
              <div>
                <p className="text-sm font-sans font-[350] text-gray-600">{doctor.name}</p>
                <p className="text-sm font-sans font-[350] text-gray-600">{doctor.email}</p>
              </div>
            </td>
            <td className="px-4 py-4 text-sm text-slate-600 font-medium">
              {doctor.type}
            </td>
            <td className="px-4 py-4 text-sm text-slate-600 font-medium">
              {doctor.experience} Year
            </td>
            <td className="px-4 py-4 text-sm text-slate-600 font-medium">
              ${doctor.fees}
            </td>
            <td className="px-4 py-4 text-sm">
             <Link to={`/doctor_detail/${doctor._id}`}> <button className="text-blue-600 font-medium mr-4 hover:scale-110 duration-300 transition-all"><ExternalLink/></button></Link>
            </td>
          </tr>
        )
     })}
    </tbody>
  </table>
</div>

        </div>
      </div>
      <div className="w-full sm:w-[80%] mx-auto">
      <h2 className="text-xl text-center mb-4 md:text-2xl font-sans font-extrabold">Doctors Categories</h2>
            <div id="chart" className=" ">
                <ReactApexChart options={category.options} series={category.series} type="pie" height={400} />
              </div>
            <div id="html-dist"></div>
      </div>
    </div>
  )
}

export default Chart1
