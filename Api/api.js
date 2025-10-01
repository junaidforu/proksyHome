// src/API/api.js
import axios from "axios";
const BASE_URL = "https://proksy.in/api/"; // change to your backend URL

// Fetch Countries
export const fetchCountries = async () => {
  try {
    const res = await fetch(`${BASE_URL}/get-countries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });
    const json = await res.json();
    return json.code === 200 ? json.response : [];
  } catch (error) {
    console.error("Error fetching countries:", error);
    return [];
  }
};

// Fetch States
export const fetchStates = async (countryId) => {
  try {
    const res = await fetch(`${BASE_URL}/get-states`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ country_id: countryId }),
    });
    const json = await res.json();
    return json.code === 200 ? json.response : [];
  } catch (error) {
    console.error("Error fetching states:", error);
    return [];
  }
};

// Fetch Cities
export const fetchCities = async (stateId) => {
  try {
    const res = await fetch(`${BASE_URL}/get-cities`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ state_id: stateId }),
    });
    const json = await res.json();
    return json.code === 200 ? json.response : [];
  } catch (error) {
    console.error("Error fetching cities:", error);
    return [];
  }
};

// Fetch Genders (if API available)
export const fetchGenders = async () => {
  try {
    const res = await fetch(`${BASE_URL}/get-genders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });
    const json = await res.json();
    return json.code === 200 ? json.response : [];
  } catch (error) {
    console.error("Error fetching genders:", error);
    return [];
  }
};

// Fetch Stream
export const fetchStreams = async () => {
  try {
    const res = await fetch(`${BASE_URL}/get-stream`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
    });
    const json = await res.json();
    console.log("Streams response:", json.response); // Debug log
    return json.code === 200 ? json.response : [];
  } catch (error) {
    console.error("Error fetching streams:", error);
    return [];
  }
};

// Fetch Specialities
export const fetchSpecialities = async (streamId) => {
  try {
    const res = await fetch(`${BASE_URL}/get-speciality`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ post_stream: streamId }),
    });
    const json = await res.json();
    return json.code === 200 ? json.response : [];
  } catch (error) {
    console.error("Error fetching specialities:", error);
    return [];
  }
};

// Example: Submit Signup Form
export const submitForm = async (formData) => {
  try {
    // Create FormData object
    const data = new FormData();

    // Append text fields
    data.append("reg_name", formData.name);
    data.append("reg_email_id", formData.email);
    data.append("reg_password", formData.password);
    data.append("reg_mobile", formData.password);
    data.append("reg_password", formData.password);
    data.append("reg_password", formData.password);
    data.append("reg_address", formData.age);
    data.append("gender", formData.gender?.id || "");
    data.append("reg_country", formData.country?.id || "");
    data.append("reg_state", formData.state?.id || "");
    data.append("reg_city", formData.city?.id || "");
    data.append("reg_stream", formData.stream?.stream_id || "");
    data.append("reg_speciality", formData.speciality?.speciality_id || "");
    data.append("reg_practice_title", formData.practiceTitle);
    data.append("fcmToken", formData.practiceTitle);
    // Append files (if available)
    if (formData.profilePic) {
      data.append("post_image_file", {
        uri: formData.profilePic,
        type: "image/jpeg", // adjust if needed
        name: "profile.jpg",
      });
    }
    if (formData.idProof) {
      data.append("post_doc_file", {
        uri: formData.idProof,
        type: "application/octet-stream", // accept all types
        name: "idProof.pdf", // adjust name or type dynamically if needed
      });
    }
    if (formData.qualificationProof) {
      data.append("qualificationProof", {
        uri: formData.qualificationProof,
        type: "application/octet-stream",
        name: "qualificationProof.pdf",
      });
    }
console.log("Submitting form data:", data);
    // POST request
    const response = await axios.post(`${BASE_URL}/add-registration`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return response.data; // return backend response
  } catch (error) {
    console.error("Error submitting form:", error);
    throw error;
  }
};
