import { useId } from "react";
import "./App.css";
import { ErrorMessage, Field, Form, Formik, type FormikHelpers } from "formik";
import * as Yup from "yup";

interface FormValues {
  username: string;
  email: string;
  deliveryTime: string;
  restrictions: string[];
  message: string;
}

const initialValues: FormValues = {
  username: "John Doe",
  email: "",
  deliveryTime: "expressCourier",
  restrictions: ["vegan", "gluten", "lactose"],
  message: "Write some notes...",
};

const Schema = Yup.object().shape({
  username: Yup.string()
    .min(2, "Name must be at least 2 characters")
    .max(30, "Name is too long")
    .required("Name is required"),
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
});

function App() {
  const fieldId = useId();

  const handleSubmit = (
    values: FormValues,
    actions: FormikHelpers<FormValues>
  ) => {
    console.log("Order data: ", values);
    actions.resetForm();
  };

  return (
    <>
      <Formik
        initialValues={initialValues}
        onSubmit={handleSubmit}
        validationSchema={Schema}
      >
        <Form>
          <fieldset className="fieldset">
            <legend>Client Info</legend>

            <label htmlFor={`${fieldId}-username`}>Name:</label>
            <Field type="text" name="username" id={`${fieldId}-username`} />
            <ErrorMessage name="username" component="span" />

            <label htmlFor={`${fieldId}-email`}>Email:</label>
            <Field type="text" name="email" id={`${fieldId}-email`} />
            <ErrorMessage name="email" component="span" />

            <label>
              <Field type="radio" name="deliveryTime" value="pickup" />
              Pickup
            </label>

            <label>
              <Field type="radio" name="deliveryTime" value="courier" />
              Courier
            </label>

            <label>
              <Field type="radio" name="deliveryTime" value="expressCourier" />
              Express Courier
            </label>

            <label>
              <Field type="checkbox" name="restrictions" value="vegan" />
              Vegan
            </label>

            <label>
              <Field type="checkbox" name="restrictions" value="gluten" />
              Gluten
            </label>

            <label>
              <Field type="checkbox" name="restrictions" value="lactose" />
              Lactose
            </label>

            <label htmlFor="message">Comment or instructions</label>
            <Field as="textarea" name="message" id="message" rows={5} />
          </fieldset>

          <button type="submit" className="submit-btn">
            Click on me
          </button>
        </Form>
      </Formik>
    </>
  );
}

export default App;
