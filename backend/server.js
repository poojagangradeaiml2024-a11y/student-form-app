import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const text = { type: String, required: true, trim: true };

const studentSchema = new mongoose.Schema(
  {
    name: text,
    fatherName: text,
    gender: text,
    dob: text,
    rollNo: { ...text, unique: true },
    course: text,
    semester: text,
    email: text,
    phone: text,
    address: text,
    city: text,
    state: text,
    pincode: text,
  },
  { timestamps: true, collection: "students" }
);

const Student = mongoose.model("Student", studentSchema);

app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.get("/api/students", async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/students", async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Atlas connected");
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
  });
