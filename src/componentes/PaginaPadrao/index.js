import { Outlet } from "react-router-dom";

const { default: Banner } = require("componentes/Banner");

function PaginaPadrao() {
  return (
    <main>
            <Banner />
            <Outlet />
            {/*Renderizar o conteúdo da rota aqui*/}
    </main>
  );
}

export default PaginaPadrao;