"use client";

import { Formik, Form, Field, FormikHelpers } from "formik";
import { toast } from "react-hot-toast";
import css from "./BookForm.module.css";
import ReactDatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const initialValues = {
  name: "",
  email: "",
  date: null,
  comment: "",
};

type FormValues = typeof initialValues;

const handleSubmit = (
  values: FormValues,
  actions: FormikHelpers<FormValues>
) => {
  toast.success("Your reservation has been successfully sent!");
  console.log("Form submitted:", values);
  actions.resetForm();
};

const today = new Date();
const maxDateLimit = new Date();
maxDateLimit.setMonth(today.getMonth() + 10);

export default function BookForm() {
  return (
    <div className={css.container}>
      <div className={css.textContainer}>
        <h3 className={css.title}>Book your campervan now</h3>
        <p className={css.subtitle}>
          Stay connected! We are always ready to help you.
        </p>
      </div>
      <div className={css.formContainer}>
        <Formik initialValues={initialValues} onSubmit={handleSubmit}>
          {({ values, setFieldValue }) => (
            <Form className={css.form}>
              <Field
                className={css.input}
                type="text"
                name="name"
                placeholder="Name*"
              />
              <Field
                className={css.input}
                type="email"
                name="email"
                placeholder="Email*"
              />
              <ReactDatePicker
                selected={values.date}
                onChange={(date: Date | null) => setFieldValue("date", date)}
                dateFormat="dd.MM.yyyy"
                minDate={today}
                maxDate={maxDateLimit}
                className={css.input}
                placeholderText="Booking date*"
              />
              <Field
                className={css.textarea}
                type="text"
                name="comment"
                placeholder="Comment"
              />
              <button className={css.button} type="submit">
                Send
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
