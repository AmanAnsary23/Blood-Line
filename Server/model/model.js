import mongoose, { mongo, Schema } from "mongoose";

//Dchema for Donors
const userDonor = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  age: {
    type: Number,
    required: true,
    min: 18, // usually donors must be 18+
  },
  gender: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true, // no duplicate emails
    lowercase: true,
    trim: true,
  },
  bloodGroup: {
    type: String,
    required: true,
  },
  healthProblems: {
    type: String,
    default: "None", // if left empty
  },
});

export const Donor = mongoose.model("donor", userDonor);

//Schema for Doctor
const userDoctor = new mongoose.Schema({
    name: {
    type: String,
    required: true,
    trim: true,
  },
  gender: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  phone: {
    type: String,
    required: true,
    match: /^[0-9]{10}$/, // ensures valid 10-digit phone number
  },
  licenseNo: {
    type: String,
    required: true,
    unique: true, // license should be unique
    trim: true,
  },
  hospitalAddress: {
    type: String,
    required: true,
  },
})

export const Doctor = mongoose.model("doctor" , userDoctor);

//Schema for alert message
const emergencyAlert = new mongoose.Schema({
    doctorName: {
    type: String,
    required: true,
    trim: true,
  },
  patientName: {
    type: String,
    required: true,
    trim: true,
  },
  bloodGroup: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
    required: true,
    min: 0,
  },
  gender: {
    type: String,
    required: true,
  },
  hospitalName: {
    type: String,
    required: true,
    trim: true,
  },
  hospitalAddress: {
    type: String,
    required: true,
  },
  minTimeToDonate: {
    type: String,
    required: true,
    trim: true,
  },
})

export const emergencyAlt = mongoose.model("emergencyAlt" , emergencyAlert);


