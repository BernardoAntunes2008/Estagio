import Cat1 from "../desafio/components/Imagem1";
import Cat2 from "../desafio/components/Imagem2";
/*import Tela from "../desafio/components/TelaForm";*/
import Cadastrar from "./db_e_funcoes/FuncCadastrar";
import "../desafio/desafio.css";

export function CatForm() {
  return (
    <div id="Formulario">
      <Cat1 />
      <div>
        <h1>Cadastro de Gatinhos!</h1>
        <div>
          <p>
            <h3>Nome:</h3>
            <input type="text" id="nome" placeholder="Nome" />
          </p>
          <br />
          <p>
            <h3>Idade:</h3>
            <input type="number" id="idade" placeholder="Idade" />
          </p>
          <br />
          <p id="foto">
            <h3>Foto:</h3>
            <input id="gato" type="file" />
          </p>
          <br />
        </div>
        <button
          onClick={Cadastrar(
            document.getElementById("nome").value,
            document.getElementById("idade").value,
            document.getElementById("gato").value,
          )}
          id="btnCad"
        >
          Cadastrar Gatinho
        </button>
      </div>
      <Cat2 />
    </div>
  );
}
