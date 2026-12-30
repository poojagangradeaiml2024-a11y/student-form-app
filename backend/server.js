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
  { timestamps: true }
);