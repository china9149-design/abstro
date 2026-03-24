/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Wallet, 
  ExternalLink, 
  Twitter, 
  Disc as Discord, 
  ShieldCheck, 
  Zap, 
  Users, 
  ArrowRight,
  Menu,
  X as CloseIcon,
  Copy,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { BackgroundParticles } from './components/BackgroundParticles';
import { cn } from './lib/utils';

// Constants
const TOTAL_SUPPLY = 999;
const MINT_PRICE = 5;
const TOKENS_PER_NFT = 9999;
const DISTRIBUTION_DATE = new Date('2026-03-29T00:00:00Z');
const CONTRACT_ADDRESS = "0xb71de72750bd57c2db35d8372d70487d594add66";

export default function App() {
  const [isWalletConnected, setIsWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [mintCount, setMintCount] = useState(420); // Mock starting count
  const [nftBalance, setNftBalance] = useState(0);
  const [isMinting, setIsMinting] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // Countdown Timer
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = DISTRIBUTION_DATE.getTime() - now;

      if (distance < 0) {
        clearInterval(timer);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const connectWallet = async () => {
    // Mock wallet connection
    setIsWalletConnected(true);
    setWalletAddress('0x71C...39f2');
  };

  const handleMint = async () => {
    if (!isWalletConnected) {
      connectWallet();
      return;
    }
    
    setIsMinting(true);
    // Simulate minting
    setTimeout(() => {
      setIsMinting(false);
      setMintCount(prev => Math.min(prev + 1, TOTAL_SUPPLY));
      setNftBalance(prev => prev + 1);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#39FF14', '#ffffff', '#000000']
      });
    }, 1500);
  };

  const copyAddress = () => {
    navigator.clipboard.writeText(CONTRACT_ADDRESS);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-dark-bg selection:bg-neon-green selection:text-black overflow-x-hidden">
      <BackgroundParticles />

      {/* Degen Ticker */}
      <div className="bg-neon-green text-black py-2 overflow-hidden whitespace-nowrap border-b border-black/10 z-[60] relative">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex gap-12 font-bold text-xs uppercase tracking-widest"
        >
          {Array(10).fill(0).map((_, i) => (
            <span key={i}>ABSTRO TO THE MOON 🚀 • MINT IS LIVE ⚡ • 999 SUPPLY ONLY 💎 • ABSTRACT CHAIN NATIVE ⛓️ • 9999 TOKENS PER NFT 🪙 • </span>
          ))}
        </motion.div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-dark-bg/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 bg-neon-green rounded-full flex items-center justify-center group-hover:rotate-12 transition-transform">
              <span className="text-black font-bold text-xl">A</span>
            </div>
            <span className="text-2xl font-display font-bold tracking-tighter group-hover:text-neon-green transition-colors">ABSTRO</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#nfts" className="text-sm font-medium hover:text-neon-green transition-colors">NFTs</a>
            <a href="#token" className="text-sm font-medium hover:text-neon-green transition-colors">TOKEN</a>
            <a href="#community" className="text-sm font-medium hover:text-neon-green transition-colors">COMMUNITY</a>
            <button 
              onClick={connectWallet}
              className="px-6 py-2 bg-white/5 border border-white/10 rounded-full text-sm font-bold hover:bg-neon-green hover:text-black hover:border-neon-green transition-all flex items-center gap-2"
            >
              <Wallet size={16} />
              {isWalletConnected ? `${walletAddress}` : 'COMING ON 29TH FOR CLAIM'}
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <CloseIcon /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-dark-bg pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-2xl font-display font-bold">
              <a href="#nfts" onClick={() => setIsMenuOpen(false)}>NFTs</a>
              <a href="#token" onClick={() => setIsMenuOpen(false)}>TOKEN</a>
              <a href="#community" onClick={() => setIsMenuOpen(false)}>COMMUNITY</a>
              <button 
                onClick={() => { connectWallet(); setIsMenuOpen(false); }}
                className="w-full py-4 bg-neon-green text-black rounded-xl flex items-center justify-center gap-2"
              >
                <Wallet size={20} />
                {isWalletConnected ? walletAddress : 'COMING ON 29TH FOR CLAIM'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="pt-32 pb-20 px-6">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block px-3 py-1 bg-neon-green/10 border border-neon-green/20 rounded-full text-neon-green text-xs font-bold mb-6 tracking-widest uppercase">
                Abstract Chain Native
              </div>
              <h1 className="text-7xl md:text-9xl font-bold mb-6 glitch-text leading-none">
                ABSTRO
              </h1>
              <p className="text-xl md:text-2xl text-white/80 font-display mb-4">
                999 NFTs. 1 Meme Coin. <span className="text-neon-green">Pure Community Power.</span>
              </p>
              <p className="text-lg text-white/60 mb-8 max-w-lg">
                Mint an ABSTRO NFT and receive 9999 ABSTRO tokens after sell out or on the 29th of this month if sell out is not reached.
              </p>

              <div className="flex flex-wrap gap-4">
                <a 
                  href="https://opensea.io/collection/abstro-472247665/overview"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-neon-green text-black font-bold rounded-xl glow-button flex items-center gap-2 text-lg transition-all hover:scale-105"
                >
                  <Zap size={20} fill="currentColor" />
                  MINT NOW (${MINT_PRICE})
                </a>
                <a 
                  href="https://opensea.io/collection/abstro-472247665/overview"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-white/5 border border-white/10 hover:border-white/30 rounded-xl font-bold flex items-center gap-2 text-lg transition-all hover:bg-white/10"
                >
                  <ExternalLink size={20} />
                  VIEW ON OPENSEA
                </a>
              </div>

              <div className="mt-8 flex gap-8 text-sm text-white/40 font-mono uppercase tracking-widest">
                <div>Price: <span className="text-white">${MINT_PRICE}</span></div>
                <div>Supply: <span className="text-white">{TOTAL_SUPPLY}</span></div>
                <div>Chain: <span className="text-white">Abstract</span></div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, type: 'spring' }}
              className="relative flex justify-center"
            >
              <img 
                src="https://i2c.seadn.io/collection/abstro-472247665/image_type_preview_media/8f83a290869d8b7bdf6d540a9e306a/788f83a290869d8b7bdf6d540a9e306a.png?w=1920" 
                alt="ABSTRO Logo" 
                className="relative w-full max-w-md mix-blend-screen"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </section>

        {/* NFT Details Section */}
        <section id="nfts" className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-bold mb-4">ABSTRO NFTs</h2>
              <div className="w-24 h-1 bg-neon-green mx-auto" />
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="p-8 bg-transparent border border-white/10 rounded-3xl neon-border">
                    <ShieldCheck className="text-neon-green mb-6" size={40} />
                    <h3 className="text-xl font-bold mb-2">Verified Supply</h3>
                    <p className="text-white/60">Only 999 unique ABSTRO NFTs will ever exist on the Abstract Chain.</p>
                  </div>
                  <div className="p-8 bg-transparent border border-white/10 rounded-3xl neon-border">
                    <Zap className="text-neon-green mb-6" size={40} />
                    <h3 className="text-xl font-bold mb-2">Token Airdrop</h3>
                    <p className="text-white/60">Each NFT holder is guaranteed 9999 ABSTRO tokens per NFT held.</p>
                  </div>
                </div>
                
                <div className="p-8 bg-black border border-neon-green/30 rounded-3xl">
                  <div className="flex justify-between mb-4 font-display font-bold">
                    <span>MINTED</span>
                    <span className="text-neon-green">{mintCount} / {TOTAL_SUPPLY}</span>
                  </div>
                  <div className="w-full h-4 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(mintCount / TOTAL_SUPPLY) * 100}%` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="h-full bg-neon-green shadow-[0_0_20px_rgba(57,255,20,0.5)]"
                    />
                  </div>
                  <div className="mt-8 grid grid-cols-2 gap-4 text-sm font-mono">
                    <div className="flex flex-col">
                      <span className="text-white/40">BLOCKCHAIN</span>
                      <span>ABSTRACT</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-white/40">MARKETPLACE</span>
                      <span>OPENSEA</span>
                    </div>
                  </div>

                  {/* Mock Live Feed */}
                  <div className="mt-8 pt-6 border-t border-white/5">
                    <div className="text-[10px] text-neon-green font-bold tracking-widest uppercase mb-4 flex items-center gap-2">
                      <span className="w-2 h-2 bg-neon-green rounded-full animate-pulse" />
                      Live Mint Feed
                    </div>
                    <div className="space-y-3">
                      {[
                        { addr: '0x7a...2b1', time: '2s ago', amount: '3' },
                        { addr: '0x1f...9e4', time: '12s ago', amount: '1' },
                        { addr: '0x4c...8d2', time: '45s ago', amount: '5' },
                      ].map((mint, i) => (
                        <div key={i} className="flex justify-between text-xs font-mono text-white/40">
                          <span>{mint.addr} minted {mint.amount} ABSTRO</span>
                          <span>{mint.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <div className="absolute -inset-4 bg-neon-green/10 blur-2xl rounded-[40px] group-hover:bg-neon-green/20 transition-all" />
                <div className="relative aspect-square bg-black border border-white/10 rounded-[40px] overflow-hidden">
                  <img 
                    src="https://i2c.seadn.io/collection/abstro-472247665/image_type_preview_media/8f83a290869d8b7bdf6d540a9e306a/788f83a290869d8b7bdf6d540a9e306a.png?w=1920" 
                    alt="Featured NFT" 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-6 left-6 right-6 p-4 bg-black/80 backdrop-blur-md border border-white/10 rounded-2xl">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="text-xs text-white/40 font-bold uppercase tracking-widest">Featured</div>
                        <div className="text-lg font-bold">ABSTRO #001</div>
                      </div>
                      <div className="px-3 py-1 bg-neon-green/20 border border-neon-green/30 rounded-lg text-neon-green text-xs font-bold">
                        LEGENDARY
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>


          </div>
        </section>

        {/* Token Section */}
        <section id="token" className="py-20 px-6">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <h2 className="text-4xl md:text-6xl font-bold mb-8">ABSTRO Token</h2>
              <div className="space-y-6 text-lg text-white/70">
                <p>
                  ABSTRO is a pure community-driven meme coin. No complex roadmap. No VC. No fake promises. Just NFTs, tokens, and the community.
                </p>
                <div className="p-6 bg-neon-green/5 border-l-4 border-neon-green rounded-r-xl">
                  <h4 className="font-bold text-neon-green mb-2 uppercase tracking-wider">Distribution</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <ArrowRight size={16} className="text-neon-green" />
                      9999 tokens per NFT
                    </li>
                    <li className="flex items-center gap-2">
                      <ArrowRight size={16} className="text-neon-green" />
                      Total Supply: 10,000,000 ABSTRO
                    </li>
                    <li className="flex items-center gap-2">
                      <ArrowRight size={16} className="text-neon-green" />
                      Mint funds used for liquidity
                    </li>
                    <li className="flex items-center gap-2">
                      <ArrowRight size={16} className="text-neon-green" />
                      Built for holders
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>

            <div className="order-1 lg:order-2">
              <div className="p-10 bg-transparent border border-white/10 rounded-[40px] relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-neon-green/10 blur-3xl rounded-full" />
                <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                  <Zap className="text-neon-green" />
                  TOKEN CLAIM
                </h3>
                
                <div className="space-y-8">
                  <div className="grid grid-cols-4 gap-4">
                    {[
                      { label: 'DAYS', value: timeLeft.days },
                      { label: 'HRS', value: timeLeft.hours },
                      { label: 'MINS', value: timeLeft.minutes },
                      { label: 'SECS', value: timeLeft.seconds },
                    ].map((item) => (
                      <div key={item.label} className="text-center">
                        <div className="text-3xl md:text-4xl font-bold text-neon-green font-mono">
                          {String(item.value).padStart(2, '0')}
                        </div>
                        <div className="text-[10px] text-white/40 font-bold tracking-widest">{item.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="p-6 bg-black/50 border border-white/5 rounded-2xl">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-white/40">YOUR BALANCE</span>
                      <span className="text-neon-green font-bold">{nftBalance} NFTs</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-white/40">CLAIMABLE TOKENS</span>
                      <span className="text-xl font-bold">{nftBalance * TOKENS_PER_NFT} ABSTRO</span>
                    </div>
                  </div>

                  <button 
                    disabled 
                    className="w-full py-4 bg-white/5 border border-white/10 rounded-xl text-white/20 font-bold cursor-not-allowed uppercase tracking-widest"
                  >
                    Claim Locked Until March 29th
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Community Section */}
        <section id="community" className="py-20 px-6">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Community Over Everything</h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto mb-12">
              ABSTRO is community to community. No roadmap. No unrealistic utilities. The power is in the holders.
            </p>

            <div className="flex flex-wrap justify-center gap-6 mb-16">
              {[
                { icon: <Twitter />, label: 'X (TWITTER)', color: 'hover:bg-[#1DA1F2]', href: '#' },
                { icon: <Discord />, label: 'DISCORD', color: 'hover:bg-[#5865F2]', href: '#' },
                { icon: <ExternalLink />, label: 'OPENSEA', color: 'hover:bg-[#2081E2]', href: 'https://opensea.io/collection/abstro-472247665/overview' },
              ].map((social) => (
                <a 
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "px-8 py-4 bg-black border border-white/10 rounded-2xl flex items-center gap-3 font-bold transition-all hover:scale-105 hover:text-white",
                    social.color
                  )}
                >
                  {social.icon}
                  {social.label}
                </a>
              ))}
            </div>

            <div className="max-w-xl mx-auto">
              <div className="text-xs text-white/40 font-mono mb-2 tracking-widest uppercase">Contract Address</div>
              <div className="p-4 bg-black border border-white/10 rounded-xl flex items-center justify-between group">
                <code className="text-neon-green font-mono break-all">{CONTRACT_ADDRESS}</code>
                <button 
                  onClick={copyAddress}
                  className="p-2 hover:bg-white/5 rounded-lg transition-colors text-white/40 hover:text-neon-green"
                >
                  {copied ? <Check size={20} /> : <Copy size={20} />}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-neon-green rounded-full flex items-center justify-center">
              <span className="text-black font-bold text-sm">A</span>
            </div>
            <span className="font-display font-bold tracking-tighter">ABSTRO</span>
          </div>
          <p className="text-white/40 text-sm">© 2026 ABSTRO. Built on Abstract Chain.</p>
          <div className="flex gap-6 text-white/40 text-sm">
            <a href="#" className="hover:text-neon-green transition-colors">Privacy</a>
            <a href="#" className="hover:text-neon-green transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
