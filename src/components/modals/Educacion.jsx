import { Modal } from "react-bootstrap";
import "./modals.css";
import { Chrono } from "react-chrono";

import { FaUserGraduate } from "react-icons/fa";

function Educacion({ isOpen, closeModal }) {
  if (!isOpen) return null;
  const items = [
    {
      title: "Julio 2025",
      cardTitle: "Desarrollo web con React ",
      cardSubtitle: "Certificado",
    },
    {
      title: "Noviembre 2024",
      cardTitle: "Creacion y diseño de paginas web ",
      cardSubtitle: "Certificado",
    },
    {
      title: "Abril 2021",
      cardTitle: "MAESTRIA",
      cardSubtitle: "Maestro en administración",
      cardDetailedText: "Certificado",
    },
    {
      title: "2020",
      cardTitle: "Neuromarketing ",
      cardSubtitle: "Diploma",
    },
    {
      title: "2019",
      cardTitle: "SDK Expert Intelisis ",
      cardSubtitle: "Diploma",
    },
    {
      title: "2019",
      cardTitle: "SDK Basic Intelisis ",
      cardSubtitle: "Diploma",
    },
    {
      title: "2018",
      cardTitle: "Process Expert Intelisis",
      cardSubtitle: "Diploma",
    },
    {
      title: "2018",
      cardTitle: "Reporteador Intelisis ",
      cardSubtitle: "Diploma",
    },
    {
      title: "Agosto 2016",
      cardTitle: "UNIVERSIDAD",
      cardSubtitle: "Ingeniero en Sistemas Computacionales ",
      cardDetailedText: "Titulo",
    },

    // ... more items

    ,
  ];
  return (
    <Modal
      show={isOpen}
      onHide={closeModal}
      animation={true}
      className="modal"
      size="xl"
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title>
          <strong>Educación</strong>
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div>
          <Chrono
            items={items}
            mediaHeigth="10 px"
            mode="VERTICAL_ALTERNATING"
          />
        </div>
      </Modal.Body>
    </Modal>
  );
}

export default Educacion;
