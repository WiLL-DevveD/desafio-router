import React from "react";
import styles from "./Produto.module.css";
import { useParams } from "react-router-dom";
import Head from "./Head";

const Produto = () => {
  const [produto, setProduto] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);
  const { id } = useParams();

  React.useEffect(() => {
    async function fetchProduto(url) {
      try {
        setLoading(true);
        const res = await fetch(url);
        const json = await res.json();
        setProduto(json);
        console.log(json);
      } catch (err) {
        setError("Um erro ocorreu ao carregar o produto");
      } finally {
        setLoading(false);
      }
    }
    fetchProduto(`https://ranekapi.origamid.dev/json/api/produto/${id}`);
  }, [id]);

  if (produto === null) return null;
  if (loading)
    return <div className={styles.produto + " animeLeft"}>Carregando...</div>;
  if (error)
    return <div className={styles.produto + " animeLeft"}>{error}</div>;
  return (
    <section className={styles.produto + " animeLeft"}>
      <Head title={`react| ${produto.nome}`} />
      <div className={styles.fotos}>
        {produto.fotos.map((foto) => (
          <img key={foto.src} src={foto.src} alt={foto.titulo} />
        ))}
      </div>
      <div className={styles.dados}>
        <h1 className={styles.nome}>{produto.nome}</h1>
        <p className={styles.preco}>R$ {produto.preco}</p>
        <p className={styles.descricao}>{produto.descricao}</p>
      </div>
    </section>
  );
};

export default Produto;
