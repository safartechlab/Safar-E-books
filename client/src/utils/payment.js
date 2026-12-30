import API from "../api/axios";
import { toast } from "react-toastify";
import { getStoredUser, hasPurchasedBook } from "./bookAccess";

let paymentInProgress = false;

const refreshUser = async (userId) => {
  const res = await API.get(`/auth/users/${userId}`);
  localStorage.setItem("user", JSON.stringify(res.data.user));
};

export async function startPayment({ type, bookId, plan, billingCycle, onSuccess }) {
  const user = getStoredUser();

  if (!user?._id) return toast.warning("Please login to continue.");
  if (type === "book" && !bookId) return toast.error("Please choose a book to buy.");
  if (type === "book" && hasPurchasedBook(user, { _id: bookId })) {
    return toast.info("You already own this book. Open it from My Purchases.");
  }
  if (!window.Razorpay) {
    return toast.error("Payment window could not load. Check your internet or ad blocker, then refresh.");
  }
  // Stops double clicks from opening two checkouts.
  if (paymentInProgress) return toast.info("A payment is already in progress.");
  paymentInProgress = true;

  try {
    const { data } = await API.post("/payments/create-order", {
      type,
      bookId,
      plan,
      billingCycle,
    });

    const options = {
      key: data.razorpayKeyId,
      amount: data.amount,
      currency: data.currency,
      name: "SAFAR EBOOKS",
      description:
        type === "subscription"
          ? `SAFAR EBOOKS ${plan ? plan.charAt(0).toUpperCase() + plan.slice(1) : "Premium"} Subscription (${billingCycle || "monthly"})`
          : "Book Purchase",
      order_id: data.orderId,
      handler: async function (response) {
        try {
          await API.post("/payments/verify", response);

          await refreshUser(user._id).catch(() => {});

          toast.success("Payment successful!");
          onSuccess?.();
        } catch (error) {
          toast.error("Payment verification failed. Contact support if money was deducted.");
        } finally {
          paymentInProgress = false;
        }
      },
      modal: {
        ondismiss: () => {
          paymentInProgress = false;
          toast.info("Payment cancelled.");
        },
      },
      prefill: {
        name: user?.name || "",
        email: user?.email || "",
      },
      theme: { color: "#2563eb" },
    };

    const rzp = new window.Razorpay(options);
    rzp.on("payment.failed", (res) => {
      toast.error(res.error?.description || "Payment failed. Please try again.");
    });
    rzp.open();
  } catch (error) {
    paymentInProgress = false;
    if (error.response?.data?.message === "You already own this book") {
      await refreshUser(user._id).catch(() => {});
      onSuccess?.();
    }
    toast.error(error.response?.data?.message || "Could not start payment");
  }
}