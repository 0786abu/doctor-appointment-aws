import Doctor from "../models/doctorModel.js";
import Finance from "../models/Finance.js";
import User from "../models/userModel.js";

export const CreateFinance = async (req, res) => {
    try {
      const {
        totalEarned,
        totalAppointments,
        completedAppointments,
        canceledAppointments,
        numOfPatients,
        numOfDoctors,
        numOfFeaturedDoctors,
      } = req.body;
  
  
      // ✅ Example: Save to DB (replace `Finance` with your actual model)
      const financeData = await Finance.create({
        totalEarned,
        totalAppointments,
        completedAppointments,
        canceledAppointments,
        numOfPatients,
        numOfDoctors,
        numOfFeaturedDoctors
      });
  
      return res.status(201).json({
        success: true,
        message: "Finance data created successfully",
        data: financeData,
      });
  
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message || "Internal Server Error",
      });
    }
  };
  
export const FinanceById = async(req,res)=>{
    try {
        const finance = await Finance.findById("68023436c831a0a2cb112697");
        const patients = await User.find();
        const doctors = await Doctor.find();
        const featdoctors = doctors.filter((doc)=>doc.featured===true);
        const totalearn = doctors.reduce((acc,item)=>acc+item.earned,0)
        const totalApp = doctors.reduce((acc,item)=>acc+item.TotalAppointments,0)
        const completedAppp = doctors.reduce((acc,item)=>acc+item.completedApp,0)
        const cancelApp = doctors.reduce((acc,item)=>acc+item.canceledApp,0)

        finance.completedAppointments = completedAppp;
        finance.totalEarned = totalearn;
        finance.totalAppointments = totalApp;
        finance.canceledAppointments = cancelApp;
        finance.numOfDoctors = doctors.length;
        finance.numOfPatients = patients.length;
        finance.numOfFeaturedDoctors = featdoctors.length;
        await finance.save();
    return res.status(201).json({
        success: true,
        message: "Finance data fetch successfully",
        data: finance,
      });
    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
          }); 
    }
}