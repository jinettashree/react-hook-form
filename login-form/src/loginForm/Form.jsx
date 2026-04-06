import { useForm } from "react-hook-form";

const UserForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("User Form Data:", data);

    alert(
      `✅ Form Saved!\n\n` +
        `Name: ${data.firstName} ${data.lastName}\n` +
        `Email: ${data.email}\n` +
        `Phone: ${data.phone}\n`
    );
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow p-4" style={{ width: "600px" }}>
        <h4 className="p-4">Fill in the details below to get started.</h4>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="row g-3 mb-3">
            <div className="col-sm-6 text-start">
              <label htmlFor="firstName" className="form-label fw-semibold">
                First name
              </label>
              <input
                id="firstName"
                type="text"
                className={`form-control ${errors.firstName ? "is-invalid" : ""}`}
                {...register("firstName", {
                  required: "First name is required",
                })}
              />
              {errors.firstName && (
                <div className="invalid-feedback">
                  {errors.firstName.message}
                </div>
              )}
            </div>

            <div className="col-sm-6 text-start">
              <label htmlFor="lastName" className="form-label fw-semibold">
                Last name
              </label>
              <input
                id="lastName"
                type="text"
                className={`form-control ${errors.lastName ? "is-invalid" : ""}`}
                {...register("lastName", { required: "Last name is required" })}
              />
              {errors.lastName && (
                <div className="invalid-feedback">
                  {errors.lastName.message}
                </div>
              )}
            </div>
          </div>

          <div className="mb-3 text-start">
            <label htmlFor="email" className="form-label fw-semibold">
              Email address
            </label>
            <input
              id="email"
              type="email"
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email",
                },
              })}
            />
            {errors.email && (
              <div className="invalid-feedback">{errors.email.message}</div>
            )}
          </div>

          <div className="mb-3 text-start">
            <label htmlFor="phone" className="form-label fw-semibold">
              Phone number
            </label>

            <input
              id="phone"
              type="tel"
              maxLength={10}
              className={`form-control ${errors.phone ? "is-invalid" : ""}`}
              {...register("phone", {
                required: "Phone number is required",
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "Must contain 10 digits",
                },
              })}
            />

            {errors.phone && (
              <div className="invalid-feedback">{errors.phone.message}</div>
            )}
          </div>

          <div className="mb-3 text-start">
            <label htmlFor="password" className="form-label fw-semibold">
              Password
            </label>
            <input
              id="password"
              type="password"
              className={`form-control ${errors.password ? "is-invalid" : ""}`}
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters",
                },
              })}
            />
            {errors.password && (
              <div className="invalid-feedback">{errors.password.message}</div>
            )}
          </div>

          <div className="mb-4 form-check text-start">
            <input
              id="terms"
              type="checkbox"
              value=""
              className={`form-check-input ${errors.terms ? "is-invalid" : ""}`}
              {...register("terms", { required: "You must accept the terms" })}
            />
            <label htmlFor="terms" className="form-check-label">
              I agree to the terms and conditions
            </label>
            {errors.terms && (
              <div className="invalid-feedback">{errors.terms.message}</div>
            )}
          </div>

          <button type="submit" className="btn btn-success w-100 fw-semibold">
            Save
          </button>
        </form>
      </div>
    </div>
  );
};

export default UserForm;
