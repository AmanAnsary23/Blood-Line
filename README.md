# 🩸 Blood Line – Blood Donation Management System  

## 📌 Project Description  
**Blood Line** is a MERN stack-based web application that connects **blood donors** with **doctors/hospitals**.  
The system allows:  
- Donors to register and provide their details.  
- Doctors to verify themselves using **email + license number**.  
- Verified doctors to **send alerts/messages** to all registered donors.  
- Automatic **email notifications** sent to donors when an alert is raised.  

This project is built with the aim to make **blood donation faster, transparent, and accessible**.  

---

## 🚀 Features  
- 👤 Donor registration with validation (name, age, gender, email, blood group, health conditions).  
- 👨‍⚕️ Doctor registration and license verification.  
- 📩 Doctor can send alerts to **all verified donors via email**.  
- 🔐 Secure backend validation for doctors and donors.  
- ⚡ Real-time communication with MongoDB database.  

---

## 🛠️ Tech Stack  
- **Frontend:** React.js, Tailwind CSS  
- **Backend:** Node.js, Express.js  
- **Database:** MongoDB  
- **Email Service:** Nodemailer with Gmail SMTP  

---

## 📸 Project Screenshots  

### 🩺 Doctor Registration  
Doctors can register and get verified using their **license number and email**.  
<img width="1069" height="648" alt="Doctor Registration" src="https://github.com/user-attachments/assets/00250a0f-8bab-4f89-bf2d-994656574c5d" />

---

### 🏠 Main Home Page  
The central dashboard for managing donors, doctors, and blood donation requests.  
<img width="1073" height="648" alt="Home Page" src="https://github.com/user-attachments/assets/d4d54109-9cd1-470f-9a26-9cf228792ec7" />

---

### 🚨 Notification Sending (Urgent Blood Requirement)  
Verified doctors can send **urgent blood donation alerts** to all registered donors in the city.  
<img width="1069" height="648" alt="Notification Sending" src="https://github.com/user-attachments/assets/6968d841-f678-42c8-8f98-ea0ea191db32" />

---

### 📧 Email Received  
Donors receive **real-time email notifications** with details of the urgent blood requirement.  
<img width="1069" height="648" alt="Email Received" src="https://github.com/user-attachments/assets/044e1bc5-3347-4677-a621-eabc10171e34" />




---

## ⚙️ Installation & Setup  

1. Clone the repository:  
   ```bash
   git clone https://github.com/your-username/blood-line.git
   cd blood-line
   ```
2. Frontend:  
   ```For frontend
   cd client
   npm install
   ```
3. For Backend
   ```For backend
   cd server
   npm install
   ```

