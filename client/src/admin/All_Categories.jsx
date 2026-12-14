
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Doctor_Side_Bar from '../doctor_dashboard/Doctor_SideBar';
import Dashboard_Navbar from '../doctor_dashboard/Dashboard_Navbar';
import { CreateCategory, fetch_Categories, Fetch_Category, Update_Category } from '../components/redux/action/extraAction';
import Loader from '../components/Loader';
import { Button } from '@mui/material';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { setCreateLoading } from '../components/redux/slice/extraSlice';
import { Edit } from 'lucide-react';
import { Delete } from '@mui/icons-material';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const All_Categories = () => {
    const [side, setSide] = useState(false); // Sidebar state
    const {user} = useSelector((state)=>state.Auth);
    const {categories,categoryloading,createloading,categori} = useSelector((state)=>state.Extra)
    const [category, setCategory] = useState({
      name:""
    })
    const [cateid, setCateid] = useState("")
    const [updatecate, setUpdatecate] = useState({
      name:"",
      numOfDoctors:Number
    })

    const formatDate = (date) => {
      if (!date) return "Not provided"
      return new Date(date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    }
    const [image, setImage] = useState("");
    const handleChange = (e)=>{
      setImage(e.target.files[0])
    }

      const uploadimage = async()=>{
        dispatch(setCreateLoading())
        const data = new FormData();
        data.append("file",image);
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
            dispatch(setCreateLoading(false))
          }
    }

   
    const [open, setOpen] = useState(false);
    const [edit, setEdit] = useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);
    const handleOpenEdit = (id) => {
      setEdit(true);
      setCateid(id)
    }
    const handleCloseEdit = () => {
      setEdit(false);
      
    }
    const dispatch = useDispatch();

    const handleSubmit = async (e)=>{
      e.preventDefault();
      const url = await uploadimage();
      category.image = url;
      dispatch(CreateCategory(category));
    }
    const handleSubmitEdit = async(e)=>{
      e.preventDefault();
      if(categori?.image !== image){
        const url = await uploadimage();
        updatecate.image = url;
        dispatch(Update_Category(updatecate,cateid,handleCloseEdit))
        setCateid("")
      }else{
        updatecate.image = image
        dispatch(Update_Category(updatecate,cateid,handleCloseEdit))
        setCateid("")
      }
    }

    useEffect(()=>{
        dispatch(fetch_Categories())
        dispatch(Fetch_Category(cateid))
    },[dispatch,cateid])

    useEffect(()=>{
      setUpdatecate({
        name:categori?.name,
        numOfDoctors:categori?.numOfDoctors
      })
      setImage(categori?.image)
    },[categori?.image, categori?.name, categori?.numOfDoctors])


  return (
   <div>
     <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Create Category
          </Typography>
          <form action="" className='mt-6 space-y-2.5' onSubmit={handleSubmit}>
            <div>
              <label className='text-base font-sans font-[600] mb-2'>Type Category</label>
                <input type="text" value={category.name} onChange={(e)=>setCategory({...category, name:e.target.value})} className=' w-full h-10 rounded-sm p-1 border border-gray-400 outline-none' placeholder='Enter Category Capital letter like(Cardiology)' />
            </div>
              <div>
              <label className='text-base font-sans font-[600] mb-2'>Num of Doctors</label>
              <input type="text" className=' w-full h-10 rounded-sm p-1 border border-gray-400 outline-none' disabled placeholder='Default 1 doctors' />
              </div>
            <div className="bg-white text-slate-900 flex items-center shadow-[0_2px_10px_-3px_rgba(6,81,237,0.3)] p-1 w-full  rounded-md overflow-hidden mt-2 mx-auto">
  <div className="px-4 flex">
    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 612.675 612.675">
      <path d="M581.209 223.007 269.839 530.92c-51.592 51.024-135.247 51.024-186.839 0-51.592-51.023-51.592-133.737 0-184.761L363.248 69.04c34.402-34.009 90.15-34.009 124.553 0 34.402 34.008 34.402 89.166 0 123.174l-280.249 277.12c-17.19 17.016-45.075 17.016-62.287 0-17.19-16.993-17.19-44.571 0-61.587L394.37 161.42l-31.144-30.793-249.082 246.348c-34.402 34.009-34.402 89.166 0 123.174 34.402 34.009 90.15 34.009 124.552 0l280.249-277.12c51.592-51.023 51.592-133.737 0-184.761-51.593-51.023-135.247-51.023-186.839 0L36.285 330.784l1.072 1.071c-53.736 68.323-49.012 167.091 14.5 229.88 63.512 62.79 163.35 67.492 232.46 14.325l1.072 1.072 326.942-323.31-31.122-30.815z" data-original="#000000" />
    </svg>
    <p className="text-sm ml-3">Choose category image</p>
  </div>
  <label htmlFor="uploadFile1" className="bg-gray-800 hover:bg-gray-700 text-white text-sm font-medium px-3 py-2.5 outline-none rounded-md cursor-pointer ml-auto w-max block">Upload</label>
  <input type="file" id="uploadFile1" onChange={handleChange} className="hidden" />
</div>

<button type='submit' className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                  {createloading ? (
      <>
        Add Category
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
      "Add Category"
    )}
                  </button>
             
          </form>
        </Box>
      </Modal>
     <Modal
        open={edit}
        onClose={handleCloseEdit}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Update Category
          </Typography>
          <form action="" className='mt-6 space-y-2.5' onSubmit={handleSubmitEdit}>
            <div>
              <label className='text-base font-sans font-[600] mb-2'>Type Category</label>
                <input type="text" value={updatecate.name} onChange={(e)=>setUpdatecate({...updatecate, name:e.target.value})} className=' w-full h-10 rounded-sm p-1 border border-gray-400 outline-none' placeholder='Enter Category Capital letter like(Cardiology)' />
            </div>
              <div>
              <label className='text-base font-sans font-[600] mb-2'>Num of Doctors</label>
              <input type="number" value={updatecate.numOfDoctors} onChange={(e)=>setUpdatecate({...updatecate,numOfDoctors:+e.target.value})} className=' w-full h-10 rounded-sm p-1 border border-gray-400 outline-none' placeholder='Default 1 doctors' />
              </div>
            <div className="bg-white text-slate-900 flex items-center shadow-[0_2px_10px_-3px_rgba(6,81,237,0.3)] p-1 w-full  rounded-md overflow-hidden mt-2 mx-auto">
  <div className="px-4 flex">
    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 612.675 612.675">
      <path d="M581.209 223.007 269.839 530.92c-51.592 51.024-135.247 51.024-186.839 0-51.592-51.023-51.592-133.737 0-184.761L363.248 69.04c34.402-34.009 90.15-34.009 124.553 0 34.402 34.008 34.402 89.166 0 123.174l-280.249 277.12c-17.19 17.016-45.075 17.016-62.287 0-17.19-16.993-17.19-44.571 0-61.587L394.37 161.42l-31.144-30.793-249.082 246.348c-34.402 34.009-34.402 89.166 0 123.174 34.402 34.009 90.15 34.009 124.552 0l280.249-277.12c51.592-51.023 51.592-133.737 0-184.761-51.593-51.023-135.247-51.023-186.839 0L36.285 330.784l1.072 1.071c-53.736 68.323-49.012 167.091 14.5 229.88 63.512 62.79 163.35 67.492 232.46 14.325l1.072 1.072 326.942-323.31-31.122-30.815z" data-original="#000000" />
    </svg>
    <p className="text-sm ml-3">Change image</p>
  </div>
  <label htmlFor="uploadFile1" className="bg-gray-800 hover:bg-gray-700 text-white text-sm font-medium px-3 py-2.5 outline-none rounded-md cursor-pointer ml-auto w-max block">Upload</label>
  <input type="file" id="uploadFile1" onChange={handleChange} className="hidden" />
</div>

<button type='submit' className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                  {createloading ? (
      <>
        Update Category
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
      "Update Category"
    )}
                  </button>
             
          </form>
        </Box>
      </Modal>
    <div>
        <Dashboard_Navbar side={side} setSide={setSide} user={user}/>
    </div>
     <div className="dashboard-wrapper">
            <Doctor_Side_Bar side={side} setSide={setSide} user={user}/>
      <div className="dashboard-side min-h-screen ">       
      <div className="mt-2 text-center">
       <h2 className="text-xl md:text-2xl font-extrabold bg-black inline-block px-8 md:px-16 rounded-full text-white py-4">Categories</h2>
       </div>    
      {categoryloading ? (<Loader vh={60}/>): categories?.length===0 ? (
        <div className=' flex justify-center items-center h-[60vh]'>
            <h2 className="text-4xl font-sans font-extrabold">No categories found</h2>
        </div>
      ):(
         <div className="flex flex-col m-2">
            <div className=' text-end mb-2'>
                <Button variant='contained' sx={{background:"black"}} onClick={handleOpen}>Add Category</Button>
            </div>
         <div className="m-1.5 overflow-x-auto border border-gray-200">
           <div className="p-1.5 min-w-full inline-block align-middle">
             <div className=" rounded-lg divide-y divide-gray-200">
               <div className="py-3 px-4">
                 <div className="relative max-w-xs">
                   <label htmlFor="hs-table-search" className="sr-only">Search</label>
                   <input type="text" name="hs-table-search" id="hs-table-search" className="py-1.5 sm:py-2 px-3 ps-9 block w-full border-gray-200 shadow-2xs rounded-lg sm:text-sm focus:z-10 focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none" placeholder="Search for items" />
                   <div className="absolute inset-y-0 start-0 flex items-center pointer-events-none ps-3">
                     <svg className="size-4 text-gray-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                       <circle cx="11" cy="11" r="8"></circle>
                       <path d="m21 21-4.3-4.3"></path>
                     </svg>
                   </div>
                 </div>
               </div>
               <div className="overflow-hidden">
                 <table className="min-w-full divide-y divide-gray-200">
                   <thead className="bg-gray-50">
                     <tr>
                       <th scope="col" className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase">CreatedBy</th>
                       <th scope="col" className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase">Image</th>
                       <th scope="col" className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase">Category</th>
                       <th scope="col" className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase">Total Doctors</th>
                       <th scope="col" className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase">CreatedAt</th>
                       <th scope="col" className="px-6 py-3 text-end text-xs font-medium text-gray-500 uppercase">Action</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-200">
                    {categories?.map((cate)=>{
                      return (
                        <tr key={cate._id}>
                        <td className="px-6 flex items-center gap-2 py-4 whitespace-nowrap text-sm font-medium text-gray-800">
                          <img src={cate.createdBy.profile} className=' w-12 h-12 rounded-full object-cover' alt="" />
                          <div>
                            <p className="text-sm font-sans text-gray-600 font-[350]">{cate.createdBy.name}</p>
                            <p className="text-sm font-sans text-gray-600 font-[350]">{cate.createdBy.email}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-800">
                        <img src={cate.image} className=' max-w-12 max-h-12 rounded-full object-cover' alt="" />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{cate.name}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{cate.numOfDoctors}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">{formatDate(cate.createdAt)}</td>
                        <td className="px-6 py-4 flex justify-end items-center gap-2 whitespace-nowrap text-end text-sm font-medium">
                          <button onClick={()=>handleOpenEdit(cate._id)}><Edit/></button>
                          <button><Delete/></button>
                        </td>
                      </tr>
                      )
                    })}
                   </tbody>
                 </table>
               </div>
             </div>
           </div>
         </div>
       </div>
      )}
        </div>
    </div>
   </div>
   
  )
}

export default All_Categories