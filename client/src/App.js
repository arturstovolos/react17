import React from "react";
import { useForm } from "react-hook-form";
import "./index.css";

function App() {
  const {
    register,
    reset,
    formState: { errors },
    handleSubmit,
  } = useForm({ mode: "onSubmit" });

  const sendDataToServer = async (data) => {
    try {
      const response = await fetch("http://localhost:5000/api/data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const responseData = await response.json();
      console.log("Відповідь від сервера:", responseData);
      alert("Дані успішно відправлено на сервер!");
      reset();
    } catch (error) {
      console.error("Помилка при відправці даних:", error.message);
      alert("Не вдалося відправити дані. Перевір, чи запущений сервер.");
    }
  };

  return (
    <div className="App">
      <h1>React Hook Form for IPZ</h1>
      <form onSubmit={handleSubmit(sendDataToServer)}>
        <label>
          Login:
          <input
            {...register("login", {
              required: "Поле обов'язкове для заповнення!",
              pattern: {
                value: /^[A-Za-z0-9]+$/,
                message: "Використовуй тільки латинські літери та цифри",
              },
            })}
          />
        </label>
        <div className="error">
          {errors?.login && <p>{errors.login.message}</p>}
        </div>

        <label>
          FirstName:
          <input
            {...register("firstName", {
              required: "Поле обов'язкове для заповнення!",
              minLength: {
                value: 5,
                message: "Мінімальне значення 5",
              },
            })}
          />
        </label>
        <div className="error">
          {errors?.firstName && <p>{errors.firstName.message}</p>}
        </div>

        <label>
          LastName:
          <input
            {...register("lastName", {
              required: "Поле обов'язкове для заповнення!",
              minLength: {
                value: 5,
                message: "Мінімальне значення 5",
              },
              maxLength: {
                value: 25,
                message: "Максимальне значення 25",
              },
            })}
          />
        </label>
        <div className="error">
          {errors?.lastName && <p>{errors.lastName.message}</p>}
        </div>

        <input type="submit" value="Відправити" />
      </form>
    </div>
  );
}

export default App;
