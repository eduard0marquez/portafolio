import React, { useState } from "react";
import "./HomeContent.css";
import { SobreMi, Educacion,Proyectos,Trabajo,Contacto } from "../modals";
import "../../../public/assets/css/main.css";
import { Col, Container, Image, Row, Button } from "react-bootstrap";

function HomeContent() {
  const [sobreMi, setSobreMi] = useState(false);
  const [eduacacion, setEduacacion] = useState(false);
  const [proyectos, setProyectos] = useState(false);
  const [trabajo, setTrabajo] = useState(false);
  const [contacto, setContacto] = useState(false);
  return (
    <div className="headerr">
      <div>
        <div className="">
          <header id="header">
            <div className="foto">
              <Image
                src="https://res.cloudinary.com/dppgbrtfk/image/upload/v1750212017/yomcwp34ut6s2npy7awy.jpg"
                alt=""
              />
            </div>
            <div className="content ">
              <div className="inner">
                <h1>Eduardo Márquez</h1>

                <p>
                  Es un gusto presentarte este espacio donde podrás conocer una
                  muestra de mi trabajo, mi enfoque profesional y los proyectos
                  en los que he tenido el privilegio de participar.
                </p>
              </div>
            </div>
            <div className="botonera">
              <nav>
                <ul>
                  <li>
                    <a className="btn" onClick={() => setSobreMi(true)}>
                      Sobre Mi
                    </a>
                  </li>
                  <li>
                    <a className="btn" onClick={()=>setTrabajo(true)}>Trabajo</a>
                  </li>
                  <li>
                    <a className="btn" onClick={() => setEduacacion(true)}>
                      Educación
                    </a>
                  </li>
                  <li>
                    <a className="btn" onClick={()=> setProyectos(true)}>Proyectos</a>
                  </li>
                  <li>
                    <a className="btn" onClick={()=>setContacto(true)}>Contacto</a>
                  </li>
                </ul>
              </nav>
            </div>
          </header>
        </div>
      </div>
      <SobreMi isOpen={sobreMi} closeModal={() => setSobreMi(false)} />
      <Educacion isOpen={eduacacion} closeModal={() => setEduacacion(false)} />
      <Trabajo isOpen={trabajo} closeModal={() => setTrabajo(false)} />
      <Proyectos isOpen={proyectos} closeModal={()=>setProyectos(false)} />
      <Contacto isOpen={contacto} closeModal={()=>setContacto(false)} />
    </div>
  );
}

export default HomeContent;
