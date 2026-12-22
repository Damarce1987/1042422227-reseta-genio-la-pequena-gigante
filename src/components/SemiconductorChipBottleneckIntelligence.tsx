import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Cpu,
  TrendingUp,
  TrendingDown,
  ShieldAlert,
  Layers,
  Factory,
  Globe2,
  DollarSign,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  Send,
  HelpCircle,
  CheckCircle2,
  Bookmark,
  Microchip,
  Server,
  Zap,
  BarChart3,
  Flame,
  Info
} from 'lucide-react';
import { cn } from '../lib/utils';

interface StockItem {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePct: number;
  prevClose: number;
  trend: 'UP' | 'DOWN';
}

export const SemiconductorChipBottleneckIntelligence: React.FC = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState<string>('YTD');
  const [stocks, setStocks] = useState<StockItem[]>([
    {
      symbol: 'AAPL',
      name: 'Apple Inc.',
      price: 347.73,
      change: 76.67,
      changePct: 28.28,
      prevClose: 348.22,
      trend: 'UP'
    },
    {
      symbol: 'NVDA',
      name: 'NVIDIA Corporation',
      price: 210.96,
      change: 2.69,
      changePct: 1.29,
      prevClose: 212.21,
      trend: 'UP'
    },
    {
      symbol: 'TSM',
      name: 'TSMC (Taiwan Semiconductor)',
      price: 418.51,
      change: 16.05,
      changePct: 3.99,
      prevClose: 412.35,
      trend: 'UP'
    },
    {
      symbol: 'GOOG',
      name: 'Alphabet Inc.',
      price: 317.28,
      change: -25.04,
      changePct: -7.31,
      prevClose: 320.76,
      trend: 'DOWN'
    }
  ]);

  const [activeQuestion, setActiveQuestion] = useState<string | null>(null);
  const [activeAnswer, setActiveAnswer] = useState<string | null>(null);
  const [customQuestion, setCustomQuestion] = useState<string>('');
  const [isLoadingAnswer, setIsLoadingAnswer] = useState<boolean>(false);
  const [savedBannerVisible, setSavedBannerVisible] = useState<boolean>(true);

  // Suggested questions from user request
  const promptSuggestions = [
    {
      q: '¿Por qué TSMC domina la fabricación de chips?',
      shortDesc: 'Modelo de fundición pura y curva de yield'
    },
    {
      q: '¿Qué alternativas buscan las empresas para no depender de Taiwán?',
      shortDesc: 'CHIPS Act, IFS Arizona y Texas'
    },
    {
      q: '¿Cómo afecta la escasez de chips a los márgenes de ganancia corporativos?',
      shortDesc: 'CapEx en centros de datos y sobreprecio HBM'
    }
  ];

  const handleSelectQuestion = async (question: string) => {
    setActiveQuestion(question);
    setIsLoadingAnswer(true);

    try {
      const res = await fetch('/api/semiconductors/analyze-query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question })
      });
      if (res.ok) {
        const data = await res.json();
        setActiveAnswer(data.answer);
      }
    } catch (e) {
      if (question.includes('domina')) {
        setActiveAnswer(
          'TSMC domina gracias a su modelo de fundición pura (pure-play): al no competir con sus clientes (como Apple o Nvidia), consolidó el 90% de la producción de chips avanzados sub-5nm y las licencias exclusivas de litografía EUV High-NA de ASML.'
        );
      } else if (question.includes('alternativas')) {
        setActiveAnswer(
          'Las firmas tecnológicas buscan diversificar mediante subsidios gubernamentales (CHIPS Act en EE.UU. y Europa), invirtiendo en fábricas de Intel (IFS) en Ohio y TSMC en Arizona, aunque la autonomía plena no se prevé antes de 2028-2030.'
        );
      } else {
        setActiveAnswer(
          'La escasez incrementa exponencialmente los costos de infraestructura (CapEx) para los hiperescaladores (Alphabet, Microsoft, Amazon), quienes deben asumir sobreprecios en memorias HBM y aceleradores gráficos para no quedar rezagados en la carrera de IA.'
        );
      }
    } finally {
      setIsLoadingAnswer(false);
    }
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customQuestion.trim()) return;
    handleSelectQuestion(customQuestion);
    setCustomQuestion('');
  };

  return (
    <div className="w-full rounded-2xl bg-slate-950/95 border border-cyan-500/30 p-5 md:p-7 text-slate-100 shadow-[0_0_50px_rgba(6,182,212,0.12)] backdrop-blur-xl relative overflow-hidden space-y-6">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(6,182,212,0.15),rgba(0,0,0,0))] pointer-events-none" />

      {/* Saved Banner Confirmation */}
      <AnimatePresence>
        {savedBannerVisible && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="relative z-10 p-3.5 rounded-xl bg-cyan-950/80 border border-cyan-400/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs shadow-[0_0_20px_rgba(6,182,212,0.25)]"
          >
            <div className="flex items-center gap-2.5">
              <Bookmark className="w-4 h-4 text-cyan-400 fill-cyan-400 shrink-0" />
              <div>
                <span className="font-mono font-bold text-cyan-200">
                  GUARDADO EN EL NÚCLEO LUMINAX:
                </span>{' '}
                <span className="text-slate-200">
                  Registro de Inteligencia de Semiconductores, Cuello de Botella TSMC y Rally de Chips de IA guardado para consulta continua.
                </span>
              </div>
            </div>
            <button
              onClick={() => setSavedBannerVisible(false)}
              className="text-[10px] font-mono px-2.5 py-1 rounded bg-cyan-900/60 hover:bg-cyan-800 text-cyan-200 border border-cyan-500/30 shrink-0 cursor-pointer"
            >
              ENTENDIDO
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Badge & Title */}
      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-6 border-b border-cyan-500/20">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 tracking-wider uppercase">
              <Cpu className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              Inteligencia Estratégica de Semiconductores
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-emerald-950/70 border border-emerald-500/30 text-emerald-300">
              <Factory className="w-3 h-3 text-emerald-400" />
              Cuello de Botella TSMC & Litografía EUV
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-purple-950/70 border border-purple-500/30 text-purple-300">
              <Server className="w-3 h-3 text-purple-400" />
              HBM3e / DRAM Hiperescaladores
            </span>
          </div>

          <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            Desafío Global de Chips Avanzados y Soberanía de Hardware
          </h2>
          <p className="text-xs md:text-sm text-slate-300 max-w-3xl leading-relaxed">
            Análisis de los 3 factores críticos que definen la ventaja competitiva de los gigantes tecnológicos: complejidad nanométrica, monopolio en manufactura y la explosión de demanda por modelos de IA.
          </p>
        </div>

        {/* Global Hardware Concentration Ratio */}
        <div className="flex items-center gap-3 bg-slate-900/90 border border-cyan-500/30 px-4 py-2.5 rounded-xl shadow-inner shrink-0">
          <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
            <Globe2 className="w-5 h-5 animate-spin" style={{ animationDuration: '20s' }} />
          </div>
          <div>
            <div className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Concentración TSMC &lt;5nm</div>
            <div className="text-lg font-mono font-bold text-cyan-300">~92% Global</div>
          </div>
        </div>
      </div>

      {/* Stock Tickers Section */}
      <div className="relative z-10 space-y-3">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-cyan-400" />
            <h3 className="text-sm font-semibold text-white">
              Cotización y Desempeño de Mercado (Gigantes Tecnológicos & Fundición)
            </h3>
          </div>

          {/* Timeframe Selector */}
          <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800 text-[11px] font-mono">
            {['1 D', '5 D', '1 M', '6 M', 'YTD', '1 A', '5 A', 'MÁX'].map(tf => (
              <button
                key={tf}
                onClick={() => setSelectedTimeframe(tf)}
                className={cn(
                  'px-2.5 py-1 rounded-lg transition-all cursor-pointer font-semibold',
                  selectedTimeframe === tf
                    ? 'bg-cyan-500 text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                )}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>

        {/* Stock Ticker Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {stocks.map(stock => {
            const isUp = stock.trend === 'UP';
            return (
              <div
                key={stock.symbol}
                className={cn(
                  'p-4 rounded-xl border transition-all space-y-2 relative overflow-hidden',
                  isUp
                    ? 'bg-emerald-950/20 border-emerald-500/30 hover:border-emerald-400/50'
                    : 'bg-rose-950/20 border-rose-500/30 hover:border-rose-400/50'
                )}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono font-bold text-white text-base">{stock.symbol}</span>
                    <span className="text-[10px] text-slate-400 font-mono">NASDAQ</span>
                  </div>
                  <span
                    className={cn(
                      'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-mono font-bold',
                      isUp ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                    )}
                  >
                    {isUp ? (
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    ) : (
                      <ArrowDownRight className="w-3.5 h-3.5" />
                    )}
                    {isUp ? '+' : ''}
                    {stock.changePct}%
                  </span>
                </div>

                <div className="text-xs text-slate-300 font-medium truncate">{stock.name}</div>

                <div className="flex items-baseline justify-between pt-1 border-t border-white/5">
                  <div className="text-xl font-mono font-bold text-white">
                    ${stock.price.toFixed(2)}
                  </div>
                  <div
                    className={cn(
                      'text-xs font-mono font-semibold',
                      isUp ? 'text-emerald-400' : 'text-rose-400'
                    )}
                  >
                    {isUp ? '+' : ''}
                    {stock.change.toFixed(2)}
                  </div>
                </div>

                <div className="text-[10px] font-mono text-slate-500 flex justify-between">
                  <span>Cierre ant:</span>
                  <span>${stock.prevClose.toFixed(2)}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* The 3 Core Bottlenecks Deep Dive Cards */}
      <div className="relative z-10 space-y-3">
        <h3 className="text-sm font-semibold text-white flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-amber-400" />
          Los 3 Factores Críticos del Cuello de Botella
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Factor 1: Extrema Complejidad Física */}
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 transition-all space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="w-6 h-6 rounded-lg bg-cyan-500/20 text-cyan-300 flex items-center justify-center font-mono font-bold text-xs">
                1
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                Litografía EUV
              </span>
            </div>
            <h4 className="text-sm font-bold text-white">Extrema Complejidad Física y Técnica</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Los chips de última generación (Apple A18/M4, Nvidia Blackwell) cuentan con transistores del orden de pocos nanómetros. Fabricar a esta escala exige sistemas ultra precisos de litografía ultravioleta extrema (EUV de ASML). Cualquier imperfección microscópica arruina obleas enteras, limitando el porcentaje de éxito (*yield*).
            </p>
            <div className="pt-2 border-t border-slate-800 text-[10px] font-mono text-slate-400">
              Impacto: Costos de descarte millonarios y lentitud para escalar volumen.
            </div>
          </div>

          {/* Factor 2: Monopolio en la Manufactura */}
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 transition-all space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center font-mono font-bold text-xs">
                2
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-500/30">
                Monopolio TSMC
              </span>
            </div>
            <h4 className="text-sm font-bold text-white">Monopolio en la Manufactura (El Gran Cuello de Botella)</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Aunque gigantes como Apple, Nvidia, AMD o Qualcomm diseñan su propia arquitectura, casi ninguna tiene fundiciones físicas. La producción global de los semiconductores más avanzados depende casi en exclusiva de TSMC en Taiwán. Si sufre demoras o saturación, todo el ecosistema global se congela sin reemplazo viable.
            </p>
            <div className="pt-2 border-t border-slate-800 text-[10px] font-mono text-slate-400">
              Impacto: Riesgo geopolítico concentrado y vulnerabilidad total de la cadena.
            </div>
          </div>

          {/* Factor 3: Explosión de la Demanda de IA */}
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-purple-500/40 transition-all space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="w-6 h-6 rounded-lg bg-purple-500/20 text-purple-300 flex items-center justify-center font-mono font-bold text-xs">
                3
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-500/30">
                Demanda de IA
              </span>
            </div>
            <h4 className="text-sm font-bold text-white">Explosión de la Demanda de IA</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              La Inteligencia Artificial ha disparado la necesidad de memorias avanzadas (HBM3e/HBM4 y DRAM de alta velocidad) y procesadores gráficos eficientes. Alphabet, Microsoft y Amazon compiten ferozmente al mismo tiempo por los mismos slots en fundición para sus centros de datos, superando la oferta disponible.
            </p>
            <div className="pt-2 border-t border-slate-800 text-[10px] font-mono text-slate-400">
              Impacto: Quien asegura su cadena domina el mercado; el desabastecimiento incrementa drásticamente los costos operativos.
            </div>
          </div>
        </div>
      </div>

      {/* Interactive AI Prompt Suggestions & Q&A Console */}
      <div className="relative z-10 p-5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-cyan-400" />
            <h3 className="text-sm font-semibold text-white">
              Preguntas Estratégicas Sugeridas (Análisis de Inteligencia de Mercado)
            </h3>
          </div>
          <span className="text-[10px] font-mono text-slate-400">Haz clic para consultar</span>
        </div>

        {/* Prompt suggestion buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {promptSuggestions.map((item, idx) => (
            <button
              key={idx}
              onClick={() => handleSelectQuestion(item.q)}
              className={cn(
                'p-3 rounded-xl border text-left text-xs transition-all cursor-pointer space-y-1',
                activeQuestion === item.q
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 shadow-[0_0_15px_rgba(6,182,212,0.2)]'
                  : 'bg-slate-950/80 hover:bg-slate-850 border-slate-800 text-slate-300'
              )}
            >
              <div className="font-semibold text-white flex items-center justify-between">
                <span>{item.q}</span>
                <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0 ml-1" />
              </div>
              <div className="text-[10px] font-mono text-slate-400">{item.shortDesc}</div>
            </button>
          ))}
        </div>

        {/* Active Answer Display */}
        {activeAnswer && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-xl bg-slate-950 border border-cyan-500/40 space-y-2 text-xs"
          >
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <span className="font-semibold text-cyan-300 font-mono flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                Respuesta Estratégica: {activeQuestion}
              </span>
              <span className="text-[10px] font-mono text-slate-500">Luminax Intelligence Core</span>
            </div>
            <p className="text-slate-200 leading-relaxed font-sans">{activeAnswer}</p>
          </motion.div>
        )}

        {/* Custom Question Form */}
        <form onSubmit={handleCustomSubmit} className="space-y-2 pt-2">
          <label className="text-xs font-mono text-slate-400 block">
            Haz una pregunta adicional sobre semiconductores, TSMC o la cadena de IA:
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={customQuestion}
              onChange={e => setCustomQuestion(e.target.value)}
              placeholder="Ej: ¿Qué papel juega ASML en la litografía de 2 nanómetros?"
              className="flex-1 p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500"
            />
            <button
              type="submit"
              disabled={isLoadingAnswer || !customQuestion.trim()}
              className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs font-mono tracking-wide transition-all cursor-pointer shrink-0 disabled:opacity-50 flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Consultar</span>
            </button>
          </div>
        </form>

        {/* Disclaimer Note */}
        <div className="flex items-center gap-2 pt-2 border-t border-slate-800/80 text-[10px] font-mono text-slate-500">
          <Info className="w-3.5 h-3.5 shrink-0 text-slate-400" />
          <span>
            Las respuestas de la IA pueden contener errores. El contenido solo tiene fines informativos y no constituye asesoramiento financiero. Datos de mercado simulados con horizonte 2026.
          </span>
        </div>
      </div>
    </div>
  );
};
