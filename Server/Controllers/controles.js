import { Donor, Doctor } from "../model/model.js";
import {transporter} from '../config/mailer.js';

export const donor = async (req, res) => {
  const { name, age, gender, email, bloodGroup, healthProblems } = req.body;

  try {
    const userEmail = await Donor.findOne({ email });
    if (userEmail) {
      return res.status(400).json({ message: "Email is alrady exist" });
    }

    const donor = new Donor(req.body);
    await donor.save();
    res.status(201).json({ message: "Donor added successfully", donor });
  } catch (error) {
    res.status(400).json({ error: err.message }); // ❌ bug: should be "error", not "err"
  }
};

export const doctor = async (req, res) => {
  console.log("Incoming Doctor Data:", req.body);

  const { email, phone } = req.body;

  try {
    const docEmail = await Doctor.findOne({ email });

    if (docEmail) {
      return res.status(400).json({ message: "Email is alrady Registered" });
    }
    const docNum = await Doctor.findOne({ phone });
    if (docNum) {
      return res.status(400).json({ message: "Phone number is alrady exist" });
    }

    const doctor = new Doctor(req.body);
    await doctor.save();
    res.status(201).json({ message: "Doctor added Successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const docvari = async (req, res) => {
  const { email, licenseNo , message} = req.body;

  try {
    const doctor = await Doctor.findOne({ email, licenseNo });
    if (!doctor) {
      return res
        .status(401)
        .json({ message: "Invalid email or License number" });
    }
    const donors = await Donor.find({});

    for(const donor of donors) {
      await transporter.sendMail({
        from: `"BloodLine Alerts" <amanansary23@gmailcom>`,
        to: donor.email,
        subject: "Urgent Blood Donation Request",
        text: message,
      });
    }

    res.status(200).json({
      message: "Aleart send successfully",
      doctor: doctor.name,
      donorsCount: donors.length,
      sendMessage: message,
    });
    
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
