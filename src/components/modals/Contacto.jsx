import "./modals.css";
import {
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from "react-bootstrap";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Swal from "sweetalert2";
import emailjs from "@emailjs/browser";
import { FaLinkedin, FaFacebookSquare, FaEnvelope } from "react-icons/fa";

const validationsSchema = Yup.object({
  nombre: Yup.string().required("El nombre es requerido"),
  apellido: Yup.string().required("El apellido es requerido"),
  email: Yup.string()
    .email("Email no valido")
    .required("El email es requerido"),
  telefono: Yup.string()
    .matches(/^[0-9]+$/, "Tiene que ser un numero telefonioco")
    .required("El numero telefonico es requerido"),
  mensaje: Yup.string().required("Es necesario dejar un mensaje"),
});

function Contacto({ isOpen, closeModal }) {
  if (!isOpen) return null;
  const handleSubmit = (values, { resetForm }) => {
    //Enviar email

    const serviceId = "service_inrt18a";
    const templateId = "template_xn5un9p";
    const publicKey = "gD27okxSSHwL1ViRb";

    emailjs
      .send(
        serviceId,
        templateId,
        {
          to_name: "Edu",
          from_name: values.nombre + " " + values.apellido,
          from_email: values.email,
          message: values.mensaje,
          phone: values.telefono,
          subjet: "Nuevo mensaje del portaforio de Edu",
        },
        publicKey
      )
      .then(
        () => {
          closeModal(true);
          Swal.fire({
            icon: "success",
            title: "Gracias por tu mensaje!",
            text: "Me comunicare contico a la brevedad.",
            toast: true,
            position: "top-end",
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
          });
          resetForm();
          
        },
        (error) => {
          closeModal(true);
          Swal.fire({
            icon: "error",
            title: "Oops! El mensaje no se pudo enviar",
            text: "Por favor intenta mas tarde.",
            toast: true,
            position: "top-end",
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
          });
          console.log("Email error : ", error);
        }
      );
  };

  return (
    <Modal show={isOpen} onHide={closeModal} size="xl">
      <ModalHeader closeButton>
        <ModalTitle>
          <strong>Contacta conmigo</strong>
        </ModalTitle>
      </ModalHeader>
      <ModalBody>
        <div className="row">
          <div>
            <Formik
              initialValues={{
                nombre: "",
                apellido: "",
                email: "",
                telefono: "",
                mensaje: "",
              }}
              validationSchema={validationsSchema}
              onSubmit={handleSubmit}
            >
              {({ errors, touched }) => (
                <Form className="w-100">
                  <div className="row mb-3 mt-3 justify-content-center">
                    <div className="col-md-6 ">
                      <label htmlFor="nombre">Nombre</label>
                      <Field
                        type="text"
                        id="nombre"
                        name="nombre"
                        className={`form-control ${
                          errors.nombre && touched.nombre ? "is-invalid" : ""
                        }`}
                      />
                      <ErrorMessage
                        component="div"
                        name="nombre"
                        className="invalid-feedback"
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="apellido">Apellido</label>
                      <Field
                        type="text"
                        id="apellido"
                        name="apellido"
                        className={`form-control ${
                          errors.apellido && touched.apellido
                            ? "is-invalid"
                            : ""
                        }`}
                      />
                      <ErrorMessage
                        component="div"
                        name="apellido"
                        className="invalid-feedback"
                      />
                    </div>
                    <div className="col-md-6 mt-3">
                      <label htmlFor="email">Email</label>
                      <Field
                        type="text"
                        id="email"
                        name="email"
                        className={`form-control ${
                          errors.email && touched.email ? "is-invalid" : ""
                        }`}
                      />
                      <ErrorMessage
                        component="div"
                        name="email"
                        className="invalid-feedback"
                      />
                    </div>
                    <div className="col-md-6 mt-3">
                      <label htmlFor="email">Telefono </label>
                      <Field
                        type="text"
                        id="telefono"
                        name="telefono"
                        className={`form-control ${
                          errors.telefono && touched.telefono
                            ? "is-invalid"
                            : ""
                        }`}
                      />
                      <ErrorMessage
                        component="div"
                        name="telefono"
                        className="invalid-feedback"
                      />
                    </div>
                    <div className="col-md-12 mt-3">
                      <label htmlFor="email">Mensaje </label>
                      <Field
                        as="textarea"
                        id="mensaje"
                        name="mensaje"
                        className={`form-control ${
                          errors.mensaje && touched.mensaje ? "is-invalid" : ""
                        }`}
                      />
                      <ErrorMessage
                        component="div"
                        name="mensaje"
                        className="invalid-feedback"
                      />
                    </div>
                    <button type="submit" className="btn mensaje">
                      Enviar
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </ModalBody>
      <ModalFooter className="social">
        <a
          className="btn icono"
          href="https://www.linkedin.com/in/eduardo-marquez-aa51412ba?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
          target="_blank"
        >
          <FaLinkedin />
        </a>
        <a
          className="btn icono"
          href="https://www.facebook.com/share/1B4xzDcDha/"
          target="_blank"
        >
          <FaFacebookSquare />
        </a>
        <a className="btn icono" href="mailto:edwartmarquez@gmail.com">
          <FaEnvelope />
        </a>
      </ModalFooter>
    </Modal>
  );
}

export default Contacto;
