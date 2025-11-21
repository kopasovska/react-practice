import { useId } from "react";
import "./App.css";
import { Field, Form, Formik, type FormikHelpers } from "formik";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";

interface FormValues {
  title: string;
  completed: boolean;
}

const initialValues: FormValues = {
  title: "John Doe",
  completed: false,
};

function App() {
  const fieldId = useId();

  const mutation = useMutation({
    mutationFn: async (newTodo: FormValues) => {
      const res = await axios.post(
        "https://jsonplaceholder.typicode.com/todos",
        newTodo
      );
      return res.data;
    },
    onSuccess: () => {
      console.log("Todo added successfully!");
    },
  });

  const handleSubmit = (
    values: FormValues,
    actions: FormikHelpers<FormValues>
  ) => {
    console.log("Order data: ", values);
    mutation.mutate({
      title: values.title,
      completed: values.completed,
    });
    actions.resetForm();
  };

  return (
    <>
      <Formik initialValues={initialValues} onSubmit={handleSubmit}>
        <Form>
          <fieldset className="fieldset">
            <legend>Create new todo</legend>

            <label htmlFor={`${fieldId}-title`}>Title:</label>
            <Field type="text" name="title" id={`${fieldId}-title`} />

            <label>
              <Field type="checkbox" name="completed" />
              Completed
            </label>
          </fieldset>
          <button type="submit" className="submit-btn">
            Save
          </button>
        </Form>
      </Formik>

      {mutation.isPending && <div>Adding todo...</div>}
      {mutation.isError && <div>An error occurred</div>}
      {mutation.isSuccess && <div>Todo added!</div>}
    </>
  );
}

export default App;
