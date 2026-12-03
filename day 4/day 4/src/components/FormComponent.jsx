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

const studentSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Please enter a valid email address"),
  age: z.coerce.number({ invalid_type_error: "Age must be a number" }),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export default function FormComponent() {
  const [submitted, setSubmitted] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(studentSchema),
  });

  const onSubmit = (data) => {
    console.log(data);
    setSubmitted(data);
    reset();
  };

  return (
    <div>
      <h2>Student Registration</h2>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div>
          <label>Name: </label>
          <input type="text" {...register("name")} />
          {errors.name && <p>{errors.name.message}</p>}
        </div>

        <div>
          <label>Email: </label>
          <input type="email" {...register("email")} />
          {errors.email && <p>{errors.email.message}</p>}
        </div>

        <div>
          <label>Age: </label>
          <input type="number" {...register("age")} />
          {errors.age && <p>{errors.age.message}</p>}
        </div>

        <div>
          <label>Password: </label>
          <input type="password" {...register("password")} />
          {errors.password && <p>{errors.password.message}</p>}
        </div>

        <button type="submit">Register</button>
      </form>

      {submitted && <p>Registered: {submitted.name}</p>}
    </div>
  );
}
