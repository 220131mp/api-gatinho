import { useState, useEffect } from "react";

export default function App() {
  
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  
  async function fetchCat() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("https://api.thecatapi.com/v1/images/search");
      if (!res.ok) throw new Error(`HTTP error ${res.status}`);
      const data = await res.json();
      
      const item = data[0];
    
      setImage({
        url: item.url,
        width: item.width ?? 400,   
        height: item.height ?? 300, 
      });
    } catch (err) {
      console.error("Uma pena não conseguirmos buscar a imagem:", err);
      setError("Calma que vai carregar, por favor verifique sua conexão e tente novamente que vai dar tudo certo!.");
    } finally {
      setLoading(false);
    }
  }

  
  useEffect(() => {
    fetchCat();
  }, []);

  return (
    <div style={{ fontFamily: "system-ui, Arial", padding: 20 }}>
      <h1>Gatos Aleatórios</h1>

      <div style={{ marginBottom: 12 }}>
        <button
          onClick={fetchCat}
          disabled={loading}
          style={{
            padding: "8px 14px",
            borderRadius: 8,
            border: "1px solid #ccc",
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "Carregando..." : "Próxima imagem"}
        </button>
      </div>

      {error && (
        <div role="alert" style={{ color: "red", marginBottom: 12 }}>
          {error}
        </div>
      )}

      {image ? (
        <div>
          
          <img
            src={image.url}
            alt="Gato aleatório"
            width={image.width}
            height={image.height}
            style={{ maxWidth: "100%", height: "auto", borderRadius: 8 }}
            onError={() => setError("Erro ao carregar a imagem (URL inválida).")}
          />
          <p style={{ fontSize: 12, color: "#555" }}>
            Dimensões: {image.width} x {image.height}
          </p>
        </div>
      ) : (
        !loading && <p>Calma,clique em "Próxima imagem".</p>
      )}
    </div>
  );
}
