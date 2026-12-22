import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Search, 
  Cpu, 
  Layers, 
  Database, 
  ShieldCheck, 
  Cloud, 
  ChevronRight, 
  Terminal, 
  FlaskConical, 
  Gavel, 
  Radio, 
  Building2, 
  Network, 
  ShieldAlert, 
  Fingerprint, 
  Shield, 
  Brain, 
  Heart, 
  Waves, 
  Code2, 
  Link as LinkIcon, 
  Coins, 
  Globe, 
  Bot, 
  Scale, 
  Zap, 
  UserCheck, 
  Atom, 
  Dna, 
  Compass, 
  HeartPulse, 
  Sun, 
  Hexagon, 
  BrainCircuit, 
  PieChart, 
  Pickaxe,
  Activity,
  Filter,
  CheckCircle2
} from 'lucide-react';
import { cn } from '../lib/utils';

export interface TechRecipe {
  projectName: string;
  tagline: string;
  stack: {
    frontend: string;
    backend: string;
    database: string;
    auth: string;
    deployment: string;
  };
  features: string[];
  architecture: string;
  steps: string[];
  isFallback?: boolean;
}

interface MasterRecipesConsoleProps {
  recipes: TechRecipe[];
  onSelectRecipe: (recipe: TechRecipe) => void;
  privacyActive: boolean;
  activeRecipeName?: string;
}

type DomainCategory = 'ALL' | 'QUANTUM' | 'SOVEREIGNTY' | 'INDUSTRIAL' | 'FINANCIAL';

interface DomainTabConfig {
  id: DomainCategory;
  label: string;
  icon: React.ReactNode;
  description: string;
  colorClass: string;
  borderClass: string;
  glowClass: string;
}

const DOMAIN_TABS: DomainTabConfig[] = [
  {
    id: 'ALL',
    label: 'Catálogo Maestro Completo',
    icon: <Hexagon className="w-3.5 h-3.5" />,
    description: 'Todas las arquitecturas y recetas soberanas',
    colorClass: 'text-luminax-primary',
    borderClass: 'border-luminax-primary/40',
    glowClass: 'shadow-[0_0_20px_rgba(0,242,255,0.25)]'
  },
  {
    id: 'QUANTUM',
    label: 'Núcleos Cuánticos & IA',
    icon: <Atom className="w-3.5 h-3.5" />,
    description: 'Qubits virtuales, WebGPU, resonancia y modelos neurobiológicos',
    colorClass: 'text-cyan-400',
    borderClass: 'border-cyan-500/40',
    glowClass: 'shadow-[0_0_20px_rgba(6,182,212,0.25)]'
  },
  {
    id: 'SOVEREIGNTY',
    label: 'Soberanía & ZKP Privacy',
    icon: <ShieldCheck className="w-3.5 h-3.5" />,
    description: 'Zero-Knowledge Proofs, memoria volátil TEE y no-persistencia de intenciones',
    colorClass: 'text-purple-400',
    borderClass: 'border-purple-500/40',
    glowClass: 'shadow-[0_0_20px_rgba(168,85,247,0.25)]'
  },
  {
    id: 'INDUSTRIAL',
    label: 'Industria & Geominera',
    icon: <Pickaxe className="w-3.5 h-3.5" />,
    description: 'GeoMining, Geodesia Sentinel, buses NATS y cómputo híbrido 2030',
    colorClass: 'text-emerald-400',
    borderClass: 'border-emerald-500/40',
    glowClass: 'shadow-[0_0_20px_rgba(16,185,129,0.25)]'
  },
  {
    id: 'FINANCIAL',
    label: 'Resiliencia & Finanzas',
    icon: <Coins className="w-3.5 h-3.5" />,
    description: 'DiversifyAI, Raydium Sentinel, auditoría fiscal y recuperación ética',
    colorClass: 'text-amber-400',
    borderClass: 'border-amber-500/40',
    glowClass: 'shadow-[0_0_20px_rgba(245,158,11,0.25)]'
  }
];

export function getRecipeCategory(recipe: TechRecipe): 'QUANTUM' | 'SOVEREIGNTY' | 'INDUSTRIAL' | 'FINANCIAL' {
  const text = `${recipe.projectName} ${recipe.tagline} ${recipe.architecture} ${recipe.features.join(' ')}`.toLowerCase();
  
  if (
    text.includes('sovereign') || 
    text.includes('identidad') || 
    text.includes('privacy') || 
    text.includes('resiliencia digital') || 
    text.includes('audit') || 
    text.includes('trust') || 
    text.includes('sentience') || 
    text.includes('pequeña gigante') ||
    text.includes('dss') ||
    text.includes('derechos arco')
  ) {
    return 'SOVEREIGNTY';
  }

  if (
    text.includes('geomining') || 
    text.includes('geodesia') || 
    text.includes('geopolitical') || 
    text.includes('industrial') || 
    text.includes('resonant grid') || 
    text.includes('reserve ledger') || 
    text.includes('openapi') || 
    text.includes('data core') || 
    text.includes('autonomous ecosystem') ||
    text.includes('caribe') ||
    text.includes('minera')
  ) {
    return 'INDUSTRIAL';
  }

  if (
    text.includes('financial') || 
    text.includes('raydium') || 
    text.includes('asset') || 
    text.includes('wealth') || 
    text.includes('trading') || 
    text.includes('diversify') || 
    text.includes('solana') || 
    text.includes('recovery hub') ||
    text.includes('exchange')
  ) {
    return 'FINANCIAL';
  }

  return 'QUANTUM';
}

function getRecipeVisualAttributes(recipe: TechRecipe, index: number) {
  const name = recipe.projectName.toLowerCase();
  const category = getRecipeCategory(recipe);
  const protocolNumber = String(index + 1).padStart(2, '0');

  // Custom icon determination
  let IconComponent = Cpu;
  if (name.includes('anima')) IconComponent = Brain;
  else if (name.includes('reynax')) IconComponent = Cloud;
  else if (name.includes('leads')) IconComponent = Layers;
  else if (name.includes('bridge')) IconComponent = LinkIcon;
  else if (name.includes('sentinel')) IconComponent = ShieldAlert;
  else if (name.includes('quantum') || name.includes('qubit')) IconComponent = Atom;
  else if (name.includes('sovereign') || name.includes('soberan')) IconComponent = ShieldCheck;
  else if (name.includes('bio') || name.includes('dna')) IconComponent = Dna;
  else if (name.includes('earth') || name.includes('geo') || name.includes('gaia') || name.includes('geia')) IconComponent = Globe;
  else if (name.includes('mining') || name.includes('mineral')) IconComponent = Pickaxe;
  else if (name.includes('financial') || name.includes('wealth') || name.includes('asset') || name.includes('coins') || name.includes('reserve')) IconComponent = Coins;
  else if (name.includes('diversify')) IconComponent = PieChart;
  else if (name.includes('oraculo') || name.includes('oracle')) IconComponent = Compass;
  else if (name.includes('grid') || name.includes('matrix')) IconComponent = Network;
  else if (name.includes('harmony') || name.includes('sync')) IconComponent = Waves;
  else if (name.includes('identidad')) IconComponent = UserCheck;
  else if (name.includes('scale') || name.includes('compliance')) IconComponent = Scale;
  else if (name.includes('lab') || name.includes('core')) IconComponent = FlaskConical;
  else if (name.includes('flux') || name.includes('zap')) IconComponent = Zap;

  // Visual Theme per category
  switch (category) {
    case 'SOVEREIGNTY':
      return {
        icon: <IconComponent className="w-5 h-5 text-white" />,
        gradient: 'from-purple-500 via-indigo-600 to-blue-700',
        titleColor: 'text-purple-400 group-hover:text-purple-300',
        badgeBg: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
        borderAccent: 'hover:border-purple-500/50 hover:shadow-[0_12px_40px_rgba(168,85,247,0.18)]',
        buttonGradient: 'from-purple-500/20 to-indigo-500/20 border-purple-500/40 text-purple-300',
        protocol: `SOV-ZKP-${protocolNumber}`,
        category
      };
    case 'INDUSTRIAL':
      return {
        icon: <IconComponent className="w-5 h-5 text-white" />,
        gradient: 'from-emerald-400 via-teal-600 to-cyan-700',
        titleColor: 'text-emerald-400 group-hover:text-emerald-300',
        badgeBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
        borderAccent: 'hover:border-emerald-500/50 hover:shadow-[0_12px_40px_rgba(16,185,129,0.18)]',
        buttonGradient: 'from-emerald-500/20 to-teal-500/20 border-emerald-500/40 text-emerald-300',
        protocol: `IND-GEO-${protocolNumber}`,
        category
      };
    case 'FINANCIAL':
      return {
        icon: <IconComponent className="w-5 h-5 text-black" />,
        gradient: 'from-amber-400 via-yellow-500 to-orange-600',
        titleColor: 'text-amber-400 group-hover:text-amber-300',
        badgeBg: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
        borderAccent: 'hover:border-amber-500/50 hover:shadow-[0_12px_40px_rgba(245,158,11,0.18)]',
        buttonGradient: 'from-amber-500/20 to-orange-500/20 border-amber-500/40 text-amber-300',
        protocol: `FIN-AST-${protocolNumber}`,
        category
      };
    case 'QUANTUM':
    default:
      return {
        icon: <IconComponent className="w-5 h-5 text-black" />,
        gradient: 'from-cyan-400 via-teal-500 to-blue-600',
        titleColor: 'text-cyan-400 group-hover:text-cyan-300',
        badgeBg: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
        borderAccent: 'hover:border-cyan-500/50 hover:shadow-[0_12px_40px_rgba(6,182,212,0.18)]',
        buttonGradient: 'from-cyan-500/20 to-blue-500/20 border-cyan-500/40 text-cyan-300',
        protocol: `QNT-NEX-${protocolNumber}`,
        category
      };
  }
}

export function MasterRecipesConsole({
  recipes,
  onSelectRecipe,
  privacyActive,
  activeRecipeName
}: MasterRecipesConsoleProps) {
  const [selectedDomain, setSelectedDomain] = useState<DomainCategory>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Filtered recipes based on Domain and Search Query
  const filteredRecipes = useMemo(() => {
    return recipes.filter(r => {
      const category = getRecipeCategory(r);
      const matchesDomain = selectedDomain === 'ALL' || category === selectedDomain;
      
      if (!matchesDomain) return false;
      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase();
      const matchName = r.projectName.toLowerCase().includes(q);
      const matchTagline = r.tagline.toLowerCase().includes(q);
      const matchArch = r.architecture.toLowerCase().includes(q);
      const matchStack = `${r.stack.frontend} ${r.stack.backend} ${r.stack.database} ${r.stack.auth} ${r.stack.deployment}`.toLowerCase().includes(q);
      const matchFeatures = r.features.some(f => f.toLowerCase().includes(q));

      return matchName || matchTagline || matchArch || matchStack || matchFeatures;
    });
  }, [recipes, selectedDomain, searchQuery]);

  // Domain counts
  const categoryCounts = useMemo(() => {
    const counts: Record<DomainCategory, number> = {
      ALL: recipes.length,
      QUANTUM: 0,
      SOVEREIGNTY: 0,
      INDUSTRIAL: 0,
      FINANCIAL: 0
    };

    recipes.forEach(r => {
      const cat = getRecipeCategory(r);
      counts[cat]++;
    });

    return counts;
  }, [recipes]);

  return (
    <div className="w-full max-w-7xl mx-auto mt-16 px-4 md:px-6">
      {/* Grand Aerospace Command Center Header */}
      <div className="relative rounded-[32px] p-6 md:p-8 bg-gradient-to-b from-white/[0.08] via-white/[0.03] to-transparent border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-2xl overflow-hidden mb-10">
        {/* Ambient volumetric lights */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        
        {/* Top Telemetry & Security Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="relative flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-cyan-500" />
            </div>
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-white/90 font-bold flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-luminax-primary" />
                CONSOLA MAESTRA DE ARQUITECTURAS E INGENIERÍA SOBERANA
              </h3>
              <p className="text-[10px] text-white/40 font-mono">
                Santuario de Alta Fidelidad • Cómputo Cuántico Virtual e Infraestructura 2030
              </p>
            </div>
          </div>

          <div className="flex items-center flex-wrap gap-2 text-[10px] font-mono">
            <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-cyan-300 flex items-center gap-1.5 shadow-sm">
              <ShieldCheck className="w-3 h-3 text-cyan-400" />
              TEE VOLATILE MEMORY
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-emerald-300 flex items-center gap-1.5 shadow-sm">
              <CheckCircle2 className="w-3 h-3 text-emerald-400" />
              AIR-GAPPED COMPLIANT
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-amber-300 font-bold flex items-center gap-1.5 shadow-sm">
              <Sparkles className="w-3 h-3 text-amber-400" />
              {recipes.length} ARQUITECTURAS ACTIVAS
            </span>
          </div>
        </div>

        {/* Domain Navigation Tabs */}
        <div className="mt-6 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {DOMAIN_TABS.map((tab) => {
              const isActive = selectedDomain === tab.id;
              const count = categoryCounts[tab.id];
              return (
                <button
                  key={tab.id}
                  onClick={() => setSelectedDomain(tab.id)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono transition-all duration-300 border cursor-pointer select-none",
                    isActive
                      ? cn("bg-white/10 font-bold scale-[1.02] border-luminax-primary/50 text-white", tab.glowClass)
                      : "bg-white/[0.03] border-white/5 text-white/50 hover:bg-white/[0.08] hover:text-white/90 hover:border-white/15"
                  )}
                >
                  <span className={isActive ? tab.colorClass : "text-white/40"}>
                    {tab.icon}
                  </span>
                  <span>{tab.label}</span>
                  <span className={cn(
                    "text-[10px] px-1.5 py-0.5 rounded-full font-bold",
                    isActive ? "bg-white/20 text-white" : "bg-white/5 text-white/40"
                  )}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Quick Filter Search Bar */}
          <div className="relative min-w-[280px] md:w-80">
            <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filtrar por stack, nombre o protocolo..."
              className="w-full bg-white/[0.04] border border-white/10 hover:border-white/20 focus:border-luminax-primary/60 rounded-xl pl-10 pr-8 py-2 text-xs font-mono text-white placeholder:text-white/30 outline-none transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white text-xs font-mono"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Active Domain Description Strip */}
        <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-white/40 font-mono">
          <div className="flex items-center gap-2">
            <Filter className="w-3 h-3 text-luminax-primary/60" />
            <span>
              {DOMAIN_TABS.find(t => t.id === selectedDomain)?.description}
            </span>
          </div>
          <span className="text-white/60">
            Mostrando <strong className="text-luminax-primary">{filteredRecipes.length}</strong> de {recipes.length} Recetas
          </span>
        </div>
      </div>

      {/* Titanium Quantum Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredRecipes.map((item, idx) => {
            const visual = getRecipeVisualAttributes(item, idx);
            const isCurrentlySelected = activeRecipeName === item.projectName;

            return (
              <motion.button
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25, delay: Math.min(idx * 0.02, 0.3) }}
                key={`${item.projectName}-${visual.protocol}-${idx}`}
                onClick={() => onSelectRecipe(item)}
                className={cn(
                  "group relative p-6 rounded-[28px] text-left transition-all duration-300 overflow-hidden flex flex-col justify-between",
                  "bg-gradient-to-b from-white/[0.07] via-white/[0.02] to-transparent border backdrop-blur-xl shadow-xl",
                  isCurrentlySelected 
                    ? "border-luminax-primary ring-2 ring-luminax-primary/30 shadow-[0_0_30px_rgba(0,242,255,0.25)] bg-white/[0.09]"
                    : "border-white/10 hover:border-white/25 hover:bg-white/[0.06] hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(0,0,0,0.5)]"
                )}
              >
                {/* Micro-light hover reflection */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-white/[0.07] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Top Card Strip: Protocol Code & Security Status */}
                <div className="relative flex items-center justify-between gap-2 pb-4 border-b border-white/5 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[9px] px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-white/50 tracking-wider">
                      {visual.protocol}
                    </span>
                    <span className={cn("font-mono text-[9px] px-2 py-0.5 rounded-md border font-semibold", visual.badgeBg)}>
                      {visual.category}
                    </span>
                  </div>

                  <span className="text-[9px] font-mono text-emerald-400/80 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    AIR-GAPPED
                  </span>
                </div>

                {/* Main Body: Icon + Title + Tagline */}
                <div className="relative flex flex-col gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className={cn(
                      "w-12 h-12 rounded-2xl bg-gradient-to-br flex items-center justify-center shadow-lg shrink-0 transition-transform duration-300 group-hover:scale-105",
                      visual.gradient
                    )}>
                      {visual.icon}
                    </div>

                    <div className={cn("transition-all duration-500 overflow-hidden", privacyActive && "blur-[1.5px] grayscale-[0.3]")}>
                      <h4 className={cn("font-bold text-base tracking-tight leading-snug transition-colors line-clamp-1", visual.titleColor)}>
                        {item.projectName}
                      </h4>
                      <p className="text-[10px] text-white/40 uppercase tracking-widest font-mono truncate">
                        {privacyActive ? "Ecos Protegidos ZKP" : item.tagline}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className={cn(
                    "text-xs leading-relaxed transition-all duration-500 line-clamp-3 min-h-[3.6rem]",
                    privacyActive ? "text-white/20 blur-[1px]" : "text-white/60 group-hover:text-white/80"
                  )}>
                    {privacyActive 
                      ? "Arquitectura bajo encriptación Zero-Knowledge. Memoria volátil protegida contra persistencia de intenciones." 
                      : item.architecture}
                  </p>

                  {/* Stack preview pills */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {[item.stack.frontend, item.stack.backend, item.stack.database].slice(0, 3).map((stk, i) => (
                      <span key={i} className="text-[9px] font-mono px-2 py-0.5 rounded-md bg-white/[0.04] border border-white/5 text-white/50 truncate max-w-[120px]">
                        {stk}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Cybernetic Action Button */}
                <div className="relative pt-4 mt-4 border-t border-white/5">
                  <div className={cn(
                    "w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-[11px] font-mono font-bold transition-all duration-300 border",
                    visual.buttonGradient,
                    "group-hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] group-hover:scale-[1.01]"
                  )}>
                    <span>{privacyActive ? "SINTONIZAR NÚCLEO" : "SINTONIZAR ARQUITECTURA"}</span>
                    <ChevronRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Empty Search Result State */}
      {filteredRecipes.length === 0 && (
        <div className="text-center py-16 px-4 rounded-3xl bg-white/[0.02] border border-white/10 mt-6">
          <ShieldAlert className="w-8 h-8 text-amber-400 mx-auto mb-3 opacity-60" />
          <h4 className="font-bold text-white/80 text-sm font-mono">No se encontraron recetas con ese criterio</h4>
          <p className="text-xs text-white/40 mt-1 max-w-md mx-auto">
            Prueba buscando por tecnologías como "Rust", "PostgreSQL", "Next.js", "ZKP", "Qdrant" o selecciona otra categoría de dominio.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedDomain('ALL');
            }}
            className="mt-4 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-mono text-luminax-primary transition-all cursor-pointer"
          >
            Restablecer Filtros
          </button>
        </div>
      )}
    </div>
  );
}
