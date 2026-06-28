# Correções de Permissões e Reconhecimento de Voz

## Problemas Identificados

### 1. Permissões não eram solicitadas automaticamente
**Problema:** O praticar.html não solicitava permissões de câmera e microfone automaticamente ao carregar. O usuário precisava clicar na câmera para ativar.

**Solução:** Adicionada função `requestPermissions()` que é chamada automaticamente no `DOMContentLoaded`.

### 2. Reconhecimento de voz não funcionava
**Problema:** O reconhecimento de voz não estava capturando o áudio do microfone.

**Solução:** 
- Melhorada a função `initSpeechRec()` com tratamento de erros robusto
- Adicionado logging para debug
- Tratamento específico para erros como `not-allowed`, `no-speech`, `network`
- Reinício automático quando o reconhecimento termina

### 3. Falta de feedback visual
**Problema:** O usuário não recebia feedback claro sobre o status das permissões e gravação.

**Solução:**
- Adicionados toasts informativos para cada etapa
- Indicadores visuais claros de sucesso/erro
- Badge de gravação visível durante a captura

## Arquivos Modificados

### 1. praticar.html
- Adicionada função `requestPermissions()` assíncrona
- Chamada automática de `requestPermissions()` no `DOMContentLoaded`
- Removido código antigo que requeria clique na câmera
- Melhorado tratamento de erros

### 2. shared.js
- Melhorada função `initSpeechRec()` com:
  - Tratamento de erros detalhado
  - Logging para debug
  - Reinício automático
  - Tratamento específico para diferentes tipos de erro
- Melhorada função `startRec()` com:
  - Verificação de estado
  - Tratamento de `InvalidStateError`
  - Feedback visual claro
- Melhorada função `stopRec()` com:
  - Verificação de estado
  - Delay antes de analisar para garantir captura completa

### 3. test-permissions.html (novo)
- Página de teste independente para verificar:
  - Permissões de câmera e microfone
  - Reconhecimento de voz
  - Log de eventos em tempo real

## Como Testar

### Teste Rápido
1. Abra `test-permissions.html` no navegador
2. Clique em "Testar Permissões de Câmera e Microfone"
3. Aceite as permissões quando solicitado
4. Clique em "Iniciar Reconhecimento"
5. Fale algo e verifique se o texto aparece

### Teste Completo
1. Abra `index.html`
2. Complete o onboarding
3. Ao chegar em `praticar.html`, as permissões devem ser solicitadas automaticamente
4. Clique em "Começar a Rimar"
5. Fale algo e verifique se o texto aparece na tela
6. Clique em "Parar" para ver a análise

## Detalhes Técnicos

### Solicitação de Permissões
```javascript
async function requestPermissions() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ 
      video: { facingMode: 'user' }, 
      audio: true 
    });
    // Sucesso
  } catch(e) {
    // Tratamento de erro
  }
}
```

### Reconhecimento de Voz
```javascript
function initSpeechRec() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  APP.recognition = new SR();
  APP.recognition.lang = 'pt-BR';
  APP.recognition.continuous = true;
  APP.recognition.interimResults = true;
  
  APP.recognition.onresult = e => {
    // Processar resultado
  };
  
  APP.recognition.onerror = e => {
    // Tratamento de erro específico
  };
  
  APP.recognition.onend = () => {
    // Reiniciar automaticamente se ainda estiver gravando
  };
}
```

## Navegadores Suportados

- ✅ Chrome/Edge (recomendado)
- ✅ Safari (com limitações)
- ⚠️ Firefox (suporte parcial)
- ❌ Internet Explorer (não suportado)

## Problemas Comuns e Soluções

### 1. "Permissões negadas"
**Solução:** 
- Clique no ícone de cadeado na barra de endereço
- Permita acesso à câmera e microfone
- Recarregue a página

### 2. "Reconhecimento não suportado"
**Solução:** Use o Chrome ou Edge

### 3. "Nenhuma fala detectada"
**Solução:**
- Fale mais alto
- Aproxime-se do microfone
- Verifique se o microfone não está mudo

### 4. "Erro de rede"
**Solução:**
- Verifique sua conexão com a internet
- O reconhecimento de voz do Chrome requer internet

## Próximos Passos

1. Testar em diferentes dispositivos (Android, iOS, Desktop)
2. Adicionar indicador de volume do microfone
3. Implementar fallback para navegadores sem suporte
4. Adicionar opção para selecionar microfone específico
5. Implementar gravação de áudio para replay

## Log de Alterações

### 2024-01-XX
- ✅ Adicionada solicitação automática de permissões
- ✅ Melhorado tratamento de erros no reconhecimento de voz
- ✅ Adicionada página de teste independente
- ✅ Melhorado feedback visual/toasts
- ✅ Adicionado logging para debug
