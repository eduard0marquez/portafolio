import { Modal, ModalBody, ModalHeader, Col, Image } from "react-bootstrap";
import "./modals.css";

function Proyectos({ isOpen, closeModal }) {
  if (!isOpen) return null;
  return (
    <Modal
      show={isOpen}
      onHide={closeModal}
      animation={true}
      className="modal"
      size="xl"
      centered
    >
      <ModalHeader closeButton>
        <strong>Proyectos</strong>
      </ModalHeader>
      <ModalBody>
        <div className="row imagesproyect">
          <div className="col-lg-4 col-md-12 mb-4 mb-lg-0  row">
            <Col col-xs-12 col-sm-6 col-md-4 className="proyectiamge">
              <div className="flip-card">
                <div className="flip-card-inner">
                  <div className="flip-card-front">
                    <Image
                      className="proyect"
                      src="https://res.cloudinary.com/dppgbrtfk/image/upload/v1755109570/robot_vneeko.png"
                      roundedCircle
                    />
                    <h4>Robot</h4>
                  </div>
                  <div className="flip-card-back">
                    <h1>Robot</h1>
                    <p>
                      Descripción : Proyecto interactivo y visualmente atractivo
                      desarrollado con HTML, CSS, Flexbox y animaciones usando
                      Keyframes.
                    </p>

                    <a
                      className="btn vermas"
                      href="https://robot-web.netlify.app/"
                      target="_blank"
                    >
                      Ver Proyecto
                    </a>
                  </div>
                </div>
              </div>
            </Col>
          </div>

          <div className="col-lg-4 mb-4 mb-lg-0 row ">
            <Col col-xs-12 col-sm-6 col-md-4 className="proyectiamge">
              <div className="flip-card">
                <div className="flip-card-inner">
                  <div className="flip-card-front">
                    <Image
                      className="proyect"
                      src="https://res.cloudinary.com/dppgbrtfk/image/upload/v1755111282/tiendt_ulyuvc.png"
                      roundedCircle
                    />

                    <h4>Filtro color</h4>
                  </div>
                  <div className="flip-card-back">
                    <h1>Filtro color</h1>
                    <p>
                      Descripción : Es un proyecto web que utiliza HTML, CSS y
                      Flexbox para crear una tienda en línea responsiva.Se
                      incorpora la propiedad filter de CSS para permitir el
                      cambio dinámico de colores en las imágenes de los
                      productos.
                    </p>

                    <a
                      className="btn vermas"
                      href="https://tienda-rop4.netlify.app/"
                      target="_blank"
                    >
                      Ver Proyecto
                    </a>
                  </div>
                </div>
              </div>
            </Col>
          </div>

          <div class="col-lg-4 mb-4 mb-lg-0 row">
            <Col col-xs-12 col-sm-6 col-md-4 className="proyectiamge">
              <div className="flip-card">
                <div className="flip-card-inner">
                  <div className="flip-card-front">
                    <Image
                      className="proyect"
                      src="https://res.cloudinary.com/dppgbrtfk/image/upload/v1755111867/ecommerce_rrsejx.png"
                      roundedCircle
                    />

                    <h4>Ecommerce</h4>
                  </div>
                  <div className="flip-card-back">
                    <h1>Ecommerce</h1>
                    <p>
                      Descripción : Ecommerce , Backend con DB MONGODB ,nodejs y
                      front end con react, bootstrap .
                    </p>

                    <a
                      className="btn vermas"
                      href="https://rollingshop.vercel.app/"
                      target="_blank"
                    >
                      Ver Proyecto
                    </a>
                  </div>
                </div>
              </div>
            </Col>
          </div>
        </div>
      </ModalBody>
    </Modal>
  );
}

export default Proyectos;
