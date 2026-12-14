import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import axios from "axios";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { setPaymentLoading } from "../redux/slice/appointmentSlice";
import { useNavigate, useParams } from "react-router-dom";

const PaymentForm = () => {
    const {id} = useParams();
  const stripe = useStripe();
  const elements = useElements();
  const {paymentloading,error} = useSelector((state)=>state.Appointment)
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const amount = JSON.parse(localStorage.getItem("amount"));
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    dispatch(setPaymentLoading())
    try {
      const {data} = await axios.post(`http://localhost/api/payment/stripe/${id}`,{amount},{
        headers:{
                'Content-Type':'application/json'
            },
            withCredentials:true
      })

      const { paymentIntent, error } = data;

      if (error) {
        return toast.error(error)
      }

      const confirm = await stripe.confirmCardPayment(paymentIntent.client_secret, {
        payment_method: { card: elements.getElement(CardElement) },
      });
      toast.success(data.message)
      navigate("/my-appointments")

      if (confirm.error) {
        return toast.error(confirm.error.message)
      }
    } catch (err) {
        toast.error(err.message)
    } finally {
        dispatch(setPaymentLoading(false))
    }
  };

  return (
    <div className=" min-h-screen flex justify-center items-center">
        <div className="max-w-xl w-full border border-gray-400 mx-auto mt-10 bg-white p-6 rounded-xl shadow-md">
    <h2 className="text-2xl font-semibold text-gray-800 text-center">Payment Form</h2>
    <form onSubmit={handleSubmit} className="space-y-4 mt-4">
      
      {/* Amount Input */}
      <div>
        <label className="block text-gray-700 font-medium">Enter Amount ($)</label>
        <input
          type="number"
          min="1"
          value={amount}
          disabled
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          placeholder="Enter amount"
          required
        />
      </div>

      {/* Card Element */}
      <div>
        <label className="block text-gray-700 font-medium">Card Details</label>
        <div className="p-3 border rounded-lg bg-gray-100">
          <CardElement className="focus:ring-2 focus:ring-blue-500" />
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={paymentloading || !stripe}
        className={`w-full py-2 text-white rounded-lg font-medium transition-all ${
          paymentloading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        {paymentloading ? "Processing..." : "Pay Now"}
      </button>

      {/* Message Display */}
      {error && <p className="text-center font-medium text-red-600">{error}</p>}
    </form>
  </div>
  </div>

  );
};

export default PaymentForm;
