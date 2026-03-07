function Tela() {
  return (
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
  );
}

export default Tela;
