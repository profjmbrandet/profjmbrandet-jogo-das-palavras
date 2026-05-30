"use client";

import { useEffect } from "react";

export default function VLibras() {
  useEffect(() => {
    // Verifica se o bonequinho já existe para não criar dois!
    if (document.getElementById("vlibras-container")) return;

    // 1. Criamos a "casinha" do VLibras na força bruta com JavaScript
    const container = document.createElement("div");
    container.id = "vlibras-container";
    container.innerHTML = `
      <div vw="true" class="enabled">
        <div vw-access-button="true" class="active"></div>
        <div vw-plugin-wrapper="true">
          <div class="vw-plugin-top-wrapper"></div>
        </div>
      </div>
    `;
    // Injetamos no final da página (longe do Next.js)
    document.body.appendChild(container);

    // 2. Chamamos o script do governo
    const script = document.createElement("script");
    script.src = "https://vlibras.gov.br/app/vlibras-plugin.js";
    script.onload = () => {
      // Quando o script baixar, ligamos o bonequinho!
      // @ts-ignore
      new window.VLibras.Widget("https://vlibras.gov.br/app");
    };
    document.body.appendChild(script);
  }, []);

  // O React não vai renderizar NADA aqui. Deixamos o trabalho sujo pro Javascript acima!
  return null; 
}