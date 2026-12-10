import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000",
});

API.interceptors.request.use((config) => {
  const token = sessionStorage.getItem("authToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) sessionStorage.removeItem("authToken");
    return Promise.reject(error);
  },
);

export async function RegistrationAxiosFunction(data) {
  console.log("RegistrationAxiosFunction called");
  return await API.post("/Registration", data);
}

export async function LoginAxiosFunction(data) {
  console.log("LoginAxiosFunction called");
  return await API.post("/Login", data);
}

export async function ContactQueryAxiosFunction(data) {
  console.log("ContactQueryAxiosFunction called");
  return await API.post("/ContactUs", {
    fullName: data.fullName,
    email: data.exampleInputEmail1,
    phone: data.phone,
    website: data.website,
    services: data.services,
    query: data.query,
    confirmContact: data.confirmContact,
  });
}

export async function CallBookingAxiosFunction(data) {
  console.log("CallBookingAxiosFunction called");
  return await API.post("/BookFreeCall", data);
}

export async function CampaignAxiosFunction(data) {
  console.log("CampaignAxiosFunction called");
  return await API.post("/CampaignCreation", data);
}

export async function TeamMemberAxiosFunction(data) {
  console.log("TeamMemberAxiosFunction called");
  return await API.post("/AddTeamMember", data);
}

export async function ServiceAxiosFunction(data) {
  console.log("ServiceAxiosFunction called");
  return await API.post("/AddService", data);
}

export async function ViewServicesAxiosFunction() {
  return await API.get("/Services");
}

export async function PublicServicesAxiosFunction() {
  return await API.get("/PublicServices");
}

export async function DeleteServiceAxiosFunction(data) {
  console.log("DeleteServiceAxiosFunction called");
  return await API.delete("/DeleteService", {
    data: {
      serviceId: data.serviceId,
      serviceSelect: data.serviceSelect,
      confirmDelete: data.confirmDelete,
    },
  });
}

export async function EditServiceAxiosFunction(data) {
  console.log("EditServiceAxiosFunction called");
  return await API.put("/EditService", {
    serviceSelect: data.serviceSelect,
    serviceName: data.serviceName,
    serviceDescription: data.serviceDescription,
    price: data.price,
  });
}

export async function ContentApprovalAxiosFunction(data) {
  console.log("ContentApprovalAxiosFunction called");
  return await API.post("/ContentApproval", data);
}

export async function FeedbackAxiosFunction(data) {
  console.log("FeedbackAxiosFunction called");
  return await API.post("/Feedback", data);
}

export async function ScheduledPostAxiosFunction(data) {
  console.log("ScheduledPostAxiosFunction called");
  return await API.post("/PostScheduler", data);
}
