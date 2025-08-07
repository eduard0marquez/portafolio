import { Modal } from "react-bootstrap";
import "./modals.css";

import { FaUserGraduate } from "react-icons/fa";


function Educacion({ isOpen, closeModal }) {
  if (!isOpen) return null;
  return (
    <Modal
      show={isOpen}
      onHide={closeModal}
      animation={true}
      className="modal"
      size="lg"
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title>
          <strong>Educación</strong>
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
              
              


      </Modal.Body>
    </Modal>
  );
}

export default Educacion;
