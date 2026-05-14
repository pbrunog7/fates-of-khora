/**
 * audioManager - Sistema centralizado de áudio para Fates of Khora
 * 
 * Responsabilidades:
 * - Gerenciar música de fundo (BGM)
 * - Gerenciar efeitos sonoros (SFX)
 * - Fade-in/Fade-out suaves
 * - Desbloqueio de autoplay do navegador
 * - Controle de volume global
 * - Sistema de mute (liga/desliga som)
 */

class AudioManager {
  constructor() {
    // Música de fundo
    this.bgMusic = null;
    this.bgMusicVolume = 0.3; // Volume alvo da música (30%)
    this.isMusicPlaying = false;
    
    // Efeitos sonoros
    this.sfxCache = {}; // Cache de SFX carregados
    this.sfxVolume = 0.3; // Volume global de SFX (50%)
    
    // Controle de autoplay
    this.unlocked = false;
    
    // Controle de fade
    this.fadeInterval = null;
    
    // Controle de mute
    this.isMuted = false;
    this.volumeBeforeMute = { music: 0.3, sfx: 0.5 }; // Guarda volumes antes de mutar
  }

  // ═══════════════════════════════════════════════════════════
  // DESBLOQUEIO DE AUTOPLAY
  // ═══════════════════════════════════════════════════════════
  
  /**
   * Desbloqueia o sistema de áudio do navegador
   * DEVE ser chamado dentro de um evento de clique do usuário
   * @returns {Promise} - Sempre resolve em até 500ms
   */
  unlock() {
    if (this.unlocked) {
      return Promise.resolve();
    }
    
    return new Promise((resolve) => {
      const silentAudio = new Audio();
      silentAudio.volume = 0;
      
      // Timeout de segurança (500ms)
      const timeout = setTimeout(() => {
        this.unlocked = true;
        resolve();
      }, 100);
      
      silentAudio.play()
        .then(() => {
          clearTimeout(timeout);
          this.unlocked = true;
          resolve();
        })
        .catch(() => {
          clearTimeout(timeout);
          this.unlocked = true;
          resolve();
        });
    });
  }

  // ═══════════════════════════════════════════════════════════
  // MÚSICA DE FUNDO (BGM)
  // ═══════════════════════════════════════════════════════════
  
  /**
   * Carrega a música de fundo
   * @param {string} musicPath - Caminho do arquivo de música
   */
  loadMusic(musicPath) {
    if (this.bgMusic) {
      this.bgMusic.pause();
      this.bgMusic = null;
    }
    
    this.bgMusic = new Audio(musicPath);
    this.bgMusic.loop = true;
    this.bgMusic.volume = 0; // Começa silenciosa
    this.bgMusic.muted = this.isMuted; // Aplica estado de mute
  }

  /**
   * Inicia música com fade-in após delay
   * @param {number} delayMs - Delay antes de começar (ms)
   * @param {number} fadeDuration - Duração do fade-in (ms)
   */
  playMusicWithDelay(delayMs = 1500, fadeDuration = 2000) {
    if (!this.bgMusic || !this.unlocked) {
      return;
    }

    // Inicia música silenciosa
    this.bgMusic.volume = 0;
    this.bgMusic.muted = this.isMuted; // Aplica estado de mute
    this.bgMusic.play().catch(() => {});

    // Aguarda o delay e depois faz fade-in
    setTimeout(() => {
      this.fadeInMusic(fadeDuration);
    }, delayMs);

    this.isMusicPlaying = true;
  }

  /**
   * Fade-in suave da música
   * @param {number} duration - Duração do fade em ms
   */
  fadeInMusic(duration = 2000) {
    if (!this.bgMusic) return;

    // Limpa fade anterior se existir
    if (this.fadeInterval) {
      clearInterval(this.fadeInterval);
    }

    let currentVolume = 0;
    const steps = 50;
    const stepDuration = duration / steps;
    const volumeIncrement = this.bgMusicVolume / steps;

    this.fadeInterval = setInterval(() => {
      currentVolume += volumeIncrement;
      
      if (currentVolume >= this.bgMusicVolume) {
        this.bgMusic.volume = this.bgMusicVolume;
        clearInterval(this.fadeInterval);
        this.fadeInterval = null;
      } else {
        this.bgMusic.volume = currentVolume;
      }
    }, stepDuration);
  }

  /**
   * Fade-out suave da música
   * @param {number} duration - Duração do fade em ms
   * @returns {Promise} - Resolve quando fade terminar
   */
  fadeOutMusic(duration = 800) {
    return new Promise((resolve) => {
      if (!this.bgMusic || !this.isMusicPlaying) {
        return resolve();
      }

      // Limpa fade anterior se existir
      if (this.fadeInterval) {
        clearInterval(this.fadeInterval);
      }

      let currentVolume = this.bgMusic.volume;
      const steps = 50;
      const stepDuration = duration / steps;
      const volumeDecrement = currentVolume / steps;

      this.fadeInterval = setInterval(() => {
        currentVolume -= volumeDecrement;
        
        if (currentVolume <= 0) {
          this.bgMusic.volume = 0;
          this.bgMusic.pause();
          this.isMusicPlaying = false;
          clearInterval(this.fadeInterval);
          this.fadeInterval = null;
          resolve();
        } else {
          this.bgMusic.volume = currentVolume;
        }
      }, stepDuration);
    });
  }

  /**
   * Para música imediatamente (sem fade)
   */
  stopMusic() {
    if (this.bgMusic) {
      this.bgMusic.pause();
      this.bgMusic.currentTime = 0;
      this.isMusicPlaying = false;
    }
  }

  // ═══════════════════════════════════════════════════════════
  // EFEITOS SONOROS (SFX)
  // ═══════════════════════════════════════════════════════════
  
  /**
   * Carrega um SFX no cache
   * @param {string} sfxName - Nome identificador do SFX
   * @param {string} sfxPath - Caminho do arquivo
   */
  loadSFX(sfxName, sfxPath) {
    this.sfxCache[sfxName] = new Audio(sfxPath);
    this.sfxCache[sfxName].volume = this.sfxVolume;
  }

  /**
   * Toca um efeito sonoro
   * @param {string} sfxName - Nome do SFX (deve estar carregado)
   * @param {number} volume - Volume customizado (opcional)
   */
  playSFX(sfxName, volume = null) {
    // Não toca se mutado
    if (!this.unlocked || this.isMuted) {
      return;
    }

    if (!this.sfxCache[sfxName]) {
      return;
    }

    // Clona o áudio para permitir múltiplas instâncias simultâneas
    const sfx = this.sfxCache[sfxName].cloneNode();
    sfx.volume = volume !== null ? volume : this.sfxVolume;
    sfx.play().catch(() => {});
  }

  // ═══════════════════════════════════════════════════════════
  // CONTROLE DE MUTE
  // ═══════════════════════════════════════════════════════════

  /**
   * Alterna entre mudo e som ativo
   * @returns {boolean} - Estado atual (true = mudo)
   */
  toggleMute() {
    this.isMuted = !this.isMuted;
    
    // Aplica mute na música de fundo
    if (this.bgMusic) {
      this.bgMusic.muted = this.isMuted;
    }
    
    // Salva preferência no localStorage
    localStorage.setItem('audioMuted', this.isMuted.toString());
    
    return this.isMuted;
  }

  /**
   * Verifica se está mutado
   * @returns {boolean}
   */
  isMutedStatus() {
    return this.isMuted;
  }

  /**
   * Carrega preferência de mute salva
   */
  loadMutePreference() {
    const saved = localStorage.getItem('audioMuted');
    if (saved !== null) {
      this.isMuted = saved === 'true';
      
      // Aplica mute na música se existir
      if (this.bgMusic) {
        this.bgMusic.muted = this.isMuted;
      }
    }
  }

  // ═══════════════════════════════════════════════════════════
  // CONTROLES GLOBAIS
  // ═══════════════════════════════════════════════════════════
  
  /**
   * Define volume global da música
   * @param {number} volume - Volume entre 0 e 1
   */
  setMusicVolume(volume) {
    this.bgMusicVolume = Math.max(0, Math.min(1, volume));
    if (this.bgMusic) {
      this.bgMusic.volume = this.bgMusicVolume;
    }
  }

  /**
   * Define volume global dos SFX
   * @param {number} volume - Volume entre 0 e 1
   */
  setSFXVolume(volume) {
    this.sfxVolume = Math.max(0, Math.min(1, volume));
    
    // Atualiza todos os SFX no cache
    Object.values(this.sfxCache).forEach(sfx => {
      sfx.volume = this.sfxVolume;
    });
  }

  /**
   * Cleanup - para tudo e libera recursos
   */
  cleanup() {
    this.stopMusic();
    
    if (this.fadeInterval) {
      clearInterval(this.fadeInterval);
    }
    
    this.sfxCache = {};
    this.unlocked = false;
  }
}

// Cria e exporta instância única (Singleton)
const audioManager = new AudioManager();
export default audioManager;