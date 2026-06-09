document.addEventListener("DOMContentLoaded", () => {
  
    const localizacaoAtual = window.location.pathname;
    const linksNavegacao = document.querySelectorAll("body > a");

    linksNavegacao.forEach(link => {
        
        if (localizacaoAtual.includes(link.getAttribute("href"))) {
            link.style.borderBottom = "2px solid var(--primary-color)";
            link.style.paddingBottom = "2px";
            link.style.pointerEvents = "none"; 
            link.style.color = "var(--primary-color)";
        }
    });

  
    const formulario = document.querySelector("form");
    
    if (formulario) {
        formulario.addEventListener("submit", (evento) => {
            evento.preventDefault(); 

            const nome = document.getElementById("nome").value.trim();
            const email = document.getElementById("email").value.trim();
            const servico = document.getElementById("servico").value;

            
            if (nome === "" || email === "" || servico === "") {
                alert("Por favor, preencha todos os campos obrigatórios (Nome, E-mail e Serviço).");
                return;
            }

          
            alert(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso. Entraremos em contato em breve.`);
            formulario.reset(); 
        });
    }

   
    const perguntasFAQ = document.querySelectorAll("h2 ~ h3");
    
    
    const temFAQ = Array.from(document.querySelectorAll("h2")).some(h2 => h2.textContent.includes("Perguntas Frequentes"));

    if (temFAQ && perguntasFAQ.length > 0) {
        perguntasFAQ.forEach(pergunta => {
            const resposta = pergunta.nextElementSibling;
            
           
            pergunta.style.cursor = "pointer";
            pergunta.style.transition = "color 0.2s";
            pergunta.innerHTML = `▸ ${pergunta.innerHTML}`;

           
            if (resposta && resposta.tagName === "P") {
                resposta.style.display = "none";
                resposta.style.paddingLeft = "15px";
                resposta.style.borderLeft = "2px solid var(--border-color)";
            }

     
            pergunta.addEventListener("click", () => {
                const estaAtivo = resposta.style.display === "block";
                
              
                perguntasFAQ.forEach(p => {
                    p.nextElementSibling.style.display = "none";
                    p.innerHTML = p.innerHTML.replace("▾", "▸");
                });

                
                if (!estaAtivo) {
                    resposta.style.display = "block";
                    pergunta.innerHTML = pergunta.innerHTML.replace("▸", "▾");
                } else {
                    resposta.style.display = "none";
                    pergunta.innerHTML = pergunta.innerHTML.replace("▾", "▸");
                }
            });

            
            pergunta.addEventListener("mouseenter", () => pergunta.style.color = "#3498db");
            pergunta.addEventListener("mouseleave", () => pergunta.style.color = "var(--primary-color)");
        });
    }
});