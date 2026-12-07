
import { useState } from "react"
import { useForm } from "react-hook-form"

function Register() {

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const [message, setMessage] = useState("");

  function handleRegister(data) {

    fetch('http://localhost:3000/Users')
      .then((resp) => resp.json())
      .then((users) => {

        const existingUser = users.find(
          (user) => user.email === data.email
        )

        if (existingUser) {
          setMessage("User already exists. Please use a different email.");
          return;
        }

        // POST request only if user does not exist
        fetch("http://localhost:3000/Users", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            ...data,
            role: "user"
          })
        })
          .then((resp) => resp.json())
          .then(() => {
            setMessage("Registration successful!");
          })

      })
      .catch((error) => {
        console.log(error);
        setMessage("Something went wrong!");
      })
  }

  return (
    <>
      <form onSubmit={handleSubmit(handleRegister)}>

        <input
          placeholder="Enter Name"
          {...register("name", {
            required: "First name is required",
            minLength: {
              value: 2,
              message: "Min length is 2"
            },
          })}
        />
        <p>{errors.name?.message}</p>

        <input
          placeholder="Enter Email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: "Invalid email"
            },
          })}
        />
        <p>{errors.email?.message}</p>

        <input
          type="number"
          placeholder="Enter Password"
          {...register("password", {
            required: "Password is required",
            valueAsNumber: true,
          })}
        />
        <p>{errors.password?.message}</p>

        <button type="submit">Submit</button>

      </form>

      <p>{message}</p>
    </>
  )
}

export default Register
