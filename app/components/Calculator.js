"use client";

import { useState, useMemo, useCallback, useEffect, useRef } from "react";
import ParticleBackground from "./ParticleBackground";

// ── Ícones inline (SVG) ──────────────────────────────────────────────
function IconCalculator({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <line x1="8" y1="6" x2="16" y2="6" />
      <line x1="8" y1="10" x2="8" y2="10.01" />
      <line x1="12" y1="10" x2="12" y2="10.01" />
      <line x1="16" y1="10" x2="16" y2="10.01" />
      <line x1="8" y1="14" x2="8" y2="14.01" />
      <line x1="12" y1="14" x2="12" y2="14.01" />
      <line x1="16" y1="14" x2="16" y2="14.01" />
      <line x1="8" y1="18" x2="8" y2="18.01" />
      <line x1="12" y1="18" x2="16" y2="18" />
    </svg>
  );
}

function IconCurrency({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  );
}

function IconPercent({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="19" y1="5" x2="5" y2="19" />
      <circle cx="6.5" cy="6.5" r="2.5" />
      <circle cx="17.5" cy="17.5" r="2.5" />
    </svg>
  );
}

function IconTruck({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="3" width="15" height="13" rx="1" />
      <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
  );
}

function IconTrendUp({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  );
}

function IconTrendDown({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
      <polyline points="17 18 23 18 23 12" />
    </svg>
  );
}

function IconRefresh({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 4 23 10 17 10" />
      <polyline points="1 20 1 14 7 14" />
      <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
    </svg>
  );
}



// ── Helpers de formatação ────────────────────────────────────────────
function formatCurrency(value) {
  if (value === null || value === undefined || isNaN(value)) return "R$ 0,00";
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function formatPercent(value) {
  if (value === null || value === undefined || isNaN(value)) return "0,00%";
  return (
    new Intl.NumberFormat("pt-BR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value * 100) + "%"
  );
}

function parseNumber(str) {
  if (!str || str === "") return 0;
  const cleaned = str.replace(/,/g, ".");
  const num = parseFloat(cleaned);
  return isNaN(num) ? 0 : num;
}



// ── Componente principal ─────────────────────────────────────────────
export default function Calculator() {
  const [inputs, setInputs] = useState({
    custo: "",
    valorVendaBruto: "",
    desconto: "",
    impostoNF: "",
    frete: "",
    comissao: "",
  });

  const [isVisible, setIsVisible] = useState(false);
  const prevResultsRef = useRef(null);
  const [popKey, setPopKey] = useState(0);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleChange = useCallback((field) => (e) => {
    setInputs((prev) => ({ ...prev, [field]: e.target.value }));
    setPopKey((k) => k + 1);
  }, []);

  const handleReset = useCallback(() => {
    setInputs({
      custo: "",
      valorVendaBruto: "",
      desconto: "",
      impostoNF: "",
      frete: "",
      comissao: "",
    });
    setPopKey((k) => k + 1);
  }, []);

  // ── Cálculos ────────────────────────────────────────────────────
  const results = useMemo(() => {
    const custo = parseNumber(inputs.custo);
    const valorVendaBruto = parseNumber(inputs.valorVendaBruto);
    const desconto = parseNumber(inputs.desconto) / 100;
    const impostoNF = parseNumber(inputs.impostoNF) / 100;
    const frete = parseNumber(inputs.frete);
    const comissao = parseNumber(inputs.comissao) / 100;

    const valorVenda = valorVendaBruto - valorVendaBruto * desconto;
    const valorLiquido = valorVenda - valorVenda * impostoNF - frete - valorVenda * comissao;
    const margemAntiga = custo !== 0 ? valorLiquido / custo : 0;
    const margemReal = custo !== 0 ? (valorLiquido - custo) / custo : 0;

    return { valorVenda, valorLiquido, margemAntiga, margemReal };
  }, [inputs]);

  // ── Determinar estilo da margem real ────────────────────────────
  const margemRealStyle = useMemo(() => {
    const val = results.margemReal;
    if (val > 0.0001) return "profit";
    if (val < -0.0001) return "loss";
    return "neutral";
  }, [results.margemReal]);

  const margemRealClass = {
    profit: "output-profit",
    loss: "output-loss",
    neutral: "output-neutral",
  }[margemRealStyle];

  const margemRealIcon = {
    profit: <IconTrendUp className="w-3.5 h-3.5" />,
    loss: <IconTrendDown className="w-3.5 h-3.5" />,
    neutral: null,
  }[margemRealStyle];

  const margemRealLabel = {
    profit: "Lucro",
    loss: "Prejuízo",
    neutral: "Neutro",
  }[margemRealStyle];

  const margemRealBadgeClass = {
    profit: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25",
    loss: "bg-red-500/15 text-red-400 border border-red-500/25",
    neutral: "bg-slate-500/15 text-slate-400 border border-slate-500/25",
  }[margemRealStyle];

  return (
    <>
      <ParticleBackground />

      <div className="relative flex-1 flex flex-col items-center justify-center px-4 py-8 sm:py-12" style={{ zIndex: 1 }}>
        {/* ── Header ──────────────────────────────────────────────── */}
        <header 
          className="text-center mb-8 sm:mb-10"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/20 icon-pulse">
              <IconCalculator className="w-7 h-7 text-blue-400" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent animated-gradient-text">
              Calculadora de Margem
            </h1>
          </div>
          <p className="text-slate-500 text-sm max-w-md mx-auto">
            Calcule sua margem de lucro real em tempo real. Insira os valores nos campos destacados.
          </p>
        </header>

        {/* ── Card principal ──────────────────────────────────────── */}
        <div 
          className="w-full max-w-2xl glass-card rounded-2xl p-6 sm:p-8 glow-blue"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.97)',
            transition: 'all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.15s',
          }}
        >
          {/* Section: Inputs */}
          <div className="flex items-center gap-2 mb-5">
            <span className="badge badge-input">Entrada</span>
            <div className="flex-1 separator-gradient" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 mb-8">
            <div className="stagger-1">
              <InputField
                id="custo"
                label="Custo"
                icon={<IconCurrency className="w-4 h-4" />}
                prefix="R$"
                placeholder="0,00"
                value={inputs.custo}
                onChange={handleChange("custo")}
              />
            </div>

            <div className="stagger-2">
              <InputField
                id="valor-venda-bruto"
                label="Valor Venda Bruto"
                icon={<IconCurrency className="w-4 h-4" />}
                prefix="R$"
                placeholder="0,00"
                value={inputs.valorVendaBruto}
                onChange={handleChange("valorVendaBruto")}
              />
            </div>

            <div className="stagger-3">
              <InputField
                id="desconto"
                label="Desconto"
                icon={<IconPercent className="w-4 h-4" />}
                suffix="%"
                placeholder="0"
                value={inputs.desconto}
                onChange={handleChange("desconto")}
              />
            </div>

            <div className="stagger-4">
              <InputField
                id="imposto-nf"
                label="Imposto NF"
                icon={<IconPercent className="w-4 h-4" />}
                suffix="%"
                placeholder="0"
                value={inputs.impostoNF}
                onChange={handleChange("impostoNF")}
              />
            </div>

            <div className="stagger-5">
              <InputField
                id="frete"
                label="Frete"
                icon={<IconTruck className="w-4 h-4" />}
                prefix="R$"
                placeholder="0,00"
                value={inputs.frete}
                onChange={handleChange("frete")}
              />
            </div>

            <div className="stagger-6">
              <InputField
                id="comissao"
                label="Comissão"
                icon={<IconPercent className="w-4 h-4" />}
                suffix="%"
                placeholder="0"
                value={inputs.comissao}
                onChange={handleChange("comissao")}
              />
            </div>
          </div>

          {/* Section: Outputs */}
          <div className="flex items-center gap-2 mb-5">
            <span className="badge badge-output">Resultados</span>
            <div className="flex-1 separator-gradient" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 mb-6">
            <OutputField
              id="valor-venda"
              label="Valor Venda"
              value={formatCurrency(results.valorVenda)}
              className="output-field"
              popKey={popKey}
            />

            <OutputField
              id="valor-liquido"
              label="Valor Líquido"
              value={formatCurrency(results.valorLiquido)}
              className="output-field"
              popKey={popKey}
            />

            <OutputField
              id="margem-antiga"
              label="Margem Antiga (Líquido / Custo)"
              value={formatPercent(results.margemAntiga)}
              className="output-field"
              popKey={popKey}
            />

            {/* Margem Real de Lucro — special */}
            <div className="flex flex-col">
              <div className="flex items-center gap-2 mb-1.5">
                <label className="field-label label-output" htmlFor="margem-real">
                  Margem Real de Lucro
                </label>
                <span className={`text-[0.6rem] px-1.5 py-0.5 rounded-full font-semibold inline-flex items-center gap-1 transition-all duration-300 ${margemRealBadgeClass}`}>
                  {margemRealIcon}
                  {margemRealLabel}
                </span>
              </div>
              <div
                key={`margem-real-${popKey}`}
                id="margem-real"
                className={`w-full px-4 py-3 rounded-xl text-base sm:text-lg transition-all duration-400 value-pop ${margemRealClass}`}
              >
                {formatPercent(results.margemReal)}
              </div>
            </div>
          </div>

          {/* Reset Button */}
          <div className="flex justify-center mt-6">
            <button
              onClick={handleReset}
              className="btn-shine group flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-medium text-slate-400 bg-slate-800/40 border border-slate-700/40 hover:bg-slate-700/40 hover:text-slate-200 hover:border-slate-500/40 hover:shadow-lg hover:shadow-slate-900/20 transition-all duration-300 cursor-pointer active:scale-95"
            >
              <IconRefresh className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
              Limpar Campos
            </button>
          </div>
        </div>

        {/* ── Footer ──────────────────────────────────────────────── */}
        <footer 
          className="mt-8 text-center text-xs text-slate-600"
          style={{
            opacity: isVisible ? 1 : 0,
            transition: 'opacity 1s ease 0.5s',
          }}
        >
          <p>Calculadora de Margem de Lucro &bull; Resultados calculados em tempo real</p>
        </footer>
      </div>
    </>
  );
}

// ── Componentes auxiliares ────────────────────────────────────────────

function InputField({ id, label, icon, prefix, suffix, placeholder, value, onChange }) {
  return (
    <div className="flex flex-col">
      <label className="field-label label-input flex items-center gap-1.5" htmlFor={id}>
        {icon}
        {label}
      </label>
      <div className="relative group">
        {prefix && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-yellow-500/40 text-sm font-medium pointer-events-none group-focus-within:text-yellow-500/60 transition-colors">
            {prefix}
          </span>
        )}
        <input
          id={id}
          type="text"
          inputMode="decimal"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`w-full ${prefix ? "pl-10" : "pl-4"} ${suffix ? "pr-10" : "pr-4"} py-3 rounded-xl text-base input-field`}
        />
        {suffix && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-yellow-500/40 text-sm font-medium pointer-events-none group-focus-within:text-yellow-500/60 transition-colors">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}

function OutputField({ id, label, value, className, popKey }) {
  return (
    <div className="flex flex-col">
      <label className="field-label label-output" htmlFor={id}>
        {label}
      </label>
      <div
        key={`${id}-${popKey}`}
        id={id}
        className={`w-full px-4 py-3 rounded-xl text-base sm:text-lg value-pop ${className}`}
      >
        {value}
      </div>
    </div>
  );
}
