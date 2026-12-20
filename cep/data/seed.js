// Pre-loaded realistic demo data for HealthConnect
window.HC_SEED_DATA = {
  users: [
    {
      id: "usr_demo",
      name: "Rahul Sharma",
      email: "demo@healthconnect.com",
      password: "demo123", // For demo purposes
      phone: "+91 98765 43210",
      age: 28,
      gender: "Male",
      bloodGroup: "O+",
      address: "Flat 402, Green Valley Apts, Kothrud, Pune, Maharashtra",
      emergencyContactName: "Pooja Sharma (Sister)",
      emergencyContactPhone: "+91 98220 12345",
      allergies: "Penicillin, Peanuts",
      chronicConditions: "Mild Asthma, Hypertension",
      avatar: "RS"
    }
  ],
  medications: [
    {
      id: "med_1",
      name: "Amlodipine",
      dosage: "5 mg",
      frequency: "Once daily (Morning)",
      time: "08:00",
      startDate: "2026-08-01",
      endDate: "2026-12-31",
      purpose: "Blood Pressure control",
      instructions: "Take after breakfast with water",
      status: "active"
    },
    {
      id: "med_2",
      name: "Montelukast & Levocetirizine",
      dosage: "10mg / 5mg",
      frequency: "Once daily (Night)",
      time: "21:30",
      startDate: "2026-09-10",
      endDate: "2026-11-10",
      purpose: "Asthma & seasonal allergy prevention",
      instructions: "Take before sleeping",
      status: "active"
    },
    {
      id: "med_3",
      name: "Vitamin D3 (Cholecalciferol)",
      dosage: "60,000 IU",
      frequency: "Weekly (Sunday)",
      time: "10:00",
      startDate: "2026-07-15",
      endDate: "2026-10-15",
      purpose: "Bone health & immunity booster",
      instructions: "Take with warm milk or fatty meal",
      status: "completed"
    },
    {
      id: "med_4",
      name: "Omega-3 Fish Oil",
      dosage: "1000 mg",
      frequency: "Once daily (Lunch)",
      time: "13:30",
      startDate: "2026-08-15",
      endDate: "2027-02-15",
      purpose: "Cardiovascular supplement",
      instructions: "Take right before meal",
      status: "active"
    },
    {
      id: "med_5",
      name: "Paracetamol (Calpol)",
      dosage: "650 mg",
      frequency: "As needed (SOS)",
      time: "14:00",
      startDate: "2026-09-01",
      endDate: "2026-09-05",
      purpose: "Viral fever & headache relief",
      instructions: "Max 3 times a day, 6 hours apart",
      status: "completed"
    }
  ],
  appointments: [
    {
      id: "apt_1",
      doctorName: "Dr. Ananya Joshi",
      specialty: "Cardiologist",
      hospital: "Sahyadri Super Speciality Hospital",
      date: "2026-11-04",
      time: "10:30 AM",
      type: "In-Person Consultation",
      status: "upcoming",
      notes: "Quarterly BP review and ECG check"
    },
    {
      id: "apt_2",
      doctorName: "Dr. Vikram Kulkarni",
      specialty: "Pulmonologist",
      hospital: "Ruby Hall Clinic, Pune",
      date: "2026-11-12",
      time: "04:15 PM",
      type: "Follow-up",
      status: "upcoming",
      notes: "Spirometry test review for asthma symptoms"
    },
    {
      id: "apt_3",
      doctorName: "Dr. Meera Nambiar",
      specialty: "General Physician",
      hospital: "Apollo Clinic Kothrud",
      date: "2026-09-28",
      time: "11:00 AM",
      type: "Routine Checkup",
      status: "completed",
      notes: "Annual wellness check, blood panels prescribed"
    },
    {
      id: "apt_4",
      doctorName: "Dr. Sameer Patel",
      specialty: "Ophthalmologist",
      hospital: "National Eye Institute",
      date: "2026-08-14",
      time: "02:00 PM",
      type: "Vision Test",
      status: "completed",
      notes: "Prescription updated for spectacles (-1.25 D)"
    }
  ],
  records: [
    {
      id: "rec_1",
      title: "Comprehensive Metabolic & Lipid Panel",
      category: "Lab Report",
      doctor: "Dr. Meera Nambiar",
      hospital: "Metropolis Healthcare Labs",
      date: "2026-09-29",
      notes: "Cholesterol slightly elevated (210 mg/dL), fasting blood sugar normal (92 mg/dL).",
      fileName: "Lipid_Metabolic_Panel_Sept2026.pdf",
      fileSize: "1.4 MB"
    },
    {
      id: "rec_2",
      title: "Electrocardiogram (ECG) Report",
      category: "Diagnostic / Imaging",
      doctor: "Dr. Ananya Joshi",
      hospital: "Sahyadri Hospital Diagnostics",
      date: "2026-06-20",
      notes: "Normal sinus rhythm, heart rate 72 bpm, no ST-T wave abnormalities.",
      fileName: "ECG_Test_Resting_Jun2026.pdf",
      fileSize: "850 KB"
    },
    {
      id: "rec_3",
      title: "Pulmonary Function Spirometry Report",
      category: "Lab Report",
      doctor: "Dr. Vikram Kulkarni",
      hospital: "Ruby Hall Clinic Pulmonary Lab",
      date: "2026-05-18",
      notes: "Mild reversible airway obstruction observed; responsive to bronchodilator.",
      fileName: "PFT_Spirometry_May2026.pdf",
      fileSize: "2.1 MB"
    },
    {
      id: "rec_4",
      title: "Prescription - Dr. Joshi (Cardiology)",
      category: "Prescription",
      doctor: "Dr. Ananya Joshi",
      hospital: "Sahyadri Speciality Clinic",
      date: "2026-08-01",
      notes: "Prescribed Amlodipine 5mg. Dietary sodium restriction advised.",
      fileName: "Rx_Amlodipine_DrJoshi.pdf",
      fileSize: "320 KB"
    }
  ],
  facilities: [
    {
      id: "fac_1",
      name: "Sahyadri Super Speciality Hospital",
      type: "Hospital",
      lat: 18.5089,
      lng: 73.8291,
      address: "Plot No. 30 C, Erandwane, Karve Rd, Pune",
      phone: "+91 20 6721 5000",
      hours: "Open 24/7 (Emergency & ICU)",
      rating: 4.6,
      distance: "1.8 km",
      emergencyAvailable: true,
      bloodBank: true
    },
    {
      id: "fac_2",
      name: "Deenanath Mangeshkar Hospital & Research Center",
      type: "Hospital",
      lat: 18.4988,
      lng: 73.8322,
      address: "Near Mhatre Bridge, Erandwane, Pune",
      phone: "+91 20 4015 1000",
      hours: "Open 24/7",
      rating: 4.7,
      distance: "2.6 km",
      emergencyAvailable: true,
      bloodBank: true
    },
    {
      id: "fac_3",
      name: "Apollo Clinic & Diagnostics",
      type: "Clinic",
      lat: 18.5074,
      lng: 73.8077,
      address: "Paud Road, Ideal Colony, Kothrud, Pune",
      phone: "+91 20 2545 8899",
      hours: "08:00 AM - 09:00 PM",
      rating: 4.4,
      distance: "0.9 km",
      emergencyAvailable: false,
      bloodBank: false
    },
    {
      id: "fac_4",
      name: "Ruby Hall Clinic Wanowarie",
      type: "Hospital",
      lat: 18.4842,
      lng: 73.8966,
      address: "Wanowarie, Pune, Maharashtra",
      phone: "+91 20 6645 5555",
      hours: "Open 24/7",
      rating: 4.5,
      distance: "8.2 km",
      emergencyAvailable: true,
      bloodBank: true
    },
    {
      id: "fac_5",
      name: "Wellness Forever 24/7 Pharmacy",
      type: "Pharmacy",
      lat: 18.5052,
      lng: 73.8123,
      address: "Shop 4, DP Road, Kothrud, Pune",
      phone: "+91 20 2538 1234",
      hours: "Open 24 Hours",
      rating: 4.8,
      distance: "0.5 km",
      emergencyAvailable: false,
      bloodBank: false
    },
    {
      id: "fac_6",
      name: "Metropolis Healthcare Pathology & Diagnostic Lab",
      type: "Diagnostic",
      lat: 18.5121,
      lng: 73.8155,
      address: "Near Shivaji Statue, Kothrud, Pune",
      phone: "+91 20 6700 8900",
      hours: "07:00 AM - 08:30 PM",
      rating: 4.5,
      distance: "1.1 km",
      emergencyAvailable: false,
      bloodBank: false
    },
    {
      id: "fac_7",
      name: "Poona Serological Blood Bank & Research",
      type: "Blood Bank",
      lat: 18.5196,
      lng: 73.8553,
      address: "Sadashiv Peth, Pune",
      phone: "+91 20 2447 3321",
      hours: "Open 24/7",
      rating: 4.6,
      distance: "5.4 km",
      emergencyAvailable: true,
      bloodBank: true
    },
    {
      id: "fac_8",
      name: "MedPlus 24x7 Chemist & Day Clinic",
      type: "Pharmacy",
      lat: 18.5028,
      lng: 73.8051,
      address: "Paramhans Nagar, Paud Road, Pune",
      phone: "+91 20 2541 6677",
      hours: "Open 24 Hours",
      rating: 4.3,
      distance: "1.3 km",
      emergencyAvailable: false,
      bloodBank: false
    }
  ],
  bloodDonors: [
    {
      id: "dnr_1",
      name: "Arjun Verma",
      bloodGroup: "O+",
      city: "Pune",
      area: "Kothrud",
      phone: "+91 98221 11223",
      email: "arjun.verma@email.com",
      lastDonated: "2026-05-10",
      available: true,
      donationsCount: 6
    },
    {
      id: "dnr_2",
      name: "Priyanka Nair",
      bloodGroup: "A+",
      city: "Pune",
      area: "Shivajinagar",
      phone: "+91 98222 33445",
      email: "priyanka.n@email.com",
      lastDonated: "2026-03-22",
      available: true,
      donationsCount: 4
    },
    {
      id: "dnr_3",
      name: "Rohan Deshmukh",
      bloodGroup: "B+",
      city: "Pune",
      area: "Baner",
      phone: "+91 98223 55667",
      email: "rohan.d@email.com",
      lastDonated: "2026-07-04",
      available: true,
      donationsCount: 9
    },
    {
      id: "dnr_4",
      name: "Neha Kulkarni",
      bloodGroup: "AB+",
      city: "Pune",
      area: "Aundh",
      phone: "+91 98224 77889",
      email: "neha.k@email.com",
      lastDonated: "2026-08-15",
      available: false,
      donationsCount: 3
    },
    {
      id: "dnr_5",
      name: "Sameer Shaikh",
      bloodGroup: "O-",
      city: "Pune",
      area: "Camp",
      phone: "+91 98225 99001",
      email: "sameer.s@email.com",
      lastDonated: "2026-04-12",
      available: true,
      donationsCount: 12
    },
    {
      id: "dnr_6",
      name: "Kavita Rao",
      bloodGroup: "A-",
      city: "Mumbai",
      area: "Dadar",
      phone: "+91 98226 22334",
      email: "kavita.r@email.com",
      lastDonated: "2026-02-18",
      available: true,
      donationsCount: 5
    },
    {
      id: "dnr_7",
      name: "Vikas Patil",
      bloodGroup: "B-",
      city: "Pune",
      area: "Hadapsar",
      phone: "+91 98227 44556",
      email: "vikas.p@email.com",
      lastDonated: "2026-06-30",
      available: true,
      donationsCount: 7
    },
    {
      id: "dnr_8",
      name: "Aditi Sen",
      bloodGroup: "AB-",
      city: "Pune",
      area: "Viman Nagar",
      phone: "+91 98228 66778",
      email: "aditi.sen@email.com",
      lastDonated: "2026-01-25",
      available: true,
      donationsCount: 2
    },
    {
      id: "dnr_9",
      name: "Manoj Tiwari",
      bloodGroup: "O+",
      city: "Mumbai",
      area: "Andheri",
      phone: "+91 98229 88990",
      email: "manoj.t@email.com",
      lastDonated: "2026-07-28",
      available: true,
      donationsCount: 8
    },
    {
      id: "dnr_10",
      name: "Sneha Bansal",
      bloodGroup: "B+",
      city: "Pune",
      area: "Kothrud",
      phone: "+91 98230 11335",
      email: "sneha.b@email.com",
      lastDonated: "2026-05-19",
      available: true,
      donationsCount: 5
    }
  ],
  careCircle: [
    {
      id: "cc_1",
      name: "Pooja Sharma",
      relation: "Sister (Primary Caregiver)",
      phone: "+91 98220 12345",
      email: "pooja.sharma@email.com",
      status: "Active",
      accessLevel: "Full Access (Records, Meds, SOS)",
      avatarBg: "#0ea5e9"
    },
    {
      id: "cc_2",
      name: "Dr. Ananya Joshi",
      relation: "Personal Cardiologist",
      phone: "+91 20 6721 5000",
      email: "dr.joshi@sahyadri.org",
      status: "Active",
      accessLevel: "Medical Records & Prescriptions",
      avatarBg: "#06d6a0"
    },
    {
      id: "cc_3",
      name: "Ramesh Sharma",
      relation: "Father",
      phone: "+91 94220 98765",
      email: "ramesh.sharma@email.com",
      status: "Active",
      accessLevel: "Emergency Alerts Only",
      avatarBg: "#8b5cf6"
    }
  ],
  careNotes: [
    {
      id: "cn_1",
      author: "Pooja Sharma",
      date: "2026-10-24 09:15",
      content: "Picked up Amlodipine refill from MedPlus today. All 30 tablets counted."
    },
    {
      id: "cn_2",
      author: "Dr. Ananya Joshi",
      date: "2026-09-30 16:40",
      content: "Reviewed September lipid panel. Advised patient to maintain 30 mins brisk walking daily."
    },
    {
      id: "cn_3",
      author: "Rahul Sharma",
      date: "2026-09-12 11:20",
      content: "Blood pressure reading at home this morning: 122/82 mmHg. Pulse: 74 bpm."
    }
  ],
  emergencyContacts: [
    {
      name: "National Emergency Helpline",
      number: "112",
      type: "All Emergencies",
      icon: "fa-phone-volume"
    },
    {
      name: "Ambulance / Emergency Medical",
      number: "108",
      type: "Medical Emergency",
      icon: "fa-truck-medical"
    },
    {
      name: "Pooja Sharma (Emergency Contact)",
      number: "+91 98220 12345",
      type: "Family Caregiver",
      icon: "fa-user-nurse"
    },
    {
      name: "Sahyadri Hospital Emergency",
      number: "+91 20 6721 5555",
      type: "Nearest ER / Trauma",
      icon: "fa-hospital"
    }
  ]
};
