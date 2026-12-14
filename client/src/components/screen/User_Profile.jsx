import { useEffect, useState } from "react"
import { Calendar, Mail, Phone, MapPin, Edit, Check, AlertCircle } from "lucide-react"
import { useDispatch, useSelector } from "react-redux"
import { UpdatePatientProfle } from "../redux/action/authAction";
import { createLoading } from "../redux/slice/authSlice";


export default function UserProfile() {
  // This would typically come from your API/backend
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    date: Date,
    dateOfBirth: "",
    phone: Number,
    address: "",
    role: "",
  })
  const {user,createloading} = useSelector((state)=>state.Auth);
  const dispatch = useDispatch();

  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState("")

  const formatDate = (date) => {
    if (!date) return "Not provided"
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }
  const handleChangeImage = (e)=>{
    const file = e.target.files[0]
    setProfile(file)
  }
  const uploadimage = async()=>{
    dispatch(createLoading())
    const data = new FormData();
    data.append("file",profile);
    data.append("upload_preset", "doctor_appointment");
    try {
        const response = await fetch('https://api.cloudinary.com/v1_1/dvshyja15/image/upload', {
          method: 'POST',
          body: data,
        });
        const url = await response.json();
        return url.secure_url;
      } catch (error) {
        console.log(error);
      } finally {
        dispatch(createLoading(false))
      }
}

  const handleEdit = () => {
    setIsEditing(true)
  }

 

  const handleSave = async() => {
    if(profile !== user?.profile){
    const url = await uploadimage();
    userData.profile = url
    dispatch(UpdatePatientProfle(userData))
    }else{
    dispatch(UpdatePatientProfle(userData)) 
    }
    setIsEditing(false)
  }

  const handleCancel = () => {
    setIsEditing(false)
    window.location.reload();
  }

  useEffect(()=>{
    setUserData({
        name: user.name,
        email: user.email,
        profile: user.profile,
        date: formatDate(user.date),
        dateOfBirth: formatDate(user.dateOfBirth),
        phone: user.phone,
        address: user.address,
        role: user.role,
    })
    setProfile(user.profile)
  },[user])
  
  return (
    <div>
        <div className="img relative before:absolute before:inset-0 before:z-10 before:bg-black before:opacity-60">
  <img src="/images/profile_banner.jpg" className=" h-[250px] w-full object-cover" alt="" />
</div>
          <div className="max-w-4xl mx-auto p-4 md:p-6 lg:p-8 ">
        
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 md:p-8 text-white">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="relative">
                <div className="w-32 h-32 rounded-full overflow-hidden ">
                  <img
                    src={userData.profile || "/placeholder.svg"}
                    alt={userData.name}
                    className="rounded-full w-full h-full object-cover"
                  />
                </div>
                {user.isVerified && (
                  <div className="absolute bottom-1 right-1 bg-green-500 text-white p-1 rounded-full">
                    <Check className="w-4 h-4" />
                  </div>
                )}
              </div>
              <div className="text-center md:text-left">
                <h1 className="text-2xl md:text-3xl font-bold">{userData.name}</h1>
                <div className="flex items-center justify-center md:justify-start mt-2">
                  <span className="bg-blue-700 px-3 py-1 rounded-full text-xs font-medium capitalize">
                    {userData.role}
                  </span>
                  {user.isVerified ? (
                    <span className="ml-2 flex items-center text-green-300 text-sm">
                      <Check className="w-4 h-4 mr-1" /> Verified Account
                    </span>
                  ) : (
                    <span className="ml-2 flex items-center text-yellow-300 text-sm">
                      <AlertCircle className="w-4 h-4 mr-1" /> Unverified
                    </span>
                  )}
                </div>
                <p className="text-blue-100 mt-2">Member since {formatDate(userData.date)}</p>
              </div>
              {!isEditing && (
                <button
                  onClick={handleEdit}
                  className="md:ml-auto flex items-center bg-white text-blue-600 px-4 py-2 rounded-md hover:bg-blue-50 transition-colors"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Profile
                </button>
              )}
            </div>
          </div>
  
          {/* Profile Content */}
          <div className="p-6">
            {isEditing ? (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-gray-800 border-b pb-2">Edit Profile</h2>
  
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={userData.name || ""}
                      onChange={(e)=>setUserData({...userData, name: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                    <input
                      type="date"
                      name="dateOfBirth"
                      value={formatDate(userData.dateOfBirth)}
                      onChange={(e)=>setUserData({...userData, dateOfBirth: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={userData.phone || ""}
                      onChange={(e)=>setUserData({...userData, phone: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
  
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                    <textarea
                      name="address"
                      value={userData.address || ""}
                      onChange={(e)=>setUserData({...userData, address: e.target.value})}
                      rows={3}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                  <label className="block text-base font-medium text-gray-700 mb-1">Change image</label>
                  <input type="file" onChange={handleChangeImage}
          className="w-full text-slate-500 font-medium text-base bg-gray-100 file:cursor-pointer cursor-pointer file:border-0 file:py-2.5 file:px-4 file:mr-4 file:bg-gray-800 file:hover:bg-gray-700 file:text-white rounded" />
                  </div>
                </div>
  
                <div className="flex justify-end space-x-4 mt-6">
                  <button
                    onClick={handleCancel}
                    className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button onClick={handleSave} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                  {createloading ? (
      <>
        Save Changes
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18px"
          fill="#fff"
          className="ml-2 inline animate-spin"
          viewBox="0 0 24 24"
        >
          <path
            d="M12 22c5.421 0 10-4.579 10-10h-2c0 4.337-3.663 8-8 8s-8-3.663-8-8c0-4.336 3.663-8 8-8V2C6.579 2 2 6.58 2 12c0 5.421 4.579 10 10 10z"
            data-original="#000000"
          />
        </svg>
      </>
    ) : (
      "Save Changes"
    )}
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                {/* Personal Information */}
                <section>
                  <h2 className="text-xl font-bold text-gray-800 border-b pb-2">Personal Information</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                    <div className="flex items-start">
                      <Calendar className="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                      <div>
                        <p className="text-sm text-gray-500">Date of Birth</p>
                        <p className="font-medium">{formatDate(userData.dateOfBirth)}</p>
                      </div>
                    </div>
  
                    <div className="flex items-start">
                      <Phone className="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                      <div>
                        <p className="text-sm text-gray-500">Phone Number</p>
                        <p className="font-medium">{userData.phone || "Not provided"}</p>
                      </div>
                    </div>
  
                    <div className="flex items-start md:col-span-2">
                      <MapPin className="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                      <div>
                        <p className="text-sm text-gray-500">Address</p>
                        <p className="font-medium">{userData.address || "Not provided"}</p>
                      </div>
                    </div>
                  </div>
                </section>
  
                {/* Account Information */}
                <section>
                  <h2 className="text-xl font-bold text-gray-800 border-b pb-2">Account Information</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                    <div className="flex items-start">
                      <Mail className="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                      <div>
                        <p className="text-sm text-gray-500">Email Address</p>
                        <p className="font-medium">{userData.email}</p>
                      </div>
                    </div>
  
                    <div className="flex items-start">
                      <Calendar className="w-5 h-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                      <div>
                        <p className="text-sm text-gray-500">Member Since</p>
                        <p className="font-medium">{formatDate(userData.date)}</p>
                      </div>
                    </div>
                  </div>
                </section>
  
                {/* Account Security */}
                <section>
                  <h2 className="text-xl font-bold text-gray-800 border-b pb-2">Account Security</h2>
                  <div className="mt-4">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${user.isVerified ? "bg-green-100 text-green-600" : "bg-yellow-100 text-yellow-600"}`}
                        >
                          {user.isVerified ? <Check className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                        </div>
                        <div className="ml-4">
                          <p className="font-medium">Account Verification</p>
                          <p className="text-sm text-gray-500">
                            {user.isVerified ? "Your account is verified" : "Your account is not verified yet"}
                          </p>
                        </div>
                      </div>
                      {!user.isVerified && (
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm">
                          Verify Now
                        </button>
                      )}
                    </div>
                  </div>
                </section>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

