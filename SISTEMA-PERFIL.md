# Sistema de Perfil - RimaLab

## 🎮 Visão Geral

Sistema de perfil de usuário inspirado no Google Play Games, onde os usuários podem:
- Criar e personalizar seu perfil
- Acompanhar seu progresso e nível
- Desbloquear conquistas
- Compartilhar seu perfil com outros usuários
- Controlar privacidade (público/privado)

## 📁 Arquivos Criados

### 1. perfil.html + perfil.css
**Página do próprio perfil** (editável)
- Avatar personalizável (16 opções)
- Nome de artista e tagline
- Bio (até 200 caracteres)
- Estilo favorito
- Nível e XP
- Estatísticas (rimas, sessões, lições, tempo)
- Conquistas desbloqueadas
- Histórico de atividades
- Configurações de privacidade

### 2. ver-perfil.html + ver-perfil.css
**Página para ver perfil de outros usuários**
- Visualização pública do perfil
- Respeita configurações de privacidade
- Mostra mensagem "Perfil Privado" se configurado
- Link para acessar via URL: `ver-perfil.html?id=NOME_USUARIO`

### 3. Funções no shared.js
```javascript
// Gerenciar perfil
getProfile()              // Retorna o perfil do usuário
saveProfile(profile)      // Salva o perfil

// Progresso
addXP(amount)             // Adiciona XP
addStat(stat, value)      // Incrementa estatística
addHistoryItem(item)      // Adiciona atividade ao histórico
```

## 🎯 Funcionalidades

### Perfil Personalizável
- **Avatar**: 16 emojis para escolher (🎤, 🎵, 🎶, 🎸, 🥁, 🎹, 🎺, 🎻, 🎷, 🎧, 👑, ⭐, 🔥, 💎, 🌟, 🎭)
- **Nome**: Nome artístico do usuário
- **Tagline**: Frase curta sobre o usuário (até 50 caracteres)
- **Bio**: Descrição mais longa (até 200 caracteres)
- **Estilo**: Estilo musical favorito

### Sistema de Níveis
- **XP por atividade**:
  - Criar rima: +50 XP
  - Completar sessão: +100 XP
  - Completar lição: +200 XP
  - Tempo de prática: +10 XP por minuto
  
- **Níveis**: Cada 1000 XP = 1 nível
  - Nível 1: 0-999 XP
  - Nível 2: 1000-1999 XP
  - Nível 3: 2000-2999 XP
  - ...e assim por diante

### Estatísticas
- **Rimas Criadas**: Total de rimas gravadas
- **Sessões**: Total de sessões de prática
- **Lições Completas**: Total de lições finalizadas
- **Tempo Total**: Tempo total de prática (em horas/minutos)

### Conquistas (8 disponíveis)
1. 🎤 **Primeira Rima** - Crie sua primeira rima
2. 👑 **Mestre das Rimas** - Crie 50 rimas
3. 🌱 **Iniciante** - Complete sua primeira sessão
4. 🔥 **Dedicado** - Complete 10 sessões
5. 📚 **Aluno Aplicado** - Complete sua primeira lição
6. 🎓 **Graduado** - Complete todas as lições
7. ⏰ **Comprometido** - Pratique por 1 hora
8. 🏆 **Veterano** - Pratique por 10 horas

### Histórico de Atividades
- Últimas 50 atividades registradas
- Mostra ícone, título, descrição e data
- Score da rima (se aplicável)
- Formatação relativa ("Agora mesmo", "5min atrás", "2h atrás", etc.)

### Privacidade
Três opções de privacidade:

1. **Perfil Público/Privado**
   - Público: Qualquer usuário pode ver o perfil
   - Privado: Ninguém pode ver o perfil (mostra mensagem "Perfil Privado")

2. **Mostrar Histórico**
   - Ativado: Histórico visível no perfil público
   - Desativado: Histórico oculto mesmo em perfil público

3. **Mostrar Estatísticas**
   - Ativado: Stats visíveis no perfil público
   - Desativado: Stats ocultas mesmo em perfil público

## 🔗 Como Acessar

### Ver seu próprio perfil
```
perfil.html
```

### Ver perfil de outro usuário
```
ver-perfil.html?id=NOME_USUARIO
```

Exemplo:
```
ver-perfil.html?id=Kowalski
```

## 💾 Armazenamento

### localStorage
- `rimalab-profile`: Perfil do usuário atual
- `rimalab-profiles`: Lista de perfis públicos (para visualização)
- `rimalab-state`: Estado da aplicação (rimas, lições, etc.)

### Estrutura do Perfil
```javascript
{
  id: "kowalski",
  name: "Kowalski",
  avatar: "🎤",
  tagline: "Mestre das rimas",
  bio: "Rimando desde 2020",
  style: "boom-bap",
  xp: 2500,
  stats: {
    rimas: 45,
    sessoes: 12,
    licoes: 6,
    tempo: 180
  },
  history: [
    {
      icon: "🎤",
      title: "Nova rima criada",
      description: "Rima sobre amor",
      score: 85,
      date: 1234567890
    }
  ],
  privacy: {
    public: true,
    showHistory: true,
    showStats: true
  },
  createdAt: 1234567890
}
```

## 🎨 Design

### Mobile First
- Layout otimizado para mobile
- Breakpoints: 768px (tablet), 1024px (desktop)
- Navegação fixa no rodapé (mobile)
- Grid responsivo para stats e conquistas

### Visual
- Cover com gradiente laranja/roxo
- Avatar circular com borda
- Badge de nível com gradiente
- Barra de XP animada
- Cards com hover effects
- Conquistas desbloqueadas em verde
- Conquistas bloqueadas em cinza

## 🚀 Próximos Passos

### Integração com Atividades
Atualizar as funções existentes para registrar atividades no perfil:

```javascript
// Em praticar.html - após gravar rima
addXP(50);
addStat('rimas');
addHistoryItem({
  icon: '🎤',
  title: 'Nova rima criada',
  description: prompt.title,
  score: score
});

// Em licoes.html - após completar lição
addXP(200);
addStat('licoes');
addHistoryItem({
  icon: '📚',
  title: 'Lição completa',
  description: lesson.title
});

// Em praticar.html - ao final da sessão
addXP(100);
addStat('sessoes');
addHistoryItem({
  icon: '🎯',
  title: 'Sessão de prática',
  description: 'Sessão completa'
});
```

### Funcionalidades Futuras
1. **Sistema de Amigos**: Adicionar amigos e ver seus perfis
2. **Ranking Global**: Top jogadores por XP, rimas, etc.
3. **Conquistas Raras**: Conquistas especiais por eventos
4. **Avatar Customizado**: Upload de imagem personalizada
5. **Compartilhamento Social**: Compartilhar conquistas nas redes
6. **Badges Especiais**: Badges por eventos ou desafios
7. **Sistema de Moedas**: Ganhar moedas por atividades
8. **Loja de Itens**: Comprar avatares, temas, etc.

## 📊 Exemplo de Uso

### Criando uma rima
```javascript
// Após gravar e analisar a rima
const score = analyzeRhyme();
addXP(50);
addStat('rimas');
addHistoryItem({
  icon: '🎤',
  title: 'Nova rima criada',
  description: 'Rima sobre amor',
  score: score
});
showToast('success', '🎤', 'Rima criada!', '+50 XP');
```

### Completando uma lição
```javascript
// Após completar uma lição
addXP(200);
addStat('licoes');
addHistoryItem({
  icon: '📚',
  title: 'Lição completa',
  description: 'O que é Rima?'
});
showToast('success', '🎓', 'Lição completa!', '+200 XP');
```

### Verificando conquistas
```javascript
// Verificar se desbloqueou alguma conquista
const profile = getProfile();
const achievements = checkAchievements(profile);

achievements.forEach(achievement => {
  if (achievement.newlyUnlocked) {
    showToast('success', '🏆', 'Conquista desbloqueada!', achievement.name);
  }
});
```

## 🔒 Privacidade e Segurança

### Dados Locais
- Todos os dados são armazenados localmente (localStorage)
- Nenhum dado é enviado para servidores externos
- Perfis públicos são salvos apenas localmente

### Em Produção (Backend)
Para um sistema real com múltiplos usuários:
- Implementar backend (Node.js, Python, etc.)
- Banco de dados (PostgreSQL, MongoDB, etc.)
- Autenticação (JWT, OAuth, etc.)
- API REST para gerenciar perfis
- Sistema de amigos e seguidores
- Validação e sanitização de dados

## 📝 Notas

- O sistema atual usa localStorage para simular um backend
- Em produção, seria necessário implementar um backend real
- As funções `getProfile()`, `saveProfile()`, etc. podem ser adaptadas para usar API
- O sistema de conquistas verifica automaticamente os requisitos
- O histórico mantém apenas as últimas 50 atividades para performance
