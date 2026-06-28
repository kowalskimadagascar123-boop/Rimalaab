// === APP CONFIGURATION ===
const CONFIG = {
  appName: 'RimaLab',
  version: '1.0.0',
  developers: [
    { name: 'Kowalski', role: 'Lead Developer', emoji: '🎤', bio: 'Criador e visionário do RimaLab. Transforma café em código e rimas em arte.' },
    { name: 'Luquita', role: 'Co-Developer', emoji: '🎵', bio: 'Especialista em experiência do usuário e design de interfaces musicais.' },
    { name: 'Você', role: 'Co-Developer', emoji: '🔥', bio: 'Desenvolvedor principal e alma criativa por trás das funcionalidades.' }
  ],
  beatStyles: {
    'boom-bap': { name:'Boom Bap', bpm:90, emoji:'🥁', color:'#f97316' },
    'trap': { name:'Trap', bpm:140, emoji:'💜', color:'#a855f7' },
    'drill': { name:'Drill', bpm:145, emoji:'🔥', color:'#ef4444' },
    'lofi': { name:'Lo-Fi', bpm:75, emoji:'🌊', color:'#3b82f6' },
    'oldschool': { name:'Old School', bpm:95, emoji:'🎵', color:'#22c55e' }
  }
};
window.CONFIG = CONFIG;
