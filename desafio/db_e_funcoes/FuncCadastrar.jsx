/*import parse from "html-react-parser";
/*let lista = require("lista.json");*/
import lista from "./lista.json";

export default function Cadastrar(nomeA, idadeA, fotoA) {
  if (!nomeA || !idadeA || !fotoA) {
    return console.log("não foi");
  }
  lista.push({ nome: nomeA, idade: idadeA, foto: fotoA });
  let listaJson = JSON.stringify(lista);
  lista.writeFile("lista.json", listaJson);
  return console.log("foi");
}

/*export function CriaLista() {
  let listaCriada = "<ul>";
  for (let i = 0; i < lista.length; i++) {
    listaCriada += `<li><p>Nome:${lista[i].nome}</p><br><p>Idade:${lista[i].idade}</p><br><p>Foto:${lista[i].foto}</p></li>`;
  }
  listaCriada += "</ul>";
  return <div>{parse(listaCriada)}</div>;
}*/

/*export function SeEstaVazio(valor) {
  valor = valor.preventDefault();
  if (!valor.value) return "1";
  return valor.value;
}
*/
