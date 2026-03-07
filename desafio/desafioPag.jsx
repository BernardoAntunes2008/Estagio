import { CatForm } from "../desafio/desafioApp";
import CriaLista from "./db_e_funcoes/FuncCriaLista";
export function Pagina() {
  return (
    <div>
      <CatForm />
      <CriaLista />
    </div>
  );
}
