//Task :
//Create a student registration form using react hook form
//build zod in this file
//Combine zod and react hook form
//create fields such as name , email , age , password
//validation such as :
//name should be atleast 3 characters
//email should have a valid email
//age should have a number
//password should be minimum 8 characters

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

// ---------- Zod schema ----------
const studentSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Please enter a valid email address"),
  // Input values are strings, so coerce to a number before validating
  age: z.coerce
    .number({ invalid_type_error: "Age must be a number" })
    .int("Age must be a whole number")
    .positive("Age must be greater than 0"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export default function FormComponent() {
  const [submitted, setSubmitted] = useState(null);

  // ---------- React Hook Form + Zod ----------
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(studentSchema),
    defaultValues: { name: "", email: "", age: "", password: "" },
  });

  const onSubmit = async (data) => {
    await new Promise((r) => setTimeout(r, 500)); // simulate API call
    console.log("Student registered:", data);
    setSubmitted(data);
    reset();
  };

  return (
    <div className="card">
      <h2>Student Registration</h2>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            placeholder="Your full name"
            className={errors.name ? "invalid" : ""}
            {...register("name")}
          />
          {errors.name && <p className="error">{errors.name.message}</p>}
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            className={errors.email ? "invalid" : ""}
            {...register("email")}
          />
          {errors.email && <p className="error">{errors.email.message}</p>}
        </div>

        <div className="field">
          <label htmlFor="age">Age</label>
          <input
            id="age"
            type="number"
            placeholder="18"
            className={errors.age ? "invalid" : ""}
            {...register("age")}
          />
          {errors.age && <p className="error">{errors.age.message}</p>}
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Minimum 8 characters"
            className={errors.password ? "invalid" : ""}
            {...register("password")}
          />
          {errors.password && (
            <p className="error">{errors.password.message}</p>
          )}
        </div>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Registering..." : "Register"}
        </button>
      </form>

      {submitted && (
        <div className="success">
          Registered {submitted.name} ({submitted.email}) successfully!
        </div>
      )}
    </div>
  );
}
