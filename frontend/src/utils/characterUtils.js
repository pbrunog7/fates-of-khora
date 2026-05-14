/**
 * characterUtils.js - Funções utilitárias para cálculo de atributos de personagem
 * Centraliza lógica compartilhada entre RightPanel e FinalizedCharacter
 */

import { classes, provinces, elements, charms } from '../data/data';

/**
 * Calcula atributos base da classe escolhida
 * @param {string} className - Nome da classe do personagem
 * @returns {Object} - Objeto com atributos base (strength, defense, etc)
 */
export const getBaseAttributes = (className) => {
    const base = { 
        strength: 0, 
        defense: 0, 
        intelligence: 0, 
        spirit: 0, 
        agility: 0 
    };
    
    if (!className) return base;
    
    const selectedClass = classes.find(c => c.name === className);
    
    if (selectedClass) {
        base.strength = selectedClass.attributes.strength;
        base.defense = selectedClass.attributes.defense;
        base.intelligence = selectedClass.attributes.intelligence;
        base.spirit = selectedClass.attributes.spirit;
        base.agility = selectedClass.attributes.agility;
    }
    
    return base;
};

/**
 * Calcula bônus de atributos de província, elemento e amuleto
 * @param {Object} characterData - Dados do personagem
 * @returns {Object} - Objeto com soma dos bônus
 */
export const getBonuses = (characterData) => {
    const bonuses = { 
        strength: 0, 
        defense: 0, 
        intelligence: 0, 
        spirit: 0, 
        agility: 0 
    };
    
    // Bônus da província
    if (characterData.province) {
        const province = provinces.find(p => p.name === characterData.province);
        if (province) {
            bonuses.strength += province.bonuses.strength;
            bonuses.defense += province.bonuses.defense;
            bonuses.intelligence += province.bonuses.intelligence;
            bonuses.spirit += province.bonuses.spirit;
            bonuses.agility += province.bonuses.agility;
        }
    }
    
    // Bônus do elemento
    if (characterData.element) {
        const element = elements.find(e => e.name === characterData.element);
        if (element) {
            bonuses.strength += element.bonuses.strength;
            bonuses.defense += element.bonuses.defense;
            bonuses.intelligence += element.bonuses.intelligence;
            bonuses.spirit += element.bonuses.spirit;
            bonuses.agility += element.bonuses.agility;
        }
    }
    
    // Bônus do amuleto
    if (characterData.charm) {
        const charm = charms.find(c => c.name === characterData.charm);
        if (charm) {
            bonuses.strength += charm.bonuses.strength;
            bonuses.defense += charm.bonuses.defense;
            bonuses.intelligence += charm.bonuses.intelligence;
            bonuses.spirit += charm.bonuses.spirit;
            bonuses.agility += charm.bonuses.agility;
        }
    }
    
    return bonuses;
};

/**
 * Lista de atributos com labels em português
 */
export const ATTRIBUTES_LIST = [
    { key: "strength", label: "Força" },
    { key: "defense", label: "Defesa" },
    { key: "intelligence", label: "Inteligência" },
    { key: "spirit", label: "Espírito" },
    { key: "agility", label: "Agilidade" }
];

/**
 * Tooltips explicativos dos atributos
 */
export const ATTRIBUTE_TOOLTIPS = {
    strength: "Poder de ataque físico e carga",
    defense: "Resistência a dano físico",
    intelligence: "Poder de feitiços e magias",
    spirit: "Resistência mágica e força de vontade",
    agility: "Velocidade e esquiva"
};