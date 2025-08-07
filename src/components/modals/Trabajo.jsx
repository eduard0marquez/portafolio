import { Modal, Button } from "react-bootstrap";
import "./modals.css";
import { Chrono } from "react-chrono";

function Trabajo({ isOpen, closeModal }) {
  if (!isOpen) return null;
  const items = [
    {
      title: "Junio 2017 – Febrero 2025",
      cardTitle: "TRAFIMAR",
      cardSubtitle: "Analista de sistemas",
      cardDetailedText: [
        "* Implementación y estabilización del ERP Intelisis (Principalmente en el área contable).",
        "* Desarrollo de aplicaciones con Office 365 (Power Apps, Power Automate).",

        "* Mantenimiento y creación de sitios web institucionales.",
        "* Capacitación a usuarios y elaboración de manuales técnicos.",
        "* Redacción de sentencias SQL para consultas y desarrollo de reportes.",
        " * Creación de dashboards e informes con Power BI. ",
      ],
      media: {
        type: "IMAGE",
        source: {
          url: "https://www.fidi.org/sites/default/files/public/styles/affiliate_logo/public/2020-04/Trafimar%20Mobility%20Logo_0.png?itok=aqDqSV-V",
        },
      },
    },
    {
      title: "Octubre 2016 – Febrero 2017",
      cardTitle: "IMBIC",
      url: "http://www.history.com",
      cardSubtitle: "Desarrollador Web y Creador de identidad corporativa ",
      cardDetailedText: [
        "* Desarrollo completo del sitio web institucional.",
        "* Creación de la imagen visual de la empresa.",

        "* Apoyo en la estrategia digital para cursos y productos de biomagnetismo.",
      ],
      media: {
        type: "IMAGE",
        source: {
          url: "https://42d8ceb78e.cbaul-cdnwnd.com/f23c45ef04803a6b56d109b8bb10a7b9/200000069-220cd23062/logo-150x150.png",
        },
      },
    },
    {
      title: "Enero 2015-Abril 2015",
      cardTitle: "COLPOS",
      url: "http://www.history.com",
      cardSubtitle:
        "Analista de sistemas y gestion de equipo (Biblioteca)",
      cardDetailedText:
        "Desarrollo de biblioteca virtual con el uso del Gestor de contenido DRUPAL",
      media: {
        type: "IMAGE",
        source: {
          url: "https://www.colpos.mx/cupia/img/Logo%20Colpos%20media%20res-02.png",
        },
      },
    },
    // ... more items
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
          <strong>Experiencia Laboral</strong>{" "}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div>
          <Chrono items={items} mode="VERTICAL_ALTERNATING" />
        </div>
      </Modal.Body>
    </Modal>
  );
}

export default Trabajo;
